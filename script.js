/* ===================== NAV / VIEW ROUTING ===================== */
function goTo(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  document.getElementById('view-'+view).classList.add('active');
  window.scrollTo({top:0,behavior:'instant' in window ? 'instant':'auto'});
  closeNav();
}
function closeNav(){
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('navBurger').setAttribute('aria-expanded','false');
}
document.getElementById('navBurger').addEventListener('click',()=>{
  const links=document.getElementById('navLinks');
  const open=links.classList.toggle('open');
  document.getElementById('navBurger').setAttribute('aria-expanded',String(open));
});

/* ===================== THEME TOGGLE (in-memory) ===================== */
const themeToggle=document.getElementById('themeToggle');
themeToggle.addEventListener('click',()=>{
  const body=document.body;
  const next=body.getAttribute('data-theme')==='dark'?'light':'dark';
  body.setAttribute('data-theme',next);
});

/* ===================== HERO PULSE ANIMATION ===================== */
(function animatePulse(){
  const path=document.getElementById('pulsePath');
  const points=["M0,90 L40,90 L55,40 L70,140 L90,90 L400,90","M0,90 L60,90 L75,55 L95,125 L115,90 L400,90","M0,90 L100,90 L115,30 L135,150 L155,90 L400,90"];
  let i=0;
  setInterval(()=>{ i=(i+1)%points.length; path.setAttribute('d',points[i]); },1400);
})();

/* ===================== FEATURES ===================== */
const features=[
  {icon:'⏱',title:'Lead time tracking',desc:'See the real time from first commit to production, broken down by service.'},
  {icon:'🔗',title:'30+ integrations',desc:'Connect GitHub, GitLab, Jira, PagerDuty and CI providers in minutes.'},
  {icon:'📈',title:'Trend digests',desc:'Weekly summaries land in Slack with the three metrics that moved most.'},
  {icon:'🚨',title:'Incident correlation',desc:'Pulse links incidents back to the deploys that likely caused them.'},
  {icon:'🧩',title:'Custom dashboards',desc:'Build views per team, per service, or per on-call rotation.'},
  {icon:'🔒',title:'SOC 2 Type II',desc:'Enterprise-grade access controls and audit logs, on every plan.'}
];
document.getElementById('featuresGrid').innerHTML=features.map(f=>`
  <div class="feature-card">
    <div class="feature-icon" aria-hidden="true" style="font-size:20px;">${f.icon}</div>
    <h3>${f.title}</h3>
    <p>${f.desc}</p>
  </div>`).join('');

/* ===================== TESTIMONIALS ===================== */
const testimonials=[
  {quote:"Pulse is the first tool where our retros argue about data, not memory.",name:"Noman Ali",role:"VP Engineering, Fernway",init:"JR"},
  {quote:"We cut lead time by a third just by seeing where the queue actually was.",name:"Ahmed Nair",role:"Eng Manager, Hooplink",init:"PN"},
  {quote:"Leadership finally trusts our velocity numbers because they can see the source.",name:"Tomas Berg",role:"CTO, Castframe",init:"TB"}
];
const testiWrap=document.getElementById('testiWrap');
testiWrap.innerHTML=`
  <div id="testiSlides">${testimonials.map((t,i)=>`
    <div class="testi-slide ${i===0?'active':''}" data-i="${i}">
      <p class="testi-quote">“${t.quote}”</p>
      <div class="testi-person">
        <div class="testi-avatar">${t.init}</div>
        <div class="testi-name">${t.name}</div>
        <div class="testi-role">${t.role}</div>
      </div>
    </div>`).join('')}</div>
  <div class="testi-dots">${testimonials.map((_,i)=>`<button aria-label="Show testimonial ${i+1}" class="${i===0?'active':''}" onclick="showTesti(${i})"></button>`).join('')}</div>`;
let testiIndex=0;
function showTesti(i){
  testiIndex=i;
  document.querySelectorAll('.testi-slide').forEach(s=>s.classList.toggle('active',+s.dataset.i===i));
  document.querySelectorAll('.testi-dots button').forEach((b,bi)=>b.classList.toggle('active',bi===i));
}
setInterval(()=>showTesti((testiIndex+1)%testimonials.length),5500);

