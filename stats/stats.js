
var SB_URL='https://gwwcukneqambfnznijgz.supabase.co';
var SB_KEY='sb_publishable__EPognvT3U2dH6AGfdnhGQ_xJu2rks3';
var H={'apikey':SB_KEY,'Authorization':'Bearer '+SB_KEY};
function count(table,filter){
  return fetch(SB_URL+'/rest/v1/'+table+'?select=id'+(filter?'&'+filter:''),{headers:Object.assign({'Prefer':'count=exact'},H)})
  .then(function(r){var cr=r.headers.get('content-range')||'';return Number(cr.split('/')[1]||0)});
}
function load(){
  count('page_views').then(function(n){document.getElementById('nViews').textContent=n.toLocaleString()});
  count('guestbook').then(function(n){document.getElementById('nGuest').textContent=n.toLocaleString()});
  count('comments').then(function(n){document.getElementById('nComments').textContent=n.toLocaleString()});
  count('card_progress').then(function(n){document.getElementById('nCards').textContent=n.toLocaleString()});
  fetch(SB_URL+'/rest/v1/card_progress?select=deck,known',{headers:H})
  .then(function(r){return r.json()}).then(function(rows){
    var by={};
    rows.forEach(function(r){by[r.deck]=by[r.deck]||{k:0,t:0};by[r.deck].t++;if(r.known)by[r.deck].k++});
    var box=document.getElementById('decks');box.innerHTML='';
    var decks=Object.keys(by).sort();
    if(!decks.length){box.innerHTML='<p class="mono">No cards yet — go study 🌸</p>';return}
    decks.forEach(function(d){
      var pct=Math.round(by[d].k/by[d].t*100);
      var row=document.createElement('div');row.className='bar-row';
      row.innerHTML='<span class="name"></span><div class="bar-track"><div class="bar-fill" style="width:'+pct+'%"></div></div><span class="val">'+by[d].k+'/'+by[d].t+' known · '+pct+'%</span>';
      row.querySelector('.name').textContent=d;
      box.appendChild(row);
    });
  }).catch(function(){});
  fetch(SB_URL+'/rest/v1/guestbook?select=name,message,created_at&order=created_at.desc&limit=5',{headers:H})
  .then(function(r){return r.json()}).then(function(rows){
    var ul=document.getElementById('latest');ul.innerHTML='';
    rows.forEach(function(r){
      var li=document.createElement('li');
      var b=document.createElement('b');b.textContent=r.name;li.appendChild(b);
      li.appendChild(document.createTextNode(' — '+r.message+' '));
      var s=document.createElement('span');s.className='mono';s.textContent=new Date(r.created_at).toLocaleDateString();li.appendChild(s);
      ul.appendChild(li);
    });
  }).catch(function(){});
  document.getElementById('updated').textContent='updated '+new Date().toLocaleTimeString();
}
load();setInterval(load,30000);
