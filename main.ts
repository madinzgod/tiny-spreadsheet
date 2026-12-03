import*as fs from'fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:D='/output'}=process.env
const Rg=/^-?\d+(\.\d+)?$/,TH=s=>{throw s},W=Math.trunc,EV='#VALUE!',EN='#NUM!',ER='#REF!',EA='#N/A',ED='#DIV/0!'
let S,M,IP,TS,p,DR
function n(v){if(typeof v!='string')return+v;let s=v.trim(),p=s.endsWith('%');return Rg.test(s=p?s.slice(0,-1):s)?+s/(p?100:1):TH(EV)}
function T(v){return typeof v=='string'?v:v===null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15))}
function Q(v){return typeof v=='string'?{TRUE:1,FALSE:0}[v.toUpperCase()]??TH(EV):!!v}
function O(a,b){const r=x=>'nsb'.indexOf((typeof x)[0]),Z0=[0,'',false];if(a===null||b===null){if(a===b)return 0;if(a===null)a=Z0[r(b)];else b=Z0[r(a)]}const s=r(a),t=r(b);if(s!=t)return s<t?-1:1;if(s==1){a=a.toLowerCase();b=b.toLowerCase()}else{a=+a;b=+b}return a<b?-1:+(a>b)}
const J=x=>x*0==0?x:TH(EN)
function B(o,a,b){const x=n(a),y=n(b);return o=='/'?y?J(x/y):TH(ED):x?J(x**y):y?y<0?TH(ED):0:TH(EN)}
function V(c,r){const k=r*32+c,x=S.get(k);if(!x)return null;if('v'in x)return x.v;const m=M.get(k);if(m)return m.e?TH(m.e):m;if(IP.has(k)||x.dr.some(([a,b,d,e])=>c>=a&&c<=d&&r>=b&&r<=e))TH('#CIRC!');IP.add(k);let v;try{v=x.f(F);if(typeof v=='number'&&v*0!==0)TH(EN)}catch(e){M.set(k,{e});TH(e)}finally{IP.delete(k)}v=v??0;M.set(k,v);return v}
function H(c,r){try{return V(c,r)}catch{return null}}
function X([a,b,c,d],f,g=V){for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)f(g(x,r),1)}
function Y(a,f){for(const x of a)if(Array.isArray(x))X(x,f);else f(x(),0)}
function Z(a){const s=[];Y(a,(v,r)=>(r&&typeof v!='number')||s.push(r?v:n(v)));return s}
function K(q){const s=[];X([q[0],q[1],q[0],q[3]],v=>s.push(v),H);return s}
function LK(v,list,t){let f=-1;for(const[k,x]of list.entries()){if(x===null||typeof x!=typeof v)continue;const o=O(x,v);if(!t){if(!o)return k}else if(t*o<=0)f=k;else break}return f}
function PT(s,k){const d=new Date((n(s)-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)}
function LR(t,a,w){const s=T(t),m=a.length?W(n(a[0])):1;if(m<0)TH(EV);return w?m?s.slice(-m):'':s.slice(0,m)}
const TB=(q,c,j=0)=>c<1?TH(EV):c>q[j+2]-q[j]+1?TH(ER):0
const SM=s=>s.reduce((x,y)=>x+y,0),RD=f=>(...a)=>f(Z(a)),MM=m=>RD(s=>s.length?Math[m](...s):0)
const F={
SUM:RD(s=>J(SM(s))),
AVERAGE:RD(s=>s.length?J(SM(s)/s.length):TH(ED)),
MIN:MM('min'),
MAX:MM('max'),
COUNT:(...a)=>{let k=0;for(const x of a)if(Array.isArray(x))X(x,v=>typeof v=='number'&&k++,H);else try{const v=x();typeof v=='string'&&n(v);v!==null&&k++}catch{}return k},
VLOOKUP:(...a)=>{const v=a[0](),q=a[1],c=W(n(a[2]()));TB(q,c);const k=LK(v,K(q),a[3]?Q(a[3]()):1);return k<0?TH(EA):V(q[0]+c-1,q[1]+k)},
INDEX:(...a)=>{const q=a[0],r=W(n(a[1]())),c=a[2]?W(n(a[2]())):1;TB(q,r,1);TB(q,c);return V(q[0]+c-1,q[1]+r-1)},
MATCH:(...a)=>{const v=a[0](),k=LK(v,K(a[1]),a[2]?Math.sign(W(n(a[2]()))):1);return k<0?TH(EA):k+1},
CONCAT:(...a)=>{let s='';Y(a,v=>s+=T(v));return s},
LEFT:(t,...a)=>LR(t,a,0),
RIGHT:(t,...a)=>LR(t,a,1),
LEN:t=>T(t).length,
DATE:(...a)=>{const[y,m,d]=a.map(x=>W(n(x)));if(y<1900)TH(EN);return Date.UTC(y,m-1,d)/864e5+25569},
YEAR:s=>PT(s,0),
MONTH:s=>PT(s,1),
DAY:s=>PT(s,2),
V,n,T,O,B,Q,TH,EV,N:()=>TH('#NAME?')}

const PS='=<><><=>=&+-*/^'
const EG={LEFT:1,RIGHT:1,LEN:1,DATE:1,YEAR:1,MONTH:1,DAY:1}
function rp(s){const b=s.match(/[A-Z]|\d+/g).map((x,i)=>i%2?+x:x.charCodeAt(0)-64);return b[2]?b:[...b,...b]}
function tk(s){p=0;DR=[];TS=s.match(/\d+\.?\d*|"[^"]*"|\$?[A-Z]\$?\d+(:\$?[A-Z]\$?\d+)?|[A-Z]+|<>|<=|>=|[-+*/^&=<>%(),]/g).map(x=>/\$|[A-Z]\d/.test(x)?rp(x):x)}
function E(m,d){let l=U(),o,q,r;while((q=PS.indexOf(TS[p]))>=m){o=TS[p++];r=E(q+1);l=o=='&'?`(T(${l})+T(${r}))`:o=='/'||o=='^'?`B('${o}',${l},${r})`:/^[=<>]/.test(o)?`(O(${l},${r})${o=='='?'==':o=='<>'?'!=':o}0)`:`(n(${l})${o}n(${r}))`}if(d)p++;return l}
function U(){const l=TS[p]=='-'?(p++,`(-n(${U()}))`):P();return TS[p]=='%'?(p++,`(n(${l})/100)`):l}
function P(){const t=TS[p++];if(Array.isArray(t))return t[0]==t[2]&t[1]==t[3]?(DR.push(t),`V(${t[0]},${t[1]})`):'(TH(EV))';if(t=='(')return`(${E(0,1)})`;if(t[0]<'A')return t;if(TS[p]!='(')return t<'G'?'!1':'!0';p++;if(t=='IF')return`(Q(${E(0,1)})?${E(0,1)}:${E(0,1)})`;const a=[];if(TS[p]!=')')do{a.push(A(t))}while(TS[p]==','&&p++);p++;return t in F?`${t}(${a})`:'N()'}
function A(nm){const t=TS[p],g=EG[nm];if(Array.isArray(t)&&',)'.includes(TS[p+1])){p++;DR.push(t);return g&t[0]==t[2]&t[1]==t[3]?`V(${t[0]},${t[1]})`:`[${t}]`}return(g?'':'()=>')+E(0)}
const C=ct=>ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(Rg.test(ct)?+ct:ct)
const G=v=>v?.e??(typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v))
for(const id of fs.readdirSync(I)){S=new Map();M=new Map();IP=new Set();const out=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),k=r*32+c;if(ct[0]=='='){tk(ct.slice(1));S.set(k,{f:new Function('F','with(F)return '+E(0)),dr:DR});out.push([rf,c,r])}else S.set(k,{v:C(ct)})}
let s='';for(const[rf,c,r]of out){let v;try{v=V(c,r)}catch(e){v={e}}s+=rf+'\t'+G(v)+'\n'}fs.mkdirSync(D+'/'+id,{recursive:true});fs.writeFileSync(D+'/'+id+'/values.txt',s)}
