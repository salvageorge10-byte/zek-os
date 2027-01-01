// EXTRA=150 node grabar.js jazz-burgers 8330 : filma demos/<slug> cuadro por cuadro y deja videos/<slug>.mp4 (EXTRA: píxeles de más al bajar a la carta)
const {chromium}=require('playwright');const fs=require('fs'),http=require('http'),path=require('path'),{spawn}=require('child_process');
require('fs').mkdirSync(__dirname+'/videos',{recursive:true});
const [slug,port]=process.argv.slice(2),R=path.join(__dirname,'../demos',slug),S=__dirname,FPS=+(process.env.FPS||60),DT=1000/FPS,MAX=+(process.env.MAX||99);
const mime={html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml',webp:'image/webp',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(R,q.url==='/'?'index.html':q.url.split('?')[0]);if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':mime[f.split('.').pop()]||'text/plain'});fs.createReadStream(f).pipe(r)}).listen(+port);
(async()=>{
const b=await chromium.launch(),c=await b.newContext({viewport:{width:405,height:720},deviceScaleFactor:1080/405,isMobile:true,hasTouch:true}),p=await c.newPage();
await p.clock.install({time:new Date('2027-01-01T21:00:00')});
await p.goto(`http://127.0.0.1:${port}/`,{waitUntil:'load'});
await p.evaluate(async()=>{await document.fonts.ready;document.querySelectorAll('img').forEach(i=>i.loading='eager');await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
  for(const q of NEGOCIO.protagonistas){const a=NEGOCIO.carta.find(x=>x.id===q.id).foto.archivo;for(const t of['-1180','-680']){const i=new Image();i.src='fotos/'+a+t+'.webp';await i.decode().catch(()=>{})}for(const s of q.sueltos){const i=new Image();i.src='fotos/'+s.i;await i.decode().catch(()=>{})}}
  const d=document.createElement('div');d.id='dedo';d.style.cssText='position:fixed;left:0;top:0;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.62);box-shadow:0 0 0 2px rgba(0,0,0,.28),0 4px 14px rgba(0,0,0,.35);z-index:2147483647;pointer-events:none;opacity:0';document.body.append(d);
  const M=new Map();window.__paso=dt=>{for(const a of document.getAnimations()){if(a.timeline!==document.timeline)continue;const e=a.effect.getComputedTiming().endTime;let t=M.get(a);if(t===undefined){if(a.playState==='finished')continue;a.pause();t=0}else t+=dt;M.set(a,t);if(t>=e){a.finish();M.delete(a)}else a.currentTime=t}}});
await p.clock.runFor(1500);await p.evaluate(()=>__paso(0));for(let i=0;i<40;i++)await p.evaluate(()=>__paso(50));
// guion: toques y bajadas, en segundos
const info=await p.evaluate(()=>{const y=e=>e.getBoundingClientRect().top+scrollY,q=s=>document.querySelector(s),pe=q('.pedida'),pb=y(pe)+pe.offsetHeight,lo=q('#local');
  return{n:NEGOCIO.protagonistas.length,carta:Math.max(y(q('#carta .papel'))-82,y(q('.mas'))+q('.mas').offsetHeight-690),pedida:Math.max(y(q('#pedidas')),pb-710),local:Math.max(y(lo),Math.min(y(lo)+lo.offsetHeight-720,y(lo)+lo.offsetHeight*.4)),donde:y(q('#donde'))}});
const T=[],Y=[[0,0]];let t=.75;const toque=(s,sel)=>T.push({s,sel}),baja=(y,d,q)=>{Y.push([t,Y.at(-1)[1]]);t+=d;Y.push([t,y]);t+=q};
if(info.n>1){toque(t,'.mini[data-i="1"]');t+=1.4;toque(t,info.n>2?'.mini[data-i="2"]':'.mini[data-i="0"]');t+=1.35}else{t=.9;toque(t,'[data-sumar-actual]');t+=.8}
baja(info.carta+(+process.env.EXTRA||0),.75,.35);if(info.n>1){toque(t,'.mas');t+=.55}else t+=.25;
baja(info.pedida,.7,.4);baja(info.local,.65,.4);baja(info.donde,.65,.5);toque(t,'.tope__pedido');const pide=t+.75;t+=2.15;
const fin=Math.min(t,MAX),N=Math.round(fin*FPS),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const yEn=s=>{for(let i=1;i<Y.length;i++)if(s<Y[i][0]){const[a,A]=Y[i-1],[z,B]=Y[i];return A+(B-A)*ease((s-a)/(z-a||1))}return Y.at(-1)[1]};
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-vf','scale=1080:1920:in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-preset','slow','-threads','2','-crf','21','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart',`${S}/videos/${slug}.mp4`],{stdio:['pipe','inherit','inherit']});
const cdp=await c.newCDPSession(p);let hechos=0;const t0=Date.now();
for(let f=0;f<N;f++){const s=f/FPS;
  await p.clock.runFor(Math.round((f+1)*DT)-Math.round(f*DT));
  const ya=T.filter(x=>x.s<=s).length>hechos?T[hechos++].sel:null,cerca=T.find(x=>s>x.s-.38&&s<x.s+.3);
  await p.evaluate(({dt,y,ya,cerca,s,k2})=>{const D=document.getElementById('pedido');if(k2>0&&D.open)D.scrollTop=(D.scrollHeight-D.clientHeight)*k2;scrollTo({top:y,behavior:'instant'});
    const d=document.getElementById('dedo');if(cerca){const vis=window.__sel===cerca.s?window.__xy:(()=>{const e=[...document.querySelectorAll(cerca.sel)].find(x=>{const r=x.getBoundingClientRect();return r.top>40&&r.bottom<720})||document.querySelector(cerca.sel),r=e.getBoundingClientRect();window.__sel=cerca.s;window.__el=e;return window.__xy=[r.left+r.width/2,r.top+r.height/2]})();
      const k=s-cerca.s,o=k<0?Math.min(1,(k+.38)/.16):Math.max(0,1-k/.3),z=k<-.1?1.25:k<.06?.8:1+k;d.style.opacity=o;d.style.transform=`translate(${vis[0]}px,${vis[1]}px) scale(${z})`}else d.style.opacity=0;
    if(ya)(window.__el?.matches(ya)?window.__el:document.querySelector(ya)).click();__paso(dt)},{dt:DT,y:yEn(s),ya,cerca,s,k2:ease(Math.min(1,Math.max(0,(s-pide)/.6)))});
  const {data}=await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:94,optimizeForSpeed:true});
  if(!ff.stdin.write(Buffer.from(data,'base64')))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();srv.close();
console.log(slug,fin.toFixed(1)+'s',N+' cuadros',((Date.now()-t0)/1000).toFixed(0)+'s',(fs.statSync(`${S}/videos/${slug}.mp4`).size/1e6).toFixed(1)+'MB')})().catch(e=>{console.error(slug,e);process.exit(1)});
