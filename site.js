/* Shakha 360 website (redesign, 4 Dec 2026). One file for every page; each part runs only where its markup is. */
(function(){
 'use strict';
 var d=document,root=d.documentElement,UP=root.getAttribute('data-up')||'';
 var $=function(i){return d.getElementById(i)},$$=function(s,p){return Array.prototype.slice.call((p||d).querySelectorAll(s))};
 var esc=function(t){var e=d.createElement('div');e.textContent=t==null?'':String(t);return e.innerHTML};
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

 /* ---- Settings you can change ---- */
 var APP='https://shakha360-327918432563.asia-south1.run.app/exec';
 var CONTACT_EMAIL='hello@shakha360.com';
 var DEMO_VIDEO='PJOTcPa2bgM';
 var TUTORIALS=[
  {t:'Raise your first GST invoice',id:'mLc5D3-HuL8',len:'1:18'},
  {t:'Add a branch and its partners',id:'hHl0QsiPlEg',len:'1:40'},
  {t:'Mark a return filed with the UDIN',id:'PMHco6sEf74',len:'1:01'},
  {t:'Ask clients for documents',id:'t_Db41IpkFY',len:'1:31'},
  {t:'Prepare a yearly engagement letter',id:'4obn-gepK0Q',len:'1:07'},
  {t:'Send payment reminders',id:'g4l69yBV1zA',len:'1:13'}];

 /* light and dark: the visitor's choice is kept; until they choose, the device's setting is followed */
 var tg=$('tgl');
 function setTheme(t,keep){root.setAttribute('data-theme',t);if(tg)tg.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode');
  var m=d.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#041810':'#062A1E';if(keep){try{localStorage.setItem('shakha-theme',t)}catch(e){}}}
 setTheme(root.getAttribute('data-theme')||'light');
 if(tg)tg.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark',true)});
 if(window.matchMedia){var mq=matchMedia('(prefers-color-scheme: dark)'),on=function(e){var s=null;try{s=localStorage.getItem('shakha-theme')}catch(x){}if(!s)setTheme(e.matches?'dark':'light')};
  if(mq.addEventListener)mq.addEventListener('change',on)}

 /* menu */
 var mb=$('mb'),nav=$('nav'),hd=d.querySelector('.hd');
 function menu(o){nav.classList.toggle('open',o);hd.classList.toggle('menu',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Close menu':'Menu');var mu=mb.querySelector('use');if(mu)mu.setAttribute('href',o?'#i-x':'#i-menu');d.body.style.overflow=o?'hidden':''}
 if(mb){mb.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)})
  /* turned sideways or made wide with the menu open: the menu closes, so the page is never left locked */
  if(window.matchMedia){var mq=matchMedia('(min-width:1061px)'),mqf=function(){if(mq.matches&&nav.classList.contains('open'))menu(false)};if(mq.addEventListener)mq.addEventListener('change',mqf);else if(mq.addListener)mq.addListener(mqf)}
  /* back from another page with the menu left open */
  window.addEventListener('pageshow',function(){if(nav.classList.contains('open'))menu(false)})}
 var dds=$$('.dd');
 function closeDd(x){dds.forEach(function(q){if(q!==x){q.classList.remove('open');q.querySelector('button').setAttribute('aria-expanded','false')}})}
 dds.forEach(function(q){var b=q.querySelector('button');
  b.addEventListener('click',function(e){e.stopPropagation();var o=!q.classList.contains('open');closeDd(q);q.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});
  if(window.matchMedia&&matchMedia('(hover:hover) and (min-width:1061px)').matches){var t;
   q.addEventListener('mouseenter',function(){clearTimeout(t);closeDd(q);q.classList.add('open');b.setAttribute('aria-expanded','true')});
   q.addEventListener('mouseleave',function(){t=setTimeout(function(){q.classList.remove('open');b.setAttribute('aria-expanded','false')},160)})}});
 d.addEventListener('click',function(e){if(!e.target.closest('.dd'))closeDd()});
 d.addEventListener('keydown',function(e){if(e.key!=='Escape')return;var o=d.querySelector('.dd.open');if(o){closeDd();o.querySelector('button').focus()}else if(nav&&nav.classList.contains('open')){menu(false);mb.focus()}});

 /* the hero: one screen of the app at a time */
 var tabs=$$('.tabs button');
 if(tabs.length){var pick=function(b,focus){tabs.forEach(function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;var im=$(x.getAttribute('aria-controls'));im.hidden=!on;im.classList.toggle('in',on)});if(focus)b.focus()};
  tabs.forEach(function(b,i){b.addEventListener('click',function(){pick(b)});
   b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();pick(tabs[(i+k+tabs.length)%tabs.length],true)}})})}

 /* the moving line can be stopped */
 var mqp=$('mqp');if(mqp){if(reduce)mqp.hidden=true;mqp.addEventListener('click',function(){var m=d.querySelector('.mq'),p=m.classList.toggle('paused');mqp.textContent=p?'Play':'Pause';mqp.setAttribute('aria-pressed',p)})}

 /* Showing: whole firm, head office or a branch (made-up figures) */
 var seg=$('seg');
 if(seg){var F={all:[22,20,'2,16,000','2,74,055'],ho:[16,12,'1,48,000','1,90,300'],mnr:[4,5,'42,000','51,755'],udr:[2,3,'26,000','32,000']};
  seg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;$$('button',seg).forEach(function(x){x.setAttribute('aria-pressed',x===b)});
   var v=F[b.dataset.o];['k1','k2','k3','k4'].forEach(function(id,i){var el=$(id);el.textContent=(i>1?'₹':'')+v[i];el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick')});
   $('kWho').textContent=b.textContent})}

 /* the bar that follows the reader, once past the top; closed for the visit when dismissed */
 var st=$('stick');
 if(st){var gone=false;try{gone=sessionStorage.getItem('shakha-stick')==='0'}catch(e){}
  var top=d.querySelector('.hero,.ph'),endB=d.querySelector('main>.end'),see=function(){if(gone)return;var y=window.scrollY||0,h=top?top.offsetHeight:600,near=endB&&endB.getBoundingClientRect().top<innerHeight;
   if(y>h*0.7&&!near)st.removeAttribute('data-off');else st.setAttribute('data-off','')};
  if(!gone){addEventListener('scroll',see,{passive:true});see()}
  st.querySelector('.x').addEventListener('click',function(){gone=true;st.setAttribute('data-off','');try{sessionStorage.setItem('shakha-stick','0')}catch(e){}})}

 /* demo video and tutorials: YouTube loads only after a click */
 var v=$('video');
 if(v){var yt=function(id){return 'https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0'};
  v.innerHTML='<button type="button"><span class="pl" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span><b>Shakha 360 in 3 minutes</b><small>Billing, the To Do list, client documents and branches</small><span class="vh">Play the demo video</span></button>';
  v.querySelector('button').addEventListener('click',function(){v.innerHTML='<iframe src="'+yt(DEMO_VIDEO)+'" title="Shakha 360 demo video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>'})}
 $$('[data-tuts]').forEach(function(u){u.innerHTML=TUTORIALS.map(function(t){return '<li><a href="https://www.youtube.com/watch?v='+encodeURIComponent(t.id)+'" target="_blank" rel="noopener"><svg class="ico" aria-hidden="true"><use href="#i-playc"/></svg>'+esc(t.t)+'<em>'+esc(t.len)+'</em></a></li>'}).join('')});

 /* prices, read live from Shakha 360; the figures written in the page stay if this cannot be read */
 var rs=function(n){return Math.round(+n||0).toLocaleString('en-IN')},P={price:10000,logins:5,extra:800,branch:5000,brLogins:2,bf:2000,days:15};
 function fill(){$$('[data-p]').forEach(function(el){var k=el.getAttribute('data-p');el.textContent=k==='logins'||k==='brLogins'||k==='days'?P[k]:'₹'+rs(P[k])});calc()}
 var n={lg:0,br:0,bf:0};
 function calc(){if(!$('c_tot'))return;var t=P.price+n.lg*P.extra+n.br*P.branch+n.bf*P.bf,ln=function(a,b){return '<div><span>'+a+'</span><b>₹'+rs(b)+'</b></div>'};
  $('c_lines').innerHTML=ln('The plan, '+P.logins+' logins',P.price)+(n.lg?ln('Extra logins ('+n.lg+' × ₹'+rs(P.extra)+')',n.lg*P.extra):'')+(n.br?ln('Branches ('+n.br+' × ₹'+rs(P.branch)+')',n.br*P.branch):'')+(n.bf?ln('Billing firms ('+n.bf+' × ₹'+rs(P.bf)+')',n.bf*P.bf):'');
  ['lg','br','bf'].forEach(function(k){$('c_'+k).textContent=n[k]});var l=P.logins+n.lg+n.br*P.brLogins;
  $('c_tot').textContent='₹'+rs(t);$('c_sum').textContent=l+' logins'+(n.br?', '+(n.br+1)+' offices':', head office')+(n.bf?', '+n.bf+' billing firm'+(n.bf===1?'':'s'):'');
  var buy=$('c_buy');if(buy)buy.href=UP+'app/?register=1&buy=1&calc='+n.lg+'-'+n.br+'-'+n.bf}
 var cg=$('calc');if(cg)cg.addEventListener('click',function(e){var b=e.target.closest('[data-c]');if(!b)return;var k=b.dataset.c;n[k]=Math.max(0,Math.min(50,n[k]+(+b.dataset.d)));calc()});
 if(d.querySelector('[data-p]')){calc();
  fetch(UP+'shakha-config.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).catch(function(){return null}).then(function(c){if(c&&/^https:\/\//.test(c.api||''))APP=c.api;return fetch(APP+'?plans=1',{credentials:'omit',redirect:'follow',cache:'no-store'})}).then(function(r){return r.json()}).then(function(j){
   if(!j||!j.one||!j.plans||!j.plans[0])return;var p=j.plans[0];
   P={price:+p.price||P.price,logins:+p.logins||P.logins,extra:+j.extraPrice||P.extra,branch:+j.branchPrice||P.branch,brLogins:+j.branchLogins||P.brLogins,bf:+j.bfPrice||P.bf,days:+j.trialDays||P.days};fill()}).catch(function(){})}

 /* contact form: checks the fields, then sends the request to Shakha 360, which emails it to the team. If it cannot be sent,
    the visitor is offered their own email app. */
 var f=$('cForm');
 if(f){var done=$('cDone');
  var rules={cName:['Enter your name.'],cFirm:['Enter your firm’s name.'],cMail:['Enter your email address.','Enter an email address like name@firm.com.'],cTel:['Enter your mobile number.','Enter a mobile number with at least 10 digits.']};
  var check=function(id){var el=$(id),m='';if(!el.value.trim())m=rules[id][0];else if(el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()))m=rules[id][1];else if(el.type==='tel'&&(el.value.replace(/\D/g,'').length<10))m=rules[id][1];
   $(id+'E').textContent=m;if(m)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid');return !m};
  Object.keys(rules).forEach(function(id){$(id).addEventListener('blur',function(){if($(id).value)check(id)});$(id).addEventListener('input',function(){if($(id).getAttribute('aria-invalid'))check(id)})});
  f.addEventListener('submit',function(ev){ev.preventDefault();done.textContent='';
   var bad=Object.keys(rules).filter(function(id){return !check(id)});if(bad.length){$(bad[0]).focus();return}
   var g=function(k){return (f.elements[k].value||'').trim()},want=f.querySelector('input[name=want]:checked').value;
   var body=['I would like '+want.toLowerCase()+'.','','Name: '+g('name'),'Firm: '+g('firm'),'Email: '+g('email'),'Mobile: '+g('phone'),'City: '+(g('city')||'-'),'Branches: '+g('branches'),'',g('msg')].join('\n');
   var mailto='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent((want==='A live demo'?'Demo request: ':'Question: ')+g('firm'))+'&body='+encodeURIComponent(body);
   var btn=$('cSend'),lbl=btn.textContent;btn.disabled=true;btn.textContent='Sending…';done.className='fDone';
   var say=function(t,link){done.textContent=t;if(link){var a=d.createElement('a');a.href=mailto;a.textContent='Send it from your email app instead';done.appendChild(d.createTextNode(' '));done.appendChild(a)}};
   var end=function(){btn.disabled=false;btn.textContent=lbl};
   fetch(APP,{method:'POST',credentials:'omit',redirect:'follow',cache:'no-store',body:JSON.stringify({site:'enquiry',want:want==='A live demo'?'demo':'question',name:g('name'),firm:g('firm'),email:g('email'),phone:g('phone'),city:g('city'),branches:g('branches'),msg:g('msg'),web:g('web')})})
    .then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})
    .then(function(j){end();if(j&&j.ok===true){var to=g('email'),who=g('name').split(/\s+/)[0];f.reset();done.textContent='';
       $('cThH').textContent='Thank you'+(who?', '+who:'')+'.';$('cThP').textContent='Your request has reached Team Shakha 360. We will reply to '+to+'.';$('cHead').textContent=want==='A live demo'?'Demo requested':'Question sent';
       $('cBadge').hidden=false;$('cThanks').hidden=false;f.classList.add('sent');$('cThanks').focus({preventScroll:true});f.scrollIntoView({block:'nearest',behavior:reduce?'auto':'smooth'});return}
      done.className='fDone bad';if(j&&j.ok===false&&j.error)say(j.error,/write to/.test(j.error));else say('This could not be sent just now.',true)})
    .catch(function(){end();done.className='fDone bad';say('This could not be sent just now.',true)})});
  $('cAgain').addEventListener('click',function(){f.classList.remove('sent');$('cThanks').hidden=true;$('cBadge').hidden=true;$('cHead').textContent='Request a demo';$('cName').focus()});
  $$('[data-demo]').forEach(function(a){a.addEventListener('click',function(){f.querySelector('input[value="A live demo"]').checked=true})})}

 /* the contact button: opens its three choices; a choice made on another page is remembered until the form is reached */
 var fab=$('fab'),fb=$('fabb'),fm=$('fabm');
 function setWant(v){var r=d.querySelector('#cForm input[name=want][value="'+(v==='demo'?'A live demo':'An answer to a question')+'"]');if(r){r.checked=true;var again=$('cAgain');if(f&&f.classList.contains('sent')&&again)again.click();return true}return false}
 if(fab){var fabSet=function(o){fab.classList.toggle('open',o);fm.hidden=!o;fb.setAttribute('aria-expanded',o);fb.setAttribute('aria-label',o?'Close':'Contact us')};
  fb.addEventListener('click',function(e){e.stopPropagation();fabSet(fm.hidden)});
  fm.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var w=a.getAttribute('data-want');if(w){if(!setWant(w)){try{sessionStorage.setItem('shakha-want',w)}catch(x){}}}fabSet(false)});
  d.addEventListener('click',function(e){if(!fm.hidden&&!e.target.closest('#fab'))fabSet(false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!fm.hidden){fabSet(false);fb.focus()}});
  /* where the contact form is on screen the button steps aside */
  var ft=function(){fab.classList.toggle('top',(window.pageYOffset||0)<260&&d.documentElement.scrollHeight-window.innerHeight>500&&fm.hidden)};ft();window.addEventListener('scroll',ft,{passive:true});
  var cs=$('contact');if(cs&&'IntersectionObserver' in window){new IntersectionObserver(function(es){es.forEach(function(x){fab.classList.toggle('away',x.isIntersecting);if(x.isIntersecting&&!fm.hidden)fabSet(false)})},{rootMargin:'-25% 0px -25% 0px'}).observe(cs)}
  try{var w0=sessionStorage.getItem('shakha-want');if(w0&&setWant(w0))sessionStorage.removeItem('shakha-want')}catch(x){}}

 /* policy pages: the section being read is marked in the list */
 /* the contents list: open on a wide screen, folded on a phone, and it folds again once a section is picked there */
 var td=d.querySelector('.tocd');if(td&&window.matchMedia){var tw=matchMedia('(min-width:901px)');td.open=tw.matches;td.addEventListener('click',function(e){if(tw.matches&&e.target.closest('summary'))e.preventDefault();else if(!tw.matches&&e.target.closest('ol a'))td.open=false});var tf=function(){td.open=tw.matches};if(tw.addEventListener)tw.addEventListener('change',tf)}
 var toc=$$('.toc ol a');
 if(toc.length&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)toc.forEach(function(a){if(a.getAttribute('href')==='#'+x.target.id)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})})},{rootMargin:'-90px 0px -65% 0px'});
  $$('.doc h2[id]').forEach(function(h){io.observe(h)})}

 /* Sakhi's page: one command at a time. It goes round once by itself and stops at the first touch. */
 var sks=$('sks');
 if(sks){var qs=$$('.skq',sks),tbs=$$('.skt button',sks),tm=[],auto=!reduce,at=0;
  var stop=function(){tm.forEach(clearTimeout);tm=[]},wait=function(ms,fn){tm.push(setTimeout(fn,ms))};
  var rest=function(q){q.classList.remove('typing','busy','sent','press');q.querySelector('.skw').textContent=q.querySelector('.skr').textContent};
  var play=function(i,focus){stop();at=i;qs.forEach(function(x,n){rest(x);x.classList.remove('done');x.classList.toggle('on',n===i)});
   tbs.forEach(function(x,n){x.setAttribute('aria-selected',n===i);x.tabIndex=n===i?0:-1});if(focus)tbs[i].focus();if(reduce)return;
   var q=qs[i],w=q.querySelector('.skw'),t=q.querySelector('.skr').textContent,n=0,step=Math.min(34,1300/t.length);w.textContent='';q.classList.add('typing');
   var key=function(){w.textContent=t.slice(0,++n);if(n<t.length)wait(step,key);else wait(220,function(){q.classList.remove('typing');q.classList.add('busy','sent');wait(160,function(){q.classList.remove('sent')});
     wait(460,function(){q.classList.remove('busy');if(q.querySelector('.skb'))wait(1300,function(){q.classList.add('press');wait(160,function(){q.classList.remove('press');q.classList.add('done')})});
      if(auto)wait(3400,function(){if(at<qs.length-1)play(at+1);else{auto=false;play(0)}})})})};wait(180,key)};
  tbs.forEach(function(b,i){b.addEventListener('click',function(){auto=false;play(i)});
   b.addEventListener('keydown',function(e){var g=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(g){e.preventDefault();auto=false;play((i+g+tbs.length)%tbs.length,true)}})});
  if(!reduce&&'IntersectionObserver' in window)new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting)play(at);else{stop();rest(qs[at])}})},{threshold:.35}).observe(sks)}
})();
