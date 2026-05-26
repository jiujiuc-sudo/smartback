
(function(){
  function syncResultStyle(){
    const oldCard=document.getElementById('riskCard');
    if(oldCard && !document.getElementById('resultHead')) oldCard.id='resultHead';
    const title=document.getElementById('riskLevelTitle');
    const sub=document.getElementById('riskLevelSub');
    if(title && !document.getElementById('lvlTitle')) title.id='lvlTitle';
    if(sub && !document.getElementById('lvlSub')) sub.id='lvlSub';
  }
  document.addEventListener('DOMContentLoaded', syncResultStyle);
})();
