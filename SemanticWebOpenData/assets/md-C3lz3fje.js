import{t as e}from"./slidev/CodeBlockWrapper-DeIt5wCj.js";import{t}from"./T-B2cRcFzn.js";import{A as n,D as r,E as i,Et as a,F as o,Ot as s,Q as c,ct as l,j as u,k as d,q as f,st as p}from"./modules/shiki-BZAX0Z8O.js";import{t as m}from"./slidev/default-nBpowLVl.js";import{dt as h,ut as g}from"./index-DKcD-eXW.js";var _=`/slides/SemanticWebOpenData/assets/shex-books-uml-C1fAGhzy.png`,v={class:`pp`},y={class:`pp-box pp-text pp-fit`,style:{left:`4.1%`,top:`20.7%`,width:`90%`,height:`11.2%`,"font-size":`25.7px`,"--pp-spc":`9.2px`,"line-height":`1.1`,"white-space":`nowrap`}},b={class:`pp-box pp-code pp-fit`,style:{left:`15.2%`,top:`27.6%`,width:`27.1%`,height:`72.4%`,"font-size":`12.2px`,background:`#FFFFFF`,border:`1.5px solid #44546A`}},x={__name:`rdf_validation.md__slidev_346`,setup(x){let{$slidev:S,$nav:C,$clicksContext:w,$clicks:T,$page:E,$renderContext:D,$frontmatter:O}=h();return w.setup(),(h,x)=>{let S=t,C=e,w=c(`fit`);return f(),r(m,s(o(a(g)(a(O),345))),{default:p(()=>[i(`h1`,null,[u(S,{en:`Schemas with cycles`,es:`Esquemas con ciclos`})]),i(`div`,v,[x[1]||=i(`img`,{src:_,class:`pp-box pp-img`,style:{left:`67%`,top:`18.2%`,width:`27.1%`,height:`79.4%`}},null,-1),i(`div`,y,[u(S,{en:`Cyclic (recursive) schemas are allowed`,es:`Se permiten esquemas cíclicos (recursivos)`})]),l((f(),d(`div`,b,[u(C,{title:``,ranges:[]},{default:p(()=>[...x[0]||=[i(`pre`,{class:`shiki shiki-themes vitesse-dark vitesse-light slidev-code`,style:{"--shiki-dark":`#dbd7caee`,"--shiki-light":`#393a34`,"--shiki-dark-bg":`#121212`,"--shiki-light-bg":`#ffffff`}},[i(`code`,{class:`language-txt`},[i(`span`,{class:`line`},[i(`span`,null,`:Book {`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :title   xsd:string   ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :author  @:Person   * ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :related @:Book     * ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`:Person {`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :name       xsd:string ? ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :birthDate  xsd:date   ? ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :birthPlace @:Place    ? ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :knows      @:Person   * ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :worksFor   @:Company  * ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`:Place {`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :name       xsd:string ;`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :country    @:Country  ;  `)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`:Country {`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :name       xsd:string`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`:Company {`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :name       xsd:string`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`  :employee   @:Person`)]),n(`
`),i(`span`,{class:`line`},[i(`span`,null,`}`)])])],-1)]]),_:1})])),[[w]]),x[2]||=i(`div`,{class:`pp-box pp-text`,style:{left:`49.1%`,top:`89.8%`,width:`22.4%`,height:`9%`,"font-size":`22px`,background:`#E7E6E6`,border:`1.5px solid #000000`}},[i(`p`,null,[n(`Try it: `),i(`a`,{href:`https://rdfshape.weso.es/link/16481321054`,target:`_blank`},`RDFShape`)])],-1)])]),_:1},16)}}};export{x as default};