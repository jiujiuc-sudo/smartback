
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
      mean:'Sitting for long periods without getting up, across work, travel or leisure.',
      why:[
        'Long uninterrupted sitting may increase back pain risk.',
        'Your back is built to move; stillness can increase stiffness.',
        'Too much rest or avoidance can make pain harder to settle.'
      ]
    },
    bmi:{
      icon:'bmi',
      title:'Weight / BMI',
      sub:'Weight can add load to the back.',
      mean:'BMI uses height and weight to flag when extra body weight may add load to the back.',
      why:[
        'Extra body weight can add load to the spine.',
        'Body fat may contribute to low-level inflammation.',
        'Pain can reduce activity, making weight harder to manage.'
      ]
    },
    smoking:{
      icon:'smoking',
      title:'Smoking',
      sub:'Smoking can slow healing and affect pain.',
      mean:'Current tobacco use, including regular cigarette smoking.',
      why:[
        'Smoking is linked with higher back and neck pain risk.',
        'It can slow healing and increase fatigue.',
        'Quitting can improve energy for daily movement.'
      ]
    },
    lowActivity:{
      icon:'activity',
      title:'Low activity',
      sub:'Regular movement builds back confidence.',
      mean:'Not getting enough regular movement or exercise to support back and general health.',
      why:[
        'Low activity may increase non-specific back pain risk.',
        'Movement can ease pain, loosen muscles and build strength.',
        'Activity also supports sleep, mood and weight control.'
      ]
    },
    mental:{
      icon:'mental',
      title:'Mental health',
      sub:'Pain, stress and mood can reinforce each other.',
      mean:'Stress, anxiety, low mood or depression symptoms that affect daily life.',
      why:[
        'Stress, anxiety and low mood can increase back pain risk.',
        'Stress can tense muscles and make pain feel stronger.',
        'Pain, worry, poor sleep and guarding can become a cycle.'
      ]
    },
    sleep:{
      icon:'sleep',
      title:'Sleep quality',
      sub:'Poor sleep can lower your pain threshold.',
      mean:'How easily you fall asleep, stay asleep and wake feeling rested.',
      why:[
        'Poor sleep may lower your pain threshold.',
        'Pain and poor sleep can reinforce each other.',
        'Good sleep supports repair, mood and immune health.'
      ]
    },
    work:{
      icon:'work',
      title:'Work load',
      sub:'Work demands can build up during the day.',
      mean:'Physical work demands such as lifting, pushing, pulling, bending, twisting, vibration or kneeling.',
      why:[
        'Sudden or repeated loading can raise back pain risk.',
        'Heavy or awkward work can overload an unprepared back.',
        'The aim is preparation, pacing and better technique.'
      ]
    },
    history:{
      icon:'history',
      title:'Back pain history',
      sub:'Past episodes make daily habits important.',
      mean:'A previous episode means you have experienced back pain before.',
      why:[
        'Most back pain is non-specific and usually improves within days or weeks.',
        'Previous episodes make movement, sleep and stress habits more important.',
        'Knowing what helps or worsens your back can support self-management.'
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
        'Back pain contexts can differ slightly by gender.',
        'Gender is weaker than changeable factors such as activity, smoking, weight, sleep and stress.',
        'The core plan remains similar: stay active, manage stress and sleep well.'
      ]
    }
  };
  const OCC_COPY=[
    {
      title:'Work context and your back',
      body:'Mostly desk-based work can still affect your back through long sitting, static posture and work stress.',
      risks:['Long uninterrupted sitting','Static screen, chair or keyboard setup','Work stress with little movement variety'],
      tips:['Break sitting every 30–45 minutes.','Adjust your workstation so you can sit, stand and move comfortably.','Use short walks or stretches between long focus tasks.']
    },
    {
      title:'Work context and your back',
      body:'Clerical, sales and service work can mix standing, sitting, customer pressure and awkward reaching.',
      risks:['Long standing or sitting periods','Reaching, bending or stocking tasks','Customer-facing stress and low control'],
      tips:['Rotate posture when possible: sit, stand, walk, reset.','Keep frequently used items close to avoid repeated twisting.','Use supportive footwear or anti-fatigue mats if standing often.']
    },
    {
      title:'Work demands and your back',
      body:'Trade and technical work can load the back through tools, awkward spaces and repeated manual tasks.',
      risks:['Bending, crouching or overhead work','Lifting, tool handling and vibration','Fatigue near the end of long tasks'],
      tips:['Warm up before heavy or awkward tasks.','Use trolleys, hoists or team lifting when available.','Keep loads close and avoid twisting while loaded.']
    },
    {
      title:'Work demands and your back',
      body:'Care and personal service work can involve lifting, transfers, bending and emotional pressure.',
      risks:['Patient or client handling','Bending and twisting during care tasks','Shift fatigue and high workload'],
      tips:['Use slide sheets, hoists or transfer aids whenever possible.','Ask for help before difficult transfers.','Reset your posture and breathe before rushing into the next task.']
    },
    {
      title:'Work demands and your back',
      body:'Driving or machine operation can expose your back to long sitting, vibration and loading tasks.',
      risks:['Whole-body vibration','Long static sitting','Loading, unloading or twisting from the seat'],
      tips:['Adjust the seat, mirrors and steering before long shifts.','Take short movement breaks when safe.','Report seat, suspension or vibration issues early.']
    },
    {
      title:'Work demands and your back',
      body:'Manual, construction and agriculture work can place repeated heavy and awkward loads on the back.',
      risks:['Heavy lifting, pushing or pulling','Loaded bending and twisting','Hard surfaces, uneven ground or fatigue'],
      tips:['Plan the lift before you start.','Use equipment, team lifting and task rotation where possible.','Use hip-hinge technique and short recovery stretches.']
    },
    {
      title:'Daily routine and your back',
      body:'Your main risk may come less from one workplace and more from daily routine, study, inactivity or past pain.',
      risks:['Long study, screen or sitting periods','Reduced structured activity','Stress, sleep changes or deconditioning'],
      tips:['Build a simple daily movement routine.','Set study or screen breaks every 30–45 minutes.','Choose gentle activity you can repeat consistently.']
    }
  ];
  function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
  function occupationIndex(a){
    const raw=a.q11!==undefined?a.q11:(a.occupation!==undefined?a.occupation:a.workType);
    if(raw===undefined||raw===null||raw==='')return -1;
    if(typeof raw==='number')return raw>=0&&raw<=6?raw:-1;
    const txt=String(raw).toLowerCase();
    if(/^\d+$/.test(txt)){const n=parseInt(txt,10);return n>=0&&n<=6?n:-1;}
    if(/manager|professional|desk/.test(txt))return 0;
    if(/community|personal|carer|nurse|care/.test(txt))return 3;
    if(/clerical|sales|service/.test(txt))return 1;
    if(/technician|trade/.test(txt))return 2;
    if(/machinery|operator|driver|driving/.test(txt))return 4;
    if(/labour|manual|construction|agriculture/.test(txt))return 5;
    if(/not currently|retired|student|unemployed|not working/.test(txt))return 6;
    return -1;
  }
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
  function support(){
    const a=answers();
    const area=document.getElementById('supportArea');
    let html='';
    const mental=(a.q9===1||a.q9==='1'||a.q10===2||a.q10==='2');
    if(mental){
      html+=`<section class="support-note" id="mhSupport"><button class="support-toggle" type="button"><strong>Mental health priority</strong><span>▼</span></button><div class="support-body">Pain can be affected by stress, sleep, worry and mood. Support your mental health as part of your back plan.<div class="support-links"><a href="https://www.beyondblue.org.au/get-support/talk-to-a-counsellor" target="_blank" rel="noopener">Beyond Blue 1300 22 4636</a><a href="https://www.lifeline.org.au/" target="_blank" rel="noopener">Lifeline 13 11 14</a></div></div></section>`;
    }
    const oi=occupationIndex(a);
    const occ=OCC_COPY[oi];
    if(occ){
      html+=`<section class="support-note work-note" id="workSupport"><button class="support-toggle" type="button"><strong>${esc(occ.title)}</strong><span>▼</span></button><div class="support-body"><p>${esc(occ.body)}</p><b>Risk sources</b><ul>${occ.risks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><b>Helpful workplace steps</b><ul>${occ.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div></section>`;
    }
    area.innerHTML=html;
    area.querySelectorAll('.support-toggle').forEach(btn=>btn.addEventListener('click',()=>{const s=btn.closest('.support-note');s.classList.toggle('open');btn.querySelector('span:last-child').textContent=s.classList.contains('open')?'▲':'▼';}));
  }
  function factorHtml(k,i){const c=COPY[k];if(!c)return'';const why=Array.isArray(c.why)?`<ul>${c.why.map(a=>`<li>${a}</li>`).join('')}</ul>`:`<p>${c.why}</p>`;const links=k==='smoking'?`<div class="smoke-links"><a href="https://www.quit.org.au/en/how-to-quit/about-the-quitline-13-7848" target="_blank" rel="noopener">Quitline 13 7848</a><a href="https://www.health.gov.au/topics/smoking-vaping-and-tobacco/how-to-quit" target="_blank" rel="noopener">Quit info</a><a href="https://www.quit.org.au/en/support-and-resources/ways-to-get-in-touch" target="_blank" rel="noopener">More quit support</a></div>`:'';return `<article class="item ${k==='smoking'?'smoking':''}" data-i="${i}"><button class="item-btn" type="button"><span class="icon">${SVG[c.icon]}</span><span><span class="title">${c.title}</span><span class="sub">${c.sub}</span></span><span class="arrow">▼</span></button><div class="panel"><div class="block"><b>Meaning</b><p>${c.mean}</p></div><div class="block"><b>Why it matters</b>${why}</div>${links}</div></article>`;}
  function renderFactors(){const flagged=detectFactors().filter(k=>!['history','age','gender'].includes(k));const all=flagged;const root=document.getElementById('factorList');root.innerHTML=all.length?all.map(factorHtml).join(''):'<div class="empty">No lifestyle focus has been saved yet. Complete the risk tool to see personalised insights.</div>';root.querySelectorAll('.item-btn').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.item');item.classList.toggle('open');btn.querySelector('.arrow').textContent=item.classList.contains('open')?'▲':'▼';}));}
  document.addEventListener('DOMContentLoaded',function(){setupCard();support();renderFactors();});
})();
