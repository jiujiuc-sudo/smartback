
(function(){
  const SLEEP_MOON='<svg viewBox="0 0 24 24"><path d="M15.5 5.5a6.5 6.5 0 1 0 3 12.2 7 7 0 1 1-3-12.2Z"/><path d="M8 6.5h.01"/><path d="M11 5h.01"/></svg>';
  function apply(){
    try{
      const title=document.getElementById('riskLevelTitle');
      const sub=document.getElementById('riskLevelSub');
      const card=document.getElementById('riskCard');
      const lvl=(String(localStorage.getItem('mha.riskLevel')||sessionStorage.getItem('mha.riskLevel')||'medium')).toLowerCase();
      if(card){card.className='result-head '+(lvl==='low'?'low':lvl==='high'?'high':'medium');}
      if(title){title.textContent=(lvl==='low'?'Low':lvl==='high'?'High':'Medium');}
      if(sub){sub.textContent=(lvl==='low')?'Keep protecting your back with simple daily habits.':'Small changes today can lead to big improvements.';}
    }catch(e){}
    document.querySelectorAll('.item').forEach(item=>{
      const ttl=item.querySelector('.title');
      const icon=item.querySelector('.icon');
      if(ttl && /sleep quality/i.test(ttl.textContent) && icon){icon.innerHTML=SLEEP_MOON;}
    });
    const mh=document.getElementById('mhSupport');
    if(mh){mh.classList.remove('open'); const arr=mh.querySelector('.support-toggle span:last-child'); if(arr) arr.textContent='▼';}
  }
  document.addEventListener('DOMContentLoaded', apply);
  setTimeout(apply,120);
})();
