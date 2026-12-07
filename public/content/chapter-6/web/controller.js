'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)],clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),mix=(a,b,t)=>a+(b-a)*t,pos=(el,x,y)=>el.setAttribute('transform',`translate(${x} ${y})`),op=(el,v)=>{el.style.opacity=String(v)};
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let players=[];
// Derived from Chapter 1 M4 v1.3 makePlayer: shared one-active playback, deterministic step endpoints.
function makePlayer(root,getStages,render,durations){
 const play=$('.play',root),prev=$('.prev',root),next=$('.next',root),count=$('.step-count',root),dots=$('.step-dots',root),title=$('.stage-title',root),copy=$('.stage-text',root);
 let idx=0,progress=1,playing=false,raf=0,started=0,elapsed=0;
 const stages=()=>getStages(),duration=()=>durations[idx]||1800;
 function paint(){render(idx,reduced.matches&&playing?(progress>=1?1:0):progress)}
 function controls(){const s=stages();title.textContent=s[idx][0];copy.textContent=s[idx][1];count.textContent=`Step ${idx+1} / ${s.length}`;dots.innerHTML=s.map((_,i)=>`<span class="${i===idx?'current':i<idx?'past':''}"></span>`).join('');prev.disabled=idx===0;next.disabled=idx===s.length-1;play.textContent=playing?'Pause':idx===s.length-1&&progress>=1?'Replay':'Play';root.dataset.step=idx;root.dataset.playing=String(playing)}
 function stop(){if(!playing)return;elapsed=duration()*progress;playing=false;cancelAnimationFrame(raf);raf=0;paint();controls()}
 function seek(i){playing=false;cancelAnimationFrame(raf);raf=0;idx=clamp(i,0,stages().length-1);progress=1;elapsed=0;paint();controls()}
 function frame(now){if(!playing)return;progress=Math.min(1,(elapsed+now-started)/duration());paint();if(progress>=1){if(idx===stages().length-1){stop();return}idx++;progress=0;elapsed=0;started=now;controls();paint()}raf=requestAnimationFrame(frame)}
 function begin(){if(playing){stop();return}players.forEach(p=>{if(p!==api)p.stop()});if(idx===stages().length-1&&progress===1){idx=0;progress=0;elapsed=0}else if(progress===1){if(idx===0){progress=0;elapsed=0}else{idx++;progress=0;elapsed=0}}else{elapsed=duration()*progress}playing=true;started=performance.now();controls();paint();raf=requestAnimationFrame(frame)}
 const api={stop,reset:()=>seek(0),seek};players.push(api);play.addEventListener('click',begin);prev.addEventListener('click',()=>seek(idx-1));next.addEventListener('click',()=>seek(idx+1));seek(0);return api;
}
function statePlayer(root,sets,durations){let mode=Object.keys(sets)[0];let active=-1,oldMode='';const stage= $('.visual-stage .state-host',root);const api=makePlayer(root,()=>sets[mode],(i,p)=>{if(i!==active||mode!==oldMode){active=i;oldMode=mode;stage.innerHTML=sets[mode][i][2]}if(!reduced.matches){$$('[data-move]',stage).forEach(el=>{const [x,y,x2,y2]=el.dataset.move.split(',').map(Number);pos(el,mix(x,x2,p),mix(y,y2,p))});$$('[data-fade]',stage).forEach(el=>op(el,mix(1,.16,p)))}else{$$('[data-move]',stage).forEach(el=>{const [x,y,x2,y2]=el.dataset.move.split(',').map(Number);pos(el,p>=1?x2:x,p>=1?y2:y)});$$('[data-fade]',stage).forEach(el=>op(el,p>=1?.16:1))}const q=reduced.matches?(p>=1?1:0):p;$$('[data-extend]',stage).forEach(el=>{const [x,y,x2,y2]=el.dataset.extend.split(',').map(Number);el.setAttribute('x2',mix(x,x2,q));el.setAttribute('y2',mix(y,y2,q))});$$('[data-reveal]',stage).forEach(el=>op(el,q>=Number(el.dataset.reveal)?1:0))},durations);$$('[data-mode]',root).forEach(b=>b.addEventListener('click',()=>{api.stop();mode=b.dataset.mode;$$('[data-mode]',root).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));api.reset()}));return api}
const stateData=JSON.parse($('#visual-state-data').textContent);for(const [id,config] of Object.entries(stateData))statePlayer(document.getElementById(id),config.sets,config.durations);
// Synaptic specialization uses the original C1 M4 renderRelease geometry and function, appended below.

