/* shelf-line.js, one line that becomes each project.
   The dust showcase holds shapes with thousands of dots; the shelf
   does the same trick with a single drawn line. Every project glyph
   is a set of strokes in a 120x120 box, resampled to the same number
   of points, so the line can melt from one project into the next with
   a little dust shaken off along the way.
   No libraries. Pauses off-screen, still under reduced motion. */
(function(){
  'use strict';

  /* ---------- stroke builders, all in a 120 x 120 box ---------- */
  const P=pts=>pts;                                   // polyline
  const arc=(cx,cy,r,a0,a1,n)=>{const o=[];n=n||36;
    for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]);}return o;};
  const circ=(cx,cy,r,ry)=>{const o=[],n=40;
    for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*(ry||r)]);}return o;};
  const bez=(p0,p1,p2,p3,n)=>{const o=[];n=n||30;
    for(let i=0;i<=n;i++){const t=i/n,u=1-t;
      o.push([u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],
              u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]);}return o;};
  const quad=(p0,p1,p2,n)=>{const o=[];n=n||24;
    for(let i=0;i<=n;i++){const t=i/n,u=1-t;
      o.push([u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]]);}return o;};
  const rect=(x,y,w,h,r)=>{r=r||0;const o=[];
    const corner=(cx,cy,a0)=>{for(let i=0;i<=6;i++){const a=a0+i/6*Math.PI/2;
      o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r]);}};
    o.push([x+r,y],[x+w-r,y]);corner(x+w-r,y+r,-Math.PI/2);
    o.push([x+w,y+h-r]);corner(x+w-r,y+h-r,0);
    o.push([x+r,y+h]);corner(x+r,y+h-r,Math.PI/2);
    o.push([x,y+r]);corner(x+r,y+r,Math.PI);
    o.push([x+r,y]);return o;};
  const wave=(x0,x1,y,amp,periods)=>{const o=[],n=44;
    for(let i=0;i<=n;i++){const t=i/n;
      o.push([x0+(x1-x0)*t,y+Math.sin(t*periods*Math.PI*2)*amp]);}return o;};

  /* ---------- one glyph per shelf project ---------- */
  const GLYPHS={
    burger:[
      arc(60,54,34,Math.PI,Math.PI*2), P([[26,54],[94,54]]),
      wave(22,98,64,3.4,4),
      P([[24,76],[96,76]]),
      bez([28,84],[28,98],[44,104],[60,104]).concat(bez([60,104],[76,104],[92,98],[92,84]).slice(1)),
      P([[28,84],[92,84]])
    ],
    lotus:[
      bez([60,26],[48,48],[48,72],[60,90]).concat(bez([60,90],[72,72],[72,48],[60,26]).slice(1)),
      bez([60,90],[44,84],[30,68],[28,48]).concat(bez([28,48],[46,52],[58,68],[60,90]).slice(1)),
      bez([60,90],[76,84],[90,68],[92,48]).concat(bez([92,48],[74,52],[62,68],[60,90]).slice(1)),
      bez([60,90],[40,96],[20,88],[12,70]).concat(bez([12,70],[32,66],[52,76],[60,90]).slice(1)),
      bez([60,90],[80,96],[100,88],[108,70]).concat(bez([108,70],[88,66],[68,76],[60,90]).slice(1)),
      quad([18,100],[60,110],[102,100])
    ],
    hanger:[
      arc(60,26,9,Math.PI*.9,-Math.PI*.55),
      P([[60,35],[60,44]]),
      P([[60,44],[20,72],[100,72],[60,44]]),
      bez([30,72],[30,92],[44,100],[60,100]).concat(bez([60,100],[76,100],[90,92],[90,72]).slice(1)),
      P([[46,84],[74,84]])
    ],
    scooter:[
      circ(30,90,13), circ(92,90,13),
      P([[30,90],[72,90],[86,44]]),
      P([[72,34],[96,30]]),
      P([[16,72],[30,72]]), P([[10,84],[20,84]])
    ],
    reel:[
      circ(60,60,42),
      P([[50,42],[82,60],[50,78],[50,42]]),
      circ(60,26,4), circ(94,60,4), circ(60,94,4), circ(26,60,4)
    ],
    radio:[
      P([[34,44],[86,16]]), circ(89,14,3.5),
      rect(18,44,84,56,8),
      arc(64,88,24,Math.PI,Math.PI*2),
      P([[64,88],[80,70]]), circ(64,88,3.5),
      P([[28,56],[48,56]]), P([[28,64],[42,64]]), circ(34,84,7)
    ],
    drone:[
      P([[34,40],[86,76]]), P([[86,40],[34,76]]),
      circ(30,34,15,5), circ(90,34,15,5), circ(30,82,15,5), circ(90,82,15,5),
      rect(48,48,24,20,5), circ(60,74,4),
      P([[12,108],[38,94],[56,104],[78,92],[108,108]])
    ],
    scales:[
      circ(60,18,5),
      P([[60,23],[60,96]]), P([[24,34],[96,34]]),
      P([[24,34],[10,62]]), P([[24,34],[38,62]]),
      arc(24,62,15,0,Math.PI),
      P([[96,34],[82,62]]), P([[96,34],[110,62]]),
      arc(96,62,15,0,Math.PI),
      P([[38,104],[82,104]]), P([[48,96],[72,96]])
    ],
    sprout:[
      bez([60,104],[60,84],[60,66],[60,50]),
      bez([60,66],[58,40],[42,28],[20,28]).concat(bez([20,28],[20,52],[38,68],[60,66]).slice(1)),
      bez([60,54],[62,30],[78,18],[100,18]).concat(bez([100,18],[100,42],[82,56],[60,54]).slice(1)),
      quad([24,106],[60,96],[96,106])
    ],
    growth:[
      P([[20,16],[20,102],[104,102]]),
      rect(32,74,13,28,2), rect(53,60,13,42,2), rect(74,44,13,58,2),
      P([[28,66],[50,50],[64,58],[96,26]]),
      P([[82,24],[97,25],[96,40]])
    ]
  };

  /* ---------- resample a glyph to exactly N points ---------- */
  const N=240;
  function sample(strokes){
    /* allocate points per stroke by length, so breaks stay clean */
    const lens=strokes.map(pts=>{
      let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
      return L;
    });
    const total=lens.reduce((a,b)=>a+b,0);
    const alloc=lens.map(L=>Math.max(3,Math.round(N*L/total)));
    let sum=alloc.reduce((a,b)=>a+b,0);
    while(sum>N){const i=alloc.indexOf(Math.max(...alloc));alloc[i]--;sum--;}
    while(sum<N){const i=lens.indexOf(Math.max(...lens));alloc[i]++;sum++;}
    const xy=new Float32Array(N*2),br=new Uint8Array(N);
    let o=0;
    strokes.forEach((pts,si)=>{
      const cum=[0];
      for(let i=1;i<pts.length;i++)
        cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
      const L=cum[cum.length-1]||1;
      for(let k=0;k<alloc[si];k++){
        const target=alloc[si]===1?0:L*k/(alloc[si]-1);
        let j=0;while(j<cum.length-2&&cum[j+1]<target)j++;
        const span=(cum[j+1]-cum[j])||1,t=Math.min(1,Math.max(0,(target-cum[j])/span));
        xy[o*2]=pts[j][0]+(pts[j+1][0]-pts[j][0])*t;
        xy[o*2+1]=pts[j][1]+(pts[j+1][1]-pts[j][1])*t;
        br[o]=k===0?1:0;
        o++;
      }
    });
    return{xy,br};
  }
  const cache={};
  const glyph=name=>cache[name]||(cache[name]=sample(GLYPHS[name]||GLYPHS.lotus));

  /* ink -> oxblood -> sienna, the dust tones as a gradient along the line */
  const TONES=[[30,20,17],[90,32,29],[194,90,46]];
  const toneAt=t=>{
    const seg=t<.55?0:1,u=t<.55?t/.55:(t-.55)/.45;
    const a=TONES[seg],b=TONES[seg+1];
    return`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*u)).join(',')})`;
  };
  const SEG_TONES=Array.from({length:24},(_,i)=>toneAt(i/23));

  window.ShelfLine={
    names:Object.keys(GLYPHS),
    create(canvas){
      if(!canvas)return null;
      const ctx=canvas.getContext('2d');
      const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
      const cur=new Float32Array(N*2),from=new Float32Array(N*2),to=new Float32Array(N*2);
      let breaks=new Uint8Array(N),seed=new Float32Array(N);
      for(let i=0;i<N;i++)seed[i]=Math.random()*6.283;
      let W=0,H=0,raf=0,visible=true,morphAt=-1e9,current=null,started=false;
      const DUR=820;

      function resize(){
        const r=canvas.getBoundingClientRect();
        if(!r.width||!r.height)return;
        const dpr=Math.min(devicePixelRatio||1,2);
        W=r.width;H=r.height;
        canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);
        ctx.setTransform(dpr,0,0,dpr,0,0);
        draw(performance.now());
      }

      function draw(now){
        if(!W)return;
        ctx.clearRect(0,0,W,H);
        const k=Math.min(1,(now-morphAt)/DUR);
        const breathe=still?1:1+Math.sin(now*.0009)*.008;
        const scale=Math.min(W,H)/132*breathe;
        const ox=W/2-60*scale,oy=H/2-60*scale;
        const px=i=>ox+cur[i*2]*scale, py=i=>oy+cur[i*2+1]*scale;

        /* the line itself, coloured in stretches along its length */
        ctx.lineCap='round';ctx.lineJoin='round';
        ctx.lineWidth=Math.max(1.8,Math.min(W,H)/150);
        let seg=-1;
        ctx.beginPath();
        for(let i=0;i<N;i++){
          const s=Math.min(23,(i/N*24)|0);
          if(i===0||breaks[i]){ctx.moveTo(px(i),py(i));continue;}
          if(s!==seg){
            if(seg>=0){ctx.strokeStyle=SEG_TONES[seg];ctx.stroke();ctx.beginPath();ctx.moveTo(px(i-1),py(i-1));}
            seg=s;
          }
          ctx.lineTo(px(i),py(i));
        }
        if(seg>=0){ctx.strokeStyle=SEG_TONES[seg];ctx.stroke();}

        /* dust shaken off the line while it travels, settling after */
        const dustA=still?0:(k<1?.5*(1-k)+.12:.12);
        if(dustA>0){
          ctx.fillStyle=`rgba(194,90,46,${dustA.toFixed(3)})`;
          for(let i=0;i<N;i+=5){
            const wob=Math.sin(now*.002+seed[i]*7)*(k<1?3.2:1.1);
            ctx.beginPath();
            ctx.arc(px(i)+wob,py(i)+Math.cos(now*.0017+seed[i]*5)*(k<1?3.2:1.1),1.35,0,7);
            ctx.fill();
          }
        }
      }

      function frame(now){
        raf=requestAnimationFrame(frame);
        const k=(now-morphAt)/DUR;
        if(k<1.15){
          for(let i=0;i<N;i++){
            let q=(k-(i/N)*.14)/.86;q=q<0?0:q>1?1:q;
            const e=q*q*(3-2*q),gust=Math.sin(q*Math.PI);
            const nx=Math.sin(seed[i]*3+now*.004)*gust*1.7;
            const ny=Math.cos(seed[i]*5-now*.0034)*gust*1.7;
            cur[i*2]  =from[i*2]  +(to[i*2]  -from[i*2])  *e+nx;
            cur[i*2+1]=from[i*2+1]+(to[i*2+1]-from[i*2+1])*e+ny;
          }
        }else{
          /* settled: hold the shape, breathe very slightly via draw() */
          cur.set(to);
        }
        draw(now);
      }
      function run(){
        const on=visible&&!document.hidden&&!still&&started;
        if(on&&!raf)raf=requestAnimationFrame(frame);
        if(!on&&raf){cancelAnimationFrame(raf);raf=0;if(started)draw(performance.now());}
      }

      new ResizeObserver(resize).observe(canvas);
      new IntersectionObserver(es=>{visible=es[es.length-1].isIntersecting;run();}).observe(canvas);
      document.addEventListener('visibilitychange',run);

      return{
        set(name,instant){
          if(name===current&&started)return;
          const g=glyph(name);
          breaks=g.br;
          if(!started||instant||still){
            cur.set(g.xy);from.set(g.xy);to.set(g.xy);
            morphAt=-1e9;started=true;current=name;
            resize();draw(performance.now());
            return;
          }
          from.set(cur);to.set(g.xy);
          morphAt=performance.now();current=name;
          run();
        },
        get current(){return current;}
      };
    }
  };
})();
