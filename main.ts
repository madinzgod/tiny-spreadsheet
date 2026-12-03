import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';import{join}from'node:path';
const Z=e=>{throw e},Q=x=>isFinite(x)?x:Z('#NUM!'),N=v=>{
if(typeof v=='number')return v;if(v==null)return 0;if(typeof v=='boolean')return v?1:0;
let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1).trim();if(!/^\d+$/.test(s))Z('#VALUE!');return p?+s/100:+s},
T=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':v==0?'0':String(+v.toPrecision(15)),
O=v=>typeof v=='boolean'?v:v==null?false:typeof v=='number'?v!=0:v.toUpperCase()=='TRUE'?true:v.toUpperCase()=='FALSE'?false:Z('#VALUE!'),
M=(a,b)=>{
if(a==null||b==null){if(a==null&&b==null)return 0;if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}
const x=typeof a=='number'?0:typeof a=='string'?1:2,y=typeof b=='number'?0:typeof b=='string'?1:2;
if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}else{a=Number(a);b=Number(b)}return a<b?-1:a>b?1:0},
B=(op,fa,fb)=>{const a=fa();let b,be;try{b=fb()}catch(e){be=e}
if(op=='&'){const s=T(a);if(be)throw be;return s+T(b)}
if('=<>'.includes(op[0])){if(be)throw be;const o=M(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=N(a);if(be)throw be;const y=N(b);
if(op=='+')return Q(x+y);if(op=='-')return Q(x-y);if(op=='*')return Q(x*y);
if(op=='/')return y==0?Z('#DIV/0!'):Q(x/y);
if(x==0&&y==0)Z('#NUM!');if(x==0&&y<0)Z('#DIV/0!');const p=Math.pow(x,y);return isNaN(p)?Z('#NUM!'):Q(p)},
U=v=>{const x=N(v);return x==0?0:-x},P=v=>N(v)/100,
nm=(c,r)=>String.fromCharCode(64+c)+r,
G=s=>{const[a,b]=s.split(':'),f=t=>[t.charCodeAt(0)-64,+t.slice(1)],[c1,r1]=f(a);if(!b)return[c1,r1,c1,r1];const[c2,r2]=f(b);return[c1,r1,c2,r2]},
ER={},L=(g,st)=>{const o=[];for(let r=g[1];r<=g[3];r++)for(let c=g[0];c<=g[2];c++){if(st)o.push(v(nm(c,r)));else try{o.push(v(nm(c,r)))}catch{o.push(ER)}}return o},
H=(val,xs,t)=>{let f=-1;for(let k=0;k<xs.length;k++){const x=xs[k];if(x==null||x===ER||typeof x!=typeof val)continue;const o=M(x,val);
if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f},
S=a=>{const o=[];for(const t of a){const x=t();if(Array.isArray(x)){for(const w of L(x,1))if(typeof w=='number')o.push(w)}else o.push(N(x))}return o},
sm=a=>{const xs=S(a);let s=0;for(const x of xs)s+=x;return[s,xs.length]},
mm=(a,w)=>{const xs=S(a);let m=xs.length?xs[0]:0;for(const x of xs)if(w?x>m:x<m)m=x;return m},
sd=(a,l)=>{const t=T(a[0]()),n=a.length>1?Math.trunc(N(a[1]())):1;if(n<0)Z('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)},
pt=(a,k)=>{const n=Math.floor(N(a[0]()));if(n<61||n>2958465)Z('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},
FT={
SUM:a=>Q(sm(a)[0]),AVERAGE:a=>{const[s,n]=sm(a);if(!n)Z('#DIV/0!');return Q(s/n)},MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let n=0;for(const t of a){let x;try{x=t()}catch{continue}
if(Array.isArray(x)){for(const w of L(x,0))if(typeof w=='number')n++}
else if(typeof x=='number'||typeof x=='boolean')n++;else if(typeof x=='string')try{N(x);n++}catch{}}return n},
IF:a=>O(a[0]())?a[1]():a.length>2?a[2]():false,
VLOOKUP:a=>{const val=a[0]();if(val==null)Z('#N/A');const q=a[1]();if(!Array.isArray(q))Z('#VALUE!');
const col=Math.trunc(N(a[2]())),ap=a.length>3?O(a[3]()):true;
if(col<1)Z('#VALUE!');if(col>q[2]-q[0]+1)Z('#REF!');
const k=H(val,L([q[0],q[1],q[0],q[3]],0),ap?1:0);if(k<0)Z('#N/A');return v(nm(q[0]+col-1,q[1]+k))},
INDEX:a=>{const q=a[0]();if(!Array.isArray(q))Z('#VALUE!');
const row=Math.trunc(N(a[1]())),col=a.length>2?Math.trunc(N(a[2]())):1;
if(row<1||col<1)Z('#VALUE!');if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)Z('#REF!');return v(nm(q[0]+col-1,q[1]+row-1))},
MATCH:a=>{const val=a[0]();if(val==null)Z('#N/A');const q=a[1]();if(!Array.isArray(q))Z('#VALUE!');
const t=a.length>2?Math.sign(Math.trunc(N(a[2]()))):1,k=H(val,L(q,0),t);return k<0?Z('#N/A'):k+1},
CONCAT:a=>{let s='';for(const t of a){const x=t();if(Array.isArray(x))for(const w of L(x,1))s+=T(w);else s+=T(x)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>T(a[0]()).length,
DATE:a=>{const y=Math.trunc(N(a[0]())),m=Math.trunc(N(a[1]())),d=Math.trunc(N(a[2]()));
if(y<1900||y>9999)Z('#NUM!');const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)Z('#NUM!');return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
F=(n,a)=>{const f=FT[n];if(!f)Z('#NAME?');return f(a)},
RE=/\s*(\d+(?:\.\d+)?)|\s*("(?:[^"]|"")*")|\s*(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|\s*([A-Za-z_][A-Za-z0-9_.]*)|\s*(<>|<=|>=|[-+*/^&=<>%(),])/y;
let ts,ti;
const pm=()=>{const t=ts[ti++];if(t==null)return{s:'0'};const c=t[0];
if(c=='n')return{s:t.slice(1)};if(c=='s')return{s:t.slice(1)};
if(c=='r'){const r=t.slice(1);return{s:r.includes(':')?`Z('#VALUE!')`:`v('${r}')`,g:r}}
if(c=='w'){const w=t.slice(1);
if(ts[ti]=='('){ti++;const args=[];if(ts[ti]!=')'){args.push(ag(w,0));while(ts[ti]==','){ti++;args.push(ag(w,args.length))}}ti++;return{s:`F('${w}',[${args.join(',')}])`}}
if(w=='TRUE')return{s:'true'};if(w=='FALSE')return{s:'false'};return{s:`Z('#NAME?')`}}
if(t=='('){const e=ce();ti++;return e}return{s:'0'}},
RA={SUM:1,AVERAGE:1,MIN:1,MAX:1,COUNT:1,CONCAT:1},
ag=(w,i)=>{const r=ce();
if((w=='VLOOKUP'&&i==1)||(w=='INDEX'&&i==0)||(w=='MATCH'&&i==1))return r.g?`()=>G('${r.g}')`:`()=>null`;
return`()=>${RA[w]&&r.g?`G('${r.g}')`:r.s}`},
un=()=>ts[ti]=='-'?(ti++,{s:`U(${un().s})`}):pm(),
pc=()=>{let a=un();while(ts[ti]=='%'){ti++;a={s:`P(${a.s})`}}return a},
lv=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[ti])){const o=ts[ti++];a={s:`B('${o}',()=>${a.s},()=>${nx().s})`}}return a},
pw=lv(pc,['^']),ml=lv(pw,['*','/']),ad=lv(ml,['+','-']),ct=lv(ad,['&']),ce=lv(ct,['=','<>','<','>','<=','>=']),
em=src=>{ts=[];RE.lastIndex=0;
while(RE.lastIndex<src.length){const m=RE.exec(src);if(!m)break;
if(m[1])ts.push('n'+m[1]);else if(m[2])ts.push('s'+JSON.stringify(m[2].slice(1,-1).replaceAll('""','"')));
else if(m[3])ts.push('r'+m[3].replaceAll('$',''));else if(m[4])ts.push('w'+m[4].toUpperCase());else ts.push(m[5])}
ti=0;return ce().s};
let C,A,D,Y;const ta=new Map(),
rn=src=>{let f=ta.get(src);if(!f){f=new Function('v,G,F,B,U,P,Z','return '+em(src));ta.set(src,f)}return f(v,G,F,B,U,P,Z)},
K0=c=>c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c,
v=r=>{if(Y.has(r))throw'#CIRC!';const a=A.get(r);if(a){if(a.e)throw a.e;return a.v}
const c=C.get(r);if(c==null)return null;if(c[0]!='=')return K0(c);
if(D.has(r))throw'#CIRC!';D.add(r);
try{const x=rn(c.slice(1)),val=x==null?0:x;A.set(r,{v:val});return val}
catch(e){const code=typeof e=='string'?e:'#VALUE!';A.set(r,{e:code});throw code}finally{D.delete(r)}},
mk=()=>{Y=new Set();const dep=new Map(),RE2=/\$?[A-Z]\$?[1-9]\d{0,2}(:\$?[A-Z]\$?[1-9]\d{0,2})?/g;
for(const[r,c]of C)if(c[0]=='=')dep.set(r,[]);
for(const[r,c]of C){if(!dep.has(r))continue;const ds=new Set();
for(const m of c.matchAll(RE2)){const g=G(m[0].replaceAll('$',''));
for(let rr=g[1];rr<=g[3];rr++)for(let cc=g[0];cc<=g[2];cc++){const t=nm(cc,rr);if(dep.has(t))ds.add(t)}}
dep.set(r,[...ds])}
for(const r of dep.keys()){const seen=new Set(),stack=[...dep.get(r)];
while(stack.length){const x=stack.pop();if(x==r){Y.add(r);break}if(!seen.has(x)){seen.add(x);stack.push(...dep.get(x))}}}},
fm=x=>typeof x=='string'?JSON.stringify(x):typeof x=='boolean'?x?'TRUE':'FALSE':x==null?'0':String(x),
I=process.env.MAKEFUN_INPUT_DIR??'/input',W=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(const id of readdirSync(I).sort()){
const lines=readFileSync(join(I,id,'workbook.txt'),'utf8').split('\n');
C=new Map();A=new Map();D=new Set();const forms=[];
for(const l of lines){if(!l)continue;const t=l.indexOf('\t'),ref=l.slice(0,t);C.set(ref,l.slice(t+1));if(l[t+1]=='=')forms.push(ref)}
mk();let out='';
for(const r of forms){let s;try{s=fm(v(r))}catch(e){s=typeof e=='string'?e:'#VALUE!'}out+=r+'\t'+s+'\n'}
mkdirSync(join(W,id),{recursive:true});writeFileSync(join(W,id,'values.txt'),out)}
