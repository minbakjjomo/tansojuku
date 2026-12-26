const subjects=document.querySelectorAll('#subjects button');
const humanities=document.getElementById('hint').textContent;
subjects.forEach((btn,i)=>btn.addEventListener('click',()=>{
 document.getElementById('arts').hidden=!!i;document.getElementById('science').hidden=!i;subjects.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 document.getElementById('track').textContent=btn.textContent+' 3과목 예시';
 document.getElementById('choice').textContent=i?'이과':'종합과목';
 document.getElementById('math').textContent='수학 코스 '+(i+1);
 document.getElementById('hint').textContent=i?'이과 200점은 두 과목 합산 · 학부별 지정 조합 확인':humanities;
}));