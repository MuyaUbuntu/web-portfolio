/* Coverflow hero: infinite 3D carousel of projects with a detail panel. */
(function(){
  var root=document.querySelector('.hcf');if(!root)return;
  var P=[
    {k:'campobet',name:'CampoBet',client:'CampoBet',role:'Brand, production, AI systems',year:'',ai:true,href:'proyectos/campobet.html',
     s:[['~160','pieces a month, across channels'],['Refresh','of the brand for organic channels'],['3','AI production pipelines I designed'],['5','channels: social, paid, CRM, ASO, blog']]},
    {k:'no-vendas-humo',name:'No Vendas Humo',client:'Philip Morris International · via HD*',role:'Concept, art direction, AI imagery',year:'2024',ai:true,href:'proyectos/no-vendas-humo.html',
     s:[['2.5 days','of sales-force training it opened'],['Double meaning','“vender humo”: to make empty promises'],['By hand','lettering painted first, then AI'],['Photoshop','final retouch and finish']]},
    {k:'believe',name:'Believe in our Behaviors',client:'Boehringer Ingelheim · via HD*',role:'Character concept and all visuals',year:'2024',ai:false,href:'proyectos/believe-in-our-behaviors.html',
     s:[['1 character','carries the whole culture'],['5 behaviors','one pose and color for each'],['Motion','line animations in After Effects'],['Internal','campaign for employees']]},
    {k:'happy-talks',name:'Happy Talks',client:'HD* Human Design Doing',role:'UI design',year:'2024',ai:false,href:'proyectos/happy-talks.html',
     s:[['Lineup','talks staged like a music festival'],['9 sections','that lead to one action'],['1 CTA','book a talk on WhatsApp'],['2 weeks','design timeline']]},
    {k:'arboterra',name:'ArboTerra es…',client:'ArboTerra · via Happy Studio',role:'Concept, key visuals, 3D',year:'2023',ai:false,href:'proyectos/arboterra.html',
     s:[['Open line','“ArboTerra es…” fits every visitor'],['4','3D key visuals, one per mood'],['35 pages','AdBook for the in-house team'],['Concept','by me; execution in-house']]},
    {k:'script-to-screen',name:'Script to Screen',client:'Bracco',role:'Direction, brand rules, review',year:'2026',ai:true,href:'proyectos/script-to-screen.html',
     s:[['1 → 4','one take in, four formats out'],['~30 min','of production per video'],['24','final files across six videos'],['Voice-timed','graphics, approved by a person']]},
    {k:'conexiones',name:'Conexiones Mágicas',client:'Coca-Cola México · via HD*',role:'Visual concept, AI imagery',year:'',ai:true,href:'proyectos/conexiones-magicas.html',
     s:[['75','people in the team it was made for'],['8 h','on-site experience proposed'],['AI + hand','AI light, details by hand'],['7 steps','straight from the PSD']]},
    {k:'hdo',name:'One House, Two Moods',client:'HDO Culture & Change · via HD*',role:'UX/UI, branding, art direction, 3D',year:'2023–24',ai:false,href:'proyectos/hdo-landings.html',
     s:[['2','landing pages for one consultancy'],['1 year','apart, one shared header and footer'],['Pro Play','a play-based method for executives'],['28 years','of consulting, made to feel young']]},
    {k:'jumbo',name:'Piensa en Jumbo',client:'Productos Jumbo · via Happy Studio',role:'Concept and design',year:'2023',ai:false,href:'proyectos/piensa-en-jumbo.html',
     s:[['City scale','everyday objects, blown up'],['40+ years','of playground trust, extended'],['New audience','architects, developers, governments'],['Blender','3D, finished in Photoshop']]},
    {k:'showroom',name:'AI Showroom',client:'10 brands · via HD*',role:'Visual concept, art direction, AI imagery',year:'',ai:true,href:'proyectos/ai-showroom.html',
     s:[['11','key visuals'],['10','brands, from DiDi Food to Sephora'],['4 steps','reference, AI, retouch, final'],['4 tools','Firefly, Midjourney, SD, Photoshop']]},
    {k:'lab',name:'AI Lab',client:'Recruitment exercises',role:'Design and AI imagery',year:'',ai:true,href:'proyectos/ai-lab.html',
     s:[['3','timed recruitment briefs'],['42 min','the fastest, brief to final'],['Every prompt','shown, every step timed'],['Exercises','not commissioned by the brands']]}
  ];
  var n=P.length,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var track=root.querySelector('.hcf-track'),stage=root.querySelector('.hcf-stage');
  var els=P.map(function(p,i){
    var a=document.createElement('a');a.className='hcf-item';a.href=p.href;a.setAttribute('aria-label',p.name);a.draggable=false;a.tabIndex=-1;
    a.innerHTML='<span class="hcf-card"><img src="assets/img/cf/'+p.k+'.jpg" alt="" draggable="false" decoding="async"><span class="hcf-shade"></span></span><span class="hcf-ref" aria-hidden="true"><img src="assets/img/cf/'+p.k+'.jpg" alt="" draggable="false" decoding="async"></span>';
    track.appendChild(a);return a;
  });
  var pos=0,target=0,vel=0,W=300,drag=null,moved=false,hover=false,last=-1,vis=true,t0=performance.now();
  function size(){W=track.firstChild.getBoundingClientRect().width||300}
  function wrap(d){d=((d%n)+n)%n;return d>n/2?d-n:d}
  function render(){
    var mob=innerWidth<700,s1=W*(mob?.5:.72),s2=W*(mob?.2:.3),speed=Math.min(Math.abs(vel)*6,1);
    for(var i=0;i<n;i++){
      var d=wrap(i-pos),a=Math.abs(d),sg=d<0?-1:1,c=Math.min(a,1),f=Math.max(a-1,0);
      var x=sg*(c*s1+f*s2),z=-c*W*.6-f*W*.1,r=-sg*c*58,sc=1-speed*.06*(1-c);
      var e=els[i];
      e.style.transform='translate3d('+x.toFixed(1)+'px,0,'+z.toFixed(1)+'px) rotateY('+r.toFixed(2)+'deg) scale('+sc.toFixed(3)+')';
      e.style.zIndex=100-Math.round(a*10);
      e.style.opacity=a>(mob?3.2:5)?Math.max(0,1-(a-(mob?3.2:5))*2):1;
      e.style.setProperty('--sh',Math.min(c*.18+f*.07,.55).toFixed(3));
      e.classList.toggle('on',a<.5);
    }
    track.style.transform='rotateX('+(vel*-14).toFixed(2)+'deg)';
    var cur=((Math.round(target)%n)+n)%n;if(cur!==last)info(cur);
  }
  var info=(function(){
    var box=root.querySelector('.hcf-info'),q=function(x){return box.querySelector(x)},tm=0;
    return function(i){
      var first=last<0;last=i;var p=P[i];
      function fill(){
        q('.hcf-n').textContent=String(i+1).padStart(2,'0');q('.hcf-t').textContent=n;
        q('.hcf-name-in').textContent=p.name;
        q('.hcf-ai').hidden=!p.ai;
        q('.hcf-meta').textContent='For '+p.client+' · '+p.role+(p.year?' · '+p.year:'');
        var g=q('.hcf-go');g.href=p.href;g.setAttribute('aria-label','View case: '+p.name);
        var ul=q('.hcf-stats');ul.textContent='';
        p.s.forEach(function(t,j){var li=document.createElement('li'),b=document.createElement('b'),sp=document.createElement('span');b.textContent=t[0];sp.textContent=t[1];li.appendChild(b);li.appendChild(sp);li.style.setProperty('--d',(120+j*70)+'ms');ul.appendChild(li)});
        box.classList.remove('out');void box.offsetWidth;box.classList.add('in');
      }
      box._fill=function(j){var keep=i;i=j;p=P[j];fill();i=keep;p=P[keep]};
      if(first||reduce){fill();return}
      box.classList.remove('in');box.classList.add('out');clearTimeout(tm);tm=setTimeout(fill,240);
    };
  })();
  var tw=null;
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
  function easeOut(t){return 1-Math.pow(1-t,4)}
  function glide(to,soft){target=to;var dist=Math.abs(to-pos);if(dist<.001||reduce){pos=to;vel=0;tw=null;return}
    tw={from:pos,to:to,start:performance.now(),dur:Math.min(soft?520+dist*160:460+dist*230,1800),f:soft?easeOut:ease};t0=performance.now()}
  function tick(now){
    if(!drag&&tw){var t=Math.min((now-tw.start)/tw.dur,1),np=tw.from+(tw.to-tw.from)*tw.f(t);vel=np-pos;pos=np;if(t>=1){pos=tw.to;vel=0;tw=null}}
    render();requestAnimationFrame(tick);
  }
  function go(dt){glide(Math.round(target)+dt)}
  root.querySelector('.hcf-prev').addEventListener('click',function(){go(-1)});
  root.querySelector('.hcf-next').addEventListener('click',function(){go(1)});
  stage.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(1);e.preventDefault()}else if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}else if(e.key==='Enter'){location.href=P[last].href}});
  stage.addEventListener('pointerdown',function(e){if(e.button!==0||e.target.closest('button'))return;tw=null;drag={x:e.clientX,p:pos,t:performance.now(),lx:e.clientX,lt:performance.now(),v:0};moved=false;stage.setPointerCapture(e.pointerId);stage.classList.add('drag')});
  stage.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>6)moved=true;var now=performance.now(),unit=W*(innerWidth<700?.5:.72);
    var np=drag.p-dx/unit;vel=np-pos;pos=np;drag.v=-(e.clientX-drag.lx)/unit/Math.max(now-drag.lt,1)*16;drag.lx=e.clientX;drag.lt=now});
  function up(e){if(!drag)return;var wasMoved=moved;drag.v=wasMoved?drag.v:0;var rel=Math.round(pos+drag.v*6);drag=null;glide(rel,true);stage.classList.remove('drag');t0=performance.now();
    if(!wasMoved&&e&&e.type==='pointerup'){var hit=document.elementFromPoint(e.clientX,e.clientY),it=hit&&hit.closest('.hcf-item');if(it){var i=els.indexOf(it),d=wrap(i-pos);if(Math.abs(d)<.5)location.href=P[i].href;else glide(Math.round(pos+d))}}}
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  track.addEventListener('click',function(ev){ev.preventDefault()});
  stage.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();clearTimeout(stage._w);stage._wa=(stage._wa||0)+e.deltaX;if(Math.abs(stage._wa)>60){go(stage._wa>0?1:-1);stage._wa=0}stage._w=setTimeout(function(){stage._wa=0},160)}},{passive:false});
  root.addEventListener('pointerenter',function(){hover=true});root.addEventListener('pointerleave',function(){hover=false;t0=performance.now()});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(root);
  if(!reduce)setInterval(function(){if(!hover&&!drag&&vis&&!document.hidden&&performance.now()-t0>4200)go(1)},500);
  function lock(){var box=root.querySelector('.hcf-info');if(!box._fill)return;box.style.minHeight='';box.classList.add('measure');var mx=0;
    for(var j=0;j<n;j++){box._fill(j);mx=Math.max(mx,box.offsetHeight)}box._fill(last);box.classList.remove('measure');box.style.minHeight=mx+'px'}
  var de=document.documentElement;function navTop(){de.classList.toggle('hcf-top',root.getBoundingClientRect().bottom>90)}
  addEventListener('scroll',navTop,{passive:true});navTop();
  var rt;addEventListener('resize',function(){size();clearTimeout(rt);rt=setTimeout(lock,150)});size();render();lock();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(lock);requestAnimationFrame(tick);
})();
