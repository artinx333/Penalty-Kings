const GKS=['معمولی','کورتوا','بیرانوند','مارتینز'];
let gk=0;

// انتخاب دروازه‌بان در منو
const gkRow=document.createElement('div');
gkRow.className='row';
GKS.forEach((name,i)=>{
 const b=document.createElement('button');
 b.textContent='🧤 '+name;
 b.style.flexBasis='40%';
 b.setAttribute('aria-pressed',i===0);
 b.onclick=()=>{gk=i;[...gkRow.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i))};
 gkRow.append(b);
});
$('go').before(gkRow);

// مارتینز: حواس شوت‌زن را پرت می‌کند
const gkLaunch=launch;
launch=function(tx,ty,bend,dur,lift){
 if(gk===3){
  const e=mode===2?30:14;
  tx+=rnd(-e,e);ty+=rnd(-e,e)/2;
 }
 gkLaunch(tx,ty,bend,dur,lift);
};

// کورتوا: دست بلندتر / بیرانوند: خواندن شوت
const gkUpdate=update;
update=function(dt){
 const L=LV[lv],old={...L};
 if(mode<2&&lv<4){
  if(gk===1)L.reach+=8;
  if(gk===2)L.read=Math.min(.97,L.read+.15);
 }
 gkUpdate(dt);
 Object.assign(L,old);
};

// کورتوا وقتی خودت دروازه‌بان هستی
const gkEnd=end;
end=function(kind){
 if(mode===2&&gk===1&&kind==='goal'&&Math.hypot(S.target.x-S.k.x,S.target.y-S.k.y)<58)kind='save';
 gkEnd(kind);
};

// بیرانوند: نشانه‌ی توپ زودتر دیده می‌شود
const gkDraw=draw;
draw=function(now){
 const L=LV[lv],hint=L.hint;
 if(mode===2&&gk===2)L.hint=Math.max(0,Math.min(hint,.75)-.15);
 gkDraw(now);
 L.hint=hint;
 if(S&&gk)text('🧤 '+GKS[gk],200,135,16);
};
