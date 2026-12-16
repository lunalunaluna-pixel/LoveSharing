let audio,mute=false
function tone(f,d,v=.045,end=f){if(!audio||mute)return;let o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d);a.gain.value=v;a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(audio.destination);o.start();o.stop(t+d)}

function beginAudio(){
 try{audio??=new AudioContext();audio.resume();loadMusic()}catch{}
}
const bell=new Audio('./assets/audio/bell.wav')
bell.volume=.26
function ring(){if(!mute){bell.currentTime=0;bell.play().catch(()=>{})}}

// LoveSharing 8-bit
let song=null,loadingMusic=false,track=null,trackGain=null,offset=0,started=0
async function loadMusic(){
 if(song||loadingMusic||!audio)return
 loadingMusic=true
 try{
  const response=await fetch('./assets/audio/LoveSharing-8bit.mp3')
  if(!response.ok)throw Error('Music HTTP '+response.status)
  song=await audio.decodeAudioData(await response.arrayBuffer())
  trackGain=audio.createGain()
  trackGain.gain.value=0.26
  trackGain.connect(audio.destination)
  musicState()
 }catch(err){song=null;console.warn('背景音樂載入失敗',err)}
 finally{loadingMusic=false}
}
function musicState(){
 if(!song)return
 const playing=mode==='play'&&!document.hidden
 if(playing&&!track){
  track=audio.createBufferSource()
  track.buffer=song
  track.loop=true
  track.connect(trackGain)
  started=audio.currentTime
  track.start(0,offset)
 }else if(!playing&&track){
  offset=(offset+audio.currentTime-started)%song.duration
  track.stop()
  track.disconnect()
  track=null
 }
 if(mode!=='play'&&mode!=='pause')offset=0
 trackGain.gain.value=mute?0:0.26
}
function musicFrame(){
 musicState()
 requestAnimationFrame(musicFrame)
}
requestAnimationFrame(musicFrame)
if(typeof window.addEventListener==='function'){
 window.addEventListener('pointerdown',beginAudio,true)
 window.addEventListener('keydown',beginAudio,true)
 document.addEventListener('visibilitychange',musicState)
}