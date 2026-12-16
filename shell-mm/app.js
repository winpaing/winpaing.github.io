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
