// ÇEKİRDEK: kurallar, çizim ölçümleri, ön işleme ve model. Ekranla ilgili hiçbir şey içermez.
'use strict';
const EVRE=['Karalama','Şema öncesi','Şematik','Gerçeklik','Mantık'];
const PALET=[['Sarı','#F2C94C'],['Turuncu','#E8833A'],['Kırmızı','#D64545'],['Pembe','#E68AB8'],['Mor','#8E5CC4'],['Lacivert','#2E4A8B'],['Açık mavi','#5DADE2'],['Yeşil','#4CAF6A'],['Kahverengi','#8B5E3C'],['Gri','#9AA0A6'],['Siyah','#2B2B2B']];
const AYAR={esik:45,haftaN:4,haftaK:3,evreN:3,evreFark:2,dusus:25};
const beklenenEvre=d=>d<=1?1:d<=3?2:d<=6?3:4;
const ortal=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
// Birden çok çizimin evre olasılıkları ortalanır, en yüksek olan seçilir
function evreOrt(cz){const e=cz.filter(c=>c.evre);if(!e.length)return null;const t=[0,0,0,0,0];for(const c of e)c.evre.forEach((p,i)=>t[i]+=p/e.length);return t.indexOf(Math.max(...t))}
// Üç sinyal kuralı. cz: haftaya göre sıralı, duzey: sınıf düzeyi, kapali: {tur: kapanış haftası}
function sinyaller(cz,duzey,a,kapali={}){
  const r=[],yeni=t=>cz.filter(c=>c.hafta>(kapali[t]||0));
  const t=yeni('ton').filter(c=>c.ton!=null).slice(-a.haftaN);
  // Simülasyonla seçilen kural: son haftaN çizimin en az haftaK tanesi eşik altında
  const altN=t.filter(c=>c.ton<a.esik).length,gerek=a.haftaK??a.haftaN-1;
  if(t.length>=a.haftaN&&altN>=gerek)r.push({tur:'ton',ad:'Duygu tonu eğilimi',hafta:t.at(-1).hafta,ac:`Son ${t.length} çizimden ${altN} tanesi ${a.esik} puanın altında (ortalama ${Math.round(ortal(t.map(c=>c.ton)))})`});
  const e=yeni('evre').filter(c=>c.evre).slice(-a.evreN),b=beklenenEvre(duzey);
  if(e.length>=a.evreN){const g=evreOrt(e);if(b-g>=a.evreFark)r.push({tur:'evre',ad:'Gelişim evresi',hafta:e.at(-1).hafta,ac:`Son ${e.length} çizim ${EVRE[g]} evresine benziyor; sınıf düzeyinde beklenen ${EVRE[b]}`})}
  const n=yeni('ani'),s=n.at(-1),o=n.slice(0,-1).slice(-6);
  if(s&&o.length>=3&&s.ol){
    const ot=ortal(o.filter(c=>c.ton!=null).map(c=>c.ton)),or=ortal(o.map(c=>c.ol.renk)),od=ortal(o.map(c=>c.ol.dolu));
    const renkAz=s.ol.renk<=or*.6,doluAz=s.ol.dolu<=od*.6;
    if(s.ton!=null&&ot-s.ton>=a.dusus&&(renkAz||doluAz))r.push({tur:'ani',ad:'Ani değişim',hafta:s.hafta,ac:`Son çizim önceki ${o.length} çizimden belirgin farklı: ton ${Math.round(ot)} → ${Math.round(s.ton)}, ${[renkAz&&'renk',doluAz&&'doluluk'].filter(Boolean).join(' ve ')} azaldı`})}
  return r}
