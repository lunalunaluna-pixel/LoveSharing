let audio,mute=false
function tone(f,d,v=.045,end=f){if(!audio||mute)return;let o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d);a.gain.value=v;a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(audio.destination);o.start();o.stop(t+d)}

function beginAudio(){
 try{audio??=new AudioContext();audio.resume()}catch{}
}
const bell=new Audio('./assets/audio/bell.wav')
bell.volume=.26
function ring(){if(!mute){bell.currentTime=0;bell.play().catch(()=>{})}}
