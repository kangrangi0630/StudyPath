/**
 * 그래프를 그리는 작은 페이지 (canvas). 좌표축·곡선·점을 그리고 손가락 움직임만 맡는다.
 * 곡선의 값은 앱(src/domain/graph)이 계산해 넘긴다. 네트워크를 쓰지 않는다.
 *
 * 앱 → 페이지: scene(그릴 것), look(어디를 볼지)
 * 페이지 → 앱: {t:'ready'} {t:'move',camera} {t:'settle',camera} {t:'tap',x,y}
 */
import type { Camera } from './camera';

export type Scene = {
  dark: boolean;
  curves: {
    no: number;
    color: string;
    paths: number[][];
    dashed: boolean;
    toward?: 'up' | 'down' | 'left' | 'right';
    cells?: number[];
  }[];
  dots: { x: number; y: number; color: string; strong: boolean }[];
  mark: { x: number; y: number; label: string; color: string } | null;
};

const round = (v: number) => Number(v.toPrecision(7));

export const sceneScript = (scene: Scene) =>
  `window.scene&&window.scene(${JSON.stringify(scene, (_k, v) => (typeof v === 'number' ? round(v) : v))});true;`;
export const lookScript = (camera: Camera) =>
  `window.look&&window.look(${JSON.stringify(camera)});true;`;

