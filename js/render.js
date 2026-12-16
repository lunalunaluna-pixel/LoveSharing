const c=document.querySelector('canvas'),g=c.getContext('2d'),tile=44
function panel(x,y,w,h,color,r=9){
 g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()
}
function button(x,y,w,text,active=true){
 panel(x,y,w,54,active?'#abe4d3':'#263744')
 label(text,x+w/2,y+36,23,active?'#10202a':'#def2f2')
}
function menu(){
 if(mode==='title'){
 g.drawImage(art[0],0,0,1100,620)
 let a=g.createLinearGradient(0,320,0,620)
 a.addColorStop(0,'#060c1500');a.addColorStop(.08,'#080e18');a.addColorStop(1,'#080e18')
 box(349,320,402,300,a)
 for(let i=0;i<3;i++)item(i,466+i*84,371,48)
 label('五夜逃生    /    V0.5.1',550,428,21)
 button(410,448,280,'選擇夜班')
 label('被捕會突然出現貼臉特寫與音效',550,544,21,'#ffb5b7')
 label('固定開啟  ·  無連續閃光',550,577,17,'#c5b8bd')
 return
 }
 g.drawImage(art[7],0,500,1536,866,0,0,1100,620);box(0,0,1100,620,'#020712df')
 if(mode==='select'){
 label('選擇夜班',550,78,36)
 levels.forEach((l,i)=>{
 let y=105+i*83
 panel(96,y,908,73,'#172836ed');box(96,y+6,4,61,l.color)
 label('0'+(i+1),143,y+46,24,l.color)
 g.save();g.textAlign='left';g.font='bold 23px sans-serif';g.fillStyle='#fff';g.fillText(l.name,195,y+30)
 g.font='18px sans-serif';g.fillStyle='#b4cbd7';g.fillText(l.tip,195,y+58,758);g.restore()
 label('›',971,y+45,31,l.color)
 })
 label('拖曳移動  ·  按住奔跑  ·  靠近設施按互動',550,552,21)
 label('方向鍵 / WASD     Shift 奔跑     E 互動     Esc 暫停',550,588,18,'#abc6c7');return
 }
 let win=mode==='win',paused=mode==='pause'
 label('NIGHT   0'+(level+1)+'    /    '+levels[level].name,550,125,23,levels[level].color)
 label(paused?'暫停':win?(level===4?'天亮了':'平安下班'):mode==='timeout'?'大門已上鎖':'她找到妳了',550,238,62)
 label(paused?levels[level].tip:win?'玻璃門關上了。袋子裡傳來鈴聲。':mode==='timeout'?'最後一件商品拿到後，妳有 32 秒。':'「小桃，妳忘了拿收據。」',550,307,22,'#ffc7c6')
 button(407,374,286,paused?'繼續':win?(level===4?'回到首頁':'下一夜'):'重新挑戰')
 button(407,450,286,'選擇夜班',false)
}
function shelves(i,j){
 let tint=levels[level].color
 box(1,2,43,43,'#060c16')
 if(level===4){
 box(19,32,6,10,'#78513d')
 for(let y of [38,29,20]){
 g.fillStyle=y===38?'#214b45':'#326859';g.beginPath();g.moveTo(22,y-22);g.lineTo(42,y);g.lineTo(2,y);g.fill()
 }
 glow(22,7,12,'#ffcf71');box(20,5,4,4,'#ffeeae');box(11,32,4,4,tint);return
 }
 if(level===2){box(2,1,40,39,'#775a46');box(5,4,34,32,'#514337');box(18,2,7,37,'#947458');box(5,22,11,8,'#c3ad89');return}
 box(1,0,42,40,['#31435a','#434347','','#423c59'][level])
 for(let y of [17,36]){
 for(let k=0;k<5;k++){
 let h=8+(k*17+i+j+y)%7
 box(3+k*8,y-h,6,h,[tint,'#ae7376','#7c9fa9','#aa9775'][(i+j*k+k+y)%4])
 box(3+k*8,y-6,6,2,'#fff4')
 }
 box(1,y,42,3,'#8995a0')
 }
}
function board(z){
 const tint=levels[level].color
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let k=i+j*W+z*N,v=grid[k];g.save();g.translate(i*44,j*44)
 box(0,0,43,43,['#213441','#30363f','#302e31','#282b43','#172d38'][level])
 if(v==='#')shelves(i,j)
 if(v==='G'||v==='D'&&!power){box(1,1,42,42,'#604134');for(let h=3;h<43;h+=6)box(2,h,40,2,'#b79076')}
 if(v==='O'){
 glow(22,22,32,'#ffbd47a0')
 for(let [r,f] of [[16,'#8d511c'],[14,'#ffdf77'],[11,'#d48228']]){
 g.fillStyle=f;g.beginPath();g.arc(22,22,r,0,Math.PI*2);g.fill()
 }
 label('雪',22,28,16,'#fff9ce')
 }else if(v==='F'){
 panel(0,0,44,44,served?'#494653':'#f5ccd9')
 label(served?'售罄':'雪淋霜',22,35,14,'#4c2339')
 if(!served){label('▼',22,23,15,'#b26a32');label('☁',22,13,18,'#fff')}
 }else if('ABC'.includes(v)){
 glow(22,21,38,'#b3ecff95');item('ABC'.indexOf(v),22,21+Math.sin(clock*3)*2,35)
 if(v==='B'&&!card||v==='C'&&!power){box(27,24,17,19,'#642834');label('鎖',35,39,14)}
 }else if(names[v]){
 let color=v==='X'?(bag.length===3&&clock>=delay?'#83ffd3':'#ff929b'):v==='H'?'#8ad7fc':v==='K'?'#ffda86':tint
 if(v!=='D'||!power){panel(1,3,42,38,color,5);panel(2,4,40,36,'#101a27',4);label(({K:'卡',M:'微波',V:'監控',S:'電源',D:'門',G:'架'})[v]||names[v],22,28,17,color)}
 }
 g.restore()
 }
 if(e.z===z){
 let a=e.x*44,b=e.y*44
 g.beginPath();g.moveTo(a,b)
 for(let i=-36;i<=36;i++){
 let angle=e.angle+halfAngle()*i/36,x=Math.cos(angle),y=Math.sin(angle),r=0
 while(r<range()&&walk(e.x+x*r,e.y+y*r,z))r+=.06
 g.lineTo(a+44*x*r,b+44*y*r)
 }
 g.closePath();g.fillStyle=e.state==='追逐'?'#ff27464f':'#ff717132';g.fill()
 }
 if(level===2&&!power)box(0,0,836,484,'#02051356')
 if(z===p.z){
 glow(p.x*44,p.y*44,104,'#8affee4a')
 if(!hidden)actor(false,p.x*44,Math.max(49,p.y*44+19+Math.sin(clock*10)*1.6),50)
 else label('藏',p.x*44,p.y*44-10,20)
 }
 if(e.z===z){
 let x=e.x*44,y=Math.max(64,e.y*44+20)
 glow(x,y-23,63,'#ea164369');actor(true,x,y,67)
 panel(x-31,y-79,62,19,'#130d1b');label(e.focus>0&&e.focus<.48?'注意':e.state,x,y-64,15,'#ffbec1')
 }
}
function draw(){
 document.body.className=mode
 box(0,0,1100,620,'#060c14')
 if(!ready){label('正在開店…',550,310,26);return}
 if(mode==='shock'){
 let t=(performance.now()-caught)/840
 if(t>=1){mode='lost';return}
 let w=1100+415*(1-(1-Math.min(1,t*4))**3)
 g.drawImage(art[3],550-w*.48,310-w*.57,w,w);box(0,0,1100,620,'rgba(5,0,8,'+(.18+.82*t**5)+')');return
 }
 if(mode!=='play')return menu()
 let l=levels[level]
 label('0'+(level+1)+'  '+l.name,139,37,21,l.color)
 for(let i=0;i<3;i++){g.globalAlpha=bag.includes(i)?1:.28;item(i,300+43*i,29,38);g.globalAlpha=1}
 label((p.z+1)+'F  ·  '+bag.length+' / 3',471,37,20)
 label(card?'卡 ✓':'無卡',568,37,18)
 label(power?'供電'+(isFinite(nextCut)?' '+Math.max(0,Math.ceil(nextCut-clock))+'s':''):'斷電',659,37,18,power?'#aeebd3':'#f99')
 g.save();g.translate(132,64);board(p.z);g.restore()
 if(viewUntil>clock){panel(333,97,434,266,'#060916');g.save();g.translate(341,113);g.scale(.5,.5);board(1-p.z);g.restore()}
 box(160,574,147,9,'#263b4c');box(160,574,147*energy,9,'#a9e6cf')
 if(level===1||level===3){
 panel(8,110,116,123,'#182332')
 label('雪鈴幣',66,139,21,'#ffdf77');label('× '+coins,66,174,29,'#ffdf77')
 label(level===1?'微波 1 枚':served?'已兌換':'雪淋霜 1 枚',66,211,16)
 }
 if(clock<boost){
 label('加速 '+Math.ceil(boost-clock)+' 秒',66,264,19,'#ffbed2')
 panel(327,70,446,36,'#2a1325ed')
 label('廣播「二樓的小桃，您的雪淋霜好了！」',550,95,20,'#ffd9ec')
 }
 if(level===4){label('雪玲祭',66,147,24,'#ffb3ce');label('愛・Sharing',66,179,16)}
 let hint=clock<until?notice:bag.length===3?(clock<delay?'開門中 '+Math.ceil(delay-clock)+' 秒':'往 1F 出口'):hidden?'躲藏中 · 再按互動離開':level?'藍框可躲藏 · 奔跑會引來波波':'紅色區域是波波的視野'
 label(hint,570,587,21,'#f1e4d7')
 if(isFinite(deadline))label(Math.ceil(deadline-clock)+' s',864,589,27,'#ff8799')
 useBtn.textContent=hidden?'離開':names[grid[near('SHMTVLF')]]||'互動'
}
