import{readFileSync as a,readdirSync as b,mkdirSync as c,writeFileSync as d}from"fs";
const D0="#DIV/0!",VL="#VALUE!",RF="#REF!",NM="#NAME?",NA="#N/A",NU="#NUM!";
const F=x=>{throw{e:x}},eE=v=>v&&v.e!==undefined,eR=v=>Array.isArray(v);
const NP=/^(?:\d+\.?\d*|\.\d+)/;
const NS=v=>{const t=v.trim(),p=t.endsWith("%"),u=p?t.slice(0,-1):t;let n;if(u==""||(n=+u)!=n)F(VL);return p?n/100:n};
const N=v=>typeof v=="number"?v:typeof v=="boolean"?v?1:0:v==null?0:eR(v)||typeof v!="string"?F(VL):NS(v);
const T=v=>typeof v=="string"?v:v===null?"":typeof v=="boolean"?v?"TRUE":"FALSE":eR(v)?F(VL):typeof v=="number"?""+ +v.toPrecision(15):F(VL);
const B=v=>typeof v=="boolean"?v:typeof v=="number"?v!==0:v==null?false:eR(v)||typeof v!="string"?F(VL):v=="TRUE"?true:v=="FALSE"?false:F(VL);
const I=v=>N(v)|0;
const B0=-2209161600000;
const Rk=v=>v===null?null:typeof v=="number"?0:typeof v=="string"?1:2;
function Cp(l,r){
if(eR(l)||eR(r))F(VL);
if(l===null)l=r===null?0:Rk(r)==0?0:Rk(r)==1?"":false;
if(r===null)r=Rk(l)==0?0:Rk(l)==1?"":false;
const x=Rk(l),y=Rk(r);
if(x!=y)return x<y?-1:1;
if(x==0)return l<r?-1:l>r?1:0;
if(x==1){const p=l.toLowerCase(),q=r.toLowerCase();return p<q?-1:p>q?1:0}
return(l?1:0)-(r?1:0)}
function runBook(text){
const J={},H=[];let RR;
const L=ct=>ct[0]=="'"?ct.slice(1):ct==="TRUE"?true:ct==="FALSE"?false:ct===""?null:+ct==+ct?+ct:ct;
for(let line of text.split("\n")){
const t=line.indexOf("\t");
const c=line.charCodeAt(0)-65,r=+line.slice(1,t),k=r*26+c,ct=line.slice(t+1);
if(ct[0]=="="){J[k]={t:P(ct.slice(1)),g:RR};H.push([c,r,k])}
else J[k]={v:L(ct)}}
const X={};
for(const[,,k]of H){const seen={},st=J[k].g.slice();
while(st.length){const u=st.pop();
if(u===k){X[k]=1;break}
if(seen[u]||!J[u]||!("t"in J[u]))continue;
seen[u]=1;
for(const w of J[u].g)st.push(w)}}
function P(f){
let s=f,i=0;RR=[];
const R=()=>{const m=/^\$?([A-Z])\$?(\d+)/.exec(s.slice(i));if(!m)return 0;i+=m[0].length;return[(m[1].charCodeAt(0)&31)-1,+m[2]]};
const A=()=>{
const ch=s[i];
if(ch=='"'){const m=/^"([^"]*)"/.exec(s.slice(i));if(m){i+=m[0].length;return[()=>m[1],0]}}
if(ch=="("){i++;const e=E(1);if(s[i]==")")i++;return e}
if(ch=="$"||ch>="A"&&ch<="Z"){
const g=R();
if(g){const a=g[0],b=g[1];
if(s[i]==":"){i++;const h=R();
if(h){const c1=Math.min(a,h[0]),r1=Math.min(b,h[1]),c2=Math.max(a,h[0]),r2=Math.max(b,h[1]);
for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)RR.push(r*26+c);
return[()=>[],[r1,c1,r2,c2]]}}
RR.push(b*26+a);
return[()=>gv(a,b),[b,a,b,a]]}
const m=/^[A-Z]+/.exec(s.slice(i));
if(m){i+=m[0].length;const u=m[0];
if(u=="TRUE"||u=="FALSE")return[()=>u=="TRUE",0];
if(s[i]=="("){i++;const ar=[];
while(s[i]!=")"){ar.push(E(1));if(s[i]==",")i++}
if(s[i]==")")i++;return[()=>ec(u,ar),0]}}}
const m=NP.exec(s.slice(i));
if(m){i+=m[0].length;return[()=>+m[0],0]}
return[()=>F(NM),0]};
const Y=()=>{let g=0;for(;;){if(s[i]=="-"){i++;g^=1}else if(s[i]=="+"){i++}else break}let l=A();if(g){const u=l;l=[()=>-N(u[0]())||0,0]}for(;;){if(s[i]!="%")break;i++;const u=l;l=[()=>N(u[0]())/100,0]}return l};
const E=p=>{let l=p>4?Y():E(p+1);
for(;;){
const t=s.slice(i,i+2);
let o=t=="<="||t==">="||t=="<>"?t:s[i];
const q=!o?0:"=<>".includes(o[0])?1:o=="&"?2:o=="+"||o=="-"?3:o=="*"||o=="/"?4:o=="^"?5:0;
if(q!=p)break;
i+=o.length;
const r=p>4?Y():E(p+1),a=l;
l=[()=>{if(o=="&")return T(a[0]())+T(r[0]());
if(o=="="||o=="<>"||o=="<"||o=="<="||o==">"||o==">="){const c=Cp(a[0](),r[0]());return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o=="<="?c<=0:o==">"?c>0:c>=0}
const x=N(a[0]()),b=N(r[0]());
let y;
if(o=="+")y=x+b;
else if(o=="-")y=x-b;
else if(o=="*")y=x*b;
else if(o=="/"){if(b==0)F(D0);y=x/b}
else{if(x==0&&b==0)F(NU);if(x==0&&b<0)F(D0);y=x**b;if(y!=y)F(NU)}
if(!isFinite(y))F(NU);
return y||0},0]}
return l};
return E(1)[0]}
function gv(c,r){
const k=r*26+c,rec=J[k];
if(!rec)return null;
if("v"in rec){if(eE(rec.v))throw rec.v;return rec.v}
let v;
try{v=X[k]?{e:"#CIRC!"}:rec.t()}catch(e){v=e}
J[k]={v};
if(eE(v))throw v;
return v}
function lc(g,k){
const[r1,c1,r2,c2]=g,o=[];
for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++){
try{o.push(gv(c,r))}catch(e){if(k)o.push(null);else throw e}}
return o}
function vs(v,g,ty){
const l=lc(g,1),r=Rk(v);
let b=-1;
for(let i=0,x;i<l.length;i++){x=l[i];
if(eR(x)||Rk(x)!=r)continue;
const q=Cp(x,v);
if(ty==0){if(q==0)return i}else if(ty==1?q<=0:q>=0)b=i;else break}
if(b<0)F(NA);
return b}
function ec(nm,ar){
const A=(l,h)=>{if(ar.length<l||ar.length>h)F(VL)};
if(nm=="SUM"||nm=="AVERAGE"||nm=="MIN"||nm=="MAX"){
A(1,99);
const mode=nm=="SUM"?0:nm=="AVERAGE"?1:nm=="MIN"?2:3;
let s=0,n=0,mn=Infinity,mx=-Infinity;
const u=t=>{s+=t;n++;mn=t<mn?t:mn;mx=t>mx?t:mx};
for(const a of ar){
if(a[1]){for(const v of lc(a[1]))if(typeof v=="number")u(v)}
else u(N(a[0]()))}
if(mode<2&&!isFinite(s))F(NU);
return mode==0?s:mode==1?(!n?F(D0):s/n):mode==2?(n?mn:0):n?mx:0}
if(nm=="COUNT"){
A(1,99);
let t=0;
for(const a of ar){
if(a[1]){for(const v of lc(a[1],1))if(typeof v=="number")t++}
else{try{const v=a[0]();
if(typeof v=="number"||typeof v=="boolean")t++;
else if(typeof v=="string"){N(v);t++}}catch(e){}}}
return t}
if(nm=="CONCAT"){
A(1,99);
let s="";
for(const a of ar){
if(a[1]){for(const v of lc(a[1]))s+=T(v)}
else s+=T(a[0]())}
return s}
if(nm=="IF"){
A(2,3);
if(B(ar[0][0]()))return ar[1][0]();
return ar.length==3?ar[2][0]():false}
if(nm=="VLOOKUP"||nm=="MATCH"){
if(nm=="VLOOKUP")A(3,4);else A(2,3);
const v=ar[0][0]();if(eR(v))F(VL);if(v===null)F(NA);
const[r1,c1,r2,c2]=ar[1][1]||F(VL);
if(nm=="VLOOKUP"){
const col=I(ar[2][0]()),ap=ar.length==4?B(ar[3][0]()):true;
if(col<1)F(VL);
if(col>c2-c1+1)F(RF);
const ix=vs(v,[r1,c1,r2,c1],ap?1:0);
return gv(c1+col-1,r1+ix)}
const ty=ar.length==3?Math.sign(I(ar[2][0]())):1;
if(r2>r1&&c2>c1)F(NA);
return vs(v,[r1,c1,r2,c2],ty)+1}
if(nm=="INDEX"){
A(2,3);
const[r1,c1,r2,c2]=ar[0][1]||F(VL),h=r2-r1+1,w=c2-c1+1;
const k=I(ar[1][0]());
let row,col;
if(ar.length==3){row=k;col=I(ar[2][0]())}
else if(h==1&&w>1){row=1;col=k}
else{row=k;col=1}
if(row<1||col<1)F(VL);
if(row>h||col>w)F(RF);
return gv(c1+col-1,r1+row-1)}
if(nm=="LEFT"||nm=="RIGHT"||nm=="LEN"){
if(nm=="LEN"){A(1,1);return T(ar[0][0]()).length}
A(1,2);
const s=T(ar[0][0]());
let n=1;
if(ar.length==2)n=I(ar[1][0]());
if(n<0)F(VL);
if(nm=="LEFT")return s.slice(0,n);
if(n==0)return"";
return n>=s.length?s:s.slice(s.length-n)}
if(nm=="DATE"||nm=="YEAR"||nm=="MONTH"||nm=="DAY"){
if(nm=="DATE"){
A(3,3);
const y=I(ar[0][0]()),m=I(ar[1][0]()),dd=I(ar[2][0]());
if(y<1900||y>9999)F(NU);
const u=(Date.UTC(y,m-1,dd)-B0)/864e5,s=u-(u<61?1:0);
if(s<61||s>2958465)F(NU);
return s}
A(1,1);
const f=N(ar[0][0]())|0;
if(f<61||f>2958465)F(NU);
const t=new Date(B0+f*864e5);
return nm=="YEAR"?t.getUTCFullYear():nm=="MONTH"?t.getUTCMonth()+1:t.getUTCDate()}
F(NM)}
let o="";
for(const[c,r,k]of H){
let v;
try{v=gv(c,r)}catch(e){v=e}
o+=String.fromCharCode(65+c)+r+"\t"+(v===null?"0":typeof v=="number"?""+v:typeof v=="string"?JSON.stringify(v):typeof v=="boolean"?v?"TRUE":"FALSE":eE(v)?v.e:VL)+"\n"}
return o}
const{MAKEFUN_INPUT_DIR:ip="/input",MAKEFUN_OUTPUT_DIR:op="/output"}=process.env;
for(const id of b(ip)){
c(op+"/"+id,{recursive:true});
d(op+"/"+id+"/values.txt",runBook(a(ip+"/"+id+"/workbook.txt")+""))}
