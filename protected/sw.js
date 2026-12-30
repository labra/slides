/*
  Service worker of a password-protected deck (see protect.mjs).

  Registered by the gate (index.html) for the deck's folder. Once the gate has
  stored the key in IndexedDB, every request of the deck (its index.html,
  JavaScript, CSS, images, PDFs…) is answered with the matching file of
  blobs/, decrypted. Without a key, or with a key that no longer decrypts the
  deck (new password), requests go to the network, which only has the gate
  and encrypted files.

  `?lock` in the URL of a page of the deck forgets the key.
*/
const SCOPE = new URL('./', self.location).pathname
const CLEAR = ['sw.js', 'protect.json', 'manifest.bin']
const DB = 'slides-protected'
const STORE = 'keys'

let state // { key, files }, loaded from IndexedDB and manifest.bin

function db() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function keyOp(mode, op) {
  const d = await db()
  return new Promise((resolve, reject) => {
    const req = op(d.transaction(STORE, mode).objectStore(STORE))
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

const getKey = () => keyOp('readonly', s => s.get(SCOPE))
const forgetKey = () => keyOp('readwrite', s => s.delete(SCOPE))

async function decrypt(key, buf) {
  return crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, key, buf.slice(12))
}

/** The key and the map of files, reading manifest.bin again when `fresh` (a new deploy may have changed it). */
async function load(fresh) {
  if (state && !fresh)
    return state
  const key = await getKey()
  if (!key) {
    state = undefined
    return undefined
  }
  try {
    const res = await fetch(`${SCOPE}manifest.bin`, { cache: 'no-store' })
    const manifest = JSON.parse(new TextDecoder().decode(await decrypt(key, await res.arrayBuffer())))
    state = { key, files: manifest.files }
  }
  catch {
    // wrong key (the password changed) or no deck: back to the gate
    await forgetKey()
    state = undefined
  }
  return state
}

async function serve(request, path) {
  const navigate = request.mode === 'navigate'
  if (navigate && new URL(request.url).searchParams.has('lock')) {
    await forgetKey()
    state = undefined
  }
  const s = await load(navigate)
  if (!s)
    return fetch(request) // the gate, or a 404
  const entry = s.files[path === '' ? 'index.html' : path]
  if (!entry)
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } })
  const res = await fetch(`${SCOPE}blobs/${entry.b}`)
  if (!res.ok)
    return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain' } })
  const body = await decrypt(s.key, await res.arrayBuffer())
  return new Response(body, { headers: { 'content-type': entry.t } })
}

self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()))

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE) || event.request.method !== 'GET')
    return
  const path = decodeURIComponent(url.pathname.slice(SCOPE.length))
  if (CLEAR.includes(path) || path.startsWith('blobs/'))
    return
  event.respondWith(serve(event.request, path))
})
