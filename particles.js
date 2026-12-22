/* particles.js, the dust showcase.
   Thousands of dots hold a shape and settle into the next. The project
   showcase moves when the visitor asks (prev/next, swipe, arrow keys),
   click opens the project. The hero cloud autoplays slowly through
   HERO_TOPICS, the selected topics, as decoration.
   No name scramble either way.

   Used by index.html:  mountDust(el, DUST_PROJECTS) and
   mountDust(heroEl, HERO_TOPICS, {autoplay:true})
   No libraries. WebGL points, with a plain 2D canvas fallback. */
(function(){
  'use strict';

  /* ---------- SHAPES ----------
     Each one draws white-on-nothing in a 400×400 box; the dots are sampled
     from whatever ends up opaque. */
  const line=(c,pts,w)=>{c.lineWidth=w||16;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();};
  const poly=(c,pts)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();};
  const disc=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill();};
  const ring=(c,x,y,r,w)=>{c.lineWidth=w||16;c.beginPath();c.arc(x,y,r,0,7);c.stroke();};
  const box=(c,x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r||0);c.fill();};
  const frame=(c,x,y,w,h,r,lw)=>{c.lineWidth=lw||16;c.beginPath();c.roundRect(x,y,w,h,r||0);c.stroke();};
  const path=(c,d,fill,w)=>{const p=new Path2D(d);if(fill)c.fill(p);else{c.lineWidth=w||16;c.stroke(p);}};

  const SHAPES={
    burger(c){
      path(c,'M62 172C66 92 130 62 200 62s134 30 138 110Z',true);
      c.globalCompositeOperation='destination-out';
      [[150,108],[200,92],[250,112],[118,140],[196,134],[280,142]].forEach(p=>{c.beginPath();c.ellipse(p[0],p[1],11,6,-.5,0,7);c.fill();});
      c.globalCompositeOperation='source-over';
      path(c,'M56 200q18-20 36 0t36 0t36 0t36 0t36 0t36 0t36 0t36 0',false,18);
      box(c,62,224,276,42,21);
      poly(c,[[90,276],[310,276],[262,276],[236,304],[212,276]]);
      path(c,'M62 302h276v8c0 22-18 36-40 36H102c-22 0-40-14-40-36Z',true);
    },
    lotus(c){
      path(c,'M200 68C160 130 160 240 200 300C240 240 240 130 200 68Z',false,15);
      path(c,'M200 300C130 280 96 214 100 140C158 158 196 222 200 300Z',false,15);
      path(c,'M200 300C270 280 304 214 300 140C242 158 204 222 200 300Z',false,15);
      path(c,'M200 300C132 326 60 298 36 220C100 210 170 244 200 300Z',false,15);
      path(c,'M200 300C268 326 340 298 364 220C300 210 230 244 200 300Z',false,15);
      path(c,'M76 340q124 30 248 0',false,15);
    },
    hanger(c){
      path(c,'M168 112a34 34 0 1 1 50 30q-18 10-18 34v10',false,19);
      path(c,'M200 186L46 296q-16 18 10 24h288q26-6 10-24Z',false,21);
    },
    exchange(c){
      line(c,[[62,140],[300,140]],30); poly(c,[[276,84],[360,140],[276,196]]);
      line(c,[[338,262],[100,262]],30); poly(c,[[124,206],[40,262],[124,318]]);
    },
    scooter(c){
      ring(c,88,308,44,20); ring(c,312,308,44,20);
      line(c,[[88,308],[124,286],[254,286]],24);
      line(c,[[312,308],[262,84]],22);
      line(c,[[212,88],[298,72]],22);
    },
    cubes(c){
      const cube=(x,y,s)=>{const h=s/2,k=s*.29;
        poly(c,[[x,y-k*2],[x+h,y-k],[x,y],[x-h,y-k]]);
        c.globalAlpha=1;
        poly(c,[[x-h,y-k+9],[x-6,y+8],[x-6,y+s*.56],[x-h,y+s*.56-k]]);
        poly(c,[[x+h,y-k+9],[x+6,y+8],[x+6,y+s*.56],[x+h,y+s*.56-k]]);};
      cube(200,112,132); cube(120,252,132); cube(280,252,132);
    },
    reel(c){
      ring(c,200,200,150,22);
      poly(c,[[164,128],[282,200],[164,272]]);
      [0,1,2,3,4,5,6,7].forEach(i=>{const a=i*Math.PI/4+.39;disc(c,200+Math.cos(a)*180,200+Math.sin(a)*180,9);});
    },
    drone(c){
      line(c,[[106,110],[294,230]],20); line(c,[[294,110],[106,230]],20);
      [[106,110],[294,110],[106,230],[294,230]].forEach(p=>{c.lineWidth=14;c.beginPath();c.ellipse(p[0],p[1]-12,62,20,0,0,7);c.stroke();disc(c,p[0],p[1],14);});
      box(c,160,142,80,56,22); disc(c,200,214,18);
      path(c,'M40 352L130 296L190 340L262 284L362 352',false,18);
    },
    scales(c){
      disc(c,200,68,22);
      line(c,[[200,68],[200,330]],22); line(c,[[66,110],[334,110]],20); box(c,120,326,160,28,14);
      [66,334].forEach(x=>{line(c,[[x,110],[x-52,226]],10);line(c,[[x,110],[x+52,226]],10);
        c.beginPath();c.moveTo(x-60,226);c.arc(x,226,60,Math.PI,0,true);c.closePath();c.fill();});
    },
    sprout(c){
      path(c,'M200 344V190',false,24);
      path(c,'M200 214C196 126 130 82 46 88C46 176 112 224 200 214Z',true);
      path(c,'M200 168C204 92 262 46 354 52C352 134 290 184 200 168Z',true);
      path(c,'M84 348q116-34 232 0',false,22);
    },
    growth(c){
      box(c,56,270,52,80,6); box(c,136,228,52,122,6); box(c,216,188,52,162,6); box(c,296,142,52,208,6);
      line(c,[[50,210],[140,152],[198,174],[312,70]],20);
      poly(c,[[268,48],[356,40],[344,128]]);
    },
    chat(c){
      frame(c,44,66,312,226,44,22);
      poly(c,[[96,290],[86,360],[176,292]]);
      box(c,108,198,38,54,6); box(c,180,160,38,92,6); box(c,252,118,38,134,6);
    },
    agv(c){
      const eye=(x,y)=>{frame(c,x,y,88,88,12,22);box(c,x+29,y+29,30,30,4);};
      eye(76,40); eye(236,40); eye(76,190);
      [[206,60],[190,120],[206,190],[244,160],[290,196],[252,232],[322,244],[206,250],[322,160]].forEach(p=>box(c,p[0],p[1],28,28,4));
      path(c,'M40 350C120 300 260 390 360 330',false,18);
    },
    people(c){
      disc(c,200,106,48); path(c,'M118 250c0-60 36-88 82-88s82 28 82 88Z',true);
      [70,330].forEach(x=>{disc(c,x,212,32);path(c,`M${x-54} 318c0-42 23-62 54-62s54 20 54 62Z`,true);});
      line(c,[[140,318],[260,318]],12); disc(c,200,318,20);
    },
    /* hero topic formations */
    gear(c){
      for(let i=0;i<8;i++){c.save();c.translate(200,200);c.rotate(i*Math.PI/4);box(c,-26,-172,52,64,10);c.restore();}
      disc(c,200,200,128);
      c.globalCompositeOperation='destination-out';disc(c,200,200,58);
      c.globalCompositeOperation='source-over';ring(c,200,200,58,20);
    },
    chart(c){
      line(c,[[52,52],[52,348],[360,348]],18);
      box(c,92,252,44,84,6); box(c,164,204,44,132,6); box(c,236,148,44,188,6); box(c,308,96,44,240,6);
      line(c,[[84,196],[176,150],[258,168],[344,64]],16);
      [[84,196],[176,150],[258,168],[344,64]].forEach(p=>disc(c,p[0],p[1],17));
    },
    chip(c){
      frame(c,112,112,176,176,26,24);
      box(c,164,164,72,72,12);
      [140,200,260].forEach(v=>{
        line(c,[[v,112],[v,56]],18); line(c,[[v,288],[v,344]],18);
        line(c,[[112,v],[56,v]],18); line(c,[[288,v],[344,v]],18);
        disc(c,v,48,13); disc(c,v,352,13); disc(c,48,v,13); disc(c,352,v,13);
      });
    },
    initials(c){
      c.font='900 196px Arial,Helvetica,sans-serif';
      c.textAlign='center';c.textBaseline='middle';
      c.fillText('JX',200,208);
      box(c,96,322,208,14,7);
    }
  };

  /* ---------- the projects ---------- */
  window.DUST_PROJECTS=[
    {t:'GTM Analytics Copilot',  m:'Side project · 2026 · live',          shape:'chat',     href:'gtm.html'},
    {t:'Jx CRM',                 m:'Side project · 2026 · live',          shape:'people',   href:'crm.html'},
    {t:'Scooter AGV',            m:'Robotics prototype · in progress', shape:'agv', href:'scooter-agv.html'},
    {t:'Burgergrill Meister',    m:'Side project · 2026 · live',   shape:'burger',   href:'burgir.html'},
    {t:'Vedang Yog Studio',      m:'Client website · live',        shape:'lotus',    href:'vedang.html'},
    {t:'ReVamp Smart Wardrobe',  m:'Product · 2022–23',            shape:'hanger',   href:'revamp.html'},
    {t:'Expectation Exchange',   m:"Master's thesis · 1.3",        shape:'exchange', href:'thesis.html'},
    {t:'Hello Skate Mobility',   m:"Founder's associate · 2021–22",shape:'scooter',  href:'skate.html'},
    {t:'Assortment Management',  m:'Bosch Rexroth · Data & BI',    shape:'cubes',    href:'assortment.html'},
    {t:'Multimedia & UX',        m:'Bosch Rexroth · 2024',         shape:'reel',     href:'studio.html'},
    {t:'UAV → Solar Yield',      m:'Geospatial · 3D',              shape:'drone',    href:'uav.html'},
    {t:'Bias & AI',              m:'Research · interactive',       shape:'scales',   href:'bias.html'},
    {t:'The Future of Farming',  m:'Tech assessment',              shape:'sprout',   href:'agriculture.html'},
    {t:'Amazing Amdavad',        m:'Side venture · 2018–21',       shape:'growth',   href:'amdavad.html'}
  ];

  /* ---------- hero topics: the cloud switches between these ---------- */
  window.HERO_TOPICS=[
    {t:'Industrial systems',   m:'', shape:'gear',     href:'#projects'},
    {t:'Data',                 m:'', shape:'chart',    href:'#projects'},
    {t:'AI',                   m:'', shape:'chip',     href:'#projects'},
    {t:'Mobility & robotics',  m:'', shape:'scooter',  href:'#projects'},
    {t:'Product',              m:'', shape:'initials', href:'#projects'}
  ];

  /* turn a drawing into exactly n points in the range -1…1 */
  function sample(name,n){
    const cv=document.createElement('canvas');cv.width=cv.height=400;
    const c=cv.getContext('2d',{willReadFrequently:true});
    c.fillStyle=c.strokeStyle='#fff';c.lineCap=c.lineJoin='round';
    SHAPES[name](c);
    const a=c.getImageData(0,0,400,400).data,solid=[];
    for(let y=0;y<400;y+=2)for(let x=0;x<400;x+=2)if(a[(y*400+x)*4+3]>128)solid.push(x,y);
    const total=solid.length/2,out=new Float32Array(n*2);
    const order=Uint32Array.from({length:total},(_,i)=>i);
    for(let i=total-1;i>0;i--){const j=Math.random()*(i+1)|0,t=order[i];order[i]=order[j];order[j]=t;}
    for(let i=0;i<n;i++){
      const k=order[i%total];
      out[i*2]  =(solid[k*2]  +Math.random()*2.4-1.2)/200-1;
      out[i*2+1]=(solid[k*2+1]+Math.random()*2.4-1.2)/200-1;
    }
    return out;
  }

  /* ---------- RENDERERS ---------- */
  const TONES=[[30,20,17],[90,32,29],[176,74,32]];       // ink, oxblood, deep sienna

  function glRenderer(canvas,n,tone,size){
    const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true});
    if(!gl)return null;
    const shader=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;};
    const prog=gl.createProgram();
    gl.attachShader(prog,shader(gl.VERTEX_SHADER,
      'attribute vec2 p;attribute vec3 col;attribute float s;uniform vec2 res;uniform float px;varying vec3 v;'+
      'void main(){v=col;gl_Position=vec4(p.x/res.x*2.-1.,1.-p.y/res.y*2.,0,1);gl_PointSize=s*px;}'));
    gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,
      'precision mediump float;varying vec3 v;void main(){float d=length(gl_PointCoord-.5);'+
      'float a=smoothstep(.5,.2,d)*.98;gl_FragColor=vec4(v*a,a);}'));
    gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return null;
    gl.useProgram(prog);
    const attr=(name,len,data,usage)=>{const b=gl.createBuffer(),l=gl.getAttribLocation(prog,name);
      gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,usage);
      gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,len,gl.FLOAT,false,0,0);return b;};
    const col=new Float32Array(n*3);
    for(let i=0;i<n;i++)col.set(TONES[tone[i]].map(v=>v/255),i*3);
    attr('col',3,col,gl.STATIC_DRAW);
    attr('s',1,size,gl.STATIC_DRAW);
    const pos=attr('p',2,new Float32Array(n*2),gl.DYNAMIC_DRAW);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const res=gl.getUniformLocation(prog,'res'),px=gl.getUniformLocation(prog,'px');
    return{
      resize(w,h,dpr){gl.viewport(0,0,canvas.width,canvas.height);gl.uniform2f(res,w,h);gl.uniform1f(px,dpr);},
      draw(p){gl.clear(gl.COLOR_BUFFER_BIT);gl.bindBuffer(gl.ARRAY_BUFFER,pos);gl.bufferSubData(gl.ARRAY_BUFFER,0,p);gl.drawArrays(gl.POINTS,0,n);}
    };
  }

  function flatRenderer(canvas,n,tone,size){
    const c=canvas.getContext('2d');let W=0,H=0;
    return{
      resize(w,h,dpr){W=w;H=h;c.setTransform(dpr,0,0,dpr,0,0);},
      draw(p){c.clearRect(0,0,W,H);
        TONES.forEach((t,k)=>{c.fillStyle=`rgb(${t})`;
          for(let i=0;i<n;i++)if(tone[i]===k){const s=size[i]*.75;c.fillRect(p[i*2]-s/2,p[i*2+1]-s/2,s,s);}});}
    };
  }

  /* ---------- STYLES ---------- */
  const CSS=`
  .dust{position:relative;display:flex;flex-direction:column;align-items:center;width:100%;color:#1E1411;text-align:center}
  .dust-stage{display:block;width:100%;height:min(58vh,520px);min-height:280px;cursor:pointer;color:inherit;text-decoration:none;touch-action:pan-y}
  .dust-stage canvas{display:block;width:100%;height:100%}
  .dust-name{font-family:'Fraunces',serif;font-size:clamp(24px,4.2vw,46px);line-height:1.15;min-height:2.3em;display:flex;align-items:center;justify-content:center;padding:0 16px;margin-top:10px;cursor:pointer;text-wrap:balance}
  .dust-meta{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#5A201D;min-height:3.2em;padding:0 16px}
  .dust-bar{display:flex;align-items:center;gap:6px;margin-top:8px;font-family:'Space Mono',monospace;font-size:12px}
  .dust-bar button{font:inherit;color:inherit;background:none;border:1px solid rgba(30,20,17,.35);border-radius:99px;min-width:44px;height:44px;cursor:pointer}
  .dust-bar button:hover{background:#1E1411;color:#F1E8D8}
  .dust-count{min-width:76px;opacity:.8;letter-spacing:.14em}
  .dust a:focus-visible,.dust button:focus-visible{outline:2px solid #5A201D;outline-offset:3px}
  .dust-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`;


  /* ---------- MOUNT ---------- */
  window.mountDust=function(root,projects,opts){
    const o=Object.assign({hold:1100,morph:900},opts);
    if(!root||!projects||!projects.length)return;
    if(!document.getElementById('dust-style')){
      const st=document.createElement('style');st.id='dust-style';st.textContent=CSS;document.head.appendChild(st);
    }
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    root.classList.add('dust');
    root.innerHTML=`
      <a class="dust-stage" data-hov><canvas aria-hidden="true"></canvas><span class="dust-sr"></span></a>
      <div class="dust-name" aria-hidden="true" data-hov></div>
      <div class="dust-meta"></div>
      <div class="dust-bar">
        <button type="button" data-a="prev" aria-label="Previous project">←</button>
        <span class="dust-count"></span>
        <button type="button" data-a="next" aria-label="Next project">→</button>
        <button type="button" data-a="pause"></button>
      </div>`;
    const $=s=>root.querySelector(s);
    const stage=$('.dust-stage'),canvas=$('canvas'),nameEl=$('.dust-name'),metaEl=$('.dust-meta'),
          countEl=$('.dust-count'),srEl=$('.dust-sr'),pauseBtn=$('[data-a=pause]');

    const n=o.count||(innerWidth<700?1800:3600);
    const tone=new Uint8Array(n),size=new Float32Array(n),seed=new Float32Array(n);
    for(let i=0;i<n;i++){
      const r=Math.random();tone[i]=r<.45?0:r<.85?1:2;
      seed[i]=Math.random()*6.283;
      size[i]=(innerWidth<700?2.2:2.5)+Math.random()*1.5;
    }
    const gfx=glRenderer(canvas,n,tone,size)||flatRenderer(canvas,n,tone,size);

    const cache={};
    const shape=i=>cache[i]||(cache[i]=sample(projects[i].shape,n));

    const pos=new Float32Array(n*2),vel=new Float32Array(n*2),home=new Float32Array(n*2),
          from=new Float32Array(n*2),delay=new Float32Array(n);
    let W=0,H=0,R=0,cx=0,cy=0,index=0;
    let morphAt=-1e9,heldSince=0,paused=still||o.autoplay!==true,hover=false,focus=false,visible=true,raf=0,last=0;
    const mouse={x:-9999,y:-9999};

    const toPx=(src,i,out)=>{out[i*2]=cx+src[i*2]*R;out[i*2+1]=cy+src[i*2+1]*R;};

    function resize(){
      const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.5);
      if(!r.width||!r.height)return;
      const first=!W;
      W=r.width;H=r.height;R=Math.min(W,H)*.45;cx=W/2;cy=H/2;
      canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
      gfx.resize(W,H,dpr);
      const s=shape(index);
      for(let i=0;i<n;i++){
        toPx(s,i,home);
        if(first){                                   // arrive as a loose cloud
          pos[i*2]  =still?home[i*2]  :Math.random()*W;
          pos[i*2+1]=still?home[i*2+1]:Math.random()*H;
        }else if(still){pos[i*2]=home[i*2];pos[i*2+1]=home[i*2+1];}
      }
      if(still)gfx.draw(pos);
    }

    /* the name is always the name, no scramble, it just changes */
    function paintName(){nameEl.textContent=projects[index].t;}

    function label(){
      const p=projects[index];
      stage.href=p.href;
      srEl.textContent='Open '+p.t;
      metaEl.textContent=p.m;
      countEl.textContent=String(index+1).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0');
      paintName();
    }

    function go(i){
      index=(i+projects.length)%projects.length;
      const s=shape(index),now=performance.now();
      from.set(pos);
      for(let j=0;j<n;j++){
        toPx(s,j,home);
        delay[j]=Math.random()*.3+(from[j*2]/(W||1))*.12;   // a gust, left to right
      }
      morphAt=now;heldSince=now+o.morph;
      label();
      if(still){pos.set(home);gfx.draw(pos);paintName();}
    }

    function frame(now){
      raf=requestAnimationFrame(frame);
      const dt=Math.min((now-last)/16.67||1,3);last=now;
      const k=(now-morphAt)/o.morph,t=now*.001;

      if(!paused&&!hover&&!focus){if(now-heldSince>o.hold)go(index+1);}
      else heldSince=Math.max(heldSince,now-o.hold*.5);


      const damp=Math.pow(.82,dt);
      for(let i=0;i<n;i++){
        const x=i*2,y=x+1,sd=seed[i];
        if(k<1.05){
          /* in flight: eased path from old shape to new, blown off course */
          let q=(k-delay[i])/.58;q=q<0?0:q>1?1:q;
          const e=q*q*(3-2*q),gust=Math.sin(q*Math.PI);
          const nx=Math.sin(from[y]*.018+t*2.1+sd)+Math.sin(sd*3+t*1.3),
                ny=Math.cos(from[x]*.016-t*1.7+sd)+Math.cos(sd*5-t);
          const tx=from[x]+(home[x]-from[x])*e+nx*gust*R*.2,
                ty=from[y]+(home[y]-from[y])*e+ny*gust*R*.17;
          vel[x]=(tx-pos[x])*.3;vel[y]=(ty-pos[y])*.3;
          pos[x]+=(tx-pos[x])*Math.min(.35*dt,1);pos[y]+=(ty-pos[y])*Math.min(.35*dt,1);
          continue;
        }
        /* settled: spring home with a slow drift, pushed away by the cursor */
        const tx=home[x]+Math.sin(t*1.1+sd*7)*1.6,ty=home[y]+Math.cos(t*.9+sd*11)*1.6;
        vel[x]+=(tx-pos[x])*.028*dt;vel[y]+=(ty-pos[y])*.028*dt;
        const dx=pos[x]-mouse.x,dy=pos[y]-mouse.y,d2=dx*dx+dy*dy;
        if(d2<4900&&d2>.01){const d=Math.sqrt(d2),f=(70-d)/70*2.6*dt;vel[x]+=dx/d*f;vel[y]+=dy/d*f;}
        vel[x]*=damp;vel[y]*=damp;
        pos[x]+=vel[x]*dt;pos[y]+=vel[y]*dt;
      }
      gfx.draw(pos);
    }

    function run(){
      const on=visible&&!document.hidden&&!still;
      if(on&&!raf){last=performance.now();heldSince=Math.max(heldSince,last-o.hold*.4);raf=requestAnimationFrame(frame);}
      if(!on&&raf){cancelAnimationFrame(raf);raf=0;}
    }

    function pauseLabel(){
      pauseBtn.textContent=paused?'Play':'Pause';
      pauseBtn.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');
      pauseBtn.hidden=still;
    }

    root.querySelector('.dust-bar').addEventListener('click',e=>{
      const b=e.target.closest('button');if(!b)return;
      if(b.dataset.a==='pause'){paused=!paused;pauseLabel();}
      else go(index+(b.dataset.a==='next'?1:-1));
    });
    stage.addEventListener('pointermove',e=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;});
    nameEl.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true;});
    nameEl.addEventListener('pointerleave',()=>{hover=false;});
    nameEl.addEventListener('click',()=>stage.click());
    stage.addEventListener('pointerleave',()=>{mouse.x=mouse.y=-9999;});
    stage.addEventListener('focus',()=>{focus=stage.matches(':focus-visible');});
    stage.addEventListener('blur',()=>{focus=false;});
    stage.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'){e.preventDefault();go(index+1);}
      if(e.key==='ArrowLeft'){e.preventDefault();go(index-1);}
    });
    /* swipe changes project; a swipe must never also count as a click */
    let downX=null,swiped=false;
    stage.addEventListener('pointerdown',e=>{downX=e.clientX;swiped=false;});
    stage.addEventListener('pointerup',e=>{
      mouse.x=e.pointerType==='mouse'?mouse.x:-9999;
      if(downX===null)return;
      const d=e.clientX-downX;downX=null;
      if(Math.abs(d)>40){swiped=true;go(index+(d<0?1:-1));}
    });
    stage.addEventListener('click',e=>{if(swiped){e.preventDefault();swiped=false;}});
    stage.addEventListener('dragstart',e=>e.preventDefault());

    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;run();}).observe(canvas);
    document.addEventListener('visibilitychange',run);

    resize();label();pauseLabel();paintName();
    heldSince=performance.now();
    run();
    return{go,get index(){return index;}};
  };
})();
