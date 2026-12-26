(()=>{
const el=id=>document.getElementById(id),form=el('calculator'),n=id=>Number(el(id).value),put=(id,val)=>el(id).textContent=val;
const fmt=(x,unit='원')=>{
 const v=Math.round(x),a=Math.floor(v/10000),b=v%10000;
 return (a?a.toLocaleString('ko-KR')+'만'+(b?' '+b.toLocaleString('ko-KR'):'')+' '+unit:v.toLocaleString('ko-KR')+unit)
};
const chart=(label,val,parts,max)=>'<div class="barrow"><div>'+label+'<b>'+val+'</b></div><div class="rail">'+parts.map(x=>'<i style="width:'+100*x/max+'%"></i>').join('')+'</div></div>';
el('plans').innerHTML=[['입문',6,6,6],['N3 수준',3,6,3],['N2 이상 · 과목 기초 있음',1,3,2]].map(([name,...p])=>chart(name,p.reduce((a,b)=>a+b)+'개월',p,18)).join('');
let full=true;
const approx=(v,u='원')=>v<10000?fmt(v,u):(v/10000).toLocaleString('ko-KR',{maximumFractionDigits:u==='엔'?1:0})+'만 '+u;
const cost=(o,y)=>Number(o.value)+Number(o.dataset.year)*y;
for(const id of ['first','full'])el(id).onclick=()=>{full=id==='full';refresh()};
el('save').oninput=refresh;
function refresh(){
 const opt=el('kind').selectedOptions[0],length=Number(opt.dataset.years||4),years=full?length:1,period=full?years+'년':'첫해';
 put('full','졸업까지 '+length+'년');
 for(const id of ['first','full'])el(id).setAttribute('aria-pressed',String((id==='full')===full));
 put('periodLabel',period+' 예상 비용');put('lifeLabel','생활비 '+years*12+'개월');put('chartTitle','대학 유형별 '+period+' 비용');el('save').closest('section').hidden=!form.checkValidity();
 const bad=form.querySelector('input:invalid');
 el('invalid').hidden=!bad;el('numbers').hidden=!!bad;
 if(bad){put('invalid',bad.parentElement.firstChild.textContent+' 입력값 확인 · '+Number(bad.min).toLocaleString('ko-KR')+'~'+Number(bad.max).toLocaleString('ko-KR'));put('bars','입력값을 확인해 주세요.');return}
 const rate=n('rate')/100,life=years*12*n('living'),fee=cost(opt,years),tu=fee*rate,annual=life*rate,prep=n('lessons')*n('months')+n('exam'),move=n('settle')*rate;
 put('total',approx(tu+annual));put('duration',n('months')+'개월');put('yen',approx(fee+life,'엔'));
 put('tuition',approx(tu));put('annual',approx(annual));put('extra',fmt(prep));put('move',fmt(move));put('sum',fmt(tu+annual+prep+move));
 el('extras').hidden=!(prep+move);
 el('numbers').style.setProperty('--share',100*fee/(fee+life)+'%');
 put('basis','100엔당 '+n('rate').toLocaleString('ko-KR')+'원 · 월 생활비 '+fmt(n('living'),'엔'));
 put('assume',(n('months')===n('level')?'주 15시간 학습 가정':'직접 설정한 준비 기간')+(prep+move?' · 추가 비용 별도 합산':' · 준비비와 정착비 제외'));
 const rows=Array.from(el('kind').options).filter(o=>Number(o.dataset.years||4)===length);
 const max=Math.max(...rows.map(o=>cost(o,years)))+life;
 el('bars').innerHTML=rows.map(o=>chart(o.textContent.replace(' · 6년',''),approx((cost(o,years)+life)*rate),[cost(o,years),life],max)).join('');
 el('save').max=Math.min(50000,Math.floor(n('living')/5000)*5000);
 const saved=n('save')*years*12;
 put('monthly',fmt(n('save'),'엔'));el('save').setAttribute('aria-valuetext',fmt(n('save'),'엔'));
 el('impact').innerHTML=period+' 동안 <b>'+fmt(saved,'엔')+'</b><br>약 '+approx(saved*rate)+' 절약';
}
form.addEventListener('input',e=>{
 if(e.target.id==='region')el('living').value=n('region');
 if(e.target.id==='level')el('months').value=n('level');
 refresh();
});
form.addEventListener('reset',()=>{full=true;el('save').max=50000;el('save').value=10000;setTimeout(refresh,0)});
form.addEventListener('submit',e=>e.preventDefault());
el('more').onclick=()=>{
 if(!el('advanced').hidden&&!form.reportValidity())return;
 el('advanced').hidden=!el('advanced').hidden;
 el('more').setAttribute('aria-expanded',String(!el('advanced').hidden));
};
window.addEventListener('pageshow',refresh);refresh();
})();