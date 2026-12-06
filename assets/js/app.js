(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.createElement("div");bar.className="pbar";document.body.appendChild(bar);
  var bands=$$(".band img");
  function onScroll(){
    var h=document.documentElement,y=h.scrollTop;
    bar.style.width=(y/(h.scrollHeight-h.clientHeight)*100)+"%";
    if(!reduce) bands.forEach(function(im){
      var r=im.parentElement.getBoundingClientRect();
      if(r.bottom<0||r.top>innerHeight) return;
      var p=(r.top+r.height/2-innerHeight/2)/innerHeight;
      im.style.transform="translate3d(0,"+(p*30).toFixed(1)+"px,0)";
    });
  }
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  if("IntersectionObserver" in window&&!reduce){
    var ob=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ob.unobserve(e.target)}})},{rootMargin:"0px 0px -6% 0px",threshold:.05});
    $$(".r").forEach(function(el){ob.observe(el)});
  } else $$(".r").forEach(function(el){el.classList.add("in")});

  // калькулятор длины груза: 0–5 м, кузов 3,5 м
  var sl=$("#lenRange");
  if(sl){
    var out=$("#lenOut"), val=$("#lenVal"), BOX=3.5;
    function paint(){
      var v=parseFloat(sl.value);
      val.innerHTML=v.toFixed(1).replace(".",",")+" <i>м</i>";
      sl.style.setProperty("--p",(v/5*100)+"%");
      var m,cls,note;
      if(v<=BOX){ m="Входит в кузов"; cls=""; note="Груз до 3,5 м едет в закрытом кузове, двери закрываются. Ширина до 1,8 м, высота до 1,85 м, вес до 2,5 т."; }
      else if(v<=5){ m="Везём с открытой задней"; cls="warn"; note="Груз от 3,5 до 5 м не закрывается в кузове: везём с открытой задней дверью или на прицепе. Скажите длину и вес заранее — подберём вариант."; }
      else { m="На прицепе или лафете"; cls="warn"; note="Длинномер свыше 5 м — отдельный разговор: прицеп, лафет или негабарит. Позвоните, обсудим маршрут."; }
      out.innerHTML='<span class="len__mark '+cls+'">'+m+'</span><b>'+(v<=BOX?"До 3,5 м — штатная перевозка":(v<=5?"3,5–5 м — с открытой задней":"Свыше 5 м — прицеп и лафет"))+'</b><p>'+note+'</p>';
    }
    sl.addEventListener("input",paint); paint();
  }
  var bg=$(".burger"),nv=$(".nav");
  if(bg&&nv) bg.addEventListener("click",function(){nv.classList.toggle("open")});
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.elements[n];return el&&el.value?el.value.trim():""};
      var txt=["Заявка с сайта Миткевич И.И.:","Имя: "+(g("name")||"—"),"Телефон: "+(g("phone")||"—"),
        "Что нужно: "+(g("what")||"—"),"Груз: "+(g("cargo")||"—"),"Откуда: "+(g("from")||"—"),
        "Куда: "+(g("to")||"—"),"Дата: "+(g("date")||"—"),"Комментарий: "+(g("note")||"—")].join("\n");
      window.open(f.getAttribute("data-wa")+"?text="+encodeURIComponent(txt),"_blank","noopener");
    });
  });
})();
