(function(){
  const DRAFT_KEY=`${KEY}-workout-draft-v1`;
  let restoring=false,saveTimer=null,offerChecked=false;

  function readDraft(){
    try{
      const draft=JSON.parse(localStorage.getItem(DRAFT_KEY));
      if(!draft||!Array.isArray(draft.exercises)||!draft.exercises.length)throw 0;
      if(Date.now()-new Date(draft.savedAt).getTime()>14*86400000){localStorage.removeItem(DRAFT_KEY);return null}
      return draft;
    }catch{localStorage.removeItem(DRAFT_KEY);return null}
  }
  function injectDraftUI(){
    if($('draftStatus'))return;
    const status=document.createElement('div');status.id='draftStatus';status.className='draft-status';
    status.innerHTML='<span><i></i>训练草稿自动保存</span><small id="draftSavedAt">填写重量后开始保存</small>';
    const banner=document.createElement('div');banner.id='draftBanner';banner.className='draft-banner';banner.hidden=true;
    banner.innerHTML='<div><b>发现未完成的训练</b><span id="draftDescription"></span></div><div class="draft-actions"><button id="resumeDraft" type="button">继续上次训练</button><button id="discardDraft" class="secondary" type="button">开始新训练</button></div>';
    const head=document.querySelector('.today-workout .today-head');head.after(status,banner);
    $('resumeDraft').onclick=restoreDraft;
    $('discardDraft').onclick=()=>{if(confirm('放弃上次未完成的训练草稿，开始新的训练？')){localStorage.removeItem(DRAFT_KEY);$('draftBanner').hidden=true;$('draftSavedAt').textContent='旧草稿已清除';offerChecked=true}};
  }
  function setStatus(text){if($('draftSavedAt'))$('draftSavedAt').textContent=text}
  function planLabel(index){return plans[index]?.title||'自定义训练'}
  function showDraftOffer(){
    if(offerChecked)return;
    injectDraftUI();const draft=readDraft();offerChecked=true;
    if(!draft){$('draftBanner').hidden=true;return}
    const saved=new Date(draft.savedAt),done=draft.exercises.flatMap(x=>x.sets||[]).filter(x=>x.done).length;
    $('draftDescription').textContent=`${planLabel(draft.selectedPlan)}｜已完成${done}组｜${saved.toLocaleString('zh-CN')}自动保存`;
    $('draftBanner').hidden=false;setStatus('有一份未完成草稿等待处理');
  }
  function captureDraft(){
    if(restoring||!$('setTracker'))return;
    const warmup=[...document.querySelectorAll('.warmup-step')].map(x=>x.querySelector('.warmup-check')?.checked||false);
    const exercises=[...document.querySelectorAll('#setTracker .exercise-track')].map(card=>({
      name:card.dataset.name,
      reps:card.dataset.reps||'8–12',
      skipped:card.classList.contains('skipped'),
      superset:card.querySelector('.superset-next')?.checked||false,
      sets:[...card.querySelectorAll('.set-box')].map(box=>({
        done:box.querySelector('.set-check')?.checked||false,
        kg:box.querySelector('.kg')?.value||'',
        reps:box.querySelector('.reps')?.value||'',
        setType:box.querySelector('.set-type')?.value||'work',
        rir:box.querySelector('.rir')?.value??''
      }))
    }));
    const meaningful=warmup.some(Boolean)||exercises.some(ex=>ex.skipped||ex.sets.some(s=>s.done||s.kg||s.reps||(s.rir!==''&&s.rir!=='2')));
    if(!meaningful&&![...document.querySelectorAll('#setTracker .set-type, #setTracker .superset-next')].some(x=>x.type==='checkbox'?x.checked!==x.defaultChecked:x.value!==(x.dataset.initial||'work')))return;
    const now=new Date(),draft={version:1,savedAt:now.toISOString(),startedAt:window.fitnessUpgrade.getSessionStartedAt()||now.getTime(),selectedPlan,sessionGym,sessionVolume,warmup,exercises};
    draft.cardio=$('cardioResult')?.value;
    localStorage.setItem(DRAFT_KEY,JSON.stringify(draft));
    setStatus(`已自动保存 ${now.toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})}`);
  }
  function queueDraft(event){
    if(restoring||!event.target.closest('#training'))return;
    if(event.target.closest('#draftBanner'))return;
    clearTimeout(saveTimer);saveTimer=setTimeout(captureDraft,350);
  }
  function plainSetBox(){
    const box=document.createElement('div');box.className='set-box';
    box.innerHTML='<label><input class="set-check" type="checkbox">新组</label><input class="kg" type="number" step="0.5" min="0" placeholder="重量kg"><input class="reps" type="number" min="0" placeholder="次数">';
    return box;
  }
  function restoreDraft(){
    const draft=readDraft();if(!draft)return toast('没有找到可恢复的训练草稿');
    restoring=true;clearTimeout(saveTimer);
    selectedPlan=Math.max(0,Math.min(plans.length-1,+draft.selectedPlan||0));
    sessionGym=GYMS.includes(draft.sessionGym)?draft.sessionGym:autoGym();
    sessionVolume=['quick','standard','enhanced'].includes(draft.sessionVolume)?draft.sessionVolume:'standard';
    warmupState[selectedPlan]=Array.isArray(draft.warmup)?draft.warmup:[];
    renderTracker();
    if($('cardioResult'))$('cardioResult').value=draft.cardio||'跳过';
    const tracker=$('setTracker'),existing=[...tracker.querySelectorAll('.exercise-track')],used=new Set();
    tracker.innerHTML='';
    draft.exercises.forEach(ex=>{
      let card=existing.find(x=>!used.has(x)&&x.dataset.name===ex.name);
      if(card)used.add(card);else card=window.fitnessUpgrade.buildExerciseCard(ex.name,Math.max(1,ex.sets?.length||1),ex.reps||'8–12',ex.superset);
      const sets=card.querySelector('.sets'),target=Math.max(1,ex.sets?.length||1);
      while(sets.querySelectorAll('.set-box').length>target)sets.lastElementChild.remove();
      while(sets.querySelectorAll('.set-box').length<target)sets.append(plainSetBox());
      tracker.append(card);
    });
    window.fitnessUpgrade.enhanceTracker();
    [...tracker.querySelectorAll('.exercise-track')].forEach((card,i)=>{
      const ex=draft.exercises[i];card.dataset.name=ex.name;card.dataset.reps=ex.reps||card.dataset.reps;
      card.querySelector('.exercise-name').textContent=ex.name;
      card.classList.toggle('skipped',!!ex.skipped);const skip=card.querySelector('.skip-exercise');if(skip)skip.checked=!!ex.skipped;
      card.dataset.superset=String(!!ex.superset);card.classList.toggle('is-superset',!!ex.superset);const superCheck=card.querySelector('.superset-next');if(superCheck)superCheck.checked=!!ex.superset;
      [...card.querySelectorAll('.set-box')].forEach((box,j)=>{const set=ex.sets[j]||{};box.querySelector('.set-check').checked=!!set.done;box.querySelector('.kg').value=set.kg||'';box.querySelector('.reps').value=set.reps||'';box.querySelector('.set-type').value=set.setType||'work';box.querySelector('.rir').value=set.rir??''});
    });
    renderWarmup();window.fiveSplitCore?.decorate();window.fitnessUpgrade.setSessionStartedAt(+draft.startedAt||Date.now());
    $('draftBanner').hidden=true;setStatus(`已恢复 ${new Date(draft.savedAt).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})} 的草稿`);restoring=false;offerChecked=true;
    const focus=[...document.querySelectorAll('.exercise-track')].find(card=>[...card.querySelectorAll('.set-check')].some(x=>!x.checked));focus?.scrollIntoView({behavior:'smooth',block:'start'});toast('未完成训练已恢复');
  }
  function clearDraft(){localStorage.removeItem(DRAFT_KEY);$('draftBanner').hidden=true;setStatus('本次训练已保存，草稿已清除')}
  function bindFinish(){
    const button=$('finishWorkout'),current=button?.onclick;if(!button||!current||current._draftWrapped)return;
    const wrapped=function(event){current.call(this,event);if(!$('workoutSummary').hidden)clearDraft()};wrapped._draftWrapped=true;button.onclick=wrapped;
  }

  const renderWithUpgrades=render;
  render=function(){renderWithUpgrades();injectDraftUI();bindFinish();showDraftOffer()};
  document.addEventListener('input',queueDraft,true);
  document.addEventListener('change',queueDraft,true);
  document.addEventListener('click',queueDraft,true);
  window.addEventListener('pagehide',captureDraft);
  injectDraftUI();bindFinish();showDraftOffer();
})();
