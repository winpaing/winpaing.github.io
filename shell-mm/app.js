document.querySelectorAll('.copy-btn').forEach(function(btn){
  btn.addEventListener('click',function(){
    var pre=btn.closest('.codeblock').querySelector('pre');
    navigator.clipboard.writeText(pre.innerText).then(function(){
      var old=btn.textContent;btn.textContent='Copied ✓';
      setTimeout(function(){btn.textContent=old;},1600);
    });
  });
});
var menuBtn=document.getElementById('menuBtn'),sidebar=document.getElementById('sidebar');
if(menuBtn&&sidebar){menuBtn.addEventListener('click',function(){sidebar.classList.toggle('open');});}
// Sidebar search: filter chapter links, expand groups while searching.
var searchInput=document.getElementById('sidebarSearch');
if(searchInput&&sidebar){
  searchInput.addEventListener('input',function(){
    var q=searchInput.value.trim().toLowerCase();
    sidebar.querySelectorAll('.nav-group').forEach(function(group){
      var any=false;
      group.querySelectorAll('a').forEach(function(a){
        var hit=!q||a.textContent.toLowerCase().indexOf(q)>-1;
        a.style.display=hit?'':'none';
        if(hit)any=true;
      });
      group.style.display=any?'':'none';
      if(q&&any)group.open=true;
    });
  });
}