/* ===================== PRICING ===================== */
const plans=[
  {name:'Starter',desc:'For small teams getting their first signal.',monthly:0,yearly:0,features:['Up to 10 engineers','2 integrations','7-day history','Community support']},
  {name:'Team',desc:'For teams shipping every day.',monthly:49,yearly:39,features:['Up to 50 engineers','Unlimited integrations','1-year history','Slack digests','Priority support'],featured:true},
  {name:'Scale',desc:'For orgs with multiple teams and services.',monthly:129,yearly:103,features:['Unlimited engineers','SSO + SOC 2 controls','Unlimited history','Custom dashboards','Dedicated success manager']}
];
const checkSvg='<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M4 12l5 5L20 6" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function renderPricing(yearly){
  document.getElementById('pricingGrid').innerHTML=plans.map(p=>`
    <div class="price-card ${p.featured?'featured':''}">
      <div class="price-name">${p.name}</div>
      <div class="price-desc">${p.desc}</div>
      <div class="price-amount mono">$${yearly?p.yearly:p.monthly}<span> /mo${p.monthly?(yearly?' billed yearly':''):''}</span></div>
      <ul class="price-list">${p.features.map(f=>`<li>${checkSvg}${f}</li>`).join('')}</ul>
      <button class="btn ${p.featured?'btn-primary':'btn-ghost'} btn-block" onclick="goTo('onboarding')">${p.monthly===0?'Start free':'Start trial'}</button>
    </div>`).join('');
}
renderPricing(false);
const billingSwitch=document.getElementById('billingSwitch');
billingSwitch.addEventListener('click',()=>{
  const on=billingSwitch.classList.toggle('on');
  billingSwitch.setAttribute('aria-pressed',String(on));
  renderPricing(on);
});

/* ===================== FAQ ===================== */
const faqs=[
  {q:'How does Pulse connect to our tools?',a:'Pulse uses read-only OAuth connections to GitHub, GitLab, Jira, CI providers and incident tools. No code changes or agents required.'},
  {q:'Is our code or data ever stored?',a:'Pulse stores metadata about events — timestamps, authors, status — never source code or secrets.'},
  {q:'Can we self-host Pulse?',a:'Scale plan customers can run Pulse in a dedicated single-tenant environment within their own cloud account.'},
  {q:'What happens after the free trial?',a:'You can downgrade to Starter at any time. We never charge automatically without an explicit upgrade.'},
  {q:'Do you offer discounts for startups?',a:'Yes — teams under two years old with fewer than 10 engineers get 50% off the Team plan for the first year.'}
];
document.getElementById('faqList').innerHTML=faqs.map((f,i)=>`
  <div class="faq-item" data-i="${i}">
    <button class="faq-q" onclick="toggleFaq(${i})" aria-expanded="false">
      ${f.q}
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    </button>
    <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
  </div>`).join('');
function toggleFaq(i){
  const item=document.querySelector(`.faq-item[data-i="${i}"]`);
  const open=item.classList.toggle('open');
  item.querySelector('.faq-q').setAttribute('aria-expanded',String(open));
}

/* ===================== CONTACT FORM VALIDATION ===================== */
document.getElementById('contactForm').addEventListener('submit',function(e){
  e.preventDefault();
  let ok=true;
  const name=document.getElementById('contact-name');
  const email=document.getElementById('contact-email');
  const msg=document.getElementById('contact-message');
  ok = validateField(name, name.value.trim().length>0) && ok;
  ok = validateField(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) && ok;
  ok = validateField(msg, msg.value.trim().length>5) && ok;
  if(ok){
    document.getElementById('contactSuccess').style.display='block';
    this.reset();
    document.querySelectorAll('#contactForm .field').forEach(f=>f.classList.remove('invalid'));
  }
});
function validateField(input,isValid){
  const field=input.closest('.field');
  field.classList.toggle('invalid',!isValid);
  return isValid;
}

/* ===================== ONBOARDING ===================== */
const stepLabels=['Account','Team','Goals','Review'];
let currentStep=1;
const totalSteps=4;
function renderProgress(){
  const track=document.getElementById('progressTrack');
  track.innerHTML=stepLabels.map((label,i)=>{
    const n=i+1;
    const state=n<currentStep?'done':(n===currentStep?'active':'');
    const fill=n<currentStep?'fill':'';
    return `<div class="progress-step ${state}">
      <div class="progress-line ${fill}"></div>
      <div class="bubble">${n<currentStep?'✓':n}</div>
      <div class="label">${label}</div>
    </div>`;
  }).join('');
}
renderProgress();
function showStep(n){
  document.querySelectorAll('.onboard-step').forEach(s=>{
    s.style.display = (+s.dataset.step===n) ? 'block':'none';
  });
  if(n<=4){ currentStep=n; renderProgress(); }
}
function nextStep(){ showStep(currentStep+1); if(currentStep===4) buildReview(); }
function prevStep(){ showStep(currentStep-1); }

