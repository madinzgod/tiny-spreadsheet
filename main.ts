import*as fs from'fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:D='/output'}=process.env
const Rg=/^-?\d+(\.\d+)?$/,TH=s=>{throw s},W=Math.trunc,EV='#VALUE!',EN='#NUM!',ER='#REF!',EA='#N/A',ED='#DIV/0!'
let S,M,CY,TS,p,DR
function n(v){if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return+v;let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);return Rg.test(s)?+s/(p?100:1):TH(EV)}
function T(v){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))}
function Q(v){if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return!!v;return{TRUE:1,FALSE:0}[v.toUpperCase()]??TH(EV)}
function O(a,b){const r=x=>'nsb'.indexOf((typeof x)[0]),Z0=[0,'',false];if(a===null||b===null){if(a===b)return 0;if(a===null)a=Z0[r(b)];else b=Z0[r(a)]}const s=r(a),t=r(b);if(s!=t)return s<t?-1:1;if(s==1){a=a.toLowerCase();b=b.toLowerCase()}else{a=+a;b=+b}return a<b?-1:+(a>b)}
const J=x=>x*0==0?x:TH(EN)
function B(o,a,b){const x=n(a),y=n(b);if(o=='/')return y?J(x/y):TH(ED);if(!x)y?y<0&&TH(ED):TH(EN);return J(x**y)}
function V(c,r){const k=r*32+c,x=S.get(k);if(!x)return null;if('v'in x)return x.v;if(CY.has(k))TH('#CIRC!');const m=M.get(k);if(m){if(m.e)TH(m.e);return m}let v;try{v=x.f(F);if(typeof v=='number'&&v*0!==0)TH(EN)}catch(e){M.set(k,{e});TH(e)}v=v??0;M.set(k,v);return v}
function H(c,r){try{return V(c,r)}catch{return null}}
function X(q,f,g=V){for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)f(g(c,r),1)}
function Y(a,f){for(const x of a)if(Array.isArray(x))X(x,f);else f(x(),0)}
function Z(a){const s=[];Y(a,(v,r)=>(r&&typeof v!='number')||s.push(r?v:n(v)));return s}
function K(q){const s=[];X([q[0],q[1],q[0],q[3]],v=>s.push(v),H);return s}
function LK(v,list,t){let f=-1;for(const[k,x]of list.entries()){if(x===null||typeof x!=typeof v)continue;const o=O(x,v);if(!t&&!o)return k;if(t&&t*o<=0)f=k;else if(t)break}return f}
function PT(s,k){s=n(s)|0;const d=new Date((s-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function LR(t,a,w){const s=T(t),m=a.length?W(n(a[0])):1;if(m<0)TH(EV);return w?m?s.slice(-m):'':s.slice(0,m)}
const TB=(q,c)=>c<1?TH(EV):c>q[2]-q[0]+1?TH(ER):0
const SM=s=>s.reduce((x,y)=>x+y,0),RD=f=>(...a)=>f(Z(a))
const F={
SUM:RD(s=>J(SM(s))),
AVERAGE:RD(s=>s.length?J(SM(s)/s.length):TH(ED)),
MIN:RD(s=>s.length?Math.min(...s):0),
MAX:RD(s=>s.length?Math.max(...s):0),
COUNT:(...a)=>{let k=0;for(const x of a)if(Array.isArray(x))X(x,v=>typeof v=='number'&&k++,H);else try{const v=x();if(typeof v=='string')n(v);v!==null&&k++}catch{}return k},
VLOOKUP:(...a)=>{const v=a[0](),q=a[1],c=W(n(a[2]()));TB(q,c);const k=LK(v,K(q),a[3]?Q(a[3]()):1);return k<0?TH(EA):V(q[0]+c-1,q[1]+k)},
INDEX:(...a)=>{const q=a[0],r=W(n(a[1]())),c=a[2]?W(n(a[2]())):1;r<1?TH(EV):r>q[3]-q[1]+1?TH(ER):TB(q,c);return V(q[0]+c-1,q[1]+r-1)},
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
function E(m,d){let l=U(),o,q,r;while((q=PS.indexOf(TS[p]))>=m){o=TS[p++];r=E(q+1);l=o=='&'?`(T(${l})+T(${r}))`:o=='/'||o=='^'?`B('${o}',${l},${r})`:/^[=<>]/.test(o)?`(O(${l},${r})${{'=':'==','<>':'!='}[o]??o}0)`:`(n(${l})${o}n(${r}))`}if(d)p++;return l}
function U(){const l=TS[p]=='-'?(p++,`(-n(${U()}))`):P();return TS[p]=='%'?(p++,`(n(${l})/100)`):l}
function P(){const t=TS[p++];if(Array.isArray(t))return t[0]==t[2]&&t[1]==t[3]?(DR.push(t),`V(${t[0]},${t[1]})`):'(TH(EV))';if(t=='(')return`(${E(0,1)})`;if(t[0]<'A')return t;if(TS[p]!='(')return t<'G'?'!1':'!0';p++;if(t=='IF')return`(Q(${E(0,1)})?${E(0,1)}:${E(0,1)})`;const a=[];if(TS[p]!=')')do{a.push(A(t))}while(TS[p]==','&&p++);p++;return t in F?`${t}(${a})`:'N()'}
function A(nm){const t=TS[p],g=EG[nm];if(Array.isArray(t)&&',)'.includes(TS[p+1])){p++;DR.push(t);return g&&t[0]==t[2]&&t[1]==t[3]?`V(${t[0]},${t[1]})`:`[${t}]`}return(g?'':'()=>')+E(0)}
const C=ct=>ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(Rg.test(ct)?+ct:ct)
const G=v=>v?.e??(typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):String(v))
for(const id of fs.readdirSync(I)){S=new Map();M=new Map();CY=new Set();const out=[],fk=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t'),c=rf.charCodeAt(0)-64,r=+rf.slice(1),k=r*32+c;if(ct[0]=='='){tk(ct.slice(1));S.set(k,{f:new Function('F','with(F)return '+E(0)),dr:DR});out.push([rf,c,r]);fk.push(k)}else S.set(k,{v:C(ct)})}
for(const k of fk){const sn=new Set(),go=x=>{for(const q of S.get(x).dr)for(const g of fk){const a=g&31,b=g>>5;if(a>=q[0]&&a<=q[2]&&b>=q[1]&&b<=q[3]){if(g===k)return 1;if(!sn.has(g)){sn.add(g);if(go(g))return 1}}}return 0};if(go(k))CY.add(k)}
let s='';for(const[rf,c,r]of out){let v;try{v=V(c,r)}catch(e){v={e}}s+=rf+'\t'+G(v)+'\n'}fs.mkdirSync(D+'/'+id,{recursive:true});fs.writeFileSync(D+'/'+id+'/values.txt',s)}
