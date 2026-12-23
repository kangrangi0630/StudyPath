/**
 * 손글씨를 받는 작은 페이지 (canvas). Apple Pencil·S펜·손가락을 pointer 이벤트로 받는다. 네트워크를 쓰지 않는다.
 *
 * 앱 → 페이지: load(획들), tool({eraser,color,finger}), undo, redo, clear, picture(획들)
 * 페이지 → 앱: {t:'ready'} {t:'add',stroke} {t:'set',strokes} {t:'state',undo,redo} {t:'pen'} {t:'png',data}
 *
 * - 펜이 닿으면 그때부터 손가락은 종이를 미는 데만 쓴다 (손바닥이 글씨를 남기지 않게). 앱에서 다시 켤 수 있다.
 * - 두 손가락은 언제나 종이를 위아래로 민다.
 */
import type { Stroke } from './strokes';

export type InkTool = { eraser: boolean; color: number; finger: boolean };

export type InkMessage =
  | { t: 'ready' }
  | { t: 'add'; stroke: Stroke }
  | { t: 'set'; strokes: Stroke[] }
  | { t: 'state'; undo: boolean; redo: boolean }
  | { t: 'pen' }
  | { t: 'png'; data: string };

const call = (name: string, arg?: unknown) =>
  `window.ink&&window.ink.${name}(${arg === undefined ? '' : JSON.stringify(arg)});true;`;

export const inkScript = {
  load: (strokes: readonly Stroke[]) => call('load', strokes),
  tool: (tool: InkTool) => call('tool', tool),
  undo: () => call('undo'),
  redo: () => call('redo'),
  clear: () => call('clear'),
  /** 획만 잘라 흰 바탕 PNG로 돌려받는다 (AI가 읽을 그림) */
  picture: (strokes: readonly Stroke[]) => call('picture', strokes),
};

/** AI에 보내는 그림의 긴 변 (px). 이보다 크면 서버에서 줄어들 뿐이다 */
const PICTURE_MAX = 1568;

