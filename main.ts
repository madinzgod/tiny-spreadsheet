import fs from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const E=e=>({e:e}),Q=v=>v?.e,K=x=>isFinite(x)?x:U,_T='TRUE',_F='FALSE';
const[V0,D0,R0,N0,U,A0,C0]=['#VALUE!','#DIV/0!','#REF!','#N/A','#NUM!','#NAME?','#CIRC!'].map(E);
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function G(s){
const t=[];let m;R.lastIndex=0;
while(m=R.exec(s))t.push(m);
let i=0;
const o=v=>t[i]?.[5]===v;
const n=(x,p)=>()=>{let a=x();while(p.includes(t[i]?.[5]))a=['b',t[i++][5],a,x()];return a;};
const f=()=>{
const e=t[i++];
if(e[1]||e[2])return['l',e[1]?+e[1]:e[2].slice(1,-1).replaceAll('""','"')];
if(e[3]){const p=e[3].replaceAll('$','').split(':').map(x=>[x.charCodeAt(0)-64,+x.slice(1)]),a=p[0],b=p[1]||a,c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]),ky=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)ky.push(r*32+c);return[p.length>1?'g':'r',c1,r1,c2,r2,ky];}
if(e[4]){const w=e[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')'))a.push(k()),o(',')&&i++;i++;return['f',w,a];}return['l',w===_T?true:w===_F?false:A0];}
const x=k();return i++,x;
};
const u=()=>(o('-')||o('+'))?['n',t[i++][5],u()]:f();
const q=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;};
const z=n(q,'^'),y=n(z,'*/'),x=n(y,'+-'),w=n(x,'&'),k=n(w,'= <> < > <= >='.split(' '));
return k();
}
function W(t){
const m={},o=[];
for(const l of t.split('\n'))if(l){
const[r,v]=l.split('\t'),k=+r.slice(1)*32+r.charCodeAt(0)-64,x={};
if(v[0]==='='){x.a=G(v.slice(1));o.push([r,k]);}
else x.v=v[0]==="'"?v.slice(1):v===_T||v===_F?v===_T:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
m[k]=x;
}
const g=k=>{
const x=m[k];
if(!x)return null;
if(!x.a)return x.v;
if(x.i)return C0;
if(x.v===undefined){x.i=1;x.v=ev(x.a);x.i=0;if(x.v===null)x.v=0;}
return x.v;
};
const NR=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const A=v=>{
if(typeof v!=='string')return typeof v==='number'?v:Q(v)?v:+v;
const e=NR.exec(v);
return e?e[4]?e[1]/100:+e[1]:V0;
};
const T=v=>{
if(typeof v!=='number')return typeof v==='string'?v:v===null?'':Q(v)?v:v?_T:_F;
return''+(+v.toPrecision(15));
};
const B=v=>{
if(typeof v!=='string')return typeof v==='boolean'?v:Q(v)?v:!!v;
const u=v.toUpperCase();
return u===_T?true:u===_F?false:V0;
};
const k=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ck=(v,w)=>[k(v===null?w:v),v===null?k(w)===1?'':0:typeof v==='string'?v.toLowerCase():typeof v==='boolean'?v?1:0:v];
const r=(a,b)=>{const x=ck(a,b),y=ck(b,a);return x[0]-y[0]||(x[1]<y[1]?-1:x[1]>y[1]?1:0);};
const q=n=>n[0]==='r'||n[0]==='g'?n:null;
const u=n=>n[5].map(g);
const w=(a,f)=>{
const o=[];
for(const n of a){
const p=q(n);
if(p){for(const v of u(p))if(Q(v))return v;else typeof v==='number'&&o.push(v);}
else{const v=A(ev(n));if(Q(v))return v;o.push(v);}
}
return f?f(o):o;
};
const l=(v,x,t)=>{
let f=-1;
for(let j=0;j<x.length;j++){
const y=x[j];
if(y===null||Q(y)||k(y)!==k(v))continue;
const o=r(y,v);
if(!t){if(!o)return j;continue;}
if(t>0?o<=0:o>=0)f=j;
else break;
}
return f;
};
const H=v=>Q(v)?v:Math.trunc(v);
const Y=a=>H(A(ev(a)));
const C=(f,l,h)=>(a,b)=>a.length>=l&&a.length<=h?f(a,b):V0;
const J=C((a,left)=>{
const x=T(ev(a[0]));if(Q(x))return x;
const n=a[1]?Y(a[1]):1;if(Q(n))return n;
if(n<0)return V0;
return left?x.slice(0,n):n===0?'':x.slice(-n);
},1,2);
const P=C((a,j)=>{
let n=A(ev(a[0]));if(Q(n))return n;
n-=n%1;
if(!(n>=61&&n<=2958465))return U;
const d=new Date((n-25569)*864e5).toISOString();
return+d.slice(j?j===1?5:8:0,j?j===1?7:10:4);
},1,1);
const F={
SUM:a=>w(a,x=>K(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>w(a,x=>x.length?K(x.reduce((s,v)=>s+v,0)/x.length):D0),
MIN:a=>w(a,x=>x.length?x.reduce((s,v)=>v<s?v:s):0),
MAX:a=>w(a,x=>x.length?x.reduce((s,v)=>v>s?v:s):0),
COUNT:a=>{
let n=0;
for(const x of a){
const p=q(x);
if(p)for(const v of u(p))typeof v==='number'&&n++;
else{const v=ev(x);n+=(typeof v==='number')+(typeof v==='boolean')+(typeof v==='string'&&!Q(A(v)));}
}
return n;
},
IF:C(a=>{
const c=B(ev(a[0]));if(Q(c))return c;
return c?ev(a[1]):a[2]?ev(a[2]):false;
},2,3),
VLOOKUP:C(a=>{
const v=ev(a[0]);if(Q(v))return v;if(v===null)return N0;
const p=q(a[1]);if(!p)return V0;
const c=Y(a[2]);if(Q(c))return c;
const e=a[3]?B(ev(a[3])):true;if(Q(e))return e;
if(c<1||c>p[3]-p[1]+1)return c<1?V0:R0;
const j=l(v,p[5].filter((_,k)=>!(k%(p[3]-p[1]+1))).map(g),e);
if(j<0)return N0;
return g((p[2]+j)*32+p[1]+c-1);
},3,4),
INDEX:C(a=>{
const p=q(a[0]);if(!p)return V0;
let r=Y(a[1]),c=a[2]?Y(a[2]):1;
if(Q(r)||Q(c))return Q(r)?r:c;
if(!a[2]&&p[2]===p[4]&&p[3]>p[1]){c=r;r=1;}
if(r<1||c<1)return V0;
if(r>p[4]-p[2]+1||c>p[3]-p[1]+1)return R0;
return g((p[2]+r-1)*32+p[1]+c-1);
},2,3),
MATCH:C(a=>{
const v=ev(a[0]);if(Q(v))return v;if(v===null)return N0;
const p=q(a[1]);if(!p)return V0;
let e=a[2]?Y(a[2]):1;
if(Q(e))return e;
e=Math.sign(e);
if(p[2]!==p[4]&&p[1]!==p[3])return N0;
const j=l(v,u(p),e);
return j<0?N0:j+1;
},2,3),
CONCAT:a=>{
let s='';
for(const x of a){
const p=q(x),v=p?u(p):[ev(x)];
for(const y of v){const z=T(y);if(Q(z))return z;s+=z;}
}
return s;
},
LEFT:a=>J(a,true),
RIGHT:a=>J(a,false),
LEN:C(a=>{
const x=T(ev(a[0]));return Q(x)?x:x.length;
},1,1),
DATE:C(a=>{
const p=a.map(Y);
for(const v of p)if(Q(v))return v;
const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;
return s>=61&&s<=2958465?s:U;
},3,3),
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2),
};
const bn=(op,a,b)=>{
if(op==='&'){const s=T(a),e=T(b);return Q(s)?s:Q(e)?e:s+e;}
if('+-*/^'.includes(op)){
const x=A(a),y=A(b);if(Q(x))return x;if(Q(y))return y;
if(op==='^'){if(!x&&!y)return U;if(!x&&y<0)return D0;const p=x**y;return p!==p?U:K(p);}
return{'+':K(x+y),'-':K(x-y),'*':K(x*y),'/':y===0?D0:K(x/y)}[op];
}
if(Q(a))return a;if(Q(b))return b;
const o=r(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
};
function ev(n){
const k=n[0];
if(k==='l')return n[1];
if(k==='r')return g(n[5][0]);
if(k==='g')return V0;
if(k==='n'){
const v=ev(n[2]);
if(n[1]==='+')return v;
const x=A(v);
return Q(x)?x:-x||0;
}
if(k==='p'){const x=A(ev(n[1]));return Q(x)?x:x/100;}
if(k==='f'){const f=F[n[1]];return f?f(n[2]):A0;}
return bn(n[1],ev(n[2]),ev(n[3]));
}
const fm=v=>Q(v)?v.e:typeof v=='boolean'?v?_T:_F:typeof v=='string'?JSON.stringify(v):''+(v??0);
return o.map(x=>x[0]+'\t'+fm(g(x[1]))+'\n').join('');
}
for(const i of fs.readdirSync(I)){const o=O+'/'+i;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',W(fs.readFileSync(I+'/'+i+'/workbook.txt')+''));}
