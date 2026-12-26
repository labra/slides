import{t as e}from"./D3Graph-D3SC3oTi.js";import{D as t,F as n,X as r,k as i}from"./modules/shiki-CyGprSPD.js";import{Lt as a}from"./index-CA0Qoc_y.js";var o=n({__name:`SemanticArchitecture`,props:{focus:{default:()=>[]},h:{default:24}},setup(n){let{$slidev:o,$nav:s,$clicksContext:c,$clicks:l,$page:u,$renderContext:d,$frontmatter:f}=a(),p=n,m=[[`sources`,8.5,0,16,[`Web pages,
spreadsheets,
databases…`,`Páginas Web,
hojas de cálculo,
bases de datos…`],`#FFF2CC`,`#BF9000`],[`files`,8.5,1,16,[`RDF files`,`Ficheros RDF`],`#FFF2CC`,`#BF9000`],[`converters`,27.7,0,14,[`Converters
and scrapers`,`Conversores
y scrapers`],`#E2F0D9`,`#548235`],[`parsers`,27.7,1,14,[`Parsers and
serializers`,`Parsers y
serializadores`],`#E2F0D9`,`#548235`],[`virtual`,46.2,0,13,[`Virtual RDF
(on the fly)`,`RDF virtual
(al vuelo)`],`#F2F2F2`,`#595959`],[`store`,46.2,1,13,[`RDF
triplestore
(materialized)`,`Almacén
RDF
(materializado)`],`#D9D9D9`,`#595959`],[`sparql`,63,.5,10.4,[`SPARQL
endpoint`,`Endpoint
SPARQL`],`#DEEBF7`,`#2F5597`],[`app`,79,0,12,[`Application`,`Aplicación`],`#F8CBAD`,`#C55A11`],[`agent`,79,1,12,[`AI agent`,`Agente
de IA`],`#F8CBAD`,`#C55A11`],[`user`,94.5,.5,10,[`User`,`Usuario`],`#FFFFFF`,`#595959`]],h=[[`sources`,`converters`,!1],[`converters`,`virtual`,!1],[`converters`,`store`,!1],[`files`,`parsers`,!0],[`parsers`,`store`,!0],[`virtual`,`sparql`,!1],[`store`,`sparql`,!0],[`sparql`,`app`,!0],[`sparql`,`agent`,!0],[`app`,`user`,!0],[`agent`,`user`,!0]],g=t(()=>m.map(([e,t,n,r,i,a,o])=>{let s=p.focus.includes(e),c=n===.5;return{id:e,x:t,y:p.h*(.25+n/2),w:r,h:p.h*(c&&e!==`user`?.92:.42),label:i,fill:a,stroke:s?`#C00000`:o,shape:e===`user`?`ellipse`:`round`,fs:p.h>30?.82:.7,cls:[e===`virtual`&&`semarch-virtual`,s?`semarch-focus`:p.focus.length&&`semarch-faded`].filter(Boolean).join(` `)}})),_=t(()=>h.map(([e,t,n])=>({from:e,to:t,head:n?`both`:`end`,dash:e===`virtual`||t===`virtual`,width:.35,color:!p.focus.length||p.focus.includes(e)||p.focus.includes(t)?`#2F5597`:`#B4BCC8`})));return(t,a)=>{let o=e;return r(),i(o,{w:100,h:n.h,nodes:g.value,edges:_.value},null,8,[`h`,`nodes`,`edges`])}}});export{o as t};