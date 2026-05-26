(function(){
  const SVG={
    sitting:'<svg viewBox="0 0 24 24"><path d="M7 7.5h10"/><path d="M7 11.5h10"/><path d="M8 17h8"/><path d="M10 6v9"/><path d="M14 6v9"/><path d="M9 19.5h6"/></svg>',
    bmi:'<svg viewBox="0 0 24 24"><path d="M12 4v11"/><path d="M8 8l4-4 4 4"/><path d="M6 18h12"/><path d="M9 21h6"/></svg>',
    smoking:'<svg viewBox="0 0 24 24"><path d="M5 15h8.5"/><path d="M13.5 15h3"/><path d="M16.5 15H19"/><path d="M8 11.5c.7-.6.7-1.3 0-2 .8.1 1.5-.3 1.7-1.2.7.7 1.4 1.4.6 2.8"/></svg>',
    activity:'<svg viewBox="0 0 24 24"><path d="M5 15l4-5 3 3 3-6 4 8"/><path d="M3 19h18"/></svg>',
    mental:'<svg viewBox="0 0 24 24"><path d="M12 20.2s-7.1-4.27-7.1-10.07A4.08 4.08 0 0 1 12 7.29a4.08 4.08 0 0 1 7.1 2.84c0 5.8-7.1 10.07-7.1 10.07Z"/></svg>',
    sleep:'<svg viewBox="0 0 24 24"><path d="M15.5 5.5a6.5 6.5 0 1 0 3 12.2 7 7 0 1 1-3-12.2Z"/><path d="M8 6.5h.01"/><path d="M11 5h.01"/></svg>',
    history:'<svg viewBox="0 0 24 24"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="7"/><path d="M5 5v3H2"/></svg>',
    age:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M12 9v4l2.5 1.5"/></svg>',
    gender:'<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="4.5"/><path d="M13.5 6.5 18 2"/><path d="M14.8 2H18v3.2"/></svg>',
    work:'<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="11" rx="2"/><path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7"/></svg>'
  };
  const COPY={
    longSitting:{
      icon:'sitting',
      title:'Long sitting',
      sub:'Long still periods can stiffen your back.',
      mean:'Sitting for long periods each day without getting up, including work, travel and leisure.',
      why:[
        'A sedentary or inactive lifestyle may increase the risk of non-specific back pain.',
        'Your back is strong, flexible and made for regular movement.',
        'Long still periods work against what your back is built for and can increase stiffness.',
        'Resting or avoiding movement can sometimes make back pain worse.'
      ]
    },
    bmi:{
      icon:'bmi',
      title:'Weight / BMI',
      sub:'Weight can add load to the back.',
      mean:'BMI is a broad measure based on height and weight. It can help flag when extra body weight may be adding load to the back.',
      why:[
        'Your spine supports your body weight during walking and daily movement.',
        'Extra weight can add load to the spine and make movement feel harder.',
        'Body fat can contribute to low-level inflammation across the body.',
        'Pain can reduce activity, which can then make weight and pain harder to manage.'
      ]
    },
    smoking:{
      icon:'smoking',
      title:'Smoking',
      sub:'Smoking can slow healing and affect pain.',
      mean:'Smoking status refers to current tobacco use, including regular cigarette smoking.',
      why:[
        'Smoking is linked with a higher risk of back pain, neck pain, rheumatoid arthritis and osteoporosis.',
        'It can contribute to fatigue and slower healing, which may make pain worse.',
        'Smoking can make pain harder to manage over time.',
        'Quitting can improve breathing and energy, which can make movement and daily activities easier.'
      ]
    },
    lowActivity:{
      icon:'activity',
      title:'Low activity',
      sub:'Regular movement builds back confidence.',
      mean:'Low activity means not getting enough regular movement or exercise to support your back and general health.',
      why:[
        'Lack of exercise may increase the risk of non-specific back pain.',
        'Movement is medicine: your back is designed to move, not to be protected by long rest.',
        'Being active can improve pain, relax tense muscles, strengthen your back and increase flexibility.',
        'Regular activity also supports sleep, mood, weight control and overall wellbeing.'
      ]
    },
    mental:{
      icon:'mental',
      title:'Mental health',
      sub:'Pain, stress and mood can reinforce each other.',
      mean:'This refers to stress, anxiety, low mood or depression symptoms that affect daily life.',
      why:[
        'Stress, anxiety and depression may increase the risk of non-specific back pain.',
        'Stress can make muscles tense or spasm, which may increase pain.',
        'Pain is influenced by thoughts, feelings and perceptions, not only body tissue.',
        'Worry, poor sleep, reduced activity and muscle guarding can create a pain cycle.'
      ]
    },
    sleep:{
      icon:'sleep',
      title:'Sleep quality',
      sub:'Poor sleep can lower your pain threshold.',
      mean:'Sleep quality includes how easily you fall asleep, whether you stay asleep, and whether you wake feeling rested.',
      why:[
        'Poor sleep may increase the risk of non-specific back pain.',
        'Not getting enough quality sleep can lower your pain threshold.',
        'Pain and poor sleep can reinforce each other through the pain-sleep cycle.',
        'Sleep supports mental recovery, physical repair and immune health.'
      ]
    },
    work:{
      icon:'work',
      title:'Work load',
      sub:'Work demands can build up during the day.',
      mean:'Work load means physical demands such as lifting, pushing, pulling, bending, twisting, vibration, kneeling, squatting or climbing.',
      why:[
        'A sudden or unaccustomed increase in spinal loading may raise the risk of non-specific back pain.',
        'Heavy manual work can place repeated load on the back across the day.',
        'Your back is strong and made for movement, but it needs to be prepared for the loads placed on it.',
        'Relaxed, natural movement and pacing can help reduce guarding and strain.'
      ]
    },
    history:{
      icon:'history',
      title:'Back pain history',
      sub:'Past episodes make daily habits important.',
      mean:'A previous episode means you have experienced back pain before.',
      why:[
        'Most back pain is non-specific and usually improves within days or weeks.',
        'Previous episodes make daily habits such as movement, sleep and stress management more important.',
        'Understanding what helps or worsens your back can support better self-management.'
      ]
    },
    age:{
      icon:'age',
      title:'Age context',
      sub:'Age is background information, not destiny.',
      mean:'Age gives background context only.',
      why:[
        'Back pain can affect people at any age.',
        'Age alone does not decide your back pain outcome.',
        'Movement, sleep, weight and stress habits remain more useful focus areas.'
      ]
    },
    gender:{
      icon:'gender',
      title:'Gender context',
      sub:'Context may differ, but the core plan is similar.',
      mean:'Gender can provide context, but it is not usually the main lifestyle focus.',
      why:[
        'Rates and contexts of back pain can differ slightly by gender.',
        'Gender on its own is weaker than changeable factors such as activity, smoking, weight, sleep and stress.',
        'The core plan remains similar: stay active, manage stress and sleep well.'
      ]
    }
  };
  function readJSON(keys){for(const k of keys){try{const raw=localStorage.getItem(k)||sessionStorage.getItem(k);if(raw){const o=JSON.parse(raw);if(o)return o;}}catch(e){}}return {};}
  function answers(){const s=readJSON(['mha.lbpRiskToolState','mha.q1Answers','mha.riskAnswers']);return s.answers||s;}
  function normalise(s){s=String(s||'').toLowerCase();if(/long sitting|sedentary|sitting/.test(s))return'longSitting';if(/bmi|weight|body mass/.test(s))return'bmi';if(/smok|tobacco|cigarette/.test(s))return'smoking';if(/activity|inactive/.test(s))return'lowActivity';if(/mental|mood|stress|anxiety|depress/.test(s))return'mental';if(/sleep/.test(s))return'sleep';if(/history|episode/.test(s))return'history';if(/age/.test(s))return'age';if(/gender/.test(s))return'gender';if(/work|load|lift/.test(s))return'work';return'';}
  function detectFactors(){
    const out=[];
    try{const f=JSON.parse(localStorage.getItem('mha.flaggedFactors')||sessionStorage.getItem('mha.flaggedFactors')||'[]');if(Array.isArray(f))f.forEach(x=>{const k=normalise(x);if(k&&!out.includes(k))out.push(k);});}catch(e){}
    try{const r=JSON.parse(localStorage.getItem('mha.riskResult')||sessionStorage.getItem('mha.riskResult')||'{}'); if(Array.isArray(r.flaggedFactors)) r.flaggedFactors.forEach(x=>{const k=normalise(x);if(k&&!out.includes(k))out.push(k);});}catch(e){}
    const a=answers();
    if((a.q4===2||a.q4==='2'||a.sedentary)&&!out.includes('longSitting'))out.push('longSitting');
    if((a.q5===1||a.q5==='1')&&!out.includes('smoking'))out.push('smoking');
    if((a.q6===0||a.q6==='0'||a.lowActivity)&&!out.includes('lowActivity'))out.push('lowActivity');
    if((a.q7Weight||a.q7Height||a.bmiHigh)&&!out.includes('bmi'))out.push('bmi');
    if((a.q8===1||a.q8==='1')&&!out.includes('sleep'))out.push('sleep');
    if((a.q9===1||a.q9==='1'||a.q10===2||a.q10==='2')&&!out.includes('mental'))out.push('mental');
    return out;
  }
  function riskLevel(){try{const r=JSON.parse(localStorage.getItem('mha.riskResult')||sessionStorage.getItem('mha.riskResult')||'{}');if(r&&r.level)return String(r.level).toLowerCase();}catch(e){}return String(localStorage.getItem('mha.riskLevel')||sessionStorage.getItem('mha.riskLevel')||'medium').toLowerCase();}
  function setupCard(){
    const lvl=riskLevel();
    const head=document.getElementById('resultHead');
    if(head) head.className='result-head '+(lvl==='low'?'low':lvl==='high'?'high':'medium');
    const title=document.getElementById('lvlTitle');
    const sub=document.getElementById('lvlSub');
    const pill=document.getElementById('lvlPill');
    if(pill) pill.textContent='Your Risk Level';
    if(title) title.textContent=lvl==='low'?'Low':lvl==='high'?'High':'Medium';
    if(sub) sub.textContent=lvl==='low'?'Keep protecting your back with simple daily habits.':'Small changes today can lead to big improvements.';
  }
  function support(){const a=answers();const area=document.getElementById('supportArea');let html='';const mental=(a.q9===1||a.q9==='1'||a.q10===2||a.q10==='2');if(mental){html+=`<section class="support-note" id="mhSupport"><button class="support-toggle" type="button"><strong>Mental health priority</strong><span>▼</span></button><div class="support-body">Pain can be affected by stress, sleep, worry and mood. Support your mental health as part of your back plan.<div class="support-links"><a href="https://www.beyondblue.org.au/get-support/talk-to-a-counsellor" target="_blank" rel="noopener">Beyond Blue 1300 22 4636</a><a href="https://www.lifeline.org.au/" target="_blank" rel="noopener">Lifeline 13 11 14</a></div></div></section>`;}area.innerHTML=html;area.querySelectorAll('.support-toggle').forEach(btn=>btn.addEventListener('click',()=>{const s=btn.closest('.support-note');s.classList.toggle('open');btn.querySelector('span:last-child').textContent=s.classList.contains('open')?'▲':'▼';}));}
  function factorHtml(k,i){const c=COPY[k];if(!c)return'';const why=Array.isArray(c.why)?`<ul>${c.why.map(a=>`<li>${a}</li>`).join('')}</ul>`:`<p>${c.why}</p>`;return `<article class="item ${k==='smoking'?'smoking':''}" data-i="${i}"><button class="item-btn" type="button"><span class="icon">${SVG[c.icon]}</span><span><span class="title">${c.title}</span><span class="sub">${c.sub}</span></span><span class="arrow">▼</span></button><div class="panel"><div class="block"><b>Meaning</b><p>${c.mean}</p></div><div class="block"><b>Why it matters</b>${why}</div></div></article>`;}
  function renderFactors(){const flagged=detectFactors().filter(k=>!['history','age','gender'].includes(k));const all=flagged;const root=document.getElementById('factorList');root.innerHTML=all.length?all.map(factorHtml).join(''):'<div class="empty">No lifestyle focus has been saved yet. Complete the risk tool to see personalised insights.</div>';root.querySelectorAll('.item-btn').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.item');item.classList.toggle('open');btn.querySelector('.arrow').textContent=item.classList.contains('open')?'▲':'▼';}));}
  document.addEventListener('DOMContentLoaded',function(){setupCard();support();renderFactors();});
})();