// Renk ve doluluk ölçümleri (model gerektirmez)
const PRGB=PALET.map(p=>[1,3,5].map(i=>parseInt(p[1].slice(i,i+2),16)));
function olcum(px){ // px: ImageData
  const d=px.data,n=d.length/4,h=new Uint32Array(256);for(let i=0;i<n;i++)h[(d[i*4]+d[i*4+1]+d[i*4+2])/3|0]++;
  let k=0,kagit=255;while(kagit>0&&(k+=h[kagit])<n*.25)kagit--;
  const say=new Array(11).fill(0);let b=0;
  for(let i=0;i<n;i++){const r=d[i*4],g=d[i*4+1],m=d[i*4+2],mx=Math.max(r,g,m),mn=Math.min(r,g,m);
    if((r+g+m)/3>kagit-38&&mx-mn<46)continue;b++;
    let en=1e9,j=0;for(let q=0;q<11;q++){const c=PRGB[q],dr=r-c[0],dg=g-c[1],db=m-c[2],rm=(r+c[0])/2,u=(2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db;if(u<en){en=u;j=q}}say[j]++}
  const pay=say.map(x=>b?+(x/b).toFixed(3):0);
  return{renk:pay.filter(x=>x>=.06).length,dolu:+(b/n*100).toFixed(1),koyu:Math.round((pay[8]+pay[9]+pay[10])*100),pay}}
// Eğitimdeki ön işlemenin aynısı: kenardan %2 kırp, 320x240'a küçült (Pillow BILINEAR)
function pilKucult(src,W,H,x0,y0,x1,y1,w,h){
  const kat=(a,b)=>{const o=a/b,s=Math.max(1,o),r=[];for(let i=0;i<b;i++){const c=(i+.5)*o,lo=Math.max(0,Math.trunc(c-s+.5)),hi=Math.min(a,Math.trunc(c+s+.5)),k=[];let t=0;for(let j=lo;j<hi;j++){const v=Math.max(0,1-Math.abs((j+.5-c)/s));k.push(v);t+=v}r.push([lo,k.map(v=>v/t)])}return r};
  const cw=x1-x0,ch=y1-y0,kx=kat(cw,w),ky=kat(ch,h),ar=new Uint8ClampedArray(w*ch*3),out=new Uint8ClampedArray(w*h*3);
  for(let y=0;y<ch;y++)for(let x=0;x<w;x++){const[lo,k]=kx[x];for(let c=0;c<3;c++){let t=0;for(let j=0;j<k.length;j++)t+=k[j]*src[((y+y0)*W+x0+lo+j)*4+c];ar[(y*w+x)*3+c]=t}}
  for(let y=0;y<h;y++){const[lo,k]=ky[y];for(let x=0;x<w;x++)for(let c=0;c<3;c++){let t=0;for(let j=0;j<k.length;j++)t+=k[j]*ar[((lo+j)*w+x)*3+c];out[(y*w+x)*3+c]=t}}
  return out}
function modelGirdisi(px){const W=px.width,H=px.height,p=pilKucult(px.data,W,H,Math.trunc(W*.02),Math.trunc(H*.02),Math.trunc(W*.98),Math.trunc(H*.98),320,240),N=76800,f=new Float32Array(N*3),o=[.485,.456,.406],s=[.229,.224,.225];
  for(let i=0;i<N;i++)for(let c=0;c<3;c++)f[c*N+i]=(p[i*3+c]/255-o[c])/s[c];return f}
const softmax=a=>{const m=Math.max(...a),e=[...a].map(x=>Math.exp(x-m)),t=e.reduce((x,y)=>x+y);return e.map(x=>x/t)};
// Kaggle paketini aç: "RPM1" + başlık uzunluğu + JSON başlık + parçalar
function paketAc(buf){const v=new DataView(buf);if(buf.byteLength<12||String.fromCharCode(...new Uint8Array(buf,0,4))!=='RPM1')throw Error('Bu dosya rehberlik modeli paketi değil. Kaggle çıktısındaki rehberlik_modeli.bin dosyasını seçin.');
  const n=v.getUint32(4,true),bas=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,8,n)));let o=8+n;const p={};for(const x of bas.parcalar){if(o+x.boyut>buf.byteLength)throw Error('Dosya eksik inmiş. Yeniden indirip deneyin.');p[x.ad]=new Uint8Array(buf.slice(o,o+x.boyut));o+=x.boyut}return{bas,p}}
// Android uygulamasında çalıştırıcı uygulamanın içinden, webde CDN'den gelir
const ORT=window.AndroidKopru?new URL('ort/',location.href).href:'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.20.1/dist/';
async function modelKur(buf){const{bas,p}=paketAc(buf);
  if(!window.ort)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=ORT+'ort.wasm.min.js';s.onload=ok;s.onerror=()=>no(Error('Model çalıştırıcısı indirilemedi. İnternet bağlantısını kontrol edin.'));document.head.append(s)});
  ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=ORT;ort.env.wasm.wasmBinary=p.wasm;
  const ac=x=>ort.InferenceSession.create(x,{executionProviders:['wasm']}),ton=await ac(p.ton),evre=await ac(p.evre);
  const kos=async(s,f)=>{const r=await s.run({[s.inputNames[0]]:new ort.Tensor('float32',f,[1,3,240,320])});return softmax(r[s.outputNames[0]].data)};
  return{bas,async calistir(px){const f=modelGirdisi(px),t=await kos(ton,f);let e=await kos(evre,f);if(e.length===4)e=[0,...e];return{ton:Math.round(t[0]*100),evre:e.map(x=>+x.toFixed(4)),ham:t}}}}
