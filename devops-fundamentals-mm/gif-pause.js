/* GIF pause/play toggle (accessibility): click button or GIF to freeze/resume.
   Freeze = canvas snapshot swapped in as a static image. Respects
   prefers-reduced-motion by starting paused. No external libs. */
(function(){
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function freeze(img){
    if(img.dataset.gifPaused==='1' || !img.naturalWidth) return false;
    try{
      var c=document.createElement('canvas');
      c.width=img.naturalWidth; c.height=img.naturalHeight;
      c.getContext('2d').drawImage(img,0,0);
      if(!img.dataset.gifSrc) img.dataset.gifSrc=img.src;
      img.src=c.toDataURL('image/png');
      img.dataset.gifPaused='1';
      return true;
    }catch(e){ return false; }
  }
  function play(img){
    if(img.dataset.gifSrc){ img.src=img.dataset.gifSrc; }
    img.dataset.gifPaused='0';
  }
  document.querySelectorAll('img[src^="data:image/gif"], img[src$=".gif"]').forEach(function(img){
    if(img.dataset.gifToggle) return;
    img.dataset.gifToggle='1';
    var wrap=document.createElement('span');
    wrap.className='gif-wrap';
    img.parentNode.insertBefore(wrap,img);
    wrap.appendChild(img);
    var btn=document.createElement('button');
    btn.type='button';
    btn.className='gif-toggle';
    btn.setAttribute('aria-pressed','false');
    btn.setAttribute('aria-label','Animation ရပ်ရန်');
    btn.textContent='\u23F8 ရပ်';
    wrap.appendChild(btn);
    function sync(){
      var paused=img.dataset.gifPaused==='1';
      btn.setAttribute('aria-pressed',paused?'true':'false');
      btn.setAttribute('aria-label',paused?'Animation ပြန်ဖွင့်ရန်':'Animation ရပ်ရန်');
      btn.textContent=paused?'\u25B6 ဖွင့်':'\u23F8 ရပ်';
    }
    function toggle(){
      if(img.dataset.gifPaused==='1'){ play(img); }
      else{ freeze(img); }
      sync();
    }
    btn.addEventListener('click',function(ev){ ev.stopPropagation(); toggle(); });
    img.addEventListener('click',toggle);
    img.style.cursor='pointer';
    if(reduced){
      if(img.complete && img.naturalWidth){ freeze(img); sync(); }
      else{ img.addEventListener('load',function(){ freeze(img); sync(); },{once:true}); }
    }
  });
  /* Mobile scroll hint under wide tables (Ansible + any .table-wrap). */
  document.querySelectorAll('.table-wrap').forEach(function(w){
    if(w.dataset.hintDone) return;
    w.dataset.hintDone='1';
    var hint=document.createElement('p');
    hint.className='table-hint';
    hint.textContent='ဇယားကို ဘေးတိုက် ရွှေ့ကြည့်လို့ရတယ်';
    w.parentNode.insertBefore(hint,w.nextSibling);
  });
})();
