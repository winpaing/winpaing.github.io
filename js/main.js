
(function(){
  var lines = [
    ["p","win@production:~$ ","c","whoami"],
    ["o","win-paing-soe — linux system administrator"],
    ["p","win@production:~$ ","c","uptime --career"],
    ["o","4+ years · core banking (T24) · cloud infrastructure"],
    ["p","win@production:~$ ","c","systemctl status ambition"],
    ["o","● active (running) — target: Cloud / DevOps / SRE, Japan 🇯🇵"],
    ["p","win@production:~$ ","c","echo $MOTTO"],
    ["o","check first · change carefully · always have a rollback"]
  ];
  var el = document.getElementById("term");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function render(upto, partial){
    var html = "";
    for(var i=0;i<upto;i++){
      var L = lines[i];
      if(L.length===2){ html += '<span class="'+L[0]+'">'+L[1]+'</span>\n'; }
      else { html += '<span class="'+L[0]+'">'+L[1]+'</span><span class="'+L[2]+'">'+L[3]+'</span>\n'; }
    }
    if(partial){ html += partial; }
    el.innerHTML = html + '<span class="cursor"></span>';
  }
  if(reduce){ render(lines.length); document.dispatchEvent(new Event("term-ready")); return; }
  var li = 0;
  function typeLine(){
    if(li >= lines.length){ render(lines.length); document.dispatchEvent(new Event("term-ready")); return; }
    var L = lines[li];
    if(L.length===2){
      setTimeout(function(){ li++; render(li); setTimeout(typeLine, 260); }, 200);
      return;
    }
    var cmd = L[3], pos = 0;
    var prompt = '<span class="p">'+L[1]+'</span>';
    (function tick(){
      pos++;
      render(li, prompt + '<span class="c">'+cmd.slice(0,pos)+'</span>');
      if(pos < cmd.length){ setTimeout(tick, 34); }
      else { setTimeout(function(){ li++; render(li); setTimeout(typeLine, 240); }, 320); }
    })();
  }
  render(0);
  setTimeout(typeLine, 350);
})();

(function(){
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els=document.querySelectorAll("section,.stat,.card,.job");
  if(!reduce && "IntersectionObserver" in window){
    els.forEach(function(e){e.classList.add("reveal")});
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }
  var bar=document.getElementById("progress"),btn=document.getElementById("topBtn");
  var links={};document.querySelectorAll(".nav nav a").forEach(function(a){links[a.getAttribute("href").slice(1)]=a});
  function onScroll(){
    var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
    bar.style.width=(max>0?(h.scrollTop/max*100):0)+"%";
    btn.classList.toggle("show",h.scrollTop>600);
    var cur=null;
    ["about","experience","skills","projects","contact"].forEach(function(id){
      var el=document.getElementById(id);
      if(el&&el.getBoundingClientRect().top<160)cur=id;
    });
    Object.keys(links).forEach(function(k){links[k].classList.toggle("active",k===cur)});
  }
  document.addEventListener("scroll",onScroll,{passive:true});onScroll();
  btn.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});
})();

;

(function(){
  var body=document.getElementById("term"),form=document.getElementById("termForm"),input=document.getElementById("termCmd");
  var ready=false,history=[],hpos=-1;
  document.addEventListener("term-ready",function(){ready=true;print("o","— interactive shell ready. Type 'help' to explore 👇");});
  setTimeout(function(){if(!ready){ready=true;}},9000);
  function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  function print(cls,text){
    var cur=body.querySelector(".cursor");if(cur)cur.remove();
    var span=document.createElement("span");span.className=cls;span.textContent=text+"\n";
    body.appendChild(span);
    var c=document.createElement("span");c.className="cursor";body.appendChild(c);
    body.scrollTop=body.scrollHeight;
  }
  function go(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:"smooth"});}
  var cmds={
    "help":"available commands:\n  about       who is Win?\n  skills      tech stack\n  experience  work history\n  projects    labs & apps\n  contact     get in touch\n  cv          download CV\n  kanji       open Kanji flashcards 🌸\n  neofetch    system info\n  clear       clear terminal\n  sudo hire win   😉",
    "about":"Win Paing Soe — Linux System Administrator.\n4+ years keeping banking core systems (Temenos T24, Oracle) alive,\nplus cloud infrastructure, monitoring, backup & DR.\nTarget: Cloud / DevOps / SRE in Japan 🇯🇵 (JLPT N2 studying)",
    "skills":"linux:    RHEL · Ubuntu · CentOS · AlmaLinux\nbanking:  Temenos T24 · JBoss · Oracle DB\ncloud:    AWS · Azure · DigitalOcean\ndevops:   Docker · Kubernetes · Ansible · CI/CD · Git\nscript:   Bash · Python",
    "experience":"2019–2023  CHID Bank — System & Application Support (T24, Linux, Oracle)\n2023–2024  MPSS Co. — Cloud Infrastructure Engineer (monitoring, DR, backup)",
    "projects":"🌸 Kanji Mastery — N2 flashcards app  → type 'kanji'\n☸️ Kubernetes_Local_Lab · 🔁 demo-cicd · 🖥️ sysadm · 📦 vagrant KVM lab\nscrolling to projects…",
    "contact":"email:    winpaingsoe010@gmail.com\ngithub:   github.com/winpaing\nlinkedin: linkedin.com/in/win-paing-soe-b53183100",
    "whoami":"win-paing-soe — linux system administrator, linux-crazy 🐧",
    "ls":"about/  experience/  skills/  projects/  roadmap/  cv.html  kanji/",
    "roadmap":"Phase 0 lab+Git → 1 Linux → 2 Docker → 3 CI/CD → 4 Kubernetes → 5 AWS → 6 Terraform/Ansible → 7 Observability → 🎯 Japan. N2 daily in parallel 🇯🇵",
    "neofetch":"win@production\n--------------\nOS: Linux (always)\nUptime: 4+ years in production\nShell: bash\nCerts: LFCS · OCI Foundations ×2 · OWASP\nMotto: check first · change carefully · always have a rollback",
    "sudo hire win":"[sudo] permission granted ✅\nExcellent choice. Redirecting to contact…",
    "exit":"nice try 😄 this shell never exits — like a good production server.",
    "date":function(){return new Date().toString();}
  };
  function run(raw){
    var cmd=raw.trim().toLowerCase().replace(/\s+/g," ");
    print("p","win@production:~$ ");
    var last=body.querySelectorAll("span.p");last[last.length-1].textContent="win@production:~$ "+raw;
    if(!cmd)return;
    if(cmd==="clear"){body.innerHTML='<span class="cursor"></span>';return;}
    if(cmd.indexOf("echo ")===0){print("o",raw.trim().slice(5));return;}
    if(cmd==="cv"){print("o","opening CV…");window.open("cv.html","_blank");return;}
    if(cmd==="kanji"){print("o","opening Kanji Mastery 🌸");window.open("kanji/","_blank");return;}
    var out=cmds[cmd];
    if(out){print("o",typeof out==="function"?out():out);}
    else{print("o","bash: "+cmd.split(" ")[0]+": command not found — try 'help'");}
    if(cmd==="projects")go("projects");
    if(cmd==="contact"||cmd==="sudo hire win")go("contact");
    if(cmd==="about")go("about");
    if(cmd==="skills")go("skills");
    if(cmd==="experience")go("experience");
    if(cmd==="roadmap")go("roadmap");
  }
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var v=input.value;input.value="";
    if(v.trim()){history.unshift(v);hpos=-1;}
    if(!ready){setTimeout(function(){run(v);},600);}else{run(v);}
  });
  input.addEventListener("keydown",function(e){
    if(e.key==="ArrowUp"){e.preventDefault();if(hpos<history.length-1){hpos++;input.value=history[hpos];}}
    if(e.key==="ArrowDown"){e.preventDefault();if(hpos>0){hpos--;input.value=history[hpos];}else{hpos=-1;input.value="";}}
  });
  document.querySelectorAll(".term-hint button").forEach(function(b){
    b.addEventListener("click",function(){run(b.getAttribute("data-cmd"));input.focus();});
  });
  body.addEventListener("click",function(){input.focus();});
})();

