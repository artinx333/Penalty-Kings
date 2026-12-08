// chance: احتمال ماندن گل در [مبتدی، متوسط، حرفه‌ای، کابوس، افسانه‌ای]
const NEW_STARS=[
 {name:'نیمار',num:'۱۰',color:'#0f766e',curve:true,chance:[1,1,1,.1,0]},
 {name:'امباپه',num:'۱۰',color:'#64748b',power:true,chance:[1,1,1,.1,0]},
 {name:'هالند',num:'۹',color:'#38bdf8',power:true,chance:[1,1,1,.1,0]},
 {name:'وینیسیوس',num:'۷',color:'#7c3aed',chance:[.35,0,0,0,0]}
];

NEW_STARS.forEach(p=>{
 const i=STARS.push(p)-1;
 const b=document.createElement('button');
 b.textContent=`${p.name} ${p.num}`;
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',false);
 b.onclick=()=>{star=i;[...starRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 starRow.append(b);
});

const endBefore=end;
end=function(kind){
 const p=STARS[star];
 if(mode<2&&p.chance){
  const c=p.chance[lv];
  if(c<1){
   S.lucky=false; // در سطح سخت، شانس اضافه ندارند
   if(kind==='goal'&&Math.random()>c){
    kind='save';
    S.k={x:S.ball.x,y:S.ball.y};
   }
  }
 }
 endBefore(kind);
};

// فدریکو والورده
{
 const i=STARS.push({name:'والورده',num:'۸',color:'#e5e7eb',curve:true,power:true,magic:true})-1;
 const b=document.createElement('button');
 b.textContent='والورده ۸';
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',false);
 b.onclick=()=>{star=i;[...starRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 starRow.append(b);
}

// فرمین لوپز
{
 const i=STARS.push({name:'فرمین لوپز',num:'۷',color:'#a50044',curve:true,power:true,magic:true})-1;
 const b=document.createElement('button');
 b.textContent='فرمین لوپز ۷';
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',false);
 b.onclick=()=>{star=i;[...starRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 starRow.append(b);
}

// بنزما و یامال
[
 {name:'بنزما',num:'۹',color:'#e5e7eb',power:true,chance:[1,1,1,0,0]},
 {name:'یامال',num:'۱۰',color:'#a50044',curve:true,chance:[1,1,1,0,0]}
].forEach(p=>{
 const i=STARS.push(p)-1;
 const b=document.createElement('button');
 b.textContent=`${p.name} ${p.num}`;
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',false);
 b.onclick=()=>{star=i;[...starRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 starRow.append(b);
});

// بلینگهام، صلاح و دی‌بروینه
[
 {name:'بلینگهام',num:'۵',color:'#e5e7eb',power:true,chance:[1,1,1,1,0]},
 {name:'صلاح',num:'۱۰',color:'#7f1d3d',curve:true,chance:[1,1,1,1,0]},
 {name:'دی‌بروینه',num:'۱۱',color:'#0ea5e9',curve:true,power:true,chance:[1,1,1,1,0]}
].forEach(p=>{
 const i=STARS.push(p)-1;
 const b=document.createElement('button');
 b.textContent=`${p.name} ${p.num}`;
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',false);
 b.onclick=()=>{star=i;[...starRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 starRow.append(b);
});

// کین، لواندوفسکی، رافینیا و طارمی
[
 {name:'هری کین',num:'۹',color:'#dc2626',curve:true,power:true,chance:[1,1,1,1,0]},
 {name:'لواندوفسکی',num:'۹',color:'#b91c1c',power:true,chance:[1,1,1,1,0]},
 {name:'رافینیا',num:'۱۱',color:'#a50044',curve:true,chance:[1,1,1,1,0]},
 {name:'طارمی',num:'۹',color:'#15803d',power:true,chance:[1,1,1,1,0]}
].forEach(p=>{
 const i=STARS.push(p)-1;
 const b=document.createElement('button');
 b.textContent=`${p.name} ${p.num}`;
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',false);
 b.onclick=()=>{star=i;[...starRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 starRow.append(b);
});

// شانس معجزه‌ی رونالدو جلوی افسانه‌ای
const endRonaldo=end;
end=function(kind){
 const p=STARS[star];
 if(mode<2&&lv===4&&p.name==='رونالدو'&&kind==='save'){
  S.lucky=false;
  if(Math.random()<1/9000){
   S.k={x:S.ball.x<200?300:100,y:250}; // دروازه‌بان جا می‌ماند
   p.magic=true;
   endRonaldo(kind);
   p.magic=false;
   S.msg='معجزه! 🐐';
   return;
  }
 }
 endRonaldo(kind);
};
