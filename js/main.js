let keys={},ux=0,uy=0,sprint=false,finger=null,ox,oy
const by=id=>document.getElementById(id),joyPad=by('joy'),stick=joyPad.firstElementChild,useBtn=by('use')
function release(){keys={};ux=uy=0;sprint=false;finger=null;stick.style.transform=''}
function backToTitle(){
 release();closeCamera();hidden=false;mode='title';bell.pause();bell.currentTime=0
}
function pauseGame(){if(mode==='play'){closeCamera();release();mode='pause'}else if(mode==='pause')mode='play'}
function proceed(){
 if(!ready||mode==='shock'||mode==='play')return
 beginAudio()
 if(mode==='title')mode='select'
 else if(mode==='pause')mode='play'
 else if(mode==='win'){if(level===4)mode='title';else reset(level+1)}
 else reset(level)
}
by('sound').onclick=function(){mute=!mute;bell.muted=mute;this.textContent=mute?'音效 關':'音效 開';this.blur()}
by('pause').onclick=function(){pauseGame();this.blur()}
by('full').onclick=async function(){
 this.blur()
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{this.textContent='不支援全螢幕'}
}
window.onkeydown=a=>{
 let k=a.key.length===1?a.key.toLowerCase():a.key
 keys[k]=true
 if(a.repeat)return
 if(k==='Escape'){
 if(mode==='play'&&camera>=0)closeCamera()
 else if(['select','win','lost','timeout'].includes(mode))backToTitle()
 else pauseGame()
 }
 if(k==='Enter')proceed()
 if(mode==='select'&&/^[1-5]$/.test(k)){beginAudio();reset(+k-1)}
 if(k==='e'||k===' ')action()
}
window.onkeyup=a=>keys[a.key.length===1?a.key.toLowerCase():a.key]=false
window.onblur=()=>{release();if(mode==='play')mode='pause'}
useBtn.onpointerdown=action
by('run').onpointerdown=function(a){this.setPointerCapture(a.pointerId);sprint=true}
by('run').onlostpointercapture=()=>sprint=false
for(let el of [c,joyPad]){
 el.onpointerdown=a=>{
 let b=c.getBoundingClientRect(),x=(a.clientX-b.left)*1100/b.width,y=(a.clientY-b.top)*620/b.height
 if(mode!=='play'){
 if(!ready||mode==='shock'||el!==c)return
 if(mode==='select'){
 if(x>=26&&x<=216&&y>=27&&y<=81){backToTitle();return}
 let n=Math.floor((y-105)/83)
 if(n>=0&&n<5&&x>95&&x<1005){beginAudio();reset(n)}
 }else if(mode==='title'){if(x>410&&x<690&&y>448&&y<502)proceed()}
 else if(x>407&&x<693){if(y>374&&y<428)proceed();if(y>450&&y<504)mode='select';if(y>=526&&y<=580)backToTitle()}
 return
 }
 finger=a.pointerId;el.setPointerCapture(finger)
 let b2=joyPad.getBoundingClientRect()
 ox=el===c?a.clientX:b2.left+b2.width/2;oy=el===c?a.clientY:b2.top+b2.height/2;el.onpointermove(a)
 }
 el.onpointermove=a=>{
 if(a.pointerId!==finger)return
 let x=a.clientX-ox,y=a.clientY-oy,r=Math.hypot(x,y)
 ux=r<5?0:x/r;uy=r<5?0:y/r
 stick.style.transform='translate('+ux*60+'%,'+uy*60+'%)'
 }
 el.onlostpointercapture=a=>{if(a.pointerId===finger){finger=null;ux=uy=0;stick.style.transform=''}}
}
let last=0
function frame(t){
 if(mode==='play')update(Math.min(.04,(t-last)/1000))
 last=t;draw();requestAnimationFrame(frame)
}
if(document.readyState==='loading'){
 document.addEventListener(
  'DOMContentLoaded',
  ()=>frame(performance.now()),
  {once:true}
 )
}else{
 frame(performance.now())
}
;(() => {
  const picnic = new Image()
  picnic.src = './assets/images/ending.png'
  const finalWin = () => mode === 'win' && level === 4
  const oldMenu = menu
  menu = function(){
    if (!finalWin()) return oldMenu()
    g.save()
    box(0,0,1100,620,'#fff2ce')
    if (picnic.naturalWidth) g.drawImage(picnic,0,0,1100,620)
    else { actor(false,550,385,265) }
    panel(183,451,734,66,'#fff9e8f2',33)
    label('恭喜妳，回到沒有雪玲兔的時間線',550,496,36,'#522d22')
    for (const [x,text] of [[311,'選擇夜班'],[561,'返回標題']]){
      panel(x,537,228,56,'#763f30',28)
      label(text,x+114,574,24,'#fff8e3')
    }
    g.restore()
  }
  const oldDown = c.onpointerdown
  c.onpointerdown = function(event){
    if (!finalWin()) return oldDown.call(this,event)
    const b=c.getBoundingClientRect()
    const x=(event.clientX-b.left)*1100/b.width
    const y=(event.clientY-b.top)*620/b.height
    if(y<537||y>593)return
    if(x>=311&&x<=539)mode='select'
    else if(x>=561&&x<=789)backToTitle()
  }
})()