export const GRAPH_PAGE = `<!doctype html><html><head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>html,body{margin:0;height:100%;overflow:hidden;background:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
canvas{display:block;width:100vw;height:100vh;touch-action:none}</style></head><body><canvas id="c"></canvas><script>
(function(){
var c=document.getElementById('c'),g=c.getContext('2d'),W=0,H=0;
var cam=null,S={dark:false,curves:[],dots:[],mark:null},queued=false,sent=0;
function post(m){if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify(m));}
function px(x){return W/2+(x-cam.cx)/cam.ux;}
function py(y){return H/2-(y-cam.cy)/cam.uy;}
function mx(p){return cam.cx+(p-W/2)*cam.ux;}
function my(p){return cam.cy-(p-H/2)*cam.uy;}
function ask(){if(!queued){queued=true;requestAnimationFrame(function(){queued=false;paint();});}}
function size(){var r=window.devicePixelRatio||1;W=window.innerWidth;H=window.innerHeight;c.width=W*r;c.height=H*r;g.setTransform(r,0,0,r,0,0);ask();}
function nice(u,gap){var raw=u*gap,p=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/p;return (m<=1?1:m<=2?2:m<=5?5:10)*p;}
function num(v,step){
  if(Math.abs(v)<step*1e-6)return '0';
  var a=Math.abs(v),s;
  if(a>=1e6||a<1e-4){var e=Math.floor(Math.log10(a)+1e-9);s=Number((a/Math.pow(10,e)).toFixed(3))+'×10^'+String(e).replace('-','−');}
  else s=String(Number(a.toFixed(Math.max(0,Math.min(8,1-Math.floor(Math.log10(step)))))));
  return (v<0?'−':'')+s;}
function grid(words){
  var sx=nice(cam.ux,64),sy=nice(cam.uy,52),i,p,v;
  var soft=S.dark?'#262a33':'#E9ECF3',axis=S.dark?'#8A93A6':'#64748B',text=S.dark?'#A8B0C0':'#64748B',bg=S.dark?'#0B0D12':'#FFFFFF';
  var ax=px(0),ay=py(0);
  if(!words){
  g.lineWidth=1;g.strokeStyle=soft;g.beginPath();
  for(i=Math.ceil(mx(0)/sx);i*sx<=mx(W);i++){p=Math.round(px(i*sx))+.5;g.moveTo(p,0);g.lineTo(p,H);}
  for(i=Math.ceil(my(H)/sy);i*sy<=my(0);i++){p=Math.round(py(i*sy))+.5;g.moveTo(0,p);g.lineTo(W,p);}
  g.stroke();
  g.strokeStyle=axis;g.lineWidth=1.5;g.beginPath();
  if(ax>=0&&ax<=W){g.moveTo(ax,0);g.lineTo(ax,H);}
  if(ay>=0&&ay<=H){g.moveTo(0,ay);g.lineTo(W,ay);}
  g.stroke();
  return;}
  g.font='500 11px -apple-system,Roboto,sans-serif';g.lineJoin='round';
  function label(s,x,y){g.strokeStyle=bg;g.lineWidth=4;g.strokeText(s,x,y);g.fillStyle=text;g.fillText(s,x,y);}
  g.textAlign='center';g.textBaseline='top';
  var ly=Math.min(H-16,Math.max(3,ay+5));
  for(i=Math.ceil(mx(0)/sx);i*sx<=mx(W);i++){v=i*sx;p=px(v);if(i!==0&&p>14&&p<W-14)label(num(v,sx),p,ly);}
  g.textBaseline='middle';
  var left=ax<34;g.textAlign=left?'left':'right';
  var lx=left?Math.max(4,ax+5):Math.min(W-4,ax-5);
  for(i=Math.ceil(my(H)/sy);i*sy<=my(0);i++){v=i*sy;p=py(v);if(i!==0&&p>10&&p<H-10)label(num(v,sy),lx,p);}
}
function trace(a){for(var i=0;i<a.length;i+=2){var x=px(a[i]),y=Math.max(-1e5,Math.min(1e5,py(a[i+1])));x=Math.max(-1e5,Math.min(1e5,x));if(i)g.lineTo(x,y);else g.moveTo(x,y);}}
function shade(k){
  g.globalAlpha=S.dark?.22:.14;g.fillStyle=k.color;
  if(k.cells){for(var i=0;i<k.cells.length;i+=4){var x=px(k.cells[i]),y=py(k.cells[i+1]+k.cells[i+3]);g.fillRect(x,y,k.cells[i+2]/cam.ux+.3,k.cells[i+3]/cam.uy+.3);}}
  else if(k.toward){k.paths.forEach(function(a){
    var n=a.length,t=k.toward,far=t==='up'||t==='left'?-10:(t==='down'?H+10:W+10);
    g.beginPath();trace(a);
    if(t==='up'||t==='down'){g.lineTo(px(a[n-2]),far);g.lineTo(px(a[0]),far);}
    else{g.lineTo(far,py(a[n-1]));g.lineTo(far,py(a[1]));}
    g.closePath();g.fill();});}
  g.globalAlpha=1;}
function badge(k){
  var best=null,d,i;
  k.paths.forEach(function(a){for(i=0;i<a.length;i+=2){var x=px(a[i]),y=py(a[i+1]);
    if(x<16||x>W-16||y<16||y>H-16)continue;
    d=Math.abs(x-W*(.88-.05*(k.no%3)))+Math.abs(y-H/2)*.15;if(!best||d<best.d)best={d:d,x:x,y:y};}});
  if(!best)return;
  g.beginPath();g.arc(best.x,best.y,9,0,7);g.fillStyle=k.color;g.fill();
  g.font='700 11px -apple-system,Roboto,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(String(k.no),best.x,best.y+.5);}
function paint(){
  if(!cam||!W)return;
  g.clearRect(0,0,W,H);
  S.curves.forEach(shade);grid(false);
  g.lineJoin='round';g.lineCap='round';
  S.curves.forEach(function(k){g.strokeStyle=k.color;g.lineWidth=2.75;g.setLineDash(k.dashed?[7,7]:[]);g.beginPath();k.paths.forEach(trace);g.stroke();g.setLineDash([]);});
  grid(true);
  S.curves.forEach(badge);
  S.dots.forEach(function(p){g.beginPath();g.arc(px(p.x),py(p.y),p.strong?5.5:4,0,7);g.fillStyle=S.dark?'#0B0D12':'#fff';g.fill();g.lineWidth=2.5;g.strokeStyle=p.color;g.stroke();});
  if(S.mark){var x=px(S.mark.x),y=py(S.mark.y);
    if(x>=-20&&x<=W+20&&y>=-20&&y<=H+20){
    g.beginPath();g.arc(x,y,7,0,7);g.fillStyle=S.mark.color;g.fill();g.lineWidth=2.5;g.strokeStyle='#fff';g.stroke();
    g.font='700 14px -apple-system,Roboto,sans-serif';var w=g.measureText(S.mark.label).width+20,h=30;
    var bx=Math.max(4,Math.min(W-w-4,x-w/2)),by=y-h-14<4?y+14:y-h-14;
    g.beginPath();if(g.roundRect)g.roundRect(bx,by,w,h,10);else g.rect(bx,by,w,h);g.fillStyle=S.dark?'#F8FAFC':'#0F172A';g.fill();
    g.fillStyle=S.dark?'#0F172A':'#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(S.mark.label,bx+w/2,by+h/2+.5);}}
}
window.scene=function(s){S=s;ask();};
window.look=function(k){if(!touching){cam=k;ask();}};
var touching=false,last=null,start=null;
function spot(e){var t=e.touches,n=t.length;if(!n)return null;
  if(n===1)return{n:1,x:t[0].clientX,y:t[0].clientY,d:0};
  return{n:2,x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2,d:Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY)};}
function scaleAt(x,y,f){var ax=mx(x),ay=my(y);
  if(cam.ux/f<1e-7||cam.uy/f<1e-7||cam.ux/f>1e7||cam.uy/f>1e7)return;
  cam={cx:0,cy:0,ux:cam.ux/f,uy:cam.uy/f};cam.cx=ax-(x-W/2)*cam.ux;cam.cy=ay+(y-H/2)*cam.uy;}
function tell(){var n=Date.now();if(n-sent>60){sent=n;post({t:'move',camera:cam});}}
c.addEventListener('touchstart',function(e){e.preventDefault();touching=true;last=spot(e);if(e.touches.length===1)start={x:last.x,y:last.y,at:Date.now(),moved:false};else if(start)start.moved=true;},{passive:false});
c.addEventListener('touchmove',function(e){e.preventDefault();if(!cam)return;var s=spot(e);
  if(last&&s.n===last.n){
    if(start&&!start.moved&&Math.hypot(s.x-start.x,s.y-start.y)<8&&s.n===1)return;
    if(start)start.moved=true;
    cam={cx:cam.cx-(s.x-last.x)*cam.ux,cy:cam.cy+(s.y-last.y)*cam.uy,ux:cam.ux,uy:cam.uy};
    if(s.n===2&&last.d>0&&s.d>0)scaleAt(s.x,s.y,s.d/last.d);
    ask();tell();}
  last=s;},{passive:false});
function done(e){e.preventDefault();if(e.touches.length){last=spot(e);return;}
  touching=false;last=null;if(!cam)return;
  if(start&&!start.moved){if(Date.now()-start.at<600)post({t:'tap',x:mx(start.x),y:my(start.y)});}
  else post({t:'settle',camera:cam});start=null;}
c.addEventListener('touchend',done,{passive:false});c.addEventListener('touchcancel',done,{passive:false});
c.addEventListener('wheel',function(e){e.preventDefault();if(!cam)return;
  if(e.ctrlKey)scaleAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.01));
  else cam={cx:cam.cx+e.deltaX*cam.ux,cy:cam.cy-e.deltaY*cam.uy,ux:cam.ux,uy:cam.uy};
  ask();clearTimeout(done.w);done.w=setTimeout(function(){post({t:'settle',camera:cam});},120);tell();},{passive:false});
window.addEventListener('resize',size);size();post({t:'ready'});
})();
</script></body></html>`;