document.querySelectorAll('#goalChoices .choice').forEach(c=>{
  c.addEventListener('click',()=>{
    setTimeout(()=>c.classList.toggle('selected', c.querySelector('input').checked),0);
  });
});

function validateStep(n){
  let ok=true;
  if(n===1){
    ok = checkReq('onboarding-full-name', v=>v.trim().length>0) && ok;
    ok = checkReq('onboarding-email', v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) && ok;
    ok = checkReq('onboarding-password', v=>v.length>=8) && ok;
  } else if(n===2){
    ok = checkReq('onboarding-company-name', v=>v.trim().length>0) && ok;
    ok = checkReq('onboarding-team-size', v=>v!=='') && ok;
    ok = checkReq('onboarding-role', v=>v!=='') && ok;
  } else if(n===3){
    const any=[...document.querySelectorAll('#goalChoices input')].some(i=>i.checked);
    document.getElementById('goalError').style.display = any ? 'none' : 'block';
    ok = any;
  }
  return ok;
}
function checkReq(id,fn){
  const el=document.getElementById(id);
  const valid=fn(el.value);
  el.closest('.field').classList.toggle('invalid',!valid);
  return valid;
}

function buildReview(){
  const goals=[...document.querySelectorAll('#goalChoices input:checked')].map(i=>i.parentElement.textContent.trim());
  const rows=[
    ['Name',document.getElementById('onboarding-full-name').value],
    ['Email',document.getElementById('onboarding-email').value],
    ['Company',document.getElementById('onboarding-company-name').value],
    ['Team size',document.getElementById('onboarding-team-size').value],
    ['Role',document.getElementById('onboarding-role').value],
    ['Goals',goals.join(', ')||'—']
  ];
  document.getElementById('reviewBlock').innerHTML=rows.map(([k,v])=>`
    <div class="review-row"><span class="review-key">${k}</span><span class="review-value">${v}</span></div>`).join('');
}
function finishOnboarding(){
  document.getElementById('successCompany').textContent=document.getElementById('onboarding-company-name').value||'your team';
  showStep(5);
  document.getElementById('progressTrack').style.display='none';
}

/* ===================== DASHBOARD ===================== */
const cards=[
  {label:'Deploys this week',value:'38',trend:'+12%',up:true},
  {label:'Avg. lead time',value:'2.1h',trend:'-18%',up:true},
  {label:'Change fail rate',value:'0.6%',trend:'+0.2%',up:false},
  {label:'Open incidents',value:'1',trend:'-2',up:true}
];
function sparkPath(seed){
  let d=`M0,28`; let x=0;
  for(let i=0;i<8;i++){ x+=14; const y=8+((seed*(i+3))%20); d+=` L${x},${y}`; }
  return d;
}
document.getElementById('cardsGrid').innerHTML=cards.map((c,i)=>`
  <div class="metric-card">
    <div class="top-row">
      <span class="label">${c.label}</span>
      <span class="trend ${c.up?'up':'down'}">${c.trend}</span>
    </div>
    <div class="value">${c.value}</div>
    <svg class="spark" viewBox="0 0 112 32" preserveAspectRatio="none"><path d="${sparkPath(i+3)}" fill="none" stroke="${c.up?'#3DDC84':'#E25C5C'}" stroke-width="2" stroke-linecap="round"/></svg>
  </div>`).join('');

const barData=[14,22,18,30,26,12,19];
const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
document.getElementById('barChart').innerHTML=barData.map((v,i)=>`
  <div class="bar" style="height:${v*4}px"><span>${days[i]}</span></div>`).join('');

const activity=[
  {text:'Deploy <strong>api-gateway v2.14</strong> succeeded in 4m 12s',time:'12 minutes ago'},
  {text:'<strong>Priya Nair</strong> opened PR #482 — fix retry backoff',time:'47 minutes ago'},
  {text:'Incident <strong>INC-103</strong> resolved — checkout latency',time:'2 hours ago'},
  {text:'Deploy <strong>billing-service v5.2</strong> succeeded in 2m 50s',time:'5 hours ago'},
  {text:'<strong>Asadullah Riaz</strong> merged PR #479 — cache layer rewrite',time:'Yesterday'}
];
document.getElementById('activityList').innerHTML=activity.map(a=>`
  <li class="activity-item">
    <div class="activity-dot"></div>
    <div><div class="activity-text">${a.text}</div><div class="activity-time">${a.time}</div></div>
  </li>`).join('');

document.querySelectorAll('#dashNav button').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('#dashNav button').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('dashTitle').textContent=btn.dataset.tab;
  });
});