// Adapted exact Chapter 1 M4 renderRelease; root changed to C6 component ID.
function renderRelease(i,p){const root=$('#C6-M5-V02'),svg=$('svg',root),outline=$('.pre-outline',svg),fusion=i>=3||(i===2&&p>.65);
 outline.setAttribute('d',fusion?outline.dataset.fused:outline.dataset.normal);
 const v=$('.release-vesicle',svg);pos(v,278,i===2?mix(149,151,clamp(p/.65)):149);op(v,fusion?0:1);
 op($('.fused-particles',svg),i===2&&fusion?1:0);
 op($('.ap-cue',svg),i===0?1:0);
 op($('.ca-gate',svg),i===0?1:0);
 op($('.ca-arrow',svg),i===1?1:0);
 $$('.ca-particle',svg).forEach((e,j)=>{let t=i===0?0:i===1?clamp(p*1.4-j*.18):1;let x=t<.8?mix(126+((j-1)*14),126,clamp(t/.2)):mix(126,146+j*14,clamp((t-.8)/.2));let y=mix(223+j*11,101+j*13,t);pos(e,x,y);op(e,i<=2?1:i===3?.35:0)});
 const starts=[[267,134],[285,132],[278,143],[269,150],[289,150],[279,155]], mid=[[244,218],[266,232],[283,220],[312,224],[330,216],[297,207]], end=[[218,243],[280,243],[342,243],[306,225],[260,218],[326,219]];
 $$('.released-particle',svg).forEach((e,j)=>{let a=i===3?starts[j]:mid[j],b=i===3?mid[j]:end[j],t=clamp(p*1.18-j*.035);e.setAttribute('cx',mix(a[0],b[0],t));e.setAttribute('cy',mix(a[1],b[1],t));op(e,i>=3?i===4&&j<3&&p>.84?0:1:0)});
 $$('.bound',svg).forEach(e=>op(e,i===4&&p>.84?1:0));
}
const differentiationStages=[['Contact established','After suitable partners meet, the two sides form a stable contact.'],['Specialization on both sides','The presynaptic side develops vesicles and release machinery, including SNARE proteins. Receptors accumulate on the postsynaptic side.'],['One functioning release event','Calcium entry triggers fusion; SNARE proteins help the vesicle and membrane fuse. Neurotransmitter is released and binds to receptors.']];
const differentiationRoot=$('#C6-M5-V02');
makePlayer(differentiationRoot,()=>differentiationStages,(i,p)=>{
 const s=$('svg',differentiationRoot);
 if(i<2){renderRelease(0,0);op($('.ap-cue',s),0);$$('.ca-particle',s).forEach(e=>op(e,0));op($('.ca-arrow',s),0);$$('.released-particle',s).forEach(e=>op(e,0));op($('.contact-early',s),i===0?1:0);const v=i===0?0:1;$$('[data-mature],.postsyn-receptor,.release-vesicle',s).forEach(e=>op(e,v));}
 else {$$('[data-mature],.postsyn-receptor,.release-vesicle',s).forEach(e=>op(e,1));op($('.contact-early',s),0);const n=Math.min(4,Math.floor(p*5));renderRelease(n,p===1?1:p*5-n);}
 s.setAttribute('viewBox',i===1?'0 -188 560 528':'0 0 560 340');$('.snare-detail',s).setAttribute('display',i===1?'inline':'none');if(i===1)pos($('.release-vesicle',s),278,149);
},[1800,2600,6600]);
// Accessible domain selection. Keep diagram and explanation synchronized.
$$('[data-explore]').forEach(btn=>btn.addEventListener('click',()=>{const root=btn.closest('figure');$$('[data-explore]',root).forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));$$('[data-domain]',root).forEach(d=>d.hidden=d.dataset.domain!==btn.dataset.explore)}));
// Artwork annotation: hover/focus, tap toggle, one label active per figure.
$$('.locator').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const on=b.getAttribute('aria-pressed')!=='true';$$('.locator',b.closest('figure')).forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',String(on));if(!on)b.blur()}));
document.addEventListener('click',e=>{if(!e.target.closest('.locator'))$$('.locator').forEach(x=>x.setAttribute('aria-pressed','false'))});document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('.locator').forEach(x=>x.setAttribute('aria-pressed','false'));if(document.activeElement.classList.contains('locator'))document.activeElement.blur()}});
// Formative checks: open responses are self-assessed, not graded by brittle keyword rules.
$$('form.check').forEach(form=>{
 const kind=form.dataset.kind,submit=$('[type=submit]',form),retry=$('.retry',form),feedback=$('.feedback',form),field=$('fieldset',form);let order=[];
 function orderUI(){if(kind!=='order')return;$('.order-result',form).textContent=order.length?order.map((v,i)=>`${i+1}. ${$(`[data-order="${v}"]`,form).textContent}`).join('  →  '):'Select the first event.';$$('[data-order]',form).forEach(b=>b.disabled=order.includes(b.dataset.order));submit.disabled=order.length!==3}
 function ready(){if(kind==='choice')submit.disabled=!$('input:checked',form);else if(kind==='open')submit.disabled=!$('textarea',form).value.trim();else orderUI()}
 form.addEventListener('change',ready);form.addEventListener('input',ready);
 $$('[data-order]',form).forEach(b=>b.addEventListener('click',()=>{if(!order.includes(b.dataset.order)){order.push(b.dataset.order);orderUI()}}));const clear=$('.clear-order',form);if(clear)clear.addEventListener('click',()=>{order=[];orderUI()});
 form.addEventListener('submit',e=>{e.preventDefault();let pass=null;if(kind==='choice'){const sel=$('input:checked',form);if(!sel)return;pass=sel.value===form.dataset.correct}else if(kind==='order'){if(order.length!==3)return;pass=order.join(',')===form.dataset.correct}else if(!$('textarea',form).value.trim())return;
 feedback.className='feedback'+(pass===true?' correct':pass===false?' incorrect':'');feedback.replaceChildren();const lead=document.createElement('strong');lead.textContent=pass===null?'Model answer: ':pass?'Correct. ':'Not quite. ';feedback.append(lead,document.createTextNode((pass===null||!pass?form.dataset.answer+' ':'')+form.dataset.explanation));feedback.hidden=false;field.disabled=true;submit.disabled=true;retry.hidden=false});
 retry.addEventListener('click',()=>{form.reset();field.disabled=false;feedback.hidden=true;retry.hidden=true;order=[];ready();const focus=$('input,textarea,[data-order]',field);if(focus)focus.focus()});ready();
});
// Chapter navigation uses normal hashes so Back/Forward and deep links work in an offline file.
const modules=$$('.module-page'),nav=$$('.module-nav a'),select=$('#module-select');let active=1;
function showModule(n,anchor){if(n<1||n>modules.length)n=1;players.forEach(p=>p.stop());active=n;modules.forEach(m=>m.hidden=Number(m.dataset.module)!==n);nav.forEach(a=>{if(a.dataset.module===String(n))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});select.value=String(n);$('#rail-sections').replaceChildren(...$$('.module-sections a',modules[n-1]).map(a=>a.cloneNode(true)));$('#progress-caption').textContent=`Module ${n} of ${modules.length}`;$('#progress-meter').style.width=`${n/modules.length*100}%`;document.title=`NeuroScope | ${$('h1',modules[n-1]).textContent}`;
 requestAnimationFrame(()=>{const target=anchor&&document.getElementById(anchor);if(target&&anchor!==`m${n}`){target.scrollIntoView({block:'start'});}else window.scrollTo(0,0)});
}
function navigate(){const h=decodeURIComponent(location.hash.slice(1));const el=document.getElementById(h);const mod=el?.closest('.module-page');showModule(mod?Number(mod.dataset.module):/^m[1-6]$/.test(h)?Number(h[1]):1,h)}
select.addEventListener('change',()=>location.hash='m'+select.value);window.addEventListener('hashchange',navigate);document.addEventListener('visibilitychange',()=>{if(document.hidden)players.forEach(p=>p.stop())});window.addEventListener('pagehide',()=>players.forEach(p=>p.stop()));navigate();
