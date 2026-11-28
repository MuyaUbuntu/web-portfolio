/* Coverflow hero: infinite 3D carousel of projects with a detail panel. */
(function(){
  var root=document.querySelector('.hcf');if(!root)return;
  var P=[
    {k:'campobet',name:'CampoBet',client:'CampoBet',role:'Brand, production, AI systems',year:'',ai:true,href:'proyectos/campobet.html',
     b:['~160 multi-channel pieces a month, on average','Brand refresh for the organic channels','Three AI production pipelines I designed','Social, paid, CRM, app stores and blog']},
    {k:'no-vendas-humo',name:'No Vendas Humo',client:'Philip Morris International · via HD*',role:'Concept, art direction, AI imagery',year:'2024',ai:true,href:'proyectos/no-vendas-humo.html',
     b:['Hero visual for a 2.5-day sales-force training','Built on a Spanish double meaning: “don’t make empty promises”','Lettering painted by hand, then developed with AI','Finished and retouched in Photoshop']},
    {k:'believe',name:'Believe in our Behaviors',client:'Boehringer Ingelheim · via HD*',role:'Character concept and all visuals',year:'2024',ai:false,href:'proyectos/believe-in-our-behaviors.html',
     b:['Pillhavior: one character for five corporate behaviors','Five poses, key visuals and office applications','Line animations in After Effects for screens','Internal campaign for employees']},
    {k:'happy-talks',name:'Happy Talks',client:'HD* Human Design Doing',role:'UI design',year:'2024',ai:false,href:'proyectos/happy-talks.html',
     b:['Landing page for HD*’s corporate conference brand','Talks staged like a festival lineup','Nine sections leading to one action: book on WhatsApp','Designed in two weeks, desktop and mobile']},
    {k:'arboterra',name:'ArboTerra es…',client:'ArboTerra · via Happy Studio',role:'Concept, key visuals, 3D',year:'2023',ai:false,href:'proyectos/arboterra.html',
     b:['An open sentence: the park means something different to each visitor','Four 3D key visuals, one per mood','A 35-page AdBook for the in-house team','Concept by me, execution by the client’s team']},
    {k:'script-to-screen',name:'Script to Screen',client:'Bracco',role:'Direction, brand rules, review',year:'2026',ai:true,href:'proyectos/script-to-screen.html',
     b:['One script and one green-screen take in, four video formats out','About 30 minutes of production per video','24 final files across six videos so far','Graphics timed to the voice, approved by a person first']},
    {k:'conexiones',name:'Conexiones Mágicas',client:'Coca-Cola México · via HD*',role:'Visual concept, AI imagery',year:'',ai:true,href:'proyectos/conexiones-magicas.html',
     b:['Key visual for a team-building proposal at a concentrate plant','Designed for a 75-person warehouse team','AI for the light, details finished by hand','Seven steps, straight from the PSD']},
    {k:'hdo',name:'One House, Two Moods',client:'HDO Culture & Change · via HD*',role:'UX/UI, branding, art direction, 3D',year:'2023–24',ai:false,href:'proyectos/hdo-landings.html',
     b:['Two landing pages for one consultancy, a year apart','Shared logo, header and footer; everything else diverges','Pro Play: a play-based method for executives','Cultura Colectiva: 28 years of consulting, made young']},
    {k:'jumbo',name:'Piensa en Jumbo',client:'Productos Jumbo · via Happy Studio',role:'Concept and design',year:'2023',ai:false,href:'proyectos/piensa-en-jumbo.html',
     b:['Outdoor campaign: everyday objects at the scale of a city','Moves a 40-year playground brand toward urban furniture','Aimed at architects, developers and city governments','3D in Blender, finished in Photoshop']},
    {k:'showroom',name:'AI Showroom',client:'10 brands · via HD*',role:'Visual concept, art direction, AI imagery',year:'',ai:true,href:'proyectos/ai-showroom.html',
     b:['11 key visuals for 10 brands, from DiDi Food to Sephora','Each shown from reference to AI to final','Culture, training and change programs','Firefly, Midjourney, Stable Diffusion, Photoshop']},
    {k:'lab',name:'AI Lab',client:'Recruitment exercises',role:'Design and AI imagery',year:'',ai:true,href:'proyectos/ai-lab.html',
     b:['Three timed briefs: Heineken, Nissan, Rimmel London','Fastest: 42 minutes from brief to final','Every step timed and every prompt shown','Exercises, not commissioned by the brands']}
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
    var mob=innerWidth<700,s1=W*(mob?.5:.66),s2=W*(mob?.2:.25),speed=Math.min(Math.abs(vel)*6,1);
    for(var i=0;i<n;i++){
      var d=wrap(i-pos),a=Math.abs(d),sg=d<0?-1:1,c=Math.min(a,1),f=Math.max(a-1,0);
      var x=sg*(c*s1+f*s2),z=-c*W*.6-f*W*.1,r=-sg*c*58,sc=1-speed*.06*(1-c);
      var e=els[i];
      e.style.transform='translate3d('+x.toFixed(1)+'px,0,'+z.toFixed(1)+'px) rotateY('+r.toFixed(2)+'deg) scale('+sc.toFixed(3)+')';
      e.style.zIndex=100-Math.round(a*10);
      e.style.opacity=a>(mob?3.2:4.6)?Math.max(0,1-(a-(mob?3.2:4.6))*2):1;
      e.style.setProperty('--sh',Math.min(c*.18+f*.07,.55).toFixed(3));
      e.classList.toggle('on',a<.5);
    }
    track.style.transform='rotateX('+(vel*-14).toFixed(2)+'deg)';
    var cur=((Math.round(target)%n)+n)%n;if(cur!==last)info(cur);
  }
  var info=(function(){
    var box=root.querySelector('.hcf-info'),q=function(s){return box.querySelector(s)};
    return function(i){
      var first=last<0;last=i;var p=P[i];
      function fill(){
        q('.hcf-n').textContent=String(i+1).padStart(2,'0');q('.hcf-t').textContent=n;
        q('.hcf-name').textContent=p.name;q('.hcf-client').textContent=p.client;q('.hcf-role').textContent=p.role;q('.hcf-year').textContent=p.year;q('.hcf-year').parentNode.hidden=!p.year;
        q('.hcf-ai').hidden=!p.ai;q('.hcf-go').href=p.href;q('.hcf-go').setAttribute('aria-label','View case: '+p.name);
        var ul=q('.hcf-bul');ul.textContent='';p.b.forEach(function(t,j){var li=document.createElement('li');li.textContent=t;li.style.setProperty('--d',(j*55)+'ms');ul.appendChild(li)});
        box.classList.remove('out');void box.offsetWidth;box.classList.add('in');
      }
      if(first||reduce){fill();return}
      box.classList.remove('in');box.classList.add('out');clearTimeout(box._t);box._t=setTimeout(fill,170);
    };
  })();
  function tick(){
    if(!drag){var k=reduce?1:.075;vel+=(target-pos)*k;vel*=reduce?0:.74;pos+=vel;if(Math.abs(target-pos)<.0004&&Math.abs(vel)<.0004){pos=target;vel=0}}
    render();requestAnimationFrame(tick);
  }
  function go(dt){target=Math.round(target)+dt;t0=performance.now()}
  root.querySelector('.hcf-prev').addEventListener('click',function(){go(-1)});
  root.querySelector('.hcf-next').addEventListener('click',function(){go(1)});
  stage.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(1);e.preventDefault()}else if(e.key==='ArrowLeft'){go(-1);e.preventDefault()}else if(e.key==='Enter'){location.href=P[last].href}});
  stage.addEventListener('pointerdown',function(e){if(e.button!==0||e.target.closest('button'))return;drag={x:e.clientX,p:pos,t:performance.now(),lx:e.clientX,lt:performance.now(),v:0};moved=false;stage.setPointerCapture(e.pointerId);stage.classList.add('drag')});
  stage.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>6)moved=true;var now=performance.now(),unit=W*(innerWidth<700?.5:.66);
    var np=drag.p-dx/unit;vel=np-pos;pos=np;drag.v=-(e.clientX-drag.lx)/unit/Math.max(now-drag.lt,1)*16;drag.lx=e.clientX;drag.lt=now});
  function up(){if(!drag)return;target=Math.round(pos+drag.v*6);vel=drag.v;drag=null;stage.classList.remove('drag');t0=performance.now()}
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  els.forEach(function(e,i){e.addEventListener('click',function(ev){ev.preventDefault();if(moved)return;var d=wrap(i-pos);if(Math.abs(d)<.5){location.href=P[i].href}else{target=Math.round(pos+d);t0=performance.now()}})});
  stage.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();clearTimeout(stage._w);stage._wa=(stage._wa||0)+e.deltaX;if(Math.abs(stage._wa)>60){go(stage._wa>0?1:-1);stage._wa=0}stage._w=setTimeout(function(){stage._wa=0},160)}},{passive:false});
  root.addEventListener('pointerenter',function(){hover=true});root.addEventListener('pointerleave',function(){hover=false;t0=performance.now()});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(root);
  if(!reduce)setInterval(function(){if(!hover&&!drag&&vis&&!document.hidden&&performance.now()-t0>4200)go(1)},500);
  addEventListener('resize',size);size();render();requestAnimationFrame(tick);
})();
