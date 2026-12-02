import{P as D,R as B,d as z,e as R,f as P,i as M,n as E}from"./chunk-JJA2IUKO.js";import{a as p}from"./chunk-S2S6ZNJB.js";var y=16,L=65535,$=`
@compute @workgroup_size(64)
fn nearest(@builtin(global_invocation_id) id: vec3u) {
  let b = id.x;
  if (b >= params.bodies || ignored(b)) { return; }
  let h = trace(b, rays[id.y]);
  if (h.t >= 0.0) { atomicMin(&best[2u * id.y], bitcast<u32>(h.t)); }
}

@compute @workgroup_size(64)
fn owner(@builtin(global_invocation_id) id: vec3u) {
  let b = id.x;
  if (b >= params.bodies || ignored(b)) { return; }
  let h = trace(b, rays[id.y]);
  if (h.t >= 0.0 && bitcast<u32>(h.t) == atomicLoad(&best[2u * id.y])) { atomicMin(&best[2u * id.y + 1u], b); }
}

@compute @workgroup_size(64)
fn finish(@builtin(global_invocation_id) id: vec3u) {
  let r = id.x;
  if (r >= params.rays) { return; }
  let b = atomicLoad(&best[2u * r + 1u]);
  if (b == NONE) {
    hits[2u * r] = vec4f(0.0, 0.0, 0.0, -1.0);
    return;
  }
  let h = trace(b, rays[r]);
  hits[2u * r] = vec4f(worldNormal(b, h.n), h.t);
  hits[2u * r + 1u] = vec4f(bitcast<f32>(b), 0.0, 0.0, 0.0);
}
`,C=`
struct Ray { o: vec4f, d: vec4f }   // o.w: the most distance, d: unit direction
struct Params { bodies: u32, rays: u32, ignored: u32, mask: u32, ignore: array<vec4u, ${y/4}> }
struct Hit { t: f32, n: vec3f }

@group(0) @binding(0) var<storage, read> bodies: array<vec4f>;
@group(0) @binding(1) var<storage, read> hulls: array<vec4u>;
@group(0) @binding(2) var<storage, read> rays: array<Ray>;
@group(0) @binding(3) var<storage, read_write> best: array<atomic<u32>>;   // per ray: distance bits, body
@group(0) @binding(4) var<storage, read_write> hits: array<vec4f>;         // per ray: normal + distance, body bits
@group(0) @binding(5) var<uniform> params: Params;
@group(0) @binding(6) var<storage, read> filters: array<vec2u>;          // per body: groups, collides with

const STRIDE = ${z/4}u;
const NONE = 0xffffffffu;
const MISS = Hit(-1.0, vec3f(0.0));

fn turn(q: vec4f, v: vec3f) -> vec3f {
  let t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}

fn ignored(b: u32) -> bool {
  if ((filters[b].x & params.mask) == 0u) { return true; }
  for (var i = 0u; i < params.ignored; i++) {
    if (params.ignore[i / 4u][i % 4u] == b) { return true; }
  }
  return false;
}

/** Ray r against body b: the distance to its surface (0 from inside) and the normal there, in the body's frame. */
fn trace(b: u32, r: Ray) -> Hit {
  let base = b * STRIDE;
  let q = bodies[base + ${P/4}u];
  let size = bodies[base + ${M/4}u].xyz;
  let shape = bodies[base + ${E/4}u].w;
  let inv = vec4f(-q.xyz, q.w);
  let o = turn(inv, r.o.xyz - bodies[base + ${R/4}u].xyz);
  let d = turn(inv, r.d.xyz);
  var t: f32;
  var n: vec3f;
  if (abs(shape - ${D}.0) < 0.5) {
    let radius = size.x * 0.5;
    let bh = dot(o, d);
    let c = dot(o, o) - radius * radius;
    let disc = bh * bh - c;
    if (disc < 0.0) { return MISS; }
    t = -bh - sqrt(disc);
    if (c <= 0.0) { t = 0.0; } else if (t < 0.0) { return MISS; }
    n = select(normalize(o + d * t), -d, c <= 0.0);
  } else {
    // A convex shape as planes: entering through the last plane crossed inwards, out at the first crossed outwards
    var tin = -3.0e38;
    var tout = 3.0e38;
    let isHull = shape > ${B}.0 - 0.5;
    var faces = 6u;
    var fs = 0u;
    if (isHull) {
      let head = hulls[u32(shape - ${B}.0 + 0.5)];
      fs = head.z;
      faces = head.w;
    }
    for (var k = 0u; k < faces; k++) {
      var plane: vec4f;
      if (isHull) { plane = bitcast<vec4f>(hulls[fs + 2u * k]); }
      else {
        // A box's faces: +x -x +y -y +z -z, half its size out
        let axis = k / 2u;
        var e = vec3f(0.0);
        e[axis] = select(-1.0, 1.0, k % 2u == 0u);
        plane = vec4f(e, size[axis] * 0.5);
      }
      let denom = dot(plane.xyz, d);
      let dist = plane.w - dot(plane.xyz, o);
      if (abs(denom) < 1.0e-12) {
        if (dist < 0.0) { return MISS; }
        continue;
      }
      let s = dist / denom;
      if (denom < 0.0) {
        if (s > tin) { tin = s; n = plane.xyz; }
      } else {
        tout = min(tout, s);
      }
      if (tin > tout) { return MISS; }
    }
    if (tout < 0.0) { return MISS; }
    t = tin;
    if (t <= 0.0) { t = 0.0; n = -d; }
  }
  if (t > r.o.w) { return MISS; }
  // (Never -0: its bits would sort as a huge distance)
  return Hit(select(t, 0.0, t <= 0.0), n);
}

fn worldNormal(b: u32, n: vec3f) -> vec3f {
  return normalize(turn(bodies[b * STRIDE + ${P/4}u], n));
}
${$}
`,O=class{constructor(o,m=C){p(this,"device");p(this,"pipelines");p(this,"layout");this.device=o;let g=o.createShaderModule({label:"raycast",code:m}),i=s=>({visibility:GPUShaderStage.COMPUTE,buffer:{type:s}});this.layout=o.createBindGroupLayout({label:"raycast",entries:[i("read-only-storage"),i("read-only-storage"),i("read-only-storage"),i("storage"),i("storage"),i("uniform"),i("read-only-storage")].map((s,t)=>({...s,binding:t}))});let b=o.createPipelineLayout({bindGroupLayouts:[this.layout]}),u=s=>o.createComputePipeline({label:`raycast ${s}`,layout:b,compute:{module:g,entryPoint:s}});this.pipelines={nearest:u("nearest"),owner:u("owner"),finish:u("finish")}}async cast(o,m,g,i,b,u=[],s=4294967295){let t=b.length;if(!t)return[];if(u.length>y)throw new Error(`raycast: at most ${y} bodies to ignore`);if(t>L)throw new Error(`raycast: at most ${L} rays a call`);let f=this.device,n=new Float32Array(t*8);b.forEach((e,r)=>{let a=Math.hypot(e.direction[0],e.direction[1],e.direction[2])||1,S=[e.direction[0]/a,e.direction[1]/a,e.direction[2]/a];n.set([e.origin[0],e.origin[1],e.origin[2],e.maxDistance??3e38,S[0],S[1],S[2],0],r*8)});let h=new Uint32Array(4+y);h.set([i,t,u.length,s>>>0]),h.set(u,4);let U=new Uint32Array(2*t);for(let e=0;e<t;e++)U.set([2139095039,4294967295],2*e);let v=(e,r)=>{let a=f.createBuffer({size:Math.max(16,e.byteLength),usage:r|GPUBufferUsage.COPY_DST});return f.queue.writeBuffer(a,0,e),a},A=v(n,GPUBufferUsage.STORAGE),G=v(U,GPUBufferUsage.STORAGE),x=f.createBuffer({size:t*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),_=v(h,GPUBufferUsage.UNIFORM),d=f.createBuffer({size:t*32,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),T=f.createBindGroup({layout:this.layout,entries:[o,m,A,G,x,_,g].map((e,r)=>({binding:r,resource:{buffer:e}}))}),w=f.createCommandEncoder({label:"raycast"}),c=w.beginComputePass({label:"raycast"});c.setBindGroup(0,T);let H=Math.max(1,Math.ceil(i/64));for(let e of["nearest","owner"])c.setPipeline(this.pipelines[e]),c.dispatchWorkgroups(H,t);c.setPipeline(this.pipelines.finish),c.dispatchWorkgroups(Math.ceil(t/64)),c.end(),w.copyBufferToBuffer(x,0,d,0,t*32),f.queue.submit([w.finish()]);let l;try{await d.mapAsync(GPUMapMode.READ),l=new Float32Array(d.getMappedRange().slice(0)),d.unmap()}finally{for(let e of[A,G,x,_,d])e.destroy()}let I=new Uint32Array(l.buffer);return Array.from({length:t},(e,r)=>{let a=l[r*8+3];return a<0?null:{index:I[r*8+4],distance:a,point:[n[r*8]+n[r*8+4]*a,n[r*8+1]+n[r*8+5]*a,n[r*8+2]+n[r*8+6]*a],normal:[l[r*8],l[r*8+1],l[r*8+2]]}})}};export{$ as a,O as b};