const page = (dark: boolean) => `<!doctype html><html><head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>html,body{margin:0;height:100%;overflow:hidden;background:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
canvas{display:block;width:100vw;height:100vh;touch-action:none}</style></head><body><canvas id="c"></canvas><script>
(function(){
var c=document.getElementById('c'),g=c.getContext('2d'),W=0,H=0,off=0,PAPER=4;
var COLORS=${JSON.stringify(dark ? ['#F5F5F5', '#93A5FF', '#FF8A9B'] : ['#0F172A', '#3B4FE0', '#E11D48'])};
var LIGHT=['#0F172A','#3B4FE0','#E11D48'],LINE='${dark ? '#23262E' : '#E9ECF3'}';
var S=[],U=[],R=[],T={eraser:false,color:0,finger:true};
var cur=null,curId=null,pan=null,touches={},penAt=0,before=null;
function post(m){if(window.ReactNativeWebView)window.ReactNativeWebView.postMessage(JSON.stringify(m));}
function state(){post({t:'state',undo:U.length>0,redo:R.length>0});}
function width(f){return 1.4+2.2*f;}
function seg(x,p,i){
  var a=i-3,b=i-6;
  x.lineWidth=width((p[i+2]+p[Math.max(a,0)+2])/2);x.beginPath();
  if(i===0){x.arc(p[0],p[1],x.lineWidth/2,0,7);x.fill();return;}
  if(b<0){x.moveTo(p[a],p[a+1]);x.lineTo((p[a]+p[i])/2,(p[a+1]+p[i+1])/2);}
  else{x.moveTo((p[b]+p[a])/2,(p[b+1]+p[a+1])/2);x.quadraticCurveTo(p[a],p[a+1],(p[a]+p[i])/2,(p[a+1]+p[i+1])/2);}
  x.stroke();}
function pen(x,color){x.lineCap='round';x.lineJoin='round';x.strokeStyle=color;x.fillStyle=color;}
function draw(x,s,colors){pen(x,colors[s.c]||colors[0]);for(var i=0;i<s.p.length;i+=3)seg(x,s.p,i);
  var n=s.p.length;if(n>=6){x.beginPath();x.moveTo((s.p[n-6]+s.p[n-3])/2,(s.p[n-5]+s.p[n-2])/2);x.lineTo(s.p[n-3],s.p[n-2]);x.stroke();}}
function base(){var r=window.devicePixelRatio||1;g.setTransform(r,0,0,r,0,0);}
function paint(){
  base();g.clearRect(0,0,W,H);
  g.strokeStyle=LINE;g.lineWidth=1;g.beginPath();
  for(var y=36-(off%36);y<H;y+=36){g.moveTo(0,Math.round(y)+.5);g.lineTo(W,Math.round(y)+.5);}
  g.stroke();
  g.save();g.translate(0,-off);
  for(var i=0;i<S.length;i++)draw(g,S[i],COLORS);
  if(cur)draw(g,cur,COLORS);
  g.restore();
  if(off>0||U.length){var h=H/PAPER;g.fillStyle='rgba(120,130,150,.35)';g.fillRect(W-4,(H-h)*off/Math.max(1,H*(PAPER-1)),3,h);}
}
var queued=false;function ask(){if(!queued){queued=true;requestAnimationFrame(function(){queued=false;paint();});}}
function size(){var r=window.devicePixelRatio||1;W=window.innerWidth;H=window.innerHeight;c.width=W*r;c.height=H*r;slide(0);}
function slide(d){off=Math.max(0,Math.min(H*(PAPER-1),off+d));ask();}
function rd(v){return Math.round(v*10)/10;}
function point(e){
  var f=e.pointerType==='pen'?Math.max(.08,Math.min(1,e.pressure||.5)):.45;
  return [rd(e.clientX),rd(e.clientY+off),Math.round(f*100)/100];}
function add(e){
  var p=point(e),n=cur.p.length;
  if(n){var dx=p[0]-cur.p[n-3],dy=p[1]-cur.p[n-2];if(dx*dx+dy*dy<.8)return;}
  cur.p.push(p[0],p[1],p[2]);
  base();g.save();g.translate(0,-off);pen(g,COLORS[cur.c]||COLORS[0]);seg(g,cur.p,cur.p.length-3);g.restore();}
function near(s,x,y){
  for(var i=0;i<s.p.length;i+=3){
    var ax=s.p[i],ay=s.p[i+1],j=i+3<s.p.length?i+3:i,bx=s.p[j]-ax,by=s.p[j+1]-ay;
    var l=bx*bx+by*by,k=l?Math.max(0,Math.min(1,((x-ax)*bx+(y-ay)*by)/l)):0;
    var dx=x-ax-k*bx,dy=y-ay-k*by;if(dx*dx+dy*dy<121)return true;}
  return false;}
function erase(e){
  var x=e.clientX,y=e.clientY+off,left=S.filter(function(s){return !near(s,x,y);});
  if(left.length!==S.length){S=left;ask();}}
function change(prev){U.push(prev);if(U.length>60)U.shift();R=[];}
function count(){return Object.keys(touches).length;}
function drop(){cur=null;curId=null;if(before){S=before;before=null;}ask();}
function down(e){
  e.preventDefault();
  var isPen=e.pointerType==='pen',touch=e.pointerType==='touch';
  if(isPen){if(T.finger){T.finger=false;post({t:'pen'});}pan=null;penAt=Date.now();
    if(curId!==null&&curId!==e.pointerId)drop();}
  if(touch){
    touches[e.pointerId]=e.clientY;
    if(penAt&&(Date.now()-penAt<400||(curId!==null&&!T.finger)))return;
    if(count()>1||!T.finger){if(curId!==null&&T.finger)drop();if(curId===null)pan={id:e.pointerId,y:e.clientY};return;}
  }
  if(curId!==null)return;
  curId=e.pointerId;try{c.setPointerCapture(e.pointerId);}catch(_){}
  if(T.eraser||(isPen&&e.buttons===32)){before=S;erase(e);}
  else{cur={c:T.color,p:[]};add(e);}}
function move(e){
  if(e.pointerType==='pen')penAt=Date.now();
  if(pan&&e.pointerId===pan.id){slide(pan.y-e.clientY);pan.y=e.clientY;return;}
  if(e.pointerId!==curId)return;
  e.preventDefault();
  if(before){erase(e);return;}
  var list=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!list.length)list=[e];
  for(var i=0;i<list.length;i++)add(list[i]);}
function up(e){
  delete touches[e.pointerId];
  if(pan&&e.pointerId===pan.id)pan=null;
  if(e.pointerId!==curId)return;
  if(e.type==='pointercancel'){drop();return;}
  curId=null;
  if(before){var was=before;before=null;if(was!==S){change(was);post({t:'set',strokes:S});state();}return;}
  if(cur&&cur.p.length){var s=cur;change(S);S=S.concat([s]);cur=null;post({t:'add',stroke:s});state();}
  cur=null;ask();}
c.addEventListener('pointerdown',down);c.addEventListener('pointermove',move);
c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
// iPadOS: 글자 확대경·스크롤이 끼어들지 않게
['touchstart','touchmove','touchend'].forEach(function(n){c.addEventListener(n,function(e){e.preventDefault();},{passive:false});});
function step(from,to){if(!from.length||curId!==null)return;to.push(S);S=from.pop();post({t:'set',strokes:S});state();ask();}
window.ink={
  load:function(s){S=s;U=[];R=[];state();ask();},
  tool:function(t){T=t;},
  undo:function(){step(U,R);},
  redo:function(){step(R,U);},
  clear:function(){if(!S.length)return;change(S);S=[];post({t:'set',strokes:S});state();off=0;ask();},
  picture:function(s){
    var l=1e9,t=1e9,r=-1e9,b=-1e9,i,j;
    for(i=0;i<s.length;i++)for(j=0;j<s[i].p.length;j+=3){var x=s[i].p[j],y=s[i].p[j+1];l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
    if(r<l)return;
    var pad=20,w=r-l+2*pad,h=b-t+2*pad,k=Math.min(2,${PICTURE_MAX}/Math.max(w,h));
    var o=document.createElement('canvas');o.width=Math.max(1,Math.round(w*k));o.height=Math.max(1,Math.round(h*k));
    var q=o.getContext('2d');q.fillStyle='#fff';q.fillRect(0,0,o.width,o.height);q.scale(k,k);q.translate(pad-l,pad-t);
    for(i=0;i<s.length;i++)draw(q,s[i],LIGHT);
    post({t:'png',data:o.toDataURL('image/png').split(',')[1]});}
};
window.addEventListener('resize',size);size();post({t:'ready'});
})();
</script></body></html>`;

export const INK_PAGE = { light: page(false), dark: page(true) };
