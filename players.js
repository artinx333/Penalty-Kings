const STARS=[
 {name:'مسی',num:'۱۰',color:'#f472b6',curve:true},
 {name:'رونالدو',num:'۷',color:'#eab308',power:true},
 {name:'پدری',num:'۸',color:'#a50044',curve:true,power:true,magic:true},
 {name:'ژائو فیلیکس',num:'۷۹',color:'#eab308',curve:true,power:true,magic:true}
];
let star=0;

// انتخاب بازیکن در منو
const starRow=document.createElement('div');
starRow.className='row';
STARS.forEach((p,i)=>{
 const b=document.createElement('button');
 b.textContent=`${p.name} ${p.num}`;
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',i===0);
 b.onclick=()=>{star=i;[...starRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 starRow.append(b);
});
$('go').before(starRow);

// قابلیت‌های شوت
const baseLaunch=launch;
launch=function(tx,ty,bend,dur,lift){
 const p=STARS[star];
 if(mode<2){
  if(p.curve)bend=Math.max(-180,Math.min(180,bend*2));
  if(p.power)dur*=.6;
  if(p.magic){tx=Math.max(80,Math.min(320,tx));ty=Math.max(170,Math.min(278,ty))}
  S.decoy={x:tx<200?300:100,y:250};
  S.lucky=Math.random()<.6;
 }
 baseLaunch(tx,ty,bend,dur,lift);
};

const baseEnd=end;
end=function(kind){
 const p=STARS[star];
 if(mode<2){
  if(p.magic&&(kind==='save'||kind==='wall'))kind='goal';
  // مسی با کات و رونالدو با ضربه‌ی محکم، گاهی دست دروازه‌بان را می‌شکنند
 else if(kind==='save'&&lv<4&&S.lucky&&(p.power||(p.curve&&Math.abs(S.bend)>40)))kind='goal';
 baseEnd(kind);
};

const baseUpdate=update;
update=function(dt){
 const flying=S&&S.phase==='fly'&&mode<2&&STARS[star].magic;
 if(!flying)return baseUpdate(dt);
 const k={...S.k};
 S.wallX=-999; // توپ از دیوار رد می‌شود
 baseUpdate(dt);
 if(!S)return;
 // دروازه‌بان گول می‌خورد
 S.k={x:k.x+(S.decoy.x-k.x)*dt*4,y:k.y+(S.decoy.y-k.y)*dt*4};
 if(S.frames&&S.frames.length)S.frames[S.frames.length-1].k={...S.k};
};

// لباس و شماره‌ی بازیکن
const baseLine=line;
line=function(x1,y1,x2,y2,c,w){
 if(S&&mode<2&&c==='#ef4444'&&w!==10){
  baseLine(x1,y1,x2,y2,STARS[star].color,w);
  if(w===22)text(STARS[star].num,0,4,13);
  return;
 }
 baseLine(x1,y1,x2,y2,c,w);
};

const baseDraw=draw;
draw=function(now){
 baseDraw(now);
 if(!S||mode===2)return;
 // اگر extra.js نباشد، بازیکن را اینجا می‌کشیم
 if(typeof duo==='undefined')man(S.start.x-30,525,'#ef4444');
 text(STARS[star].name,200,632,16,'#ffd23f');
};
