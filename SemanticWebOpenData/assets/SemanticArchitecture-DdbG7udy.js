import{t as e}from"./DragDiagram-CJsh5MNt.js";import{D as t,I as n,Z as r,k as i}from"./modules/shiki-CNKmsLeP.js";import{Lt as a}from"./index-CxopHjwr.js";var o=n({__name:`SemanticArchitecture`,props:{focus:{default:()=>[]},h:{default:24}},setup(n){let{$slidev:o,$nav:s,$clicksContext:c,$clicks:l,$page:u,$renderContext:d,$frontmatter:f}=a(),p=n,m=[[`sources`,88,0,172,`data`,`Web pages,
spreadsheets,
databases…`,`Páginas Web,
hojas de cálculo,
bases de datos…`],[`files`,88,1,172,`data`,`RDF files`,`Ficheros RDF`],[`converters`,287,0,146,`step`,`Converters
and scrapers`,`Conversores
y scrapers`],[`parsers`,287,1,146,`step`,`Parsers and
serializers`,`Parsers y
serializadores`],[`virtual`,477,0,154,`data`,`Virtual RDF
(on the fly)`,`RDF virtual
(al vuelo)`],[`store`,477,1,154,`data`,`RDF
triplestore
(materialized)`,`Almacén
RDF
(materializado)`],[`sparql`,652,.5,108,`interface`,`SPARQL
endpoint`,`Endpoint
SPARQL`],[`app`,812,0,124,`step`,`Application`,`Aplicación`],[`agent`,812,1,124,`agent`,`AI agent`,`Agente
de IA`],[`user`,947,.5,100,`human`,`User`,`Usuario`]],h=[[`sources`,`converters`,!1],[`converters`,`virtual`,!1],[`converters`,`store`,!1],[`files`,`parsers`,!0],[`parsers`,`store`,!0],[`virtual`,`sparql`,!1],[`store`,`sparql`,!0],[`sparql`,`app`,!0],[`sparql`,`agent`,!0],[`app`,`user`,!0],[`agent`,`user`,!0]],g=t(()=>p.h*10),_=t(()=>m.map(([e,t,n,r,i,a,o])=>({id:e,x:t,y:g.value*(.25+n/2),w:r,kind:i,en:a,es:o,focus:p.focus.includes(e),faded:p.focus.length>0&&!p.focus.includes(e)}))),v=t(()=>h.map(([e,t,n])=>({from:e,to:t,both:n,dashed:e===`virtual`||t===`virtual`,faded:p.focus.length>0&&!p.focus.includes(e)&&!p.focus.includes(t)})));return(t,n)=>{let a=e;return r(),i(a,{width:1e3,height:g.value,nodes:_.value,links:v.value},null,8,[`height`,`nodes`,`links`])}}});export{o as t};