import fs from"node:fs";const[DIV,VAL,REF,NAM,NA,NUM,CIRC]=["#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"].map(s=>"\x01"+s);const ty=t=>v=>typeof v===t,isN=ty("number"),isS=ty("string"),isB=ty("boolean");const iE=v=>isS(v)&&v[0]==="\x01";const th=v=>{if(iE(v))throw v;return v};const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
function tn(v){if(iE(v)||isN(v))return v;if(isB(v))return v?1:0;if(v===null)return 0;const m=NR.exec(v);return m?(m[2]==="%"?+m[1]/100:+m[1]):VAL}
function tt(v){if(iE(v)||isS(v))return v;if(v===null)return"";if(isB(v))return v?"TRUE":"FALSE";return `${+v.toPrecision(15)}`}
function tb(v){if(iE(v)||isB(v))return v;if(v===null)return false;if(isN(v))return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??VAL}const cr=s=>[s.charCodeAt()-64,+s.slice(1)]
function cmp(a,b){const bl=x=>isN(x)?0:isS(x)?"":false;if(a===null)a=bl(b);if(b===null)b=bl(a);const rk=v=>isN(v)?0:isS(v)?1:2,ra=rk(a),rb=rk(b);if(ra!==rb)return ra-rb;if(isS(a)){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function pf(s,R){
const P=s.match(/(\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?|[A-Za-z_][\w.]*|<[>=]|>=|\S)/g);let p=0
const io=(...o)=>o.includes(P[p])
const lv=(dn,o)=>()=>{let l=dn();while(io(...o))l=["b",P[p++],l,dn()];return l}
const sn=()=>{if(io("-","+"))return["u",P[p++],sn()];return pm()}
const pm=()=>{
const w=P[p++]
if(w[0]==='"')return["l",w.slice(1,-1).replaceAll('""','"')]
if(/^\d/.test(w))return["l",+w]
if(/^\$?[A-Z]\$?\d/.test(w)){
const pt=w.replaceAll("$","").split(":"),a=cr(pt[0]),b=!pt[1]?a:cr(pt[1]),g=["g",mn(a[0],b[0]),mn(a[1],b[1]),mx(a[0],b[0]),mx(a[1],b[1])]
for(let r=g[2];r<=g[4];r++)for(let c=g[1];c<=g[3];c++)R.push(c*1000+r)
return g
}
if(w==="("){const e=cL();return p++,e}
const W=w.toUpperCase()
if(W==="TRUE"||W==="FALSE")return["l",W==="TRUE"]
if(io("(")){p++;const A=[];while(!io(")")){A.push(cL());if(io(","))p++}p++;return["c",W,A]}
return["x"]
}
const cL=lv(lv(lv(lv(lv(()=>{let x=sn();while(io("%")){p++;x=["u","%",x]}return x},["^"]),["*","/"]),["+","-"]),["&"]),["=","<>","<",">","<=",">="])
return cL()
}
let C,mo,ci
function cv(k){const e=C[k];if(!e)return null;if(e.ast===null)return e.v;if(ci[k])return CIRC;if(k in mo)return mo[k];let v;try{v=en(e.ast)}catch(e){v=e}if(v===null)v=0;mo[k]=v;return v}
function cs(n){const[,c1,r1,c2,r2]=n,o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push(cv(c*1000+r));return o}
function lk(L,v,Y){let f=-1;for(let i=0;i<L.length;i++){const c=L[i];if(c===null||iE(c)||typeof c!==typeof v)continue;const d=cmp(c,v);if(Y===0&&d===0)return i;if(Y===1){if(d>0)break;f=i}else if(Y===-1){if(d<0)break;f=i}}return f}
const M=Math,f=M.floor,mn=M.min,mx=M.max,CO={"=":c=>c===0,"<>":c=>c!==0,"<":c=>c<0,">":c=>c>0,"<=":c=>c<=0,">=":c=>c>=0}
function en(n){switch(n[0]){
case"l":return n[1]
case"x":return NAM
case"g":return n[1]===n[3]&&n[2]===n[4]?cv(n[1]*1000+n[2]):VAL
case"u":{if(n[1]==="+")return en(n[2]);const v=th(tn(en(n[2])));return n[1]==="%"?v/100:v===0?0:-v}
case"b":{const l=en(n[2]),r=en(n[3]),op=n[1];th(l);th(r);if(op==="&")return tt(l)+tt(r);if(op in CO)return CO[op](cmp(l,r));const a=th(tn(l)),b=th(tn(r));let v;if(op==="+")v=a+b;else if(op==="-")v=a-b;else if(op==="*")v=a*b;else if(op==="/"){if(b===0)return DIV;v=a/b}else{if(a===0&&b===0)return NUM;if(a===0&&b<0)return DIV;v=a**b;if(v!==v)return NUM}return v}
case"c":return fn(n[1],n[2])}}
function fn(N,A){const L=A.length,ev=i=>en(A[i]),gi=i=>M.trunc(th(tn(ev(i)))),a0=A[0],a1=A[1],vp=()=>{const v=th(ev(0));if(v===null)throw NA;if(a1[0]!=="g")throw VAL;return v},ea=(rf,vf)=>{for(const a of A){if(a[0]==="g")for(const v of cs(a))rf(v);else{let x;try{x=en(a)}catch(e){x=e}vf(x)}}};switch(N){
case"SUM":case"AVERAGE":case"MIN":case"MAX":{const ns=[];ea(v=>{th(v);if(isN(v))ns.push(v)},x=>ns.push(th(tn(x))));if(N[0]==="M")return ns.length?(N[1]==="I"?mn:mx)(...ns):0;let s=0;for(const n of ns)s+=n;return N[0]==="S"?s:ns.length?s/ns.length:DIV}
case"COUNT":{let n=0;ea(v=>{if(isN(v))n++},x=>{if(!iE(x)&&(!isS(x)||!iE(tn(x))))n++});return n}
case"IF":{if(L<2||L>3)return VAL;return th(tb(ev(0)))?ev(1):L===3?ev(2):false}
case"CONCAT":{let o="";ea(v=>{o+=th(tt(v))},x=>{o+=th(tt(x))});return o}
case"LEFT":case"RIGHT":case"LEN":{const t=th(tt(ev(0)));if(N[2]==="N")return t.length;if(L<1||L>2)return VAL;const n=L===2?gi(1):1;if(n<0)return VAL;return N[1]==="E"?t.slice(0,n):t.slice(mx(0,t.length-n))}
case"DATE":{if(L!==3)return VAL;const d=[0,1,2].map(gi),s=((y,m,d)=>{const o=y*12+m-1,yy=f(o/12),mm=o-yy*12+1,yr=mm<=2?yy-1:yy,era=f(yr/400),yoe=yr-era*400,mp=mm>2?mm-3:mm+9,doy=f((153*mp+2)/5);return era*146097+yoe*365+f(yoe/4)-f(yoe/100)+doy+d-693900})(d[0],d[1],d[2]);return s<61||s>2958465?NUM:s;}
case"YEAR":case"MONTH":case"DAY":{if(L!==1)return VAL;const s=f(th(tn(ev(0))));return s<61||s>2958465?NUM:((s)=>{const z=s+693899,era=f(z/146097),doe=z-era*146097,yoe=f((doe-f(doe/1460)+f(doe/36524)-f(doe/146096))/365),doy=doe-365*yoe-f(yoe/4)+f(yoe/100);const mp=f((5*doy+2)/153),d=doy-f((153*mp+2)/5)+1;const m=mp<10?mp+3:mp-9;return[yoe+era*400+(m<=2?1:0),m,d]})(s)["YMD".indexOf(N[0])]}
case"VLOOKUP":{if(L<3||L>4)return VAL;const v=vp(),[,c1,r1,c2,r2]=a1,col=gi(2);if(col<1||col>c2-c1+1)return col<1?VAL:REF;const i=lk(cs(["g",c1,r1,c1,r2]),v,L===4?th(tb(ev(3)))?1:0:1);return i<0?NA:cv((c1+col-1)*1000+r1+i)}
case"INDEX":{if(L<2||L>3)return VAL;if(a0[0]!=="g")return VAL;const[,c1,r1,c2,r2]=a0,w=c2-c1+1,h=r2-r1+1;const[row,col]=L===3?[gi(1),gi(2)]:h===1&&w>1?[1,gi(1)]:[gi(1),1];if(row<1||col<1)return VAL;if(row>h||col>w)return REF;return cv((c1+col-1)*1000+r1+row-1)}
case"MATCH":{if(L<2||L>3)return VAL;const v=vp(),t=L===3?gi(2):1;if(a1[3]-a1[1]>0&&a1[4]-a1[2]>0)return NA;const i=lk(cs(a1),v,M.sign(t));return i<0?NA:i+1}}return NAM}
const E=process.env,I=E.MAKEFUN_INPUT_DIR||"/input",O=E.MAKEFUN_OUTPUT_DIR||"/output";for(const id of fs.readdirSync(I).sort()){const T=fs.readFileSync(I+"/"+id+"/workbook.txt","utf8");C={};mo={};const F=[];for(const ln of T.split("\n")){if(!ln)continue;const[r,ct]=ln.split("\t");const[a,b]=cr(r),k=a*1000+b;if(ct[0]==="="){const R=[];C[k]={ast:pf(ct.slice(1),R),R,v:null};F.push([r,k])}else{const v=ct[0]==="'"?ct.slice(1):ct==="TRUE"||ct==="FALSE"?ct==="TRUE":/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;C[k]={ast:null,v}}}ci={};const ix={},lw={},on={},st=[];let q=0;const sg=v=>{ix[v]=lw[v]=q++;st.push(v);on[v]=1;const R=C[v].R;for(const w of R){if(C[w]?.ast==null)continue;if(!(w in ix)){sg(w);lw[v]=mn(lw[v],lw[w])}else if(on[w])lw[v]=mn(lw[v],ix[w])}if(lw[v]===ix[v]){const S=[];let w;do{w=st.pop();delete on[w];S.push(w)}while(w!==v);if(S.length>1||R.includes(v))for(const k of S)ci[k]=1}};for(const k in C)if(C[k].ast!==null&&!(k in ix))sg(+k);const out=F.map(([r,k])=>{const v=cv(k);return r+"\t"+(iE(v)?v.slice(1):isB(v)?v?"TRUE":"FALSE":isS(v)?JSON.stringify(v):v===0?"0":`${v}`)}).join("\n")+"\n";fs.mkdirSync(O+"/"+id,{recursive:true});fs.writeFileSync(O+"/"+id+"/values.txt",out)}