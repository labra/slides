import{t as e}from"./slidev/CodeBlockWrapper-y2o1PmZq.js";import{t}from"./T-CMkIlkOj.js";import{A as n,D as r,E as i,Et as a,F as o,Ot as s,Q as c,ct as l,j as u,k as d,q as f,st as p}from"./modules/shiki-Db6VXldY.js";import{t as m}from"./slidev/default-CQdctddU.js";import{dt as h,ut as g}from"./index-CBtgYhAn.js";var _={class:`pp`},v={class:`pp-box pp-text pp-fit`,style:{left:`4.1%`,top:`20.7%`,width:`90%`,height:`11.2%`,"font-size":`25.7px`,"--pp-spc":`9.2px`,"line-height":`1.1`,"white-space":`nowrap`}},y={class:`pp-box pp-code pp-fit`,style:{left:`15.2%`,top:`27.6%`,width:`27.1%`,height:`72.4%`,"font-size":`12.2px`,background:`#FFFFFF`,border:`1.5px solid #44546A`}},b={__name:`rdf_validation.md__slidev_346`,setup(b){let{$slidev:x,$nav:S,$clicksContext:C,$clicks:w,$page:T,$renderContext:E,$frontmatter:D}=h();return C.setup(),(h,b)=>{let x=t,S=e,C=c(`fit`);return f(),r(m,s(o(a(g)(a(D),345))),{default:p(()=>[i(`h1`,null,[u(x,{en:`Schemas with cycles`,es:`Esquemas con ciclos`})]),i(`div`,_,[b[1]||=i(`img`,{src:`/slides/02/images/shex-books-uml.png`,class:`pp-box pp-img`,style:{left:`67%`,top:`18.2%`,width:`27.1%`,height:`79.4%`}},null,-1),i(`div`,v,[u(x,{en:`Cyclic (recursive) schemas are allowed`,es:`Se permiten esquemas cíclicos (recursivos)`})]),l((f(),d(`div`,y,[u(S,{title:``,ranges:[]},{default:p(()=>[...b[0]||=[i(`pre`,{class:`shiki shiki-themes vitesse-dark vitesse-light slidev-code`,style:{"--shiki-dark":`#dbd7caee`,"--shiki-light":`#393a34`,"--shiki-dark-bg":`#121212`,"--shiki-light-bg":`#ffffff`}},[i(`code`,{class:`language-txt`},[i(`span`,{class:`line`},[i(`span`,null,`:Book {`)]),n(`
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
`),i(`span`,{class:`line`},[i(`span`,null,`}`)])])],-1)]]),_:1})])),[[C]]),b[2]||=i(`div`,{class:`pp-box pp-text`,style:{left:`49.1%`,top:`89.8%`,width:`22.4%`,height:`9%`,"font-size":`22px`,background:`#E7E6E6`,border:`1.5px solid #000000`}},[i(`p`,null,[n(`Try it: `),i(`a`,{href:`https://rdfshape.weso.es/link/16481321054`,target:`_blank`},`RDFShape`)])],-1)])]),_:1},16)}}};export{b as default};