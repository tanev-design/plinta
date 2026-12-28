/* Parametric specimens. One drawing buffer shared by the stage and its thumbnails. */
(() => {
  "use strict";
  const { sin, cos, PI, hypot } = Math;
  const tau = PI * 2;
  const unit = a => a.map(x => x / (hypot(...a) || 1));
  const cross = ([x,y,z], [a,b,c]) => [y*c-z*b, z*a-x*c, x*b-y*a];
  const sub = (a,b) => a.map((n,i) => n-b[i]);
  const knot = u => [sin(u)+2*sin(2*u), cos(u)-2*cos(2*u), -1.08*sin(3*u)];
  const meshes = new Map();
  const offscreen = typeof document === "undefined";

  function point(shape, u, v) {
    if (!shape) {
      const p = knot(u);
      const t = unit(sub(knot(u+.001), knot(u-.001)));
      const a = unit(cross(t, [0,0,1]));
      const b = cross(t, a);
      return p.map((x,i) => (x + .94*(a[i]*cos(v) + b[i]*sin(v))) / 4.18);
    }
    if (shape === 1) {
      const r = .64 + .24*cos(v);
      return [r*cos(u), r*sin(u), .24*sin(v) + .32*sin(3*u)];
    }
    if (shape === 2) {
      const h = v/PI - 1;
      const r = .56 + .09*cos(12*u+4*h) + .09*cos(v);
      return [r*cos(u), h*.72, r*sin(u)];
    }
    if (shape === 3) {
      const r = .54 + .25*cos(3*u+v);
      return [r*cos(u), r*sin(u), .42*sin(3*u)+.25*sin(3*u+v)];
    }
    const r = .79 + .075*cos(8*u + 3*v)*sin(v/2);
    return [r*cos(u)*sin(v/2), r*sin(u)*sin(v/2), .81*cos(v/2)];
  }

  function mesh(shape) {
    if (meshes.has(shape)) return meshes.get(shape);
    const data = [], indices = [];
    const rows = shape===0?144:112, cols = 36;
    const grid=[];
    for(let i=0;i<rows;i++){
      grid.push(Array.from({length:cols+1},(_,j)=>point(shape,tau*i/rows,tau*j/cols)));
    }
    for (let i=0; i<=rows; i++) {
      for (let j=0; j<=cols; j++) {
        const row=grid[i%rows];
        const p = row[j];
        const du = sub(grid[(i+1)%rows][j],grid[(i+rows-1)%rows][j]);
        const dv = sub(row[Math.min(cols,j+1)],row[Math.max(0,j-1)]);
        data.push(...p, ...unit(cross(du,dv)), i/rows, j/cols);
        const k = i*(cols+1)+j;
        if (i<rows && j<cols) indices.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1);
      }
    }
    const result = { data: new Float32Array(data), indices: new Uint16Array(indices) };
    meshes.set(shape,result);
    return result;
  }

  function renderer() {
    const buffer = offscreen ? new OffscreenCanvas(1,1) : document.createElement("canvas");
    const gl = buffer.getContext("webgl2", { alpha:true, antialias:true });
    if (!gl) return null;
    const program = gl.createProgram();
    function attach(type, source) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, "#version 300 es\n" + source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
      gl.deleteShader(shader);
    }
    attach(gl.VERTEX_SHADER, `
      layout(location=0) in vec3 position;
      layout(location=1) in vec3 normal;
      layout(location=2) in vec2 uv;
      uniform vec3 angle;
      out vec3 n;
      out vec3 pos;
      out vec2 tex;
      mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      vec3 rotate(vec3 p){
        p.xy=rot(angle.z)*p.xy;
        p.yz=rot(angle.x)*p.yz;
        p.xz=rot(angle.y)*p.xz;
        return p;
      }
      void main(){
        n=rotate(normal);
        tex=uv;
        pos=rotate(position);
        gl_Position=vec4(pos.xy,-pos.z*.6,1.);
      }`);
    attach(gl.FRAGMENT_SHADER, `
      precision highp float;
      in vec3 n;
      in vec3 pos;
      in vec2 tex;
      uniform vec3 ink;
      uniform vec2 count;
      out vec4 pixel;
      void main(){
        vec3 N=normalize(n);
        if(N.z<0.) N=-N;
        vec2 phase=tex*count;
        float freq=fwidth(phase.x);
        float rib=cos(6.283185*phase.x)*(1.-smoothstep(.24,.62,freq));
        float wire=pow(.5+.5*cos(6.283185*phase.y),8.)*(1.-smoothstep(.3,.72,fwidth(phase.y)));
        float sky=clamp(.54+.42*dot(N,normalize(vec3(-.5,.9,.4)))+.16*pos.z,0.,1.);
        float fresnel=pow(1.-N.z,2.);
        vec3 deep=ink*vec3(.25,.095,.045);
        vec3 base=mix(deep,ink,smoothstep(.04,.72,sky));
        vec3 ice=mix(ink,vec3(1.,.945,.81),.78);
        base=mix(base,ice,smoothstep(.65,1.08,sky));
        float strip=pow(max(0.,dot(N,normalize(vec3(-.52,.46,.74)))),12.);
        float edge=pow(max(0.,dot(N,normalize(vec3(.84,.24,.48)))),18.);
        base+=vec3(.35,.34,.29)*(strip+edge)+fresnel*.28;
        base*=.86+.25*rib;
        base+=max(0.,rib)*(.15+.04*wire)+wire*.025;
        pixel=vec4(base,1.);
      }`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    [3,3,2].forEach((size,i) => {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i,size,gl.FLOAT,false,32,i*12);
    });
    const loc = name => gl.getUniformLocation(program,name);
    const angle=loc("angle"), ink=loc("ink"), count=loc("count");
    let last;
    buffer.addEventListener("webglcontextlost", () => { draw = null; });
    return (ctx,shape,rotation,color) => {
      const m = mesh(shape);
      if (last!==shape) {
        gl.bufferData(gl.ARRAY_BUFFER,m.data,gl.STATIC_DRAW);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.indices,gl.STATIC_DRAW);
        last=shape;
      }
      const size=ctx.canvas.width;
      if (buffer.width!==size) buffer.width=buffer.height=size;
      gl.viewport(0,0,size,size);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniform3fv(angle,rotation);
      gl.uniform3fv(ink,color);
      gl.uniform2f(count, size<320 ? 74 : shape===0 ? 216 : 128, shape===2 ? 72 : 32);
      gl.drawElements(gl.TRIANGLES,m.indices.length,gl.UNSIGNED_SHORT,0);
      ctx.drawImage(buffer,0,0);
    };
  }

  function wireframe(ctx,shape,[x,y,z],color) {
    const s=ctx.canvas.width/2;
    ctx.strokeStyle="rgba("+color.map(c=>Math.round(c*255)).join(",")+",.63)";
    ctx.lineWidth=Math.max(.65,s/265);
    for(let i=0;i<172;i++){
      ctx.beginPath();
      for(let j=0;j<=54;j++){
        const [a,b,c]=point(shape,tau*i/172,tau*j/54);
        const h=a*cos(z)-b*sin(z), k=b*cos(z)+a*sin(z);
        ctx.lineTo(s*(1+h*cos(y)-(c*cos(x)+k*sin(x))*sin(y)),s*(1-k*cos(x)+c*sin(x)));
      }
      ctx.stroke();
    }
  }

  const colors=[[1,.77,.49],[1,.30,.055],[.95,.22,.025],[1,.45,.085],[.89,.25,.095]];
  const poses=[[-.28,.26,.26],[.74,.22,-.32],[-.28,.12,-.38],[.56,.36,-.4],[.59,.48,.12]];
  let draw;
  function drawFrame(canvas,shape,rotation,color) {
    const ctx=canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0,0,canvas.width,canvas.height);
    if (draw===undefined) {
      try { draw=renderer(); } catch { draw=null; }
    }
    (draw || wireframe)(ctx,shape,rotation,color);
    if(!offscreen) canvas.style.backgroundImage="none";
  }

  if (offscreen) {
    const target=new OffscreenCanvas(1,1);
    self.onmessage=({data})=>{
      if(target.width!==data.size) target.width=target.height=data.size;
      drawFrame(target,data.shape,data.rotation,data.color);
      const bitmap=target.transferToImageBitmap();
      self.postMessage(bitmap,[bitmap]);
    };
    return;
  }

  // Keep the latest pointer position per canvas. Never queue obsolete drag frames.
  const source=document.currentScript?.src || new URL("js/sculpture.js", document.baseURI).href;
  const pending=new Map();
  let worker, active;
  function dispatchFrame() {
    if(active || !pending.size) return;
    const [canvas,frame]=pending.entries().next().value;
    pending.delete(canvas);
    active={canvas,frame};
    worker.postMessage(frame);
  }
  function startWorker(){
    if (!window.OffscreenCanvas || !window.Worker || location.protocol==="file:") return null;
    const thread=new Worker(source);
    thread.onmessage=({data})=>{
      const {canvas}=active;
      const ctx=canvas.getContext("2d");
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(data,0,0,canvas.width,canvas.height);
      canvas.style.backgroundImage="none";
      data.close();
      active=null;
      dispatchFrame();
    };
    thread.onerror=()=>{
      thread.terminate();
      worker=null;
      if(active&&!pending.has(active.canvas)) pending.set(active.canvas,active.frame);
      active=null;
      pending.forEach(({shape,rotation,color},canvas)=>drawFrame(canvas,shape,rotation,color));
      pending.clear();
    };
    return thread;
  }
  function paint(canvas,shape,rotation=poses[shape],color=colors[shape]) {
    if(worker===undefined){
      try { worker=startWorker(); } catch { worker=null; }
    }
    if(!worker) return drawFrame(canvas,shape,rotation,color);
    pending.set(canvas,{size:canvas.width,shape,rotation,color});
    dispatchFrame();
  }

  function mount(canvas,initial,onChange,inset) {
    let shape=initial, pose=[...poses[initial]], target=[...pose], drag, frame, tint;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const render=()=>{
      frame=0;
      if(!canvas.clientWidth) return;
      const ease=reduced.matches || drag ? 1 : .18;
      pose=pose.map((v,i)=>v+(target[i]-v)*ease);
      paint(canvas,shape,pose,tint);
      if(inset?.isConnected) paint(inset,shape,pose,tint);
      if (pose.some((v,i)=>Math.abs(v-target[i])>.002)) update();
    };
    function update(){ if(!frame) frame=requestAnimationFrame(render); }
    new ResizeObserver(()=>{
      const size=Math.min(1100,Math.round(canvas.clientWidth*Math.max(1.5,devicePixelRatio)));
      if (!size) return;
      if (canvas.width!==size) canvas.width=canvas.height=size;
      update();
    }).observe(canvas);
    if(inset){
      inset.width=inset.height=520;
      new ResizeObserver(update).observe(inset);
    }
    function set(index,color,animate=true) {
      if(index===shape&&!color&&!tint&&animate&&pose.every((v,i)=>v===poses[shape][i])) return;
      shape=(index+poses.length)%poses.length;
      tint=color;
      target=[...poses[shape]];
      pose=[...target];
      if (animate && !reduced.matches) pose[1]-=.35;
      onChange(shape);
      update();
    }
    for(const control of [canvas,inset].filter(Boolean)){
      control.addEventListener("pointerdown",e=>{
        drag=[e.clientX,e.clientY,...pose];
        control.setPointerCapture(e.pointerId);
      });
      control.addEventListener("lostpointercapture",()=>{drag=null;});
      control.addEventListener("pointermove",e=>{
        if(!drag) return;
        target=[drag[2]+(e.clientY-drag[1])*.012,drag[3]-(e.clientX-drag[0])*.012,drag[4]];
        update();
      });
      control.addEventListener("keydown",e=>{
        const dir={ArrowUp:[-.22,0],ArrowDown:[.22,0],ArrowLeft:[0,.22],ArrowRight:[0,-.22]}[e.key];
        if(!dir) return;
        e.preventDefault();
        target[0]+=dir[0];
        target[1]+=dir[1];
        update();
      });
    }
    set(initial,undefined,false);
    return {
      set,
      step:delta=>set(shape+delta,tint),
      tint:rgb=>{tint=rgb;update();},
      rotate:(axis,value)=>{target[axis]=value*PI/180;update();}
    };
  }
  window.PlintaSculpture={mount,paint};
})();
