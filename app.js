/* Haushaltskniff – kleine Effekte ohne Bibliotheken, ohne Cookies, ohne externe Aufrufe. */
(function(){
  var leise=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els=[].slice.call(document.querySelectorAll(".zeig"));
  if("IntersectionObserver" in window&&!leise){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("da");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px",threshold:.08});
    els.forEach(function(e){io.observe(e)});
  }else{els.forEach(function(e){e.classList.add("da")})}

  /* Lesefortschritt (Artikel) */
  var bar=document.querySelector(".fortschritt");
  var hero=document.querySelector(".hero-bild img");
  var tick=false;
  function lauf(){
    var y=window.scrollY||0;
    if(bar){var h=document.documentElement.scrollHeight-innerHeight;bar.style.transform="scaleX("+(h>0?Math.min(1,y/h):0)+")"}
    if(hero&&!leise&&y<900)hero.style.transform="translateY("+(y*.06)+"px) scale(1.1)";
    tick=false;
  }
  addEventListener("scroll",function(){if(!tick){tick=true;requestAnimationFrame(lauf)}},{passive:true});lauf();

  /* Schritte abhaken */
  [].forEach.call(document.querySelectorAll(".inhalt ol li"),function(li){
    li.tabIndex=0;li.setAttribute("role","checkbox");li.setAttribute("aria-checked","false");
    function t(){var f=li.classList.toggle("fertig");li.setAttribute("aria-checked",f)}
    li.addEventListener("click",t);
    li.addEventListener("keydown",function(e){if(e.key===" "||e.key==="Enter"){e.preventDefault();t()}});
  });

  /* Karten leicht kippen (nur Maus) */
  if(!leise&&matchMedia("(hover:hover)").matches){
    [].forEach.call(document.querySelectorAll(".karte"),function(k){
      k.addEventListener("pointermove",function(e){var r=k.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;k.style.transform="perspective(900px) rotateX("+(-y*4)+"deg) rotateY("+(x*5)+"deg) translateY(-4px)"});
      k.addEventListener("pointerleave",function(){k.style.transform=""});
    });
  }

  /* Kniff des Tages */
  var box=document.getElementById("tippbox");
  if(box){
    var T=[
      ["Deckel senkrecht stellen","Topfdeckel und Backbleche stehen hochkant in einem Halter viel platzsparender als gestapelt.","ratgeber/kueche-organisieren.html"],
      ["Natron-Paste über Nacht","3 EL Natron mit wenig Wasser verrühren, auftragen, einwirken lassen – morgens einfach abwischen.","ratgeber/backofen-reinigen.html"],
      ["Älteres nach vorn","Neu Gekauftes kommt nach hinten. So wird nichts vergessen und weniger weggeworfen.","ratgeber/kuehlschrank-ordnung.html"],
      ["Den Deckel beschriften","Liegen die Gewürze in der Schublade, liest du den Namen so direkt von oben.","ratgeber/gewuerze-ordnen.html"]
    ];
    var i=Math.floor(new Date().getDate())%T.length;
    var h=box.querySelector("h2"),p=box.querySelector("p"),a=box.querySelector("a.mehr-link"),k=box.querySelector(".tipp-karte");
    function zeige(){h.textContent=T[i][0];p.textContent=T[i][1];a.href=T[i][2]}
    zeige();
    box.querySelector("button").addEventListener("click",function(){
      k.classList.add("wechsel");
      setTimeout(function(){i=(i+1)%T.length;zeige();k.classList.remove("wechsel")},leise?0:230);
    });
  }
})();