;

(function(){
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* --- Matrix rain --- */
  var cv=document.getElementById("matrix"),ctx=cv.getContext("2d"),btn=document.getElementById("matrixBtn");
  var cols,drops,raf=null,chars="アイウエオカキクケコサシスセソ01<>/\\$#*+=ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘ";
  function size(){cv.width=innerWidth;cv.height=innerHeight;cols=Math.floor(cv.width/16);drops=[];for(var i=0;i<cols;i++)drops[i]=Math.random()*cv.height/16;}
  function draw(){
    ctx.fillStyle="rgba(11,15,20,.08)";ctx.fillRect(0,0,cv.width,cv.height);
    ctx.font="15px monospace";
    for(var i=0;i<cols;i++){
      var ch=chars[Math.floor(Math.random()*chars.length)];
      ctx.fillStyle=Math.random()>.97?"#b7f5c4":"#3fb950";
      ctx.fillText(ch,i*16,drops[i]*16);
      if(drops[i]*16>cv.height&&Math.random()>.976)drops[i]=0;
      drops[i]++;
    }
    raf=requestAnimationFrame(draw);
  }
  var matrixOn=false;
  function setMatrix(on){
    matrixOn=on;cv.classList.toggle("on",on);btn.setAttribute("aria-pressed",on);
    btn.textContent=on?"▦ matrix: on":"▦ matrix: off";
    if(on){size();ctx.fillStyle="#0b0f14";ctx.fillRect(0,0,cv.width,cv.height);draw();}
    else if(raf){cancelAnimationFrame(raf);raf=null;}
    try{localStorage.setItem("matrix",on?"1":"0");}catch(e){}
  }
  btn.addEventListener("click",function(){setMatrix(!matrixOn);});
  addEventListener("resize",function(){if(matrixOn)size();});
  var saved=null;try{saved=localStorage.getItem("matrix");}catch(e){}
  if(!reduce&&saved==="1")setMatrix(true);
  /* --- Cursor glow --- */
  var glow=document.getElementById("glow");
  if(matchMedia("(pointer:fine)").matches&&!reduce){
    addEventListener("mousemove",function(e){glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px";},{passive:true});
  }else{glow.style.display="none";}
  /* --- Count-up stats --- */
  function countUp(el){
    var m=el.textContent.trim().match(/^(\d+)(\+?)$/);if(!m)return;
    var target=+m[1],suffix=m[2],start=null;
    function step(t){if(!start)start=t;var p=Math.min((t-start)/1100,1);
      el.textContent=Math.round(target*(1-Math.pow(1-p,3)))+suffix;
      if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  }
  /* --- Skill bars --- */
  var levels={"Linux":92,"Banking":86,"Databases":76,"Cloud":72,"Containers":66,"Reliability":82};
  document.querySelectorAll("#skills .card").forEach(function(card){
    var h=card.querySelector("h3").textContent,lv=70;
    Object.keys(levels).forEach(function(k){if(h.indexOf(k)>-1)lv=levels[k];});
    var bar=document.createElement("div");bar.className="skillbar";
    bar.innerHTML='<i data-w="'+lv+'"></i>';card.appendChild(bar);
  });
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(en){en.forEach(function(x){
      if(!x.isIntersecting)return;io.unobserve(x.target);
      if(x.target.classList.contains("num"))countUp(x.target);
      x.target.querySelectorAll&&x.target.querySelectorAll(".skillbar i").forEach(function(i){i.style.width=i.dataset.w+"%";});
    });},{threshold:.35});
    document.querySelectorAll(".stat .num").forEach(function(e){io.observe(e);});
    document.querySelectorAll("#skills .card").forEach(function(e){io.observe(e);});
  }else{
    document.querySelectorAll(".skillbar i").forEach(function(i){i.style.width=i.dataset.w+"%";});
  }
  /* --- 3D tilt --- */
  if(matchMedia("(pointer:fine)").matches&&!reduce){
    document.querySelectorAll(".card,.job").forEach(function(card){
      card.addEventListener("mousemove",function(e){
        var r=card.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        card.style.transform="perspective(700px) rotateX("+(-y*6)+"deg) rotateY("+(x*6)+"deg) translateY(-3px)";
      });
      card.addEventListener("mouseleave",function(){card.style.transform="";});
    });
  }
})();

;

(function(){
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var on=false;try{on=localStorage.getItem("anime")==="1";}catch(e){}
  if(reduce)on=false;
  /* floating kanji */
  var kanjis=["漢","夢","力","心","空","桜","道","光"];
  var fEls=kanjis.map(function(k,i){
    var s=document.createElement("span");s.className="fkanji";s.textContent=k;
    s.style.left=(4+i*12)+"%";s.style.top=(8+(i%4)*22)+"%";
    s.style.fontSize=(34+(i%3)*18)+"px";s.style.animationDelay=(i*1.3)+"s";
    document.body.appendChild(s);return s;
  });
  function setAnime(v){
    on=v;
    document.getElementById("animeBtn").textContent=v?"✨ sparkle: on":"✨ sparkle: off";
    document.getElementById("animeBtn").setAttribute("aria-pressed",v);
    fEls.forEach(function(e){e.style.display=v?"block":"none";});
    try{localStorage.setItem("anime",v?"1":"0");}catch(e){}
  }
  document.getElementById("animeBtn").addEventListener("click",function(){setAnime(!on);});
  setAnime(on);
  /* sparkle trail */
  var last=0;
  addEventListener("mousemove",function(e){
    if(!on)return;var now=Date.now();if(now-last<70)return;last=now;
    var s=document.createElement("span");s.className="sparkle";s.textContent="✦";
    s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";
    s.style.fontSize=(9+Math.random()*10)+"px";
    document.body.appendChild(s);setTimeout(function(){s.remove();},820);
  },{passive:true});
  /* click burst */
  addEventListener("click",function(e){
    if(!on)return;
    for(var i=0;i<8;i++){
      var b=document.createElement("span");b.className="burst";b.textContent="★";
      var a=i/8*Math.PI*2,d=44+Math.random()*30;
      b.style.left=e.clientX+"px";b.style.top=e.clientY+"px";
      b.style.setProperty("--dx",Math.cos(a)*d+"px");
      b.style.setProperty("--dy",Math.sin(a)*d+"px");
      b.style.fontSize=(10+Math.random()*9)+"px";
      document.body.appendChild(b);
      (function(el){setTimeout(function(){el.remove();},720);})(b);
    }
  });
})();

;

(function(){
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* rotating roles, typewriter style */
  var roles=["Linux System Administrator","Core Banking Support — T24","Cloud Infrastructure Engineer","DevOps in the making","SRE mindset, always","JLPT N2 — 勉強中 🇯🇵","Linux & Infrastructure 🐧"];
  var el=document.getElementById("roleText"),ri=0,ci=0,del=false;
  function type(){
    var word=roles[ri];
    el.textContent=word.slice(0,ci);
    if(!del){ci++;if(ci>word.length){del=true;return setTimeout(type,1700);}}
    else{ci--;if(ci===0){del=false;ri=(ri+1)%roles.length;}}
    setTimeout(type,del?34:62);
  }
  if(reduce){el.textContent=roles[0];}else{type();}
  /* marquee */
  var items=["Linux","Temenos T24","Oracle","Docker","Kubernetes","AWS","Terraform","Ansible","GitHub Actions","Prometheus","Grafana","Bash","Python","Nginx","PostgreSQL","JLPT N2"];
  var half=items.map(function(i){return "<span><b>▸</b> "+i+"</span>";}).join("");
  document.getElementById("marqueeTrack").innerHTML=half+half;
  /* scramble section headings on scroll */
  if(!reduce&&"IntersectionObserver" in window){
    var glyphs="!<>-_\/[]{}—=+*^?#01";
    var io=new IntersectionObserver(function(en){en.forEach(function(x){
      if(!x.isIntersecting)return;io.unobserve(x.target);
      var h=x.target,original=h.innerHTML,text=h.textContent.trim(),frame=0;
      var iv=setInterval(function(){
        frame++;
        var out=text.split("").map(function(ch,i){
          if(ch===" ")return " ";
          return i<frame/2?ch:glyphs[Math.floor(Math.random()*glyphs.length)];
        }).join("");
        h.textContent=out;
        if(frame/2>=text.length){clearInterval(iv);h.innerHTML=original;}
      },34);
    });},{threshold:.5});
    document.querySelectorAll("section h2").forEach(function(h){io.observe(h);});
  }
})();

;

(function(){
  var lb=document.getElementById("lightbox"),img=lb.querySelector("img"),cap=lb.querySelector(".cap");
  document.querySelectorAll(".gitem").forEach(function(g){
    g.addEventListener("click",function(){
      var i=g.querySelector("img");img.src=i.src;img.alt=i.alt;
      cap.textContent=g.querySelector("figcaption").firstChild.textContent;
      lb.classList.add("open");document.body.style.overflow="hidden";
    });
  });
  function close(){lb.classList.remove("open");document.body.style.overflow="";}
  lb.addEventListener("click",close);
  document.addEventListener("keydown",function(e){if(e.key==="Escape")close();});
})();

;

(function(){
  var themes=[["green","Green"],["amber","Amber"],["dracula","Dracula"],["light","Light"]];
  var cur=0;try{var s=localStorage.getItem("theme");themes.forEach(function(t,i){if(t[0]===s)cur=i;});}catch(e){}
  function apply(){
    document.documentElement.setAttribute("data-theme",themes[cur][0]);
    document.getElementById("themeName").textContent=themes[cur][1];
    try{localStorage.setItem("theme",themes[cur][0]);}catch(e){}
  }
  apply();
  document.getElementById("themeBtn").addEventListener("click",function(){
    cur=(cur+1)%themes.length;apply();
  });
})();

;

(function(){
  var T={
    en:{about:"About",experience:"Experience",skills:"Skills",projects:"Projects",roadmap:"Roadmap",gallery:"Gallery",contact:"Contact",
      download:"Download CV",touch:"Get in touch",projectsLabs:"Projects & Labs",roadmapTitle:"My Roadmap",certs:"Certifications & Education",
      contactTitle:"Let’s keep systems running. 🐧",ghLive:"live from GitHub API",ghRepos:"Public repos",ghFollowers:"Followers",ghStars:"Total stars",ghLangs:"Languages",ghRecent:"Recently updated:",blogSub:"Learning in public — Linux, DevOps, and the road to Japan 🇯🇵",blogPost1:"A terminal-themed portfolio with an interactive shell, three languages, four themes, live GitHub stats — deployed to two hosts on every push, for free.",blogAll:"All posts →",
      stat1:"Years Linux & banking systems",stat2:"Production roles — bank & cloud",stat3:"Certifications incl. LFCS",stat4:"Japanese goal — studying daily 🇯🇵",
      tagline:"I keep <strong>banking core systems</strong> and <strong>Linux servers</strong> running — 4+ years with Temenos T24 and Oracle in production, plus cloud infrastructure, monitoring, backup & disaster recovery. Now building toward <strong>Cloud / DevOps / SRE in Japan</strong> 🇯🇵"},
    my:{about:"အကြောင်း",experience:"အတွေ့အကြုံ",skills:"ကျွမ်းကျင်မှု",projects:"ပရောဂျက်",roadmap:"လမ်းပြမြေပုံ",gallery:"ဓာတ်ပုံများ",contact:"ဆက်သွယ်ရန်",
      download:"CV ဒေါင်းလုဒ်",touch:"ဆက်သွယ်ပါ",projectsLabs:"ပရောဂျက်နှင့် Lab များ",roadmapTitle:"ကျွန်ုပ်၏ Roadmap",certs:"လက်မှတ်နှင့် ပညာရေး",
      contactTitle:"စနစ်တွေ ဆက်လည်ပတ်နေအောင် လုပ်ကြမယ် 🐧",ghLive:"GitHub API မှ live",ghRepos:"Public repo များ",ghFollowers:"Follower များ",ghStars:"Star စုစုပေါင်း",ghLangs:"ဘာသာစကားများ",ghRecent:"မကြာသေးမီ update လုပ်ထားသည်များ:",blogSub:"အများရှေ့မှာ သင်ယူခြင်း — Linux၊ DevOps နှင့် ဂျပန်သို့ လမ်းကြောင်း 🇯🇵",blogPost1:"Interactive shell၊ ဘာသာစကား ၃ မျိုး၊ theme ၄ ခု၊ live GitHub stats ပါသော terminal ပုံစံ portfolio — push တိုင်း host နှစ်ခုသို့ အခမဲ့ deploy။",blogAll:"ဆောင်းပါးအားလုံး →",
      stat1:"နှစ် — Linux နှင့် ဘဏ်စနစ်များ",stat2:"Production အလုပ် — ဘဏ်နှင့် cloud",stat3:"လက်မှတ်များ (LFCS အပါ)",stat4:"ဂျပန်စာ ပန်းတိုင် — နေ့တိုင်းလေ့လာ 🇯🇵",
      tagline:"<strong>ဘဏ် core system</strong> တွေနဲ့ <strong>Linux server</strong> တွေကို လည်ပတ်နေအောင် ထိန်းသိမ်းပါတယ် — Temenos T24 နဲ့ Oracle production အတွေ့အကြုံ ၄ နှစ်ကျော်၊ cloud infrastructure၊ monitoring၊ backup နှင့် disaster recovery အပါ။ အခု <strong>ဂျပန်မှာ Cloud / DevOps / SRE</strong> အလုပ်ဆီ တက်လှမ်းနေပါတယ် 🇯🇵"},
    ja:{about:"自己紹介",experience:"職務経歴",skills:"スキル",projects:"プロジェクト",roadmap:"ロードマップ",gallery:"ギャラリー",contact:"連絡先",
      download:"CVをダウンロード",touch:"お問い合わせ",projectsLabs:"プロジェクト＆ラボ",roadmapTitle:"私のロードマップ",certs:"資格＆学歴",
      contactTitle:"システムを止めない。それが私の仕事です。🐧",ghLive:"GitHub APIからライブ",ghRepos:"公開リポジトリ",ghFollowers:"フォロワー",ghStars:"スター合計",ghLangs:"言語",ghRecent:"最近更新:",blogSub:"公開しながら学ぶ — Linux、DevOps、そして日本への道 🇯🇵",blogPost1:"インタラクティブシェル、3言語、4テーマ、ライブGitHub統計を備えたターミナル風ポートフォリオ — pushのたびに2つのホストへ無料デプロイ。",blogAll:"全記事 →",
      stat1:"年 — Linuxと銀行システム",stat2:"本番環境の職務 — 銀行＆クラウド",stat3:"資格（LFCS含む）",stat4:"日本語の目標 — 毎日勉強中 🇯🇵",
      tagline:"<strong>銀行のコアシステム</strong>と<strong>Linuxサーバー</strong>を安定稼働させてきました。Temenos T24とOracleの本番運用4年以上、クラウド基盤、監視、バックアップ、災害復旧の経験があります。現在は<strong>日本でCloud / DevOps / SRE</strong>を目指して勉強中です 🇯🇵"}
  };
  var langs=[["en","EN"],["my","မြန်မာ"],["ja","日本語"]],cur=0;
  try{var s=localStorage.getItem("lang");langs.forEach(function(l,i){if(l[0]===s)cur=i;});}catch(e){}
  function apply(){
    var code=langs[cur][0],d=T[code];
    document.documentElement.lang=code==="my"?"my":code;
    document.getElementById("langSel").value=code;
    document.querySelectorAll("[data-i18n]").forEach(function(el){
      var k=el.getAttribute("data-i18n");if(d[k])el.textContent=d[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function(el){
      var k=el.getAttribute("data-i18n-html");if(d[k])el.innerHTML=d[k];
    });
    try{localStorage.setItem("lang",code);}catch(e){}
    if(window.__applyTextI18n)window.__applyTextI18n(code);
  }
  apply();
  document.getElementById("langSel").addEventListener("change",function(e){
    langs.forEach(function(l,i){if(l[0]===e.target.value)cur=i;});apply();
  });
})();

;

(function(){
  var M={"🐧 Linux & Infrastructure": ["🐧 Linux နှင့် Infrastructure", "🐧 Linux＆インフラ"],"🎓 LFCS Certified": ["🎓 LFCS လက်မှတ်ရ", "🎓 LFCS取得"],"Career Transition & DevOps Upskilling ·": ["အလုပ်အကိုင် အကူးအပြောင်းနှင့် DevOps ကျွမ်းကျင်မှု မြှင့်တင်ခြင်း ·", "キャリア転換＆DevOpsスキルアップ ·"],"Chiang Mai, Thailand": ["ချင်းမိုင်၊ ထိုင်းနိုင်ငံ", "チェンマイ、タイ"],"Sep 2024 — Present": ["Sep 2024 — လက်ရှိ", "2024年9月 — 現在"],"Based in Chiang Mai, Thailand — studying Japanese toward JLPT N2 for IT roles in Japan.": ["ထိုင်းနိုင်ငံ ချင်းမိုင်တွင် အခြေစိုက်ပြီး ဂျပန် IT အလုပ်များအတွက် JLPT N2 ရည်မှန်း ဂျပန်စာ လေ့လာနေပါတယ်။", "タイ・チェンマイを拠点に、日本のIT職を目指してJLPT N2に向けて日本語を勉強中です。"],"Building Cloud/DevOps skills in public: Ansible and Shell Scripting documentation in Burmese, plus home-lab projects on GitHub.": ["Cloud/DevOps ကျွမ်းကျင်မှုကို အများရှေ့မှာ တည်ဆောက်နေပါတယ် — မြန်မာဘာသာ Ansible နှင့် Shell Scripting documentation များနှင့် GitHub ပေါ်ရှိ home-lab project များ။", "Cloud/DevOpsスキルを公開しながら構築中 — ミャンマー語のAnsible・Shell ScriptingドキュメントとGitHubのホームラボプロジェクト。"],"Deepening Linux, containers, CI/CD, Kubernetes, and infrastructure automation on top of production banking and cloud experience.": ["Production ဘဏ်နှင့် cloud အတွေ့အကြုံအပေါ် Linux၊ container၊ CI/CD၊ Kubernetes နှင့် infrastructure automation ကို ပိုနက်ရှိုင်းစွာ လေ့လာနေပါတယ်။", "本番の銀行・クラウド経験を土台に、Linux、コンテナ、CI/CD、Kubernetes、インフラ自動化を深めています。"], "🏦 Fintech / Core Banking": ["🏦 Fintech / Core Banking", "🏦 フィンテック／コアバンキング"], "☁️ Cloud & DevOps": ["☁️ Cloud နှင့် DevOps", "☁️ クラウド＆DevOps"], "🇯🇵 JLPT N2 — studying": ["🇯🇵 JLPT N2 — လေ့လာနေဆဲ", "🇯🇵 JLPT N2 — 勉強中"], "📍 Chiang Mai, Thailand": ["📍 ချင်းမိုင်၊ ထိုင်းနိုင်ငံ", "📍 チェンマイ、タイ"], "Linux System Administrator with over 4 years of experience managing and maintaining Linux systems in a banking environment — ensuring performance, security, and reliability of critical servers. I troubleshoot, script, and automate to make operations calmer and safer: monitoring and alerting before users notice, backups that actually restore, and documentation the next engineer can follow at 3 AM.": ["ဘဏ်ပတ်ဝန်းကျင်တွင် Linux စနစ်များကို ၄ နှစ်ကျော် စီမံထိန်းသိမ်းခဲ့သော Linux System Administrator — အရေးကြီး server များ၏ စွမ်းဆောင်ရည်၊ လုံခြုံရေးနှင့် ယုံကြည်စိတ်ချရမှုကို အာမခံပါတယ်။ Troubleshooting၊ scripting နှင့် automation ဖြင့် လုပ်ငန်းလည်ပတ်မှုကို ပိုမိုတည်ငြိမ်လုံခြုံစေပါတယ် — user မသိခင် monitoring/alerting၊ တကယ် restore လုပ်နိုင်သော backup၊ မနက် ၃ နာရီတွင်ပင် နောက်အင်ဂျင်နီယာ လိုက်လုပ်နိုင်သော documentation များ။", "銀行環境で4年以上Linuxシステムを管理・運用してきたLinuxシステム管理者です。重要なサーバーの性能・セキュリティ・信頼性を確保し、トラブルシューティング、スクリプト、自動化で運用をより安全で安定したものにします。ユーザーが気づく前の監視・アラート、確実に復旧できるバックアップ、深夜3時でも次のエンジニアが追えるドキュメントを大切にしています。"], "Production mindset": ["Production စိတ်ဓာတ်", "本番運用の心構え"], "Core-banking uptime is not a metric, it is a promise. I check first, change carefully, and always know the rollback.": ["Core banking uptime ဆိုတာ ကိန်းဂဏန်းမဟုတ်ဘူး၊ ကတိတစ်ခုပဲ။ အရင်စစ်တယ်၊ သတိထားပြောင်းတယ်၊ rollback ကို အမြဲသိထားတယ်။", "コアバンキングの稼働率は数字ではなく約束です。まず確認し、慎重に変更し、常にロールバック手段を把握します。"], "Automation over repetition": ["ထပ်ခါထပ်ခါလုပ်ခြင်းထက် Automation", "繰り返しより自動化"], "Bash and Python for the tasks humans should not do twice — health checks, backups, log triage, provisioning.": ["လူက နှစ်ခါမလုပ်သင့်တဲ့အလုပ်တွေအတွက် Bash နဲ့ Python — health check၊ backup၊ log triage၊ provisioning။", "人間が二度やるべきでない作業にはBashとPythonを — ヘルスチェック、バックアップ、ログ調査、プロビジョニング。"], "Learning in public": ["အများရှေ့မှာ သင်ယူခြင်း", "公開しながら学ぶ"], "Studying Japanese toward JLPT N2 and building DevOps labs — Docker, Kubernetes, Terraform, CI/CD — on GitHub.": ["JLPT N2 အတွက် ဂျပန်စာလေ့လာရင်း GitHub မှာ DevOps lab တွေ — Docker၊ Kubernetes၊ Terraform၊ CI/CD — တည်ဆောက်နေပါတယ်။", "JLPT N2を目指して日本語を勉強しながら、GitHubでDocker、Kubernetes、Terraform、CI/CDのDevOpsラボを構築しています。"], "Banking core systems first, cloud infrastructure second — reliability through both.": ["ဘဏ် core system အရင်၊ cloud infrastructure နောက် — နှစ်ခုစလုံးမှာ ယုံကြည်စိတ်ချရမှု။", "まず銀行のコアシステム、次にクラウド基盤 — どちらでも信頼性を。"], "Cloud Infrastructure Engineer ·": ["Cloud Infrastructure Engineer ·", "クラウドインフラエンジニア ·"], "Jul 2023 — Sep 2024 · Yangon": ["Jul 2023 — Sep 2024 · ရန်ကုန်", "2023年7月 — 2024年9月 · ヤンゴン"], "Designed and implemented cloud infrastructure for clients — scalability, reliability, security, and cost objectives.": ["Client များအတွက် cloud infrastructure ဒီဇိုင်းဆွဲအကောင်အထည်ဖော် — scalability၊ reliability၊ security နှင့် cost ရည်မှန်းချက်များ။", "クライアント向けクラウド基盤を設計・構築 — スケーラビリティ、信頼性、セキュリティ、コスト目標を達成。"], "Implemented Infrastructure as Code with": ["Infrastructure as Code ကို", "Infrastructure as Codeを"], "and maintained": ["ဖြင့်အကောင်အထည်ဖော်ပြီး", "で実装し、"], "for automated delivery.": ["ကို automated delivery အတွက် ထိန်းသိမ်းခဲ့။", "を自動デリバリーのために維持。"], "Conducted regular security audits; built highly available, fault-tolerant architectures with cross-functional teams.": ["Security audit ပုံမှန်ပြုလုပ်ပြီး cross-functional team များနှင့် high availability၊ fault-tolerant architecture များ တည်ဆောက်ခဲ့။", "定期的なセキュリティ監査を実施し、部門横断チームと高可用性・耐障害性アーキテクチャを構築。"], "Set up monitoring and alerting to detect security incidents and performance issues proactively.": ["Security incident နှင့် performance ပြဿနာများကို ကြိုတင်သိရှိနိုင်ရန် monitoring နှင့် alerting တပ်ဆင်ခဲ့။", "セキュリティインシデントと性能問題を事前に検知する監視・アラート体制を構築。"], "Developed incident response plans to mitigate risk and minimize downtime.": ["အန္တရာယ်လျှော့ချရန်နှင့် downtime အနည်းဆုံးဖြစ်ရန် incident response plan များ ရေးဆွဲခဲ့။", "リスクを軽減しダウンタイムを最小化するインシデント対応計画を策定。"], "Designed disaster-recovery strategies and backup/recovery procedures for high availability of cloud services.": ["Cloud service high availability အတွက် disaster recovery strategy နှင့် backup/recovery လုပ်ထုံးများ ဒီဇိုင်းဆွဲခဲ့။", "クラウドサービスの可用性のため、災害復旧戦略とバックアップ／復旧手順を設計。"], "Tested and validated DR plans regularly; maintained infrastructure documentation and shared knowledge with internal teams.": ["DR plan များကို ပုံမှန်စမ်းသပ်အတည်ပြုပြီး infrastructure documentation ထိန်းသိမ်းကာ အတွင်း team များနှင့် ဗဟုသုတမျှဝေခဲ့။", "DR計画を定期的にテスト・検証し、基盤ドキュメントを維持、社内チームへ知識共有。"], "Core Banking Technical Support Engineer ·": ["Core Banking Technical Support Engineer ·", "コアバンキング技術サポートエンジニア ·"], "Dec 2019 — Jul 2023": ["Dec 2019 — Jul 2023", "2019年12月 — 2023年7月"], "Provided technical support for the": ["", ""], "core banking platform — module installation, updates, and troubleshooting.": ["core banking platform အတွက် နည်းပညာပံ့ပိုးမှု — module တပ်ဆင်ခြင်း၊ update နှင့် troubleshooting။", "コアバンキングプラットフォームの技術サポート — モジュール導入、更新、トラブルシューティング。"], "Managed Linux systems for critical banking applications, keeping performance and availability on target.": ["အရေးကြီး ဘဏ် application များအတွက် Linux စနစ်များ စီမံပြီး performance နှင့် availability ကို ပစ်မှတ်အတိုင်း ထိန်းခဲ့။", "重要な銀行アプリケーション向けLinuxシステムを管理し、性能と可用性を維持。"], "Performed Oracle Database backup and restore operations, protecting data integrity and system reliability.": ["Data integrity နှင့် စနစ်ယုံကြည်စိတ်ချရမှု ကာကွယ်ရန် Oracle Database backup/restore လုပ်ငန်းများ ဆောင်ရွက်ခဲ့။", "データ整合性とシステム信頼性を守るため、Oracle Databaseのバックアップ／リストアを実施。"], "Installed and configured JBoss application server environments (App / Web / Database) for testing; implemented": ["စမ်းသပ်ရန်အတွက် JBoss application server environment (App / Web / Database) တပ်ဆင် configure လုပ်ပြီး", "テスト用JBossアプリケーションサーバー環境（App / Web / Database）を構築し、"], "and deployed WAR/EAR web services.": ["ကို အကောင်အထည်ဖော်ကာ WAR/EAR web service များ deploy လုပ်ခဲ့။", "を実装、WAR/EARウェブサービスをデプロイ。"], "Oracle DBA operations:": ["Oracle DBA လုပ်ငန်းများ:", "Oracle DBA業務:"], "backup/restore, SQL, lock/block session management, AWR reports, archived log management.": ["backup/restore၊ SQL၊ lock/block session စီမံမှု၊ AWR report၊ archived log စီမံမှု။", "バックアップ／リストア、SQL、ロック／ブロックセッション管理、AWRレポート、アーカイブログ管理。"], "Ran": ["", ""], "End-of-Day / End-of-Year": ["End-of-Day / End-of-Year", "日次／年次締め処理"], "processes in Temenos under strict regulatory timelines; Red Hat Linux + WebLogic administration.": ["process များကို တင်းကျပ်သော စည်းမျဉ်းအချိန်ဇယားအတိုင်း Temenos တွင် ဆောင်ရွက်ခဲ့။ Red Hat Linux + WebLogic စီမံမှု။", "を厳格な規制スケジュールでTemenosにて実行。Red Hat LinuxとWebLogicの管理。"], "The toolbox — from bare-metal Linux to containers and cloud.": ["ကိရိယာသေတ္တာ — bare-metal Linux ကနေ container နှင့် cloud အထိ။", "道具箱 — ベアメタルLinuxからコンテナ、クラウドまで。"], "Linux & Servers": ["Linux နှင့် Server များ", "Linux＆サーバー"], "Day-to-day administration, hardening, troubleshooting.": ["နေ့စဉ်စီမံမှု၊ hardening၊ troubleshooting။", "日常管理、ハードニング、トラブルシューティング。"], "Banking & App Servers": ["ဘဏ်နှင့် App Server များ", "銀行＆アプリサーバー"], "Core banking support and middleware operations.": ["Core banking ပံ့ပိုးမှုနှင့် middleware လုပ်ငန်းများ။", "コアバンキングサポートとミドルウェア運用。"], "Databases": ["Database များ", "データベース"], "Backup, restore, and operational SQL.": ["Backup၊ restore နှင့် operational SQL။", "バックアップ、リストア、運用SQL。"], "Cloud & Virtualization": ["Cloud နှင့် Virtualization", "クラウド＆仮想化"], "Cloud infrastructure, DR, and virtual machines.": ["Cloud infrastructure၊ DR နှင့် virtual machine များ။", "クラウド基盤、DR、仮想マシン。"], "Containers & DevOps": ["Container နှင့် DevOps", "コンテナ＆DevOps"], "Container platforms and automation tooling.": ["Container platform များနှင့် automation ကိရိယာများ။", "コンテナプラットフォームと自動化ツール。"], "Reliability & Security": ["ယုံကြည်စိတ်ချရမှုနှင့် လုံခြုံရေး", "信頼性＆セキュリティ"], "Monitoring, alerting, backup, recovery.": ["Monitoring၊ alerting၊ backup၊ recovery။", "監視、アラート、バックアップ、復旧。"], "Monitoring": ["Monitoring", "監視"], "Incident Response": ["Incident Response", "インシデント対応"], "Disaster Recovery": ["Disaster Recovery", "災害復旧"], "Backup & Restore": ["Backup နှင့် Restore", "バックアップ＆リストア"], "Hands-on labs from my GitHub — where the learning happens.": ["ကျွန်ုပ်၏ GitHub မှ လက်တွေ့ lab များ — သင်ယူမှုဖြစ်ပွားရာနေရာ။", "GitHubのハンズオンラボ — 学びの現場です。"], "A pastel flashcard web app I built for JLPT N2 study — flip cards, progress tracking, and a daily streak. Try it live!": ["JLPT N2 လေ့လာရန်အတွက် ကျွန်တော်တည်ဆောက်ထားသော pastel flashcard web app — card လှန်ခြင်း၊ progress tracking နှင့် daily streak။ တိုက်ရိုက်စမ်းကြည့်ပါ။", "JLPT N2勉強のために作ったパステルカラーの単語カードWebアプリ — カードめくり、進捗管理、連続学習記録。ぜひお試しください。"], "Web App": ["Web App", "Webアプリ"], "Automation": ["Automation", "自動化"], "SysAdmin": ["SysAdmin", "システム管理"], "A local Kubernetes lab for practising cluster setup and workloads.": ["Cluster setup နှင့် workload လေ့ကျင့်ရန်အတွက် local Kubernetes lab။", "クラスター構築とワークロード練習のためのローカルKubernetesラボ。"], "CI/CD pipeline practice — build, test, and deploy automation.": ["CI/CD pipeline လေ့ကျင့်မှု — build၊ test နှင့် deploy automation။", "CI/CDパイプライン練習 — ビルド、テスト、デプロイ自動化。"], "KVM machines for Vagrant on Arch Linux — reproducible local lab environments.": ["Arch Linux ပေါ်တွင် Vagrant အတွက် KVM machine များ — ပြန်လည်ထုတ်လုပ်နိုင်သော local lab ပတ်ဝန်းကျင်။", "Arch Linux上のVagrant用KVMマシン — 再現可能なローカルラボ環境。"], "System administration practice and experiments.": ["စနစ်စီမံမှု လေ့ကျင့်ခြင်းနှင့် စမ်းသပ်ချက်များ။", "システム管理の練習と実験。"], "Japanese self-introduction — for teams in Japan 🇯🇵": ["ဂျပန်ဘာသာ မိမိကိုယ်ကို မိတ်ဆက်ခြင်း — ဂျပန် team များအတွက် 🇯🇵", "日本語の自己紹介 — 日本のチーム向け 🇯🇵"], "The plan, in public — a 26-week DevOps path running alongside daily JLPT N2 study, aimed at a Cloud / DevOps / SRE role in Japan 🇯🇵": ["အစီအစဉ်ကို အများရှေ့မှာ — နေ့စဉ် JLPT N2 လေ့လာမှုနှင့်အတူ ၂၆ ပတ် DevOps လမ်းကြောင်း၊ ဂျပန်တွင် Cloud / DevOps / SRE အလုပ်ရည်မှန်း 🇯🇵", "計画を公開中 — 毎日のJLPT N2勉強と並行する26週間のDevOpsロードマップ。目標は日本でCloud / DevOps / SRE 🇯🇵"], "🐧 Foundation — Linux in Production": ["🐧 အခြေခံ — Production တွင် Linux", "🐧 基礎 — 本番環境のLinux"], "Done": ["ပြီးပြီး", "完了"], "In progress": ["လုပ်နေဆဲ", "進行中"], "daily study": ["နေ့စဉ်လေ့လာ", "毎日勉強"], "Planned": ["အစီအစဉ်ရှိ", "計画中"], "Up next": ["နောက်တစ်ဆင့်", "次に実施"], "4+ years running Linux for core banking (Temenos T24, Oracle) and cloud infrastructure. LFCS certified. Troubleshooting is home turf.": ["Core banking (Temenos T24၊ Oracle) နှင့် cloud infrastructure အတွက် Linux ၄ နှစ်ကျော် လည်ပတ်ခဲ့။ LFCS လက်မှတ်ရ။ Troubleshooting က အိမ်ကွင်းပဲ။", "コアバンキング（Temenos T24、Oracle）とクラウド基盤でLinuxを4年以上運用。LFCS取得。トラブルシューティングは得意分野です。"], "Kanji Master + vocabulary, every day — flashcards, Anki, weekly tests. Built my own": ["Kanji Master + ဝေါဟာရ၊ နေ့တိုင်း — flashcard၊ Anki၊ အပတ်စဉ် test။ ကိုယ်ပိုင်", "漢字マスター＋語彙を毎日 — 単語カード、Anki、週次テスト。自作の"], "Kanji flashcard app": ["Kanji flashcard app", "漢字カードアプリ"], "to study with 🌸": ["ကို လေ့လာရန်တည်ဆောက်ခဲ့ 🌸", "で勉強中 🌸"], "Phase 0 — Home Lab + Git": ["Phase 0 — Home Lab + Git", "フェーズ0 — ホームラボ＋Git"], "Vagrant lab on my MacBook (Ubuntu master + worker VMs), Git workflow, and lab projects published to GitHub as proof of work.": ["MacBook ပေါ်တွင် Vagrant lab (Ubuntu master + worker VM)၊ Git workflow နှင့် အလုပ်သက်သေအဖြစ် GitHub တွင် lab project များ ထုတ်ဝေ။", "MacBook上のVagrantラボ（Ubuntuマスター＋ワーカVM）、Gitワークフロー、成果証明としてGitHubへラボ公開。"], "Phase 1 — Linux SysAdmin, Deep": ["Phase 1 — Linux SysAdmin အနက်ရှိုင်း", "フェーズ1 — Linuxシステム管理を深く"], "Systematic administration beyond troubleshooting: users, permissions, systemd, networking, disk & RAID, shell scripting.": ["Troubleshooting ကျော်လွန်သော စနစ်တကျ စီမံမှု: user၊ permission၊ systemd၊ networking၊ disk နှင့် RAID၊ shell scripting။", "トラブルシューティングを超えた体系的管理: ユーザー、権限、systemd、ネットワーク、ディスク＆RAID、シェルスクリプト。"], "Phase 2 — Docker": ["Phase 2 — Docker", "フェーズ2 — Docker"], "Images, containers, volumes, Compose — containerize real services and ship them.": ["Image၊ container၊ volume၊ Compose — တကယ့် service များကို containerize လုပ်ပြီး ပို့ဆောင်မယ်။", "イメージ、コンテナ、ボリューム、Compose — 実サービスをコンテナ化して届けます。"], "Phase 3 — CI/CD": ["Phase 3 — CI/CD", "フェーズ3 — CI/CD"], "Already maintained CI/CD pipelines at MPSS — now deepening with GitHub Actions: build, test, scan, deploy. This site auto-deploys to GitHub Pages + Cloudflare Pages on every push ⚡": ["MPSS တွင် CI/CD pipeline များ ထိန်းသိမ်းခဲ့ပြီး — အခု GitHub Actions ဖြင့် ပိုနက်ရှိုင်းစွာ: build၊ test၊ scan၊ deploy။ ဒီ site က push တိုင်း GitHub Pages + Cloudflare Pages သို့ auto-deploy ဖြစ်တယ် ⚡", "MPSSでCI/CDパイプラインを維持した経験あり — 今はGitHub Actionsで深化: ビルド、テスト、スキャン、デプロイ。このサイトはpushのたびにGitHub PagesとCloudflare Pagesへ自動デプロイ ⚡"], "Phase 4 — Kubernetes": ["Phase 4 — Kubernetes", "フェーズ4 — Kubernetes"], "kubeadm cluster in the home lab — Pods, Deployments, Services, self-healing, rolling updates.": ["Home lab တွင် kubeadm cluster — Pod၊ Deployment၊ Service၊ self-healing၊ rolling update။", "ホームラボでkubeadmクラスター — Pod、Deployment、Service、自己修復、ローリング更新。"], "Phase 5 — AWS": ["Phase 5 — AWS", "フェーズ5 — AWS"], "EC2, VPC, IAM, S3, RDS, EKS, CloudWatch — toward Solutions Architect level, Tokyo region mindset.": ["EC2၊ VPC၊ IAM၊ S3၊ RDS၊ EKS၊ CloudWatch — Solutions Architect အဆင့်ဆီသို့၊ Tokyo region စိတ်ဓာတ်ဖြင့်။", "EC2、VPC、IAM、S3、RDS、EKS、CloudWatch — Solutions Architectレベルへ、東京リージョン視点で。"], "Phase 6 — Terraform + Ansible": ["Phase 6 — Terraform + Ansible", "フェーズ6 — Terraform＋Ansible"], "Already used Terraform IaC at MPSS — now going deeper: Terraform provisions, Ansible configures. No more snowflake servers.": ["MPSS တွင် Terraform IaC သုံးခဲ့ပြီး — အခု ပိုနက်ရှိုင်းစွာ: Terraform က provision၊ Ansible က configure။ Snowflake server မရှိတော့ဘူး။", "MPSSでTerraform IaCを使用済み — 今はさらに深く: Terraformが構築、Ansibleが設定。スノーフレークサーバーはもう不要。"], "Phase 7 — Observability + Capstone": ["Phase 7 — Observability + Capstone", "フェーズ7 — オブザーバビリティ＋総仕上げ"], "Prometheus, Grafana, Alertmanager — then a full capstone platform tying it all together.": ["Prometheus၊ Grafana၊ Alertmanager — ထို့နောက် အားလုံးကို ချိတ်ဆက်သော capstone platform အပြည့်အစုံ။", "Prometheus、Grafana、Alertmanager — そしてすべてをつなぐ総仕上げプラットフォーム。"], "🎯 The Goal — Japan": ["🎯 ပန်းတိုင် — ဂျပန်", "🎯 目標 — 日本"], "Cloud / DevOps / SRE role in Japan, ideally fintech — where banking domain knowledge, Linux depth, and Japanese all compound.": ["ဂျပန်တွင် Cloud / DevOps / SRE အလုပ်၊ အကောင်းဆုံးက fintech — ဘဏ်နယ်ပယ် ဗဟုသုတ၊ Linux အနက်နှင့် ဂျပန်ဘာသာ အားလုံး ပေါင်းစပ်ရာနေရာ။", "日本でCloud / DevOps / SRE、理想はフィンテック — 銀行ドメイン知識、Linuxの深さ、日本語がすべて活きる場所。"], "Verified foundations, still climbing.": ["အတည်ပြုပြီး အခြေခံများ၊ ဆက်တက်နေဆဲ။", "証明された基礎、まだ登り続けています。"], "🎓 Certifications": ["🎓 လက်မှတ်များ", "🎓 資格"], "🏫 Education & Languages": ["🏫 ပညာရေးနှင့် ဘာသာစကားများ", "🏫 学歴＆言語"], "Bachelor of Engineering (IT)": ["Bachelor of Engineering (IT)", "工学学士（IT）"], "— Technological University of Mawlamyine, 2016–2018 · Grade A": ["— မော်လမြိုင် နည်းပညာတက္ကသိုလ်၊ 2016–2018 · Grade A", "— モーラミャイン工科大学、2016–2018 · 成績A"], "Bachelor of Technology (IT)": ["Bachelor of Technology (IT)", "技術学士（IT）"], "— Technological University of Mawlamyine, 2012–2016": ["— မော်လမြိုင် နည်းပညာတက္ကသိုလ်၊ 2012–2016", "— モーラミャイン工科大学、2012–2016"], "Burmese": ["မြန်မာ", "ミャンマー語"], "— Native": ["— မိခင်ဘာသာ", "— ネイティブ"], "English": ["အင်္ဂလိပ်", "英語"], "— Fluent": ["— ကျွမ်းကျင်", "— 流暢"], "Japanese": ["ဂျပန်", "日本語"], "— Studying toward JLPT N2 🇯🇵": ["— JLPT N2 အတွက် လေ့လာနေဆဲ 🇯🇵", "— JLPT N2を目指して勉強中 🇯🇵"], "Moments along the way — university, banking days, and life outside the terminal. Tap a photo to enlarge.": ["လမ်းတစ်လျှောက် အမှတ်တရများ — တက္ကသိုလ်၊ ဘဏ်နေ့ရက်များနှင့် terminal ပြင်ပ ဘဝ။ ပုံကိုနှိပ်ပြီး ကြီးကြည့်ပါ။", "道のりの瞬間 — 大学、銀行時代、ターミナルの外の生活。写真をタップで拡大。"], "In the bank office": ["ဘဏ်ရုံးထဲမှာ", "銀行オフィスで"], "Core banking days — terminal always open": ["Core banking နေ့ရက်များ — terminal အမြဲဖွင့်", "コアバンキングの日々 — ターミナルは常に開いている"], "Red Hat hoodie": ["Red Hat hoodie", "Red Hatパーカー"], "Linux crazy, literally wearing it 🐧": ["Linux crazy၊ တကယ်ဝတ်ထားတာ 🐧", "Linux大好き、文字通り着ています 🐧"], "Production mode": ["Production mode", "本番モード"], "Hood up, logs flowing": ["Hood တင်၊ log တွေ စီးဆင်း", "フードをかぶり、ログが流れる"], "Graduation day": ["ဘွဲ့နှင်းသဘင်နေ့", "卒業の日"], "Technological University of Mawlamyine 🎓": ["မော်လမြိုင် နည်းပညာတက္ကသိုလ် 🎓", "モーラミャイン工科大学 🎓"], "University days": ["တက္ကသိုလ်နေ့ရက်များ", "大学時代"], "With classmates in longyi": ["လုံချည်ဝတ် အတန်းဖော်များနှင့်", "ロンジーの同級生たちと"], "Traditional style": ["ရိုးရာစတိုင်", "伝統スタイル"], "Longyi at the university hall": ["တက္ကသိုလ်ခန်းမတွင် လုံချည်", "大学ホールでロンジー"], "On stage": ["စင်ပေါ်မှာ", "ステージで"], "Speaking at a university event": ["တက္ကသိုလ်ပွဲတွင် စကားပြော", "大学イベントでスピーチ"], "Coffee & phone": ["ကော်ဖီနှင့် ဖုန်း", "コーヒーとスマホ"], "Off-duty mode": ["အလုပ်နားချိန်", "オフモード"], "Portrait": ["ပုံတူ", "ポートレート"], "Cap backwards, watch on": ["ဦးထုပ်ပြောင်းပြန်၊ နာရီဝတ်", "キャップ逆向き、腕時計"], "Guitar nights": ["ဂစ်တာညများ", "ギターの夜"], "Music with friends 🎸": ["သူငယ်ချင်းများနှင့် ဂီတ 🎸", "友達と音楽 🎸"], "Interested in Linux, cloud, and DevOps/SRE roles — especially fintech in Japan. The fastest way to reach me is LinkedIn or email.": ["Linux၊ cloud နှင့် DevOps/SRE အလုပ်များကို စိတ်ဝင်စားပါတယ် — အထူးသဖြင့် ဂျပန်ရှိ fintech။ အမြန်ဆုံး ဆက်သွယ်နည်းက LinkedIn သို့မဟုတ် email ပါ။", "Linux、クラウド、DevOps/SREの職務に興味があります — 特に日本のフィンテック。最速の連絡方法はLinkedInまたはメールです。"], "✉️ Email me": ["✉️ Email ပို့ပါ", "✉️ メールする"]};
  var orig=new WeakMap();
  window.__applyTextI18n=function(code){
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(function(n){
      if(n.parentElement && n.parentElement.closest(".term,script,style,select"))return;
      var raw=n.nodeValue,trim=raw.trim();
      if(!orig.has(n)){if(M[trim])orig.set(n,trim);else return;}
      var key=orig.get(n);
      var val=code==="en"?key:(code==="my"?M[key][0]:M[key][1]);
      n.nodeValue=raw.replace(trim,val||key);
    });
  };
  try{var s=localStorage.getItem("lang")||"en";window.__applyTextI18n(s);}catch(e){}
})();

;

(function(){
  function set(id,v){var e=document.getElementById(id);if(e)e.textContent=v;}
  fetch("https://api.github.com/users/winpaing").then(function(r){return r.json();}).then(function(u){
    set("ghRepos",u.public_repos);set("ghFollowers",u.followers);
  }).catch(function(){});
  fetch("https://api.github.com/users/winpaing/repos?per_page=100&sort=updated").then(function(r){return r.json();}).then(function(repos){
    if(!Array.isArray(repos))return;
    var stars=0,langs={};
    repos.forEach(function(r){stars+=r.stargazers_count||0;if(r.language)langs[r.language]=1;});
    set("ghStars",stars);set("ghLangs",Object.keys(langs).length);
    var list=document.getElementById("ghRecentList");list.innerHTML="";
    repos.filter(function(r){return !r.fork;}).slice(0,5).forEach(function(r){
      var li=document.createElement("li");
      var a=document.createElement("a");a.href=r.html_url;a.target="_blank";a.rel="noopener";
      a.textContent=r.name;a.style.color="var(--cyan)";a.style.fontWeight="600";
      li.appendChild(a);
      var meta=document.createElement("span");meta.className="mono";
      meta.style.cssText="font-size:12px;color:var(--muted)";
      meta.textContent="  "+(r.language||"")+" · ★"+(r.stargazers_count||0)+" · "+new Date(r.updated_at).toLocaleDateString();
      li.appendChild(meta);
      if(r.description){var d=document.createElement("div");d.style.cssText="font-size:13.5px;color:var(--muted)";d.textContent=r.description;li.appendChild(d);}
      list.appendChild(li);
    });
  }).catch(function(){
    var list=document.getElementById("ghRecentList");
    if(list)list.innerHTML='<li class="mono" style="color:var(--muted)">github.com/winpaing</li>';
  });
})();

;

(function(){
  var fabBtn=document.getElementById("fabToggle"),fabBar=document.getElementById("fabBar");
  if(!fabBtn||!fabBar)return;
  function setFab(open){
    fabBar.classList.toggle("open",open);
    fabBtn.setAttribute("aria-expanded",open?"true":"false");
  }
  fabBtn.addEventListener("click",function(){setFab(!fabBar.classList.contains("open"));});
  document.addEventListener("click",function(e){
    if(fabBar.classList.contains("open")&&!fabBar.contains(e.target)&&e.target!==fabBtn)setFab(false);
  });
  document.addEventListener("keydown",function(e){
    if(e.key==="Escape"&&fabBar.classList.contains("open")){setFab(false);fabBtn.focus();}
  });
})();

;

(function(){
  var btn=document.getElementById("navToggle"),nav=document.getElementById("primaryNav");
  if(!btn||!nav)return;
  function setOpen(open){
    nav.classList.toggle("open",open);
    btn.setAttribute("aria-expanded",open?"true":"false");
    btn.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");
    btn.textContent=open?"✕":"☰";
  }
  btn.addEventListener("click",function(){setOpen(!nav.classList.contains("open"));});
  nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setOpen(false);});});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")setOpen(false);});
})();
