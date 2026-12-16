let audio,mute=false
function tone(f,d,v=.045,end=f){if(!audio||mute)return;let o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d);a.gain.value=v;a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(audio.destination);o.start();o.stop(t+d)}

function beginAudio(){
 try{audio??=new AudioContext();audio.resume();loadMusic()}catch{}
}
const bell=new Audio('./assets/audio/bell.wav')
bell.volume=.26
function ring(){if(!mute){bell.currentTime=0;bell.play().catch(()=>{})}}

// 72 BPM exploration / 165 BPM chase
const score=['LoveSharing-Midnight.mp3','LoveSharing-8bit.mp3','LoveSharing-Picnic.mp3'].map(file=>({
 file,buffer:null,source:null,gain:null,loading:false,retry:0,offset:0,start:0,fadeEnd:0
}))
let activeCue=-1
function loadMusic(){
 for(const cue of score)if(!cue.buffer&&!cue.loading&&performance.now()>=cue.retry)loadCue(cue)
}
async function loadCue(cue){
 cue.loading=true
 try{
  const r=await fetch('./assets/audio/'+cue.file)
  if(!r.ok)throw Error('HTTP '+r.status)
  cue.buffer=await audio.decodeAudioData(await r.arrayBuffer())
  cue.gain=audio.createGain()
  cue.gain.gain.value=0
  cue.gain.connect(audio.destination)
 }catch(err){
  cue.buffer=null;cue.retry=performance.now()+10000
  console.warn(cue.file,err)
 }finally{cue.loading=false}
}
function silenceCue(cue,reset){
 if(cue.source){
  cue.offset=(cue.offset+audio.currentTime-cue.start)%cue.buffer.duration
  cue.source.stop();cue.source.disconnect();cue.source=null
  cue.gain.gain.cancelScheduledValues(audio.currentTime)
  cue.gain.gain.value=0
 }
 if(reset)cue.offset=0
 cue.fadeEnd=0
}
function musicState(){
 if(!audio)return
 const game=mode==='play',menu=mode==='title'||mode==='select'
 const picnicScene=mode==='win'&&level===4
 if(picnicScene){
  silenceCue(score[0],true)
  silenceCue(score[1],true)
  if(activeCue!==2)activeCue=-1
 }else{
  silenceCue(score[2],true)
  if(activeCue===2)activeCue=-1
 }
 if(!game&&!menu&&!picnicScene||document.hidden||mute){
  const reset=!picnicScene&&!game&&!menu&&mode!=='pause'
  for(const cue of score)silenceCue(cue,reset)
  activeCue=-1;return
 }
 const now=audio.currentTime
 const next=picnicScene?2:game&&e&&e.state==='追逐'&&score[1].buffer?1:0
 if(!score[next].buffer)return
 if(activeCue!==next){
  activeCue=next
  score.forEach((cue,i)=>{
   if(!cue.gain)return
   if(i===next&&!cue.source){
    cue.source=audio.createBufferSource()
    cue.source.buffer=cue.buffer;cue.source.loop=true;cue.source.connect(cue.gain)
    cue.start=now;cue.source.start(0,cue.offset)
   }
   if(!cue.source)return
   const gain=cue.gain.gain,value=gain.value
   gain.cancelScheduledValues(now);gain.setValueAtTime(value,now)
   const end=now+(next===2?.45:next===1?.32:1.3)
   gain.linearRampToValueAtTime(i===next?([.34,.26,.29][i]):0,end)
   cue.fadeEnd=i===next?0:end
  })
 }
 for(const cue of score)if(cue.fadeEnd&&now>=cue.fadeEnd)silenceCue(cue,false)
}
function musicFrame(){musicState();requestAnimationFrame(musicFrame)}
requestAnimationFrame(musicFrame)
if(typeof window.addEventListener==='function'){
 window.addEventListener('pointerdown',beginAudio,true)
 window.addEventListener('keydown',beginAudio,true)
 document.addEventListener('visibilitychange',musicState)
}
