
(function(){
  var SB_URL='https://gwwcukneqambfnznijgz.supabase.co';
  var SB_KEY='sb_publishable__EPognvT3U2dH6AGfdnhGQ_xJu2rks3';
  var H={'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json'};
  function load(){
    fetch(SB_URL+'/rest/v1/guestbook?select=name,message,created_at&order=created_at.desc&limit=10',{headers:H})
    .then(function(r){return r.json()}).then(function(rows){
      var ul=document.getElementById('gbList');ul.innerHTML='';
      if(!rows.length){ul.innerHTML='<li class="mono" style="color:var(--muted)">Be the first to sign ✍️</li>';return}
      rows.forEach(function(r){
        var li=document.createElement('li');
        var b=document.createElement('b');b.textContent=r.name;li.appendChild(b);
        li.appendChild(document.createTextNode(' — '+r.message+' '));
        var s=document.createElement('span');s.className='mono';s.style.cssText='font-size:11px;color:var(--muted)';
        s.textContent=new Date(r.created_at).toLocaleDateString();li.appendChild(s);
        ul.appendChild(li);
      });
    }).catch(function(){});
  }
  document.getElementById('gbSend').addEventListener('click',function(){
    var name=document.getElementById('gbName').value.trim();
    var msg=document.getElementById('gbMsg').value.trim();
    if(!name||!msg)return;
    fetch(SB_URL+'/rest/v1/guestbook',{method:'POST',headers:H,body:JSON.stringify({name:name,message:msg})})
    .then(function(){document.getElementById('gbMsg').value='';load();});
  });
  load();
})();


(function(){
  var SB_URL='https://gwwcukneqambfnznijgz.supabase.co';
  var SB_KEY='sb_publishable__EPognvT3U2dH6AGfdnhGQ_xJu2rks3';
  var H={'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY,'Content-Type':'application/json','Prefer':'count=exact'};
  fetch(SB_URL+'/rest/v1/page_views',{method:'POST',headers:H,body:JSON.stringify({page:'home'})})
  .then(function(){
    return fetch(SB_URL+'/rest/v1/page_views?page=eq.home&select=id',{headers:H});
  }).then(function(r){
    var range=r.headers.get('content-range')||'';
    var total=range.split('/')[1];
    if(total){
      var el=document.createElement('span');
      el.className='mono';el.style.cssText='display:block;margin-top:8px;font-size:12px;color:var(--muted)';
      el.textContent='👁 '+Number(total).toLocaleString()+' views · powered by Supabase';
      var foot=document.querySelector('footer .wrap')||document.querySelector('footer');
      if(foot)foot.appendChild(el);
    }
  }).catch(function(){});
})();

(function(){
  var foot=document.querySelector('footer .wrap')||document.querySelector('footer');
  if(!foot)return;
  var p=document.createElement('p');
  p.innerHTML='<a href="stats/" style="color:var(--green)">📊 Live Stats</a> · <a href="kanji/" style="color:var(--pink)">🌸 Kanji App</a> · <a href="blog/" style="color:var(--cyan)">✍️ Blog</a>';
  foot.appendChild(p);
})();
