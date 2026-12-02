import{a as go,b as Jr,c as Gt,d as ti,e as ir,f as rr,g as bi,h as sr,i as vo,j as yo,k as bo,l as wo,n as xo,p as Ao}from"./chunk-AN2QLZMF.js";import{b as Ko}from"./chunk-JOKPYDWW.js";import{$ as Ci,A as vt,B as Xe,C as xi,D as Ze,E as Ft,F as Ai,G as Bi,H as Si,I as Li,K as $r,L as si,M as or,N as To,O as Po,P as Mo,Q as Go,R as Kr,S as nr,T as Qr,U as Oo,V as _o,W as Fo,X as Do,Y as Uo,Z as Vo,_ as Ho,a as Bo,aa as Yr,b as So,ba as ki,c as wi,ca as jo,d as re,da as Io,e as Ne,ea as No,f as $e,fa as Wo,g as Lo,h as Co,ha as qo,i as ii,ia as Jo,j as ri,ja as $o,k as ko,l as Eo,la as Dt,m as Ke,ma as Xr,n as at,o as W,p as Qe,q as Bt,r as Ce,s as Ye,t as Ro,u as zo,v as mt,w as Ot,x as St,y as _t,z as gt}from"./chunk-JJA2IUKO.js";import{A as Qs,B as oe,C as le,D as Ys,E as Xs,F as Zs,H as er,I as de,J as eo,K as to,L as tr,M as io,N as qr,O as ro,P as dt,T as so,V as De,W as ei,X as Re,a as d,aa as oo,b as Is,ba as no,d as Ns,e as Ws,f as ft,i as Ji,j as $i,ja as ao,k as Xt,l as Ki,la as lo,n as qs,o as Zt,oa as ht,p as Qi,q as Wr,qa as co,r as Js,ra as uo,s as $s,sa as fo,t as Yi,ta as ho,u as Xi,va as po,w as Pt,wa as pt,x as Ks,y as Zi,ya as mo,z as Mt}from"./chunk-S2S6ZNJB.js";var ar=class{constructor(){throw new Error("three-avbd was given a renderer: this build runs it on a device of its own")}};var z=(o=0,e=0,t=0)=>Float64Array.of(o,e,t),yt=(o=0,e=0,t=0,i=1)=>Float64Array.of(o,e,t,i),ce=()=>new Float64Array(9);var Yo=o=>o<0?-1:o>0?1:0,We=(o,e)=>o<e?o:e,ua=(o,e)=>o>e?o:e,ze=(o,e,t)=>ua(e,We(t,o)),ue=(o,e)=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2],Te=o=>ue(o,o),ai=o=>Math.sqrt(Te(o));function Ue(o,e,t,i){return o[0]=e,o[1]=t,o[2]=i,o}var lr=(o,e,t)=>Ue(o,e[0]+t[0],e[1]+t[1],e[2]+t[2]),ne=(o,e,t)=>Ue(o,e[0]-t[0],e[1]-t[1],e[2]-t[2]),Ae=(o,e,t)=>Ue(o,e[0]*t,e[1]*t,e[2]*t),Vt=(o,e,t)=>Ue(o,e[0]/t,e[1]/t,e[2]/t),ve=(o,e)=>Ue(o,-e[0],-e[1],-e[2]),Zr=(o,e)=>Ue(o,Math.abs(e[0]),Math.abs(e[1]),Math.abs(e[2])),q=(o,e,t,i)=>Ue(o,e[0]+t[0]*i,e[1]+t[1]*i,e[2]+t[2]*i),fa=(o,e)=>Vt(o,e,ai(e)),Lt=(o,e,t)=>Ue(o,e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]);function ni(o,e,t,i,r){return o[0]=e,o[1]=t,o[2]=i,o[3]=r,o}function Ei(o,e,t){let i=e[0],r=e[1],s=e[2],n=e[3],a=t[0],l=t[1],c=t[2],u=t[3];return ni(o,n*a+i*u+r*c-s*l,n*l-i*c+r*u+s*a,n*c+i*l-r*a+s*u,n*u-i*a-r*l-s*c)}var es=(o,e)=>ni(o,-e[0],-e[1],-e[2],e[3]),Xo=o=>Te(o)+o[3]*o[3];function da(o,e){let t=Xo(e);return ni(o,-e[0]/t,-e[1]/t,-e[2]/t,e[3]/t)}function ts(o,e){let t=Math.sqrt(Xo(e));return ni(o,e[0]/t,e[1]/t,e[2]/t,e[3]/t)}var oi=new Float64Array(4),Ut=new Float64Array(4);function Ct(o,e,t){return Ei(oi,e,da(oi,t)),Ue(o,oi[0]*2,oi[1]*2,oi[2]*2)}function cr(o,e,t=0,i=0){if(o[t]===e[i]&&o[t+1]===e[i+1]&&o[t+2]===e[i+2]&&o[t+3]===e[i+3])return 0;let r=-o[t],s=-o[t+1],n=-o[t+2],a=o[t+3],l=e[i],c=e[i+1],u=e[i+2],f=e[i+3],h=a*l+r*f+s*u-n*c,p=a*c-r*u+s*f+n*l,m=a*u+r*c-s*l+n*f,y=a*f-r*l-s*c-n*u;return 2*Math.atan2(Math.sqrt(h*h+p*p+m*m),Math.abs(y))}function ur(o,e,t){return ni(Ut,t[0],t[1],t[2],0),Ei(Ut,Ut,e),ts(o,ni(o,e[0]+Ut[0]*.5,e[1]+Ut[1]*.5,e[2]+Ut[2]*.5,e[3]+Ut[3]*.5))}function ye(o,e,t){let i=e[0],r=e[1],s=e[2],n=e[3],a=(r*t[2]-s*t[1])*2,l=(s*t[0]-i*t[2])*2,c=(i*t[1]-r*t[0])*2;return Ue(o,t[0]+a*n+(r*c-s*l),t[1]+l*n+(s*a-i*c),t[2]+c*n+(i*l-r*a))}var Qo=new Float64Array(3);function lt(o,e,t,i){return ye(Qo,t,i),lr(o,Qo,e)}function li(o,e,t){return ye(o,es(oi,e),t)}function Pe(o,e,t,i){return o.fill(0),o[0]=e,o[4]=t,o[8]=i,o}function is(o,e){return o[0]=0,o[1]=-e[2],o[2]=e[1],o[3]=e[2],o[4]=0,o[5]=-e[0],o[6]=-e[1],o[7]=e[0],o[8]=0,o}function Ht(o,e){let t=e[1],i=e[2],r=e[5];return o[0]=e[0],o[1]=e[3],o[2]=e[6],o[3]=t,o[4]=e[4],o[5]=e[7],o[6]=i,o[7]=r,o[8]=e[8],o}function Me(o,e,t){let i=e[0],r=e[1],s=e[2],n=e[3],a=e[4],l=e[5],c=e[6],u=e[7],f=e[8],h=t[0],p=t[1],m=t[2],y=t[3],g=t[4],b=t[5],S=t[6],T=t[7],w=t[8];return o[0]=i*h+r*y+s*S,o[1]=i*p+r*g+s*T,o[2]=i*m+r*b+s*w,o[3]=n*h+a*y+l*S,o[4]=n*p+a*g+l*T,o[5]=n*m+a*b+l*w,o[6]=c*h+u*y+f*S,o[7]=c*p+u*g+f*T,o[8]=c*m+u*b+f*w,o}function he(o,e,t){let i=t[0],r=t[1],s=t[2];return Ue(o,e[0]*i+e[1]*r+e[2]*s,e[3]*i+e[4]*r+e[5]*s,e[6]*i+e[7]*r+e[8]*s)}function ke(o,e){for(let t=0;t<9;t++)o[t]+=e[t];return o}function jt(o,e,t){for(let i=0;i<9;i++)o[i]=e[i]*t;return o}function Zo(o,e){for(let t=0;t<9;t++)o[t]=-e[t];return o}function fr(o,e,t){for(let i=0;i<3;i++)for(let r=0;r<3;r++)o[i*3+r]=t[r]*e[i];return o}function en(o,e){let t=Math.sqrt(e[0]*e[0]+e[3]*e[3]+e[6]*e[6]),i=Math.sqrt(e[1]*e[1]+e[4]*e[4]+e[7]*e[7]),r=Math.sqrt(e[2]*e[2]+e[5]*e[5]+e[8]*e[8]);return Pe(o,t,i,r)}function tn(o,e){let t=Math.abs(e[0])>Math.abs(e[2])?z(-e[1],e[0],0):z(0,-e[2],e[1]);fa(t,t);let i=Lt(z(),e,t);return o[0]=e[0],o[1]=e[1],o[2]=e[2],o.set(t,3),o.set(i,6),o}function rn(o,e,t,i,r,s,n){let a=o[0],l=o[3],c=o[4],u=o[6],f=o[7],h=o[8],p=t[0],m=t[1],y=t[2],g=e[0],b=t[3],S=t[4],T=t[5],w=e[3],v=e[4],L=t[6],A=t[7],_=t[8],x=e[6],E=e[7],P=e[8],C=l/a,M=u/a,B=p/a,R=b/a,O=L/a,F=a,G=c-C*C*F,j=(f-C*M*F)/G,I=(m-C*B*F)/G,U=(S-C*R*F)/G,V=(A-C*O*F)/G,N=h-(M*M*F+j*j*G),Y=(y-M*B*F-j*I*G)/N,Q=(T-M*R*F-j*U*G)/N,$=(_-M*O*F-j*V*G)/N,ee=g-(B*B*F+I*I*G+Y*Y*N),Z=(w-B*R*F-I*U*G-Y*Q*N)/ee,fe=(x-B*O*F-I*V*G-Y*$*N)/ee,ie=v-(R*R*F+U*U*G+Q*Q*N+Z*Z*ee),te=(E-R*O*F-U*V*G-Q*$*N-Z*fe*ee)/ie,it=P-(O*O*F+V*V*G+$*$*N+fe*fe*ee+te*te*ie),Ee=i[0],Ie=i[1]-C*Ee,rt=i[2]-M*Ee-j*Ie,xt=r[0]-B*Ee-I*Ie-Y*rt,X=r[1]-R*Ee-U*Ie-Q*rt-Z*xt,k=r[2]-O*Ee-V*Ie-$*rt-fe*xt-te*X,D=Ee/F,H=Ie/G,J=rt/N,K=xt/ee,se=X/ie,_e=k/it;n[2]=_e,n[1]=se-te*n[2],n[0]=K-Z*n[1]-fe*n[2],s[2]=J-Y*n[0]-Q*n[1]-$*n[2],s[1]=H-j*s[2]-I*n[0]-U*n[1]-V*n[2],s[0]=D-C*s[1]-M*s[2]-B*n[0]-R*n[1]-O*n[2]}function ha(o,e){let t=e*W;return cr(o,o,t+_t,t+St)}function rs(o,e,t){let i=e*W,r=t??{linear:0,angular:0,broken:!1,rest:[0,0,0,1],bend:0};r.linear=Math.hypot(o[i+Ce],o[i+Ce+1],o[i+Ce+2]),r.angular=Math.hypot(o[i+Ye],o[i+Ye+1],o[i+Ye+2]),r.broken=o[i+Qe+3]===0&&o[i+Bt+3]===0;for(let s=0;s<4;s++)r.rest[s]=o[i+St+s];return r.bend=ha(o,e),r}var pa=`
struct ScanParams {
  offset: u32,  // first element of the range in data
  n: u32,       // elements in the range
  pad0: u32,
  pad1: u32,
}

@group(0) @binding(0) var<uniform> sp: ScanParams;
@group(0) @binding(1) var<storage, read_write> data: array<u32>;
@group(0) @binding(2) var<storage, read_write> sums: array<u32>;

var<workgroup> partial: array<u32, 256>;

fn load(i: u32) -> u32 {
  if (i < sp.n) { return data[sp.offset + i]; }
  return 0u;
}

@compute @workgroup_size(256)
fn scanBlocks(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let base = wid.x * 512u + lid.x * 2u;
  let a = load(base);
  let b = load(base + 1u);
  let own = a + b;
  partial[lid.x] = own;
  workgroupBarrier();
  // Hillis-Steele inclusive scan of the 256 pair sums
  for (var d = 1u; d < 256u; d *= 2u) {
    var v = 0u;
    if (lid.x >= d) { v = partial[lid.x - d]; }
    workgroupBarrier();
    partial[lid.x] += v;
    workgroupBarrier();
  }
  let exclusive = partial[lid.x] - own;
  if (base < sp.n) { data[sp.offset + base] = exclusive; }
  if (base + 1u < sp.n) { data[sp.offset + base + 1u] = exclusive + a; }
  if (lid.x == 255u) { sums[wid.x] = partial[255]; }
}

@compute @workgroup_size(256)
fn addBlocks(@builtin(workgroup_id) wid: vec3u, @builtin(local_invocation_id) lid: vec3u) {
  let add = sums[wid.x];
  let base = wid.x * 512u + lid.x * 2u;
  if (base < sp.n) { data[sp.offset + base] += add; }
  if (base + 1u < sp.n) { data[sp.offset + base + 1u] += add; }
}
`,It=class{constructor(e,t,i,r){d(this,"levels",[]);d(this,"buffers",[]);d(this,"scanPipeline");d(this,"addPipeline");let s=e.createShaderModule({label:"prefix scan",code:pa}),n=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),a=e.createPipelineLayout({bindGroupLayouts:[n]});this.scanPipeline=e.createComputePipeline({label:"scanBlocks",layout:a,compute:{module:s,entryPoint:"scanBlocks"}}),this.addPipeline=e.createComputePipeline({label:"addBlocks",layout:a,compute:{module:s,entryPoint:"addBlocks"}});let l=t,c=i,u=r;for(;;){let f=Math.max(1,Math.ceil(u/512)),h=e.createBuffer({label:`scan sums ${this.levels.length}`,size:Math.max(f,4)*4,usage:GPUBufferUsage.STORAGE}),p=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Uint32Array(p.getMappedRange()).set([c,u,0,0]),p.unmap(),this.buffers.push(h,p);let m=e.createBindGroup({layout:n,entries:[{binding:0,resource:{buffer:p}},{binding:1,resource:{buffer:l}},{binding:2,resource:{buffer:h}}]});if(this.levels.push({n:u,blocks:f,group:m}),f===1)break;l=h,c=0,u=f}}encode(e){e.setPipeline(this.scanPipeline);for(let t of this.levels)e.setBindGroup(0,t.group),e.dispatchWorkgroups(t.blocks);e.setPipeline(this.addPipeline);for(let t=this.levels.length-2;t>=0;t--)e.setBindGroup(0,this.levels[t].group),e.dispatchWorkgroups(this.levels[t].blocks)}destroy(){for(let e of this.buffers)e.destroy()}};var ma=`
alias TopoItem = Contact;

fn topoCount() -> u32 {
  return min(atomicLoad(&counters[C_CONTACTS]), params.contactCapacity);
}

/** Tells apart a body pair's contacts (up to two per pair in 2D): the contact's feature key. */
fn topoSecondary(i: u32) -> u32 {
  return contacts[i].ids.z;
}

fn dynamicBody(i: i32) -> bool {
  return i >= 0 && bodies[i].shape.z > 0.0;
}

/** A joint takes part unless it was disabled (fracture, released drag). */
fn jointActive(j: u32) -> bool {
  let s = joints[j].stiff;
  return info[j].x != T_NONE && (s.x != 0.0 || s.y != 0.0 || s.z != 0.0);
}
`,ss=(o,e,t="",i)=>`
${o}
${e}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read> bodies: array<Body>;
@group(0) @binding(2) var<storage, read> joints: array<Joint>;
@group(0) @binding(3) var<storage, read> info: array<vec4i>;
@group(0) @binding(4) var<storage, read> contacts: array<TopoItem>;
@group(0) @binding(5) var<storage, read_write> counters: array<atomic<u32>>;
// Adjacency: degree -> start[bodies + 1] | fill[bodies] | list
@group(0) @binding(6) var<storage, read_write> adj: array<atomic<u32>>;
// Colours: stateA[bodies] | stateB[bodies] | start[65] | bodies[bodies] | hist[64 * groups + 1]
@group(0) @binding(7) var<storage, read_write> color: array<atomic<u32>>;


fn endpoints(id: u32) -> vec2i {
  if (id < params.jointCount) { return info[id].yz; }
  let ids = contacts[id - params.jointCount].ids;
  return vec2i(i32(ids.x), i32(ids.y));
}

// --- Adjacency ----------------------------------------------------------------------------

fn countEndpoints(id: u32) {
  let e = endpoints(id);
  if (dynamicBody(e.x)) { atomicAdd(&adj[e.x], 1u); }
  if (dynamicBody(e.y)) { atomicAdd(&adj[e.y], 1u); }
}

fn fillEndpoints(id: u32) {
  let e = endpoints(id);
  for (var s = 0; s < 2; s++) {
    let x = e[s];
    if (!dynamicBody(x)) { continue; }
    let slot = atomicLoad(&adj[x]) + atomicAdd(&adj[params.adjFillOffset + u32(x)], 1u);
    atomicStore(&adj[params.adjListOffset + slot], id);
  }
}

@compute @workgroup_size(64)
fn degreeJoints(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= params.jointCount || !jointActive(gid.x)) { return; }
  countEndpoints(gid.x);
}

@compute @workgroup_size(64)
fn degreeContacts(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= topoCount()) { return; }
  countEndpoints(params.jointCount + gid.x);
}

@compute @workgroup_size(64)
fn fillJoints(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= params.jointCount || !jointActive(gid.x)) { return; }
  fillEndpoints(gid.x);
}

@compute @workgroup_size(64)
fn fillContacts(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= topoCount()) { return; }
  fillEndpoints(params.jointCount + gid.x);
}

/**
 * Where constraint \`id\` goes in body b's list, independent of run-to-run order: joints first
 * by id, then contacts by the other body and topoSecondary. (Contact ids are the order the
 * narrowphase appended them in, which atomics make vary from run to run.)
 */
fn adjKey(b: u32, id: u32) -> vec2u {
  if (id < params.jointCount) { return vec2u(0u, id); }
  let e = endpoints(id);
  let other = select(e.x, e.y, e.x == i32(b));
  return vec2u(u32(other + 2), topoSecondary(id - params.jointCount));
}

fn keyLess(a: vec2u, b: vec2u) -> bool {
  return a.x < b.x || (a.x == b.x && a.y < b.y);
}

fn siftDown(b: u32, base: u32, start: u32, count: u32) {
  var root = start;
  loop {
    var child = 2u * root + 1u;
    if (child >= count) { break; }
    let c0 = atomicLoad(&adj[base + child]);
    var big = c0;
    var bigKey = adjKey(b, c0);
    if (child + 1u < count) {
      let c1 = atomicLoad(&adj[base + child + 1u]);
      let k1 = adjKey(b, c1);
      if (keyLess(bigKey, k1)) {
        child = child + 1u;
        big = c1;
        bigKey = k1;
      }
    }
    let r = atomicLoad(&adj[base + root]);
    if (!keyLess(adjKey(b, r), bigKey)) { break; }
    atomicStore(&adj[base + root], big);
    atomicStore(&adj[base + child], r);
    root = child;
  }
}

/**
 * Sort each body's list (insertion sort up to 32, heap sort past it: the ground or a big piece
 * under a heap of rubble has thousands). The atomic fill leaves them in a different order each
 * run, and the primal solve sums them in list order: floating point then rounds differently,
 * and a chaotic pile of bodies amplifies that into a different outcome. Sorted, the same scene
 * steps to the same bits every time.
 */
@compute @workgroup_size(64)
fn sortAdjacency(@builtin(global_invocation_id) gid: vec3u) {
  let b = gid.x;
  if (b >= params.bodyCount) { return; }
  let lo = atomicLoad(&adj[b]);
  let hi = atomicLoad(&adj[b + 1u]);
  // (A list that ends before it starts is a broken scan: unsigned, it would be a sort of billions)
  if (hi < lo) { return; }
  let list = params.adjListOffset;
  let n = hi - lo;
  if (n > 32u) {
    let base = list + lo;
    var start = n / 2u;
    loop {
      if (start == 0u) { break; }
      start = start - 1u;
      siftDown(b, base, start, n);
    }
    var end = n;
    loop {
      if (end <= 1u) { break; }
      end = end - 1u;
      let top = atomicLoad(&adj[base]);
      atomicStore(&adj[base], atomicLoad(&adj[base + end]));
      atomicStore(&adj[base + end], top);
      siftDown(b, base, 0u, end);
    }
    return;
  }
  for (var i = lo + 1u; i < hi; i++) {
    let id = atomicLoad(&adj[list + i]);
    let key = adjKey(b, id);
    var j = i;
    loop {
      if (j <= lo) { break; }
      let prev = atomicLoad(&adj[list + j - 1u]);
      if (!keyLess(key, adjKey(b, prev))) { break; }
      atomicStore(&adj[list + j], prev);
      j--;
    }
    atomicStore(&adj[list + j], id);
  }
}

// --- Colouring ----------------------------------------------------------------------------

fn priority(i: u32) -> u32 {
  return hash32(i + 0x9e3779b9u);
}

fn beats(i: u32, j: u32) -> bool {
  let pi = priority(i);
  let pj = priority(j);
  return pi > pj || (pi == pj && i > j);
}

fn neighbour(b: u32, e: u32) -> i32 {
  let ends = endpoints(atomicLoad(&adj[params.adjListOffset + e]));
  let other = select(ends.x, ends.y, ends.x == i32(b));
  return select(-1, other, dynamicBody(other));
}

fn state(offset: u32, i: u32) -> u32 {
  return atomicLoad(&color[offset + i]);
}

/**
 * Smallest colour not used by b's neighbours (optionally skipping pending ones); colorCap or
 * more when every colour below the cap is taken.
 */
fn smallestFree(b: u32, src: u32, skipPending: bool) -> u32 {
  var lo = 0u;
  var hi = 0u;
  for (var e = atomicLoad(&adj[b]); e < atomicLoad(&adj[b + 1u]); e++) {
    let j = neighbour(b, e);
    if (j < 0) { continue; }
    let s = state(src, u32(j));
    if (skipPending && (s & PENDING) != 0u) { continue; }
    let col = s & 0xffu;
    if (col == NO_COLOR) { continue; }
    if (col < 32u) { lo |= 1u << col; } else { hi |= 1u << (col - 32u); }
  }
  var free = ${i===void 0?"MAX_COLORS - 1u":"MAX_COLORS"};
  if (~lo != 0u) { free = countTrailingZeros(~lo); }
  else if (~hi != 0u) { free = 32u + countTrailingZeros(~hi); }
  return free;
}

// 1. Compaction: a body whose priority beats all neighbours may drop to a smaller free colour.
@compute @workgroup_size(64)
fn colorCompact(@builtin(global_invocation_id) gid: vec3u) {
  let b = gid.x;
  if (b >= params.bodyCount) { return; }
  let dst = params.stateBOffset;
  if (!dynamicBody(i32(b))) { atomicStore(&color[dst + b], NO_COLOR); return; }
  var col = state(0u, b) & 0xffu;
  if (col != NO_COLOR) {
    var isMax = true;
    for (var e = atomicLoad(&adj[b]); e < atomicLoad(&adj[b + 1u]) && isMax; e++) {
      let j = neighbour(b, e);
      if (j >= 0 && !beats(b, u32(j))) { isMax = false; }
    }
    if (isMax) { col = min(col, smallestFree(b, 0u, false)); }
  }
  atomicStore(&color[dst + b], col);
}

// 2. Pending: no colour, or the same colour as a higher-priority neighbour.
@compute @workgroup_size(64)
fn colorMark(@builtin(global_invocation_id) gid: vec3u) {
  let b = gid.x;
  if (b >= params.bodyCount) { return; }
  let src = params.stateBOffset;
  let col = state(src, b) & 0xffu;
  if (!dynamicBody(i32(b))) { atomicStore(&color[b], NO_COLOR); return; }
  var pending = col == NO_COLOR;
  for (var e = atomicLoad(&adj[b]); e < atomicLoad(&adj[b + 1u]) && !pending; e++) {
    let j = neighbour(b, e);
    if (j >= 0 && (state(src, u32(j)) & 0xffu) == col && beats(u32(j), b)) { pending = true; }
  }
  atomicStore(&color[b], col | select(0u, PENDING, pending));
}

// 3. Jones-Plassmann round: a pending body beating all pending neighbours takes the smallest
// colour its settled neighbours leave free. Winners are never adjacent.
fn round(b: u32, src: u32, dst: u32) {
  let s = state(src, b);
  if ((s & PENDING) == 0u) { atomicStore(&color[dst + b], s); return; }
  var isMax = true;
  for (var e = atomicLoad(&adj[b]); e < atomicLoad(&adj[b + 1u]) && isMax; e++) {
    let j = neighbour(b, e);
    if (j >= 0 && (state(src, u32(j)) & PENDING) != 0u && !beats(b, u32(j))) { isMax = false; }
  }
  if (isMax) {
    // No colour left below the cap: take the last one but stay pending, so the clash is
    // counted and the host grows the cap (committing it hid clashes between neighbours)
    let free = smallestFree(b, src, true);
    atomicStore(&color[dst + b], select(free, (params.colorCap - 1u) | PENDING, free >= params.colorCap));
  } else { atomicStore(&color[dst + b], s); }
}

@compute @workgroup_size(64)
fn colorRoundAB(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= params.bodyCount) { return; }
  round(gid.x, 0u, params.stateBOffset);
}

@compute @workgroup_size(64)
fn colorRoundBA(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= params.bodyCount) { return; }
  round(gid.x, params.stateBOffset, 0u);
}

// 4-6. Bucket bodies by colour, keeping each colour's bodies in (chunked) index order so a
// colour's primal pass reads memory coherently (measured 4-21% faster than an atomic scatter).
// Each workgroup of COLOR_WG bodies counts its bodies per colour; a prefix scan over the
// colour-major (colour, workgroup) counts turns them into slot offsets and colour starts; then
// each workgroup writes its bodies contiguously.

var<workgroup> hist: array<atomic<u32>, 64>;
var<workgroup> chunkColors: array<u32, ${256}>;

// 4. Per-workgroup colour histogram; each body's rank within it goes to stateB. Bodies still
// pending keep a clashing colour (counted). Dispatched over the whole capacity so every
// histogram entry is rewritten each step.
@compute @workgroup_size(${256})
fn colorCount(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_id) lid: vec3u, @builtin(workgroup_id) wid: vec3u) {
  if (lid.x < MAX_COLORS) { atomicStore(&hist[lid.x], 0u); }
  let b = gid.x;
  var col = NO_COLOR;
  if (b < params.bodyCount && dynamicBody(i32(b))) {
    let s = state(0u, b);
    col = s & 0xffu;
    if ((s & PENDING) != 0u) { atomicAdd(&counters[C_CLASHES], 1u); }
    if (col == NO_COLOR) { col = params.colorCap - 1u; }
    atomicStore(&color[b], col${i===void 0?"":" | (s & PENDING)"});
    atomicMax(&counters[C_NUM_COLORS], col + 1u);
  }
  chunkColors[lid.x] = col;
  workgroupBarrier();
  if (col != NO_COLOR) {
    // Stable rank: same-colour bodies earlier in this chunk (keeps index order in the bucket)
    var rank = 0u;
    for (var j = 0u; j < lid.x; j++) { rank += select(0u, 1u, chunkColors[j] == col); }
    atomicStore(&color[params.stateBOffset + b], rank);
    atomicAdd(&hist[col], 1u);
  }
  workgroupBarrier();
  if (lid.x < MAX_COLORS) {
    atomicStore(&color[params.colorHistOffset + lid.x * params.colorGroups + wid.x], atomicLoad(&hist[lid.x]));
  }
  // The entry after the last one becomes the total once scanned
  if (gid.x == 0u) { atomicStore(&color[params.colorHistOffset + MAX_COLORS * params.colorGroups], 0u); }
}

// 5. After the histogram scan: colour c starts at its first workgroup's offset.
@compute @workgroup_size(64)
fn colorStarts(@builtin(local_invocation_id) lid: vec3u) {
  let c = lid.x;
  atomicStore(&color[params.colorStartOffset + c], atomicLoad(&color[params.colorHistOffset + c * params.colorGroups]));
  if (c == 0u) {
    atomicStore(&color[params.colorStartOffset + MAX_COLORS], atomicLoad(&color[params.colorHistOffset + MAX_COLORS * params.colorGroups]));
    ${t}${i===void 0?"":`
    atomicStore(&counters[${i}u], 0u);
    atomicStore(&counters[${i+1}u], 0u);`}
  }
}

// 6. Scatter: workgroup offset for the body's colour plus its rank within the workgroup.
@compute @workgroup_size(${256})
fn colorScatter(@builtin(global_invocation_id) gid: vec3u, @builtin(workgroup_id) wid: vec3u) {
  let b = gid.x;
  if (b >= params.bodyCount || !dynamicBody(i32(b))) { return; }
  let col = state(0u, b) & 0xffu;
  let slot = atomicLoad(&color[params.colorHistOffset + col * params.colorGroups + wid.x]) + state(params.stateBOffset, b);
  atomicStore(&color[params.colorBodiesOffset + slot], b);${i===void 0?"":`
  if ((state(0u, b) & PENDING) != 0u) { atomicOr(&counters[${i}u + (col >> 5u)], 1u << (col & 31u)); }`}
}
`,wl=ss(Bo,ma);var zi=1,ct=1e10,sn=.01,on=1e-5,bt=class{constructor(e,t,i,r,s,n=[0,0,0]){d(this,"solver");d(this,"forces",[]);d(this,"positionLin");d(this,"positionAng",yt());d(this,"initialLin",z());d(this,"initialAng",yt());d(this,"inertialLin",z());d(this,"inertialAng",yt());d(this,"velocityLin");d(this,"velocityAng",z());d(this,"prevVelocityLin");d(this,"size");d(this,"mass");d(this,"moment");d(this,"friction");d(this,"radius");this.solver=e,this.size=z(t[0],t[1],t[2]),this.friction=r,this.positionLin=z(s[0],s[1],s[2]),this.velocityLin=z(n[0],n[1],n[2]),this.prevVelocityLin=z(n[0],n[1],n[2]);let[a,l,c]=this.size;this.mass=a*l*c*i,this.moment=z((l*l+c*c)/12*this.mass,(a*a+c*c)/12*this.mass,(a*a+l*l)/12*this.mass),this.radius=ai([a*.5,l*.5,c*.5]),e.bodies.push(this)}constrainedTo(e){for(let t of this.forces)if(t.bodyA===this&&t.bodyB===e||t.bodyA===e&&t.bodyB===this)return!0;return!1}},nn=()=>({lhsLin:ce(),lhsAng:ce(),lhsCross:ce(),rhsLin:z(),rhsAng:z()}),kt=class{constructor(e,t,i){d(this,"solver");d(this,"bodyA");d(this,"bodyB");this.solver=e,this.bodyA=t,this.bodyB=i,e.forces.push(this),t?.forces.push(this),i.forces.push(this)}destroy(){let e=this.solver.forces,t=e.indexOf(this);t>=0&&e.splice(t,1),this.unlinkFromBodies()}unlinkFromBodies(){for(let e of[this.bodyA,this.bodyB]){if(!e)continue;let t=e.forces.indexOf(this);t>=0&&e.forces.splice(t,1)}}};var os=yt(),Ti=yt(),et=ce(),dr=ce(),Nt=ce(),ns=ce(),ci=ce(),as=ce(),Ve=ce(),hr=ce(),Pi=ce(),pe=z(),we=z(),me=z(),Et=z(),ui=z();function ls(o,e,t){return Pe(o,-t[e],-t[e],-t[e]),o[e]+=t[0],o[3+e]+=t[1],o[6+e]+=t[2],o}var pr=(o,e,t)=>Ue(o,We(e[0],t),We(e[1],t),We(e[2],t)),Wt=class extends kt{constructor(t,i,r,s,n,a=1/0,l=0,c=1/0){super(t,i,r);d(this,"rA");d(this,"rB");d(this,"C0Lin",z());d(this,"C0Ang",z());d(this,"penaltyLin",z());d(this,"penaltyAng",z());d(this,"lambdaLin",z());d(this,"lambdaAng",z());d(this,"stiffnessLin");d(this,"stiffnessAng");d(this,"fracture");d(this,"torqueArm");d(this,"broken",!1);d(this,"fractureLinear",!1);d(this,"rest",null);d(this,"yield",1/0);d(this,"restStart",null);d(this,"breakBend",1/0);this.rA=z(s[0],s[1],s[2]),this.rB=z(n[0],n[1],n[2]),this.stiffnessLin=a,this.stiffnessAng=l,this.fracture=c;let u=i?i.size:[0,0,0];this.torqueArm=Te([u[0]+r.size[0],u[1]+r.size[1],u[2]+r.size[2]])}evaluateLin(t){let{bodyA:i,bodyB:r}=this;return i?lt(Et,i.positionLin,i.positionAng,this.rA):Et.set(this.rA),ne(t,Et,lt(ui,r.positionLin,r.positionAng,this.rB))}evaluateAng(t){let i=this.bodyA?this.bodyA.positionAng:os,r=this.bodyB.positionAng,s=this.rest?Ei(Ti,i,this.rest):i;return Ct(t,s,r),s[0]*r[0]+s[1]*r[1]+s[2]*r[2]+s[3]*r[3]<0&&ve(t,t),Ae(t,t,this.torqueArm)}holdCurrentRotation(){let t=this.bodyA?this.bodyA.positionAng:os;ts(Ti,Ei(Ti,es(Ti,t),this.bodyB.positionAng)),(this.rest??(this.rest=yt())).set(Ti)}get bend(){return this.restStart?cr(this.restStart,this.rest??os):0}initialize(){let{solver:t}=this;this.evaluateLin(this.C0Lin),this.evaluateAng(this.C0Ang);for(let i=0;i<3;i++)this.lambdaLin[i]=this.lambdaLin[i]*t.alpha*t.gamma,this.lambdaAng[i]=this.lambdaAng[i]*t.alpha*t.gamma,this.penaltyLin[i]=ze(this.penaltyLin[i]*t.gamma,zi,ct),this.penaltyAng[i]=ze(this.penaltyAng[i]*t.gamma,zi,ct);return pr(this.penaltyLin,this.penaltyLin,this.stiffnessLin),pr(this.penaltyAng,this.penaltyAng,this.stiffnessAng),!this.broken}updatePrimal(t,i,r){let s=t===this.bodyA;if(Te(this.penaltyLin)>0){Pe(et,this.penaltyLin[0],this.penaltyLin[1],this.penaltyLin[2]),this.evaluateLin(pe),this.stiffnessLin===1/0&&q(pe,pe,this.C0Lin,-i),he(we,et,pe),q(we,we,this.lambdaLin,1);let n=s?1:-1;Pe(dr,n,n,n),s?is(Nt,ve(me,ye(me,this.bodyA.positionAng,this.rA))):is(Nt,ye(me,this.bodyB.positionAng,this.rB)),Ht(ns,dr),Ht(ci,Nt),Me(as,ci,et),ke(r.lhsLin,Me(Ve,Me(Ve,ns,et),dr)),ke(r.lhsAng,Me(Ve,as,Nt)),ke(r.lhsCross,Me(Ve,as,dr)),s?ye(me,this.bodyA.positionAng,this.rA):ve(me,ye(me,this.bodyB.positionAng,this.rB)),jt(hr,ls(Pi,0,me),we[0]),ke(hr,jt(Pi,ls(Pi,1,me),we[1])),ke(hr,jt(Pi,ls(Pi,2,me),we[2])),ke(r.lhsAng,en(Ve,hr)),q(r.rhsLin,r.rhsLin,he(me,ns,we),1),q(r.rhsAng,r.rhsAng,he(me,ci,we),1)}if(Te(this.penaltyAng)>0){Pe(et,this.penaltyAng[0],this.penaltyAng[1],this.penaltyAng[2]),this.evaluateAng(pe),this.stiffnessAng===1/0&&q(pe,pe,this.C0Ang,-i),he(we,et,pe),q(we,we,this.lambdaAng,1);let n=(s?1:-1)*this.torqueArm;Pe(Nt,n,n,n),Ht(ci,Nt),ke(r.lhsAng,Me(Ve,Me(Ve,ci,et),Nt)),q(r.rhsAng,r.rhsAng,he(me,ci,we),1)}}updateDual(t){let{solver:i}=this;Te(this.penaltyLin)>0&&(Pe(et,this.penaltyLin[0],this.penaltyLin[1],this.penaltyLin[2]),this.evaluateLin(pe),this.stiffnessLin===1/0&&(q(pe,pe,this.C0Lin,-t),he(we,et,pe),q(this.lambdaLin,we,this.lambdaLin,1)),q(this.penaltyLin,this.penaltyLin,Zr(me,pe),i.betaLin),pr(this.penaltyLin,this.penaltyLin,We(this.stiffnessLin,ct)));let r=!1;if(Te(this.penaltyAng)>0){if(Pe(et,this.penaltyAng[0],this.penaltyAng[1],this.penaltyAng[2]),this.evaluateAng(pe),this.stiffnessAng===1/0){q(pe,pe,this.C0Ang,-t),he(we,et,pe),q(this.lambdaAng,we,this.lambdaAng,1);let s=Te(this.lambdaAng);s>this.yield*this.yield&&s<=this.fracture*this.fracture&&(this.restStart??(this.restStart=this.rest?Float64Array.from(this.rest):yt()),this.holdCurrentRotation(),this.C0Ang.fill(0),Ae(this.lambdaAng,this.lambdaAng,this.yield/Math.sqrt(s)),r=!0)}r||(q(this.penaltyAng,this.penaltyAng,Zr(me,pe),i.betaAng),pr(this.penaltyAng,this.penaltyAng,We(this.stiffnessAng,ct)))}(Te(this.lambdaAng)>this.fracture*this.fracture||this.fractureLinear&&Te(this.lambdaLin)>this.fracture*this.fracture||r&&this.bend>this.breakBend)&&(this.penaltyLin.fill(0),this.penaltyAng.fill(0),this.lambdaLin.fill(0),this.lambdaAng.fill(0),this.broken=!0)}},Mi=class extends kt{constructor(t,i,r,s,n,a,l=-1){super(t,i,r);d(this,"rA");d(this,"rB");d(this,"rest");d(this,"stiffness");this.rA=z(s[0],s[1],s[2]),this.rB=z(n[0],n[1],n[2]),this.stiffness=a,this.rest=l,this.rest<0&&(lt(Et,i.positionLin,i.positionAng,this.rA),lt(ui,r.positionLin,r.positionAng,this.rB),this.rest=ai(ne(pe,Et,ui)))}initialize(){return!0}updatePrimal(t,i,r){let s=this.bodyA,n=this.bodyB;lt(Et,s.positionLin,s.positionAng,this.rA),lt(ui,n.positionLin,n.positionAng,this.rB);let a=ne(pe,Et,ui),l=ai(a);if(l<=1e-6)return;let c=Vt(we,a,l),u=l-this.rest,f=this.stiffness*u,h=Et,p=ui;t===s?(ye(me,s.positionAng,this.rA),h.set(c),Lt(p,me,c)):(ye(me,n.positionAng,this.rB),ve(h,c),ve(p,Lt(p,me,c))),ke(r.lhsLin,jt(Ve,fr(Ve,h,h),this.stiffness)),ke(r.lhsAng,jt(Ve,fr(Ve,p,p),this.stiffness)),ke(r.lhsCross,jt(Ve,fr(Ve,p,h),this.stiffness)),q(r.rhsLin,r.rhsLin,Ae(me,h,f),1),q(r.rhsAng,r.rhsAng,Ae(me,p,f),1)}updateDual(){}},mr=class extends kt{initialize(){return!0}updatePrimal(){}updateDual(){}};var fn=8,an=16,Jt=1e-6,us=1e-5,ga=1e-6,fs=34028234663852886e22,gr=0,dn=1,vr=2;function ln(o){let e=o.positionAng;return{center:o.positionLin,half:Ae(z(),o.size,.5),axis:[ye(z(),e,[1,0,0]),ye(z(),e,[0,1,0]),ye(z(),e,[0,0,1])]}}var qt=(o,e)=>Math.abs(ue(o,e));function yr(o,e){let t=ue(e,o.axis[0])>=0?1:-1,i=ue(e,o.axis[1])>=0?1:-1,r=ue(e,o.axis[2])>=0?1:-1,s=q(z(),o.center,o.axis[0],o.half[0]*t);return q(s,s,o.axis[1],o.half[1]*i),q(s,s,o.axis[2],o.half[2]*r)}function hn(o,e){return e===0?{u:o.axis[1],v:o.axis[2],extentU:o.half[1],extentV:o.half[2]}:e===1?{u:o.axis[0],v:o.axis[2],extentU:o.half[0],extentV:o.half[2]}:{u:o.axis[0],v:o.axis[1],extentU:o.half[0],extentV:o.half[1]}}function va(o,e,t){let i=ue(t,o.axis[e])>=0?1:-1,r=Ae(z(),o.axis[e],i),s=q(z(),o.center,r,o.half[e]);return{normal:r,center:s,...hn(o,e)}}function ya(o,e){let t=0,i=-fs;for(let r=0;r<3;r++){let s=qt(o.axis[r],e);s>i&&(i=s,t=r)}return t}function ba(o,e,t){let i=ue(o.axis[e],t)>0?-1:1,r=Ae(z(),o.axis[e],i),s=q(z(),o.center,r,o.half[e]),{u:n,v:a,extentU:l,extentV:c}=hn(o,e),u=(f,h)=>{let p=q(z(),s,n,f*l);return q(p,p,a,h*c)};return[u(1,1),u(-1,1),u(-1,-1),u(1,-1)]}function wa(o,e,t){let i=[];if(o.length===0)return i;let r=o[o.length-1],s=ue(e,r)-t;for(let n of o){let a=ue(e,n)-t,l=s<=us,c=a<=us;if(l!==c){let u=0,f=s-a;Math.abs(f)>Jt&&(u=ze(s/f,0,1)),i.length<an&&i.push(q(z(),r,ne(z(),n,r),u))}c&&i.length<an&&i.push(n),r=n,s=a}return i}var br=class{constructor(e,t){d(this,"contacts",[]);d(this,"midpoints",[]);d(this,"bodyA");d(this,"bodyB");this.bodyA=e,this.bodyB=t}add(e,t,i){let r=Ae(z(),lr(z(),e,t),.5);for(let a of this.midpoints)if(Te(ne(z(),r,a))<ga)return;if(this.contacts.length>=fn)return;let{bodyA:s,bodyB:n}=this;this.contacts.push({feature:i,rA:li(z(),s.positionAng,ne(z(),e,s.positionLin)),rB:li(z(),n.positionAng,ne(z(),t,n.positionLin))}),this.midpoints.push(r)}};function cs(o,e,t,i,r,s,n,a){let l=Te(i);if(l<Jt)return!0;let c=1/Math.sqrt(l),u=Ae(z(),i,c);ue(u,t)<0&&ve(u,u);let f=Math.abs(ue(t,u)),h=o.half[0]*qt(u,o.axis[0])+o.half[1]*qt(u,o.axis[1])+o.half[2]*qt(u,o.axis[2]),p=e.half[0]*qt(u,e.axis[0])+e.half[1]*qt(u,e.axis[1])+e.half[2]*qt(u,e.axis[2]),m=f-(h+p);return m>0?!1:((!a.valid||m>a.separation)&&(a.valid=!0,a.type=r,a.indexA=s,a.indexB=n,a.separation=m,a.normalAB=u),!0)}function cn(o,e,t){let i=(e+1)%3,r=(e+2)%3,s=ue(t,o.axis[i])>=0?1:-1,n=ue(t,o.axis[r])>=0?1:-1,a=q(z(),o.center,o.axis[i],o.half[i]*s);q(a,a,o.axis[r],o.half[r]*n);let l=Ae(z(),o.axis[e],o.half[e]);return[ne(z(),a,l),lr(z(),a,l)]}function xa(o,e,t,i){let r=ne(z(),e,o),s=ne(z(),i,t),n=ne(z(),o,t),a=ue(r,r),l=ue(s,s),c=ue(s,n),u=0,f=0;if(a<=Jt&&l<=Jt)return[o,t];if(a<=Jt)f=ze(c/l,0,1);else{let h=ue(r,n);if(l<=Jt)u=ze(-h/a,0,1);else{let p=ue(r,s),m=a*l-p*p;Math.abs(m)>Jt&&(u=ze((p*c-h*l)/m,0,1)),f=(p*u+c)/l,f<0?(f=0,u=ze(-h/a,0,1)):f>1&&(f=1,u=ze((p-h)/a,0,1))}}return[q(z(),o,r,u),q(z(),t,s,f)]}function un(o,e,t,i,r,s,n){let a=r?t:i,l=r?i:t,c=r?n:ve(z(),n),u=va(a,s,c),f=ya(l,u.normal),h=ba(l,f,u.normal),p=[[u.u,u.extentU],[ve(z(),u.u),u.extentU],[u.v,u.extentV],[ve(z(),u.v),u.extentV]];for(let[g,b]of p)if(h=wa(h,g,ue(g,u.center)+b),!h.length)return[];let m=new br(o,e),y=(r?gr:dn)<<24|(s&255)<<16|(f&255)<<8;for(let g=0;g<h.length&&m.contacts.length<fn;g++){let b=h[g],S=ue(ne(z(),b,u.center),u.normal);if(S>us)continue;let T=q(z(),b,u.normal,-S),w=r?T:b,v=r?b:T;m.add(w,v,y|g&255)}return m.contacts.length||m.add(yr(t,n),yr(i,ve(z(),n)),y),m.contacts}function Aa(o,e,t,i,r,s,n){let[a,l]=cn(t,r,n),[c,u]=cn(i,s,ve(z(),n)),[f,h]=xa(a,l,c,u),p=new br(o,e),m=vr<<24|(r&255)<<8|s&255;return p.add(f,h,m),p.contacts.length||p.add(yr(t,n),yr(i,ve(z(),n)),m),p.contacts}function pn(o,e,t){let i=ln(o),r=ln(e),s=ne(z(),r.center,i.center),n={type:gr,indexA:0,indexB:0,separation:-fs,normalAB:z(),valid:!1},a={type:vr,indexA:0,indexB:0,separation:-fs,normalAB:z(),valid:!1};for(let u=0;u<3;u++)if(!cs(i,r,s,i.axis[u],gr,u,-1,n))return[];for(let u=0;u<3;u++)if(!cs(i,r,s,r.axis[u],dn,-1,u,n))return[];let l=z();for(let u=0;u<3;u++)for(let f=0;f<3;f++)if(Lt(l,i.axis[u],r.axis[f]),!cs(i,r,s,l,vr,u,f,a))return[];if(!n.valid)return[];let c=n;return a.valid&&.95*a.separation>n.separation+.01&&(c=a),tn(t,ve(z(),c.normalAB)),c.type===vr?Aa(o,e,i,r,c.indexA,c.indexB,c.normalAB):c.type===gr?un(o,e,i,r,!0,c.indexA,c.normalAB):un(o,e,i,r,!1,c.indexB,c.normalAB)}var mn=z(),gn=z(),vn=z(),yn=z(),bn=z(),wn=z(),wr=ce(),ds=ce(),hs=ce(),xr=ce(),ps=ce(),ms=ce(),gs=ce(),Ar=ce(),xe=z(),Be=z(),$t=z(),Rt=z(),xn=z(),An=z(),fi=0,Gi=0;function Bn(o,e,t){for(let i=0;i<3;i++)Rt[0]=t[i*3],Rt[1]=t[i*3+1],Rt[2]=t[i*3+2],Lt(Rt,e,Rt),o[i*3]=Rt[0],o[i*3+1]=Rt[1],o[i*3+2]=Rt[2];return o}var di=class extends kt{constructor(t,i,r){super(t,i,r);d(this,"contacts",[]);d(this,"basis",ce());d(this,"friction",0)}get numContacts(){return this.contacts.length}initialize(){let t=this.bodyA,i=this.bodyB,{solver:r}=this;this.friction=Math.sqrt(t.friction*i.friction);let s=this.contacts;this.contacts=pn(t,i,this.basis).map(n=>{let a=s.find(l=>l.feature===n.feature);return a?{feature:n.feature,rA:a.stick?a.rA:n.rA,rB:a.stick?a.rB:n.rB,C0:z(),penalty:a.penalty.slice(),lambda:a.lambda.slice(),stick:a.stick}:{feature:n.feature,rA:n.rA,rB:n.rB,C0:z(),penalty:z(),lambda:z(),stick:!1}});for(let n of this.contacts){lt(xn,t.positionLin,t.positionAng,n.rA),lt(An,i.positionLin,i.positionAng,n.rB),he(n.C0,this.basis,ne($t,xn,An)),n.C0[0]+=sn;for(let a=0;a<3;a++)n.lambda[a]=n.lambda[a]*r.alpha*r.gamma,n.penalty[a]=ze(n.penalty[a]*r.gamma,zi,ct)}return this.contacts.length>0}evaluate(t,i){let r=this.bodyA,s=this.bodyB,n=this.basis;ye(bn,r.positionAng,t.rA),ye(wn,s.positionAng,t.rB),Zo(wr,n),Bn(ds,bn,n),Bn(hs,wn,wr),Pe(xr,t.penalty[0],t.penalty[1],t.penalty[2]),Ae(xe,t.C0,1-i),q(xe,xe,he($t,n,mn),1),q(xe,xe,he($t,wr,vn),1),q(xe,xe,he($t,ds,gn),1),q(xe,xe,he($t,hs,yn),1),he(Be,xr,xe),q(Be,Be,t.lambda,1),Be[0]=We(Be[0],0),Gi=Math.abs(Be[0])*this.friction,fi=Math.sqrt(Be[1]*Be[1]+Be[2]*Be[2]),fi>Gi&&fi>0&&(Be[1]*=Gi/fi,Be[2]*=Gi/fi)}computeDisplacements(){let t=this.bodyA,i=this.bodyB;ne(mn,t.positionLin,t.initialLin),Ct(gn,t.positionAng,t.initialAng),ne(vn,i.positionLin,i.initialLin),Ct(yn,i.positionAng,i.initialAng)}updatePrimal(t,i,r){this.computeDisplacements();let s=t===this.bodyA;for(let n of this.contacts){this.evaluate(n,i);let a=s?this.basis:wr,l=s?ds:hs;Ht(ps,a),Ht(ms,l),Me(gs,ms,xr),ke(r.lhsLin,Me(Ar,Me(Ar,ps,xr),a)),ke(r.lhsAng,Me(Ar,gs,l)),ke(r.lhsCross,Me(Ar,gs,a)),q(r.rhsLin,r.rhsLin,he($t,ps,Be),1),q(r.rhsAng,r.rhsAng,he($t,ms,Be),1)}}updateDual(t){let{solver:i}=this;this.computeDisplacements();for(let r of this.contacts)this.evaluate(r,t),r.lambda.set(Be),Be[0]<0&&(r.penalty[0]=We(r.penalty[0]+i.betaLin*Math.abs(xe[0]),ct)),fi<=Gi&&(r.penalty[1]=We(r.penalty[1]+i.betaLin*Math.abs(xe[1]),ct),r.penalty[2]=We(r.penalty[2]+i.betaLin*Math.abs(xe[2]),ct),r.stick=Math.sqrt(xe[1]*xe[1]+xe[2]*xe[2])<on)}};var vs=()=>({dt:1/60,gravity:-10,iterations:10,betaLin:1e4,betaAng:100,alpha:.99,gamma:.999}),Oi=class{constructor(){d(this,"dt",1/60);d(this,"gravity",-10);d(this,"iterations",10);d(this,"alpha",.99);d(this,"betaLin",1e4);d(this,"betaAng",100);d(this,"gamma",.999);d(this,"bodies",[]);d(this,"forces",[]);d(this,"collisionDetection",null);d(this,"sys",nn());d(this,"dxLin",z());d(this,"dxAng",z());d(this,"dp",z());d(this,"accel",z());this.defaultParams()}defaultParams(){Object.assign(this,vs())}clear(){this.forces=[],this.bodies=[]}pick(e,t){let r=null,s=z(),n=z();for(let a=this.bodies.length-1;a>=0;a--){let l=this.bodies[a];if(l.mass<=0)continue;li(s,l.positionAng,ne(s,e,l.positionLin)),li(n,l.positionAng,t);let c=0,u=1/0,f=!0;for(let p=0;p<3&&f;p++){let m=l.size[p]*.5;if(Math.abs(n[p])<1e-6){(s[p]<-m||s[p]>m)&&(f=!1);continue}let y=1/n[p],g=(-m-s[p])*y,b=(m-s[p])*y;g>b&&([g,b]=[b,g]),c=Math.max(c,g),u=Math.min(u,b),c>u&&(f=!1)}if(!f)continue;let h=c>=0?c:u;h<0||(!r||h<r.t)&&(r={body:l,local:q(z(),s,n,h),t:h})}return r}step(){let{dt:e,gravity:t,bodies:i,sys:r,dp:s}=this;if(this.collisionDetection)this.collisionDetection(this);else for(let a=i.length-1;a>=0;a--){let l=i[a];for(let c=a-1;c>=0;c--){let u=i[c];ne(s,l.positionLin,u.positionLin);let f=l.radius+u.radius;ue(s,s)<=f*f&&!l.constrainedTo(u)&&new di(this,l,u)}}let n=[];for(let a of this.forces)a.initialize()?n.push(a):a.unlinkFromBodies();this.forces=n;for(let a=i.length-1;a>=0;a--){let l=i[a];q(l.inertialLin,l.positionLin,l.velocityLin,e),l.mass>0&&(l.inertialLin[2]+=t*(e*e)),ur(l.inertialAng,l.positionAng,Sn(l.velocityAng,e)),Vt(this.accel,ne(this.accel,l.velocityLin,l.prevVelocityLin),e);let c=this.accel[2]*Yo(t),u=ze(c/Math.abs(t),0,1);Number.isFinite(u)||(u=0),l.initialLin.set(l.positionLin),l.initialAng.set(l.positionAng),l.mass>0&&(q(l.positionLin,l.positionLin,l.velocityLin,e),l.positionLin[2]+=t*(u*e*e),ur(l.positionAng,l.positionAng,Sn(l.velocityAng,e)))}for(let a=0;a<this.iterations;a++){for(let l=i.length-1;l>=0;l--){let c=i[l];if(c.mass<=0)continue;let u=c.mass,f=c.moment;Pe(r.lhsLin,u/(e*e),u/(e*e),u/(e*e)),Pe(r.lhsAng,f[0]/(e*e),f[1]/(e*e),f[2]/(e*e)),r.lhsCross.fill(0),he(r.rhsLin,r.lhsLin,ne(s,c.positionLin,c.inertialLin)),he(r.rhsAng,r.lhsAng,Ct(s,c.positionAng,c.inertialAng));let h=c.forces;for(let p=h.length-1;p>=0;p--)h[p].updatePrimal(c,this.alpha,r);rn(r.lhsLin,r.lhsAng,r.lhsCross,ve(r.rhsLin,r.rhsLin),ve(r.rhsAng,r.rhsAng),this.dxLin,this.dxAng),q(c.positionLin,c.positionLin,this.dxLin,1),ur(c.positionAng,c.positionAng,this.dxAng)}for(let l of this.forces)l.updateDual(this.alpha)}for(let a of i)a.prevVelocityLin.set(a.velocityLin),a.mass>0&&(Vt(a.velocityLin,ne(a.velocityLin,a.positionLin,a.initialLin),e),Vt(a.velocityAng,Ct(a.velocityAng,a.positionAng,a.initialAng),e))}},Ba=z(),Sn=(o,e)=>Ae(Ba,o,e);var ge=(o,e)=>[o[0]-e[0],o[1]-e[1],o[2]-e[2]],tt=(o,e)=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2],Kt=(o,e)=>[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]],Ge=o=>Math.sqrt(tt(o,o));function Br(o){let e=Ln(o);return!e||e.vertices.length/3<=32?e:Ln(Sa(e,32))}function Sa(o,e){let[t,i,r,s]=o.rotation,n=f=>{let h=[2*(i*f[2]-r*f[1]),2*(r*f[0]-t*f[2]),2*(t*f[1]-i*f[0])];return[f[0]+s*h[0]+(i*h[2]-r*h[1])+o.center[0],f[1]+s*h[1]+(r*h[0]-t*h[2])+o.center[1],f[2]+s*h[2]+(t*h[1]-i*h[0])+o.center[2]]},a=[];for(let f=0;f<o.vertices.length;f+=3)a.push(n([o.vertices[f],o.vertices[f+1],o.vertices[f+2]]));let l=0;a.forEach((f,h)=>{Ge(ge(f,o.center))>Ge(ge(a[l],o.center))&&(l=h)});let c=[l],u=a.map(f=>Ge(ge(f,a[l])));for(;c.length<e;){let f=0;u.forEach((h,p)=>{h>u[f]&&(f=p)}),c.push(f),a.forEach((h,p)=>{u[p]=Math.min(u[p],Ge(ge(h,a[f])))})}return c.flatMap(f=>a[f])}function Ln(o){let e=0;for(let w=0;w<o.length;w++)e=Math.max(e,Math.abs(o[w]));let t=Math.max(e,1e-9)*1e-6,i=new Set,r=[];for(let w=0;w+2<o.length;w+=3){let v=[o[w],o[w+1],o[w+2]],L=v.map(A=>Math.round(A/t)).join(",");i.has(L)||(i.add(L),r.push(v))}if(r.length<4)return null;let s=Math.max(e,1e-9)*1e-10,n=0;for(let w=1;w<r.length;w++)r[w][0]<r[n][0]&&(n=w);let a=-1,l=0;for(let w=0;w<r.length;w++){let v=Ge(ge(r[w],r[n]));v>l&&(l=v,a=w)}if(a<0||l<s)return null;let c=-1;l=0;let u=ge(r[a],r[n]);for(let w=0;w<r.length;w++){let v=Ge(Kt(u,ge(r[w],r[n])));v>l&&(l=v,c=w)}if(c<0||l<s*Ge(u))return null;let f=Kt(u,ge(r[c],r[n])),h=-1;l=0;for(let w=0;w<r.length;w++){let v=Math.abs(tt(f,ge(r[w],r[n])));v>l&&(l=v,h=w)}if(h<0||l<s*Ge(f))return null;let p=[],m=(w,v,L)=>{let A=Kt(ge(r[v],r[w]),ge(r[L],r[w])),_=Ge(A)||1,x=[A[0]/_,A[1]/_,A[2]/_];return{v:[w,v,L],n:x,d:tt(x,r[w])}},g=tt(f,ge(r[h],r[n]))>0?[n,c,a]:[n,a,c];p.push(m(g[0],g[1],g[2])),p.push(m(g[0],h,g[1])),p.push(m(g[1],h,g[2])),p.push(m(g[2],h,g[0]));let b=new Set([n,a,c,h]),S=r.map((w,v)=>v).filter(w=>!b.has(w)),T=[n,a,c,h].reduce((w,v)=>[w[0]+r[v][0]/4,w[1]+r[v][1]/4,w[2]+r[v][2]/4],[0,0,0]);S.sort((w,v)=>Ge(ge(r[v],T))-Ge(ge(r[w],T)));for(let w of S){let v=p.filter(C=>tt(C.n,r[w])-C.d>s);if(!v.length)continue;let L=new Map;for(let C of p)for(let M=0;M<3;M++)L.set(`${C.v[M]},${C.v[(M+1)%3]}`,C);let A=new Set(v),_=[...v];for(;_.length;){let C=_.pop();for(let M=0;M<3;M++){let B=L.get(`${C.v[(M+1)%3]},${C.v[M]}`);B&&!A.has(B)&&tt(B.n,r[w])-B.d>-s&&(A.add(B),_.push(B))}}let x=[...A],E=new Set;for(let C of x)for(let M=0;M<3;M++)E.add(`${C.v[M]},${C.v[(M+1)%3]}`);let P=[];for(let C of x)for(let M=0;M<3;M++){let B=C.v[M],R=C.v[(M+1)%3];E.has(`${R},${B}`)||P.push([B,R])}for(let C of x)p.splice(p.indexOf(C),1);for(let[C,M]of P)p.push(m(C,M,w))}return La(r.flat(),p.flatMap(w=>w.v))}function La(o,e){let t=[];for(let B=0;B+2<o.length;B+=3)t.push([o[B],o[B+1],o[B+2]]);let i=0;for(let B of t)i=Math.max(i,Math.abs(B[0]),Math.abs(B[1]),Math.abs(B[2]));let r=Math.max(i,1e-9)*1e-5,s=[];for(let B=0;B+2<e.length;B+=3){let R=[e[B],e[B+1],e[B+2]],O=Kt(ge(t[R[1]],t[R[0]]),ge(t[R[2]],t[R[0]])),F=Ge(O);if(!(F>0))continue;let G=[O[0]/F,O[1]/F,O[2]/F];s.push({v:R,n:G,d:tt(G,t[R[0]])})}let n=new Map;s.forEach((B,R)=>{for(let O=0;O<3;O++)n.set(`${B.v[O]},${B.v[(O+1)%3]}`,R)});let a=new Array(s.length).fill(-1),l=[];s.forEach((B,R)=>{if(a[R]>=0)return;let O=[R];a[R]=l.length;for(let F=0;F<O.length;F++){let G=s[O[F]];for(let j=0;j<3;j++){let I=n.get(`${G.v[(j+1)%3]},${G.v[j]}`);if(I===void 0||a[I]>=0)continue;let U=s[I];tt(B.n,U.n)>1-1e-5&&U.v.every(V=>Math.abs(tt(B.n,t[V])-B.d)<=r)&&(a[I]=l.length,O.push(I))}}l.push(O)});let c=[];for(let B of l){let R=new Set;for(let U of B)for(let V=0;V<3;V++)R.add(`${s[U].v[V]},${s[U].v[(V+1)%3]}`);let O=new Map;for(let U of B)for(let V=0;V<3;V++){let N=s[U].v[V],Y=s[U].v[(V+1)%3];if(!R.has(`${Y},${N}`)){if(O.has(N))return null;O.set(N,Y)}}let F=[0,0,0];for(let U of B){let V=s[U],N=Kt(ge(t[V.v[1]],t[V.v[0]]),ge(t[V.v[2]],t[V.v[0]]));F[0]+=N[0],F[1]+=N[1],F[2]+=N[2]}let G=Ge(F)||1,j=O.keys().next().value,I=[j];for(let U=O.get(j);U!==j&&I.length<=O.size;U=O.get(U))I.push(U);if(I.length!==O.size)return null;c.push({n:[F[0]/G,F[1]/G,F[2]/G],verts:I})}let u=new Map,f=[];for(let B of c)for(let R of B.verts)u.has(R)||(u.set(R,f.length),f.push(t[R]));for(let B of c)B.verts=B.verts.map(R=>u.get(R));let h=new Set,p=0;for(let B of c)B.verts.forEach((R,O)=>{h.add(`${R},${B.verts[(O+1)%B.verts.length]}`),p++});if(h.size!==p||![...h].every(B=>{let[R,O]=B.split(",");return h.has(`${O},${R}`)})||f.length-h.size/2+c.length!==2)return null;let m=0,y=[0,0,0],g=[0,0,0,0,0,0];for(let B of c){let R=f[B.verts[0]];for(let O=1;O+1<B.verts.length;O++){let F=f[B.verts[O]],G=f[B.verts[O+1]],j=tt(R,Kt(F,G));m+=j/6;for(let U=0;U<3;U++)y[U]+=j/24*(R[U]+F[U]+G[U]);let I=(U,V)=>j/120*(R[U]*R[V]+F[U]*F[V]+G[U]*G[V]+(R[U]+F[U]+G[U])*(R[V]+F[V]+G[V]));g[0]+=I(0,0),g[1]+=I(1,1),g[2]+=I(2,2),g[3]+=I(0,1),g[4]+=I(0,2),g[5]+=I(1,2)}}if(!(m>0))return null;for(let B=0;B<3;B++)y[B]/=m;g[0]-=m*y[0]*y[0],g[1]-=m*y[1]*y[1],g[2]-=m*y[2]*y[2],g[3]-=m*y[0]*y[1],g[4]-=m*y[0]*y[2],g[5]-=m*y[1]*y[2];let b=g[0]+g[1]+g[2],S=[[b-g[0],-g[3],-g[4]],[-g[3],b-g[1],-g[5]],[-g[4],-g[5],b-g[2]]],{values:T,vectors:w}=Ca(S),v=w,L=B=>{let R=ge(B,y);return[v[0][0]*R[0]+v[1][0]*R[1]+v[2][0]*R[2],v[0][1]*R[0]+v[1][1]*R[1]+v[2][1]*R[2],v[0][2]*R[0]+v[1][2]*R[1]+v[2][2]*R[2]]},A=f.map(L),_=new Float32Array(A.flat()),x=c.map(B=>{let R=B.n,O=[v[0][0]*R[0]+v[1][0]*R[1]+v[2][0]*R[2],v[0][1]*R[0]+v[1][1]*R[1]+v[2][1]*R[2],v[0][2]*R[0]+v[1][2]*R[1]+v[2][2]*R[2]],F=-1/0;for(let G of B.verts)F=Math.max(F,tt(O,A[G]));return{normal:O,d:F,verts:B.verts}}),E=new Map;x.forEach((B,R)=>B.verts.forEach((O,F)=>E.set(`${O},${B.verts[(F+1)%B.verts.length]}`,R)));let P=[];x.forEach((B,R)=>B.verts.forEach((O,F)=>{let G=B.verts[(F+1)%B.verts.length],j=E.get(`${G},${O}`);O<G&&j!==void 0&&P.push([O,G,R,j])}));let C=[0,0,0],M=0;for(let B of A){for(let R=0;R<3;R++)C[R]=Math.max(C[R],2*Math.abs(B[R]));M=Math.max(M,Ge(B))}return{vertices:_,faces:x,edges:P,volume:m,moments:[T[0],T[1],T[2]],size:C,radius:M,center:y,rotation:ka(v)}}function Ca(o){let e=o.map(a=>[...a]),t=[[1,0,0],[0,1,0],[0,0,1]];for(let a=0;a<50&&!(e[0][1]**2+e[0][2]**2+e[1][2]**2<1e-30*(e[0][0]**2+e[1][1]**2+e[2][2]**2+1e-300));a++)for(let c=0;c<3;c++)for(let u=c+1;u<3;u++){if(Math.abs(e[c][u])<1e-300)continue;let f=(e[u][u]-e[c][c])/(2*e[c][u]),h=Math.sign(f||1)/(Math.abs(f)+Math.sqrt(f*f+1)),p=1/Math.sqrt(h*h+1),m=h*p;for(let y=0;y<3;y++){let g=e[y][c],b=e[y][u];e[y][c]=p*g-m*b,e[y][u]=m*g+p*b}for(let y=0;y<3;y++){let g=e[c][y],b=e[u][y];e[c][y]=p*g-m*b,e[u][y]=m*g+p*b}for(let y=0;y<3;y++){let g=t[y][c],b=t[y][u];t[y][c]=p*g-m*b,t[y][u]=m*g+p*b}}let i=[t[0][0],t[1][0],t[2][0]],r=[t[0][1],t[1][1],t[2][1]],s=Kt(i,r),n=[[i[0],r[0],s[0]],[i[1],r[1],s[1]],[i[2],r[2],s[2]]];return{values:[e[0][0],e[1][1],e[2][2]],vectors:n}}function ka(o){let e=o[0][0]+o[1][1]+o[2][2],t,i,r,s;if(e>0){let a=.5/Math.sqrt(e+1);s=.25/a,t=(o[2][1]-o[1][2])*a,i=(o[0][2]-o[2][0])*a,r=(o[1][0]-o[0][1])*a}else if(o[0][0]>o[1][1]&&o[0][0]>o[2][2]){let a=2*Math.sqrt(1+o[0][0]-o[1][1]-o[2][2]);s=(o[2][1]-o[1][2])/a,t=.25*a,i=(o[0][1]+o[1][0])/a,r=(o[0][2]+o[2][0])/a}else if(o[1][1]>o[2][2]){let a=2*Math.sqrt(1+o[1][1]-o[0][0]-o[2][2]);s=(o[0][2]-o[2][0])/a,t=(o[0][1]+o[1][0])/a,i=.25*a,r=(o[1][2]+o[2][1])/a}else{let a=2*Math.sqrt(1+o[2][2]-o[0][0]-o[1][1]);s=(o[1][0]-o[0][1])/a,t=(o[0][2]+o[2][0])/a,i=(o[1][2]+o[2][1])/a,r=.25*a}let n=Math.hypot(t,i,r,s);return[t/n,i/n,r/n,s/n]}var Cn=new WeakSet,_i=o=>Cn.has(o),Ra=new WeakSet;var kn=o=>Ra.has(o);function ys(o,e,t,i,r,s=[0,0,0]){let n=new bt(o,[2*e,2*e,2*e],t,i,r,s);n.mass=t>0?4/3*Math.PI*e*e*e*t:0;let a=.4*n.mass*e*e;return n.moment.set([a,a,a]),n.radius=e,Cn.add(n),n}var En=new WeakMap,Rn=o=>En.get(o);function bs(o,e,t,i,r,s=[0,0,0,1],n=[0,0,0]){if(e.vertices.length/3>32||e.faces.length>255||e.edges.length>255)throw new Error(`hull: ${e.vertices.length/3} vertices, ${e.faces.length} faces, ${e.edges.length} edges (at most ${32} vertices, 255 faces and edges)`);let a=new bt(o,e.size,t,i,r,n);return a.positionAng.set([s[0],s[1],s[2],s[3]]),a.mass=t>0?e.volume*t:0,a.moment.set(e.moments.map(l=>l*Math.max(t,0))),a.radius=e.radius,En.set(a,e),a}var zn=`
${ki}
${Io}

// Per-dispatch constants, selected with a dynamic uniform offset
struct PassConstants {
  color: u32,   // colour solved by this primal dispatch
  alpha: f32,   // stabilization for this iteration
  pad0: u32,
  pad1: u32,
}

@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<storage, read_write> bodies: array<Body>;
@group(0) @binding(2) var<storage, read_write> joints: array<Joint>;
@group(0) @binding(3) var<storage, read> info: array<vec4i>;  // type, bodyA (-1 = world), bodyB
@group(0) @binding(4) var<storage, read_write> contacts: array<Contact>;
@group(0) @binding(8) var<storage, read> manifolds: array<Manifold>;
@group(0) @binding(5) var<storage, read> adj: array<u32>;
@group(0) @binding(6) var<storage, read> color: array<u32>;
@group(0) @binding(7) var<storage, read> counters: array<u32>;
@group(1) @binding(0) var<uniform> pc: PassConstants;

fn manifoldCount() -> u32 {
  return min(counters[C_MANIFOLDS], params.manifoldCapacity);
}

/** outer(u, v): row i, column j = u[i] v[j] (WGSL matrices are column-major). */
fn outer(u: vec3f, v: vec3f) -> mat3x3f {
  return mat3x3f(u * v.x, u * v.y, u * v.z);
}

/**
 * One body's Newton system [lin cross\u1D40; cross ang]\xB7dx = rhs. cross holds row = angular
 * index, column = linear index.
 */
struct Acc {
  lin: mat3x3f,
  ang: mat3x3f,
  cross: mat3x3f,
  rLin: vec3f,
  rAng: vec3f,
}

/** Fold one constraint row in: Jacobian (l, a) w.r.t. the body, stiffness k and force f. */
fn addRow(acc: ptr<function, Acc>, l: vec3f, a: vec3f, k: f32, f: f32) {
  (*acc).lin += outer(l, l) * k;
  (*acc).ang += outer(a, a) * k;
  (*acc).cross += outer(a, l) * k;
  (*acc).rLin += l * f;
  (*acc).rAng += a * f;
}

// --- Joints and springs -----------------------------------------------------------------------

fn anchorA(k: Joint, a: i32) -> vec3f {
  if (a < 0) { return k.rA.xyz; }
  return qrotate(bodies[a].rot, k.rA.xyz) + bodies[a].pos.xyz;
}

fn rotA(a: i32) -> vec4f {
  if (a < 0) { return vec4f(0.0, 0.0, 0.0, 1.0); }
  return bodies[a].rot;
}

fn jointLinC(k: Joint, a: i32, b: i32) -> vec3f {
  return anchorA(k, a) - (qrotate(bodies[b].rot, k.rB.xyz) + bodies[b].pos.xyz);
}

/**
 * The angle lock's error: the turn from rotB to rotA\xB7rest (the demo's qsub, 2\xB7vec(q\xB7rotB\u207B\xB9)), in
 * length units by the torque arm. The identity rest gives the demo's qsub(rotA, rotB). q and -q
 * are one rotation, so the quaternion between them is taken in the hemisphere with w >= 0: the
 * short way round, and always restoring (rest, or the two bodies' quaternions, may carry either sign).
 */
fn jointAngC(k: Joint, a: i32, b: i32) -> vec3f {
  let qb = bodies[b].rot;
  var d = qmul(qmul(rotA(a), k.rest), qconj(qb) / dot(qb, qb));
  d = select(d, -d, d.w < 0.0);
  return d.xyz * 2.0 * k.lamAng.w;
}

/** Stabilized linear / angular constraints (Eq. 18 on hard rows). */
fn jointLinRows(k: Joint, a: i32, b: i32, alpha: f32) -> vec3f {
  return jointLinC(k, a, b) - select(vec3f(0.0), k.c0Lin.xyz * alpha, k.penLin.w >= HARD);
}

fn jointAngRows(k: Joint, a: i32, b: i32, alpha: f32) -> vec3f {
  return jointAngC(k, a, b) - select(vec3f(0.0), k.c0Ang.xyz * alpha, k.penAng.w >= HARD);
}

fn addJoint(acc: ptr<function, Acc>, j: u32, alpha: f32, i: u32) {
  let t = info[j].x;
  let a = info[j].y;
  let b = info[j].z;
  let k = joints[j];
  let isA = i32(i) == a;
  let sg = select(-1.0, 1.0, isA);

  if (t == T_SPRING) {
    let rAW = qrotate(bodies[a].rot, k.rA.xyz);
    let rBW = qrotate(bodies[b].rot, k.rB.xyz);
    let d = (rAW + bodies[a].pos.xyz) - (rBW + bodies[b].pos.xyz);
    let len = length(d);
    if (len <= 1.0e-6) { return; }
    let n = d / len;
    let stiffness = k.penLin.w;
    let r = select(rBW, rAW, isA);
    addRow(acc, n * sg, cross(r, n) * sg, stiffness, stiffness * (len - k.rA.w));
    return;
  }

  // Ball-socket rows
  if (dot(k.penLin.xyz, k.penLin.xyz) > 0.0) {
    let F = k.penLin.xyz * jointLinRows(k, a, b, alpha) + k.lamLin.xyz;
    // Jacobian: sg\xB7I (linear) and skew(-rA) for A, skew(rB) for B (angular); rows below
    var r: vec3f;
    if (isA) { r = qrotate(bodies[a].rot, k.rA.xyz); }
    else { r = -qrotate(bodies[b].rot, k.rB.xyz); }
    // Row m of skew(-r): (-r) \xD7 e_m... written out: skew(v) rows (0,-vz,vy), (vz,0,-vx), (-vy,vx,0)
    let v = -r;
    addRow(acc, vec3f(sg, 0.0, 0.0), vec3f(0.0, -v.z, v.y), k.penLin.x, F.x);
    addRow(acc, vec3f(0.0, sg, 0.0), vec3f(v.z, 0.0, -v.x), k.penLin.y, F.y);
    addRow(acc, vec3f(0.0, 0.0, sg), vec3f(-v.y, v.x, 0.0), k.penLin.z, F.z);
    // Diagonally lumped geometric stiffness (Sec. 3.5): column norms of -(r\xB7F) I + r F\u1D40
    let rf = dot(r, F);
    let g = vec3f(
      length(r * F.x - vec3f(rf, 0.0, 0.0)),
      length(r * F.y - vec3f(0.0, rf, 0.0)),
      length(r * F.z - vec3f(0.0, 0.0, rf)));
    (*acc).ang += mat3x3f(vec3f(g.x, 0.0, 0.0), vec3f(0.0, g.y, 0.0), vec3f(0.0, 0.0, g.z));
  }

  // Angle-lock rows: Jacobian sg\xB7torqueArm\xB7I on the angular part
  if (dot(k.penAng.xyz, k.penAng.xyz) > 0.0) {
    let F = k.penAng.xyz * jointAngRows(k, a, b, alpha) + k.lamAng.xyz;
    let s = sg * k.lamAng.w;
    addRow(acc, vec3f(0.0), vec3f(s, 0.0, 0.0), k.penAng.x, F.x);
    addRow(acc, vec3f(0.0), vec3f(0.0, s, 0.0), k.penAng.y, F.y);
    addRow(acc, vec3f(0.0), vec3f(0.0, 0.0, s), k.penAng.z, F.z);
  }
}

// --- Contacts ---------------------------------------------------------------------------------

/** What a contact needs of one body, loaded once per pair: rotation and displacement since x-. */
struct PairBody {
  index: u32,
  rot: vec4f,
  dLin: vec3f,
  dAng: vec3f,
}

fn pairBody(i: u32) -> PairBody {
  let rot = bodies[i].rot;
  return PairBody(i, rot, bodies[i].pos.xyz - bodies[i].initialPos.xyz, qsub(rot, bodies[i].initialRot));
}

/**
 * One contact point evaluated at the current poses: C, the force and the lever arms (callers
 * rebuild their own angular Jacobian rows from these; keeping all six rows live cost
 * registers, and the primal ran 60% slower on mixed piles).
 */
struct ContactEval {
  rAW: vec3f,
  rBW: vec3f,
  C: vec3f,
  F: vec3f,        // cone-clamped force
  frictionScale: f32,
  bounds: f32,
}

fn evalContact(k: Contact, basis: mat3x3f, friction: f32, A: PairBody, B: PairBody, alpha: f32) -> ContactEval {
  // Lever arms at the current rotation, as the reference does for boxes. Sphere contacts use
  // the step-start rotation instead (the Taylor point x-): a rolling sphere turns ~0.1 rad per
  // step, and a lever arm rotated with it puts a false separation into the normal row, so the
  // sphere sank through the ground while gaining energy.
  var rotA = A.rot;
  var rotB = B.rot;
  if ((k.key & ~STICK_BIT) == SPHERE_FEATURE || (k.key & SDF_ROLLING_BIT) != 0u) {
    rotA = bodies[A.index].initialRot;
    rotB = bodies[B.index].initialRot;
  }
  var e: ContactEval;
  e.rAW = qrotate(rotA, k.rA);
  e.rBW = qrotate(rotB, k.rB);

  // Taylor series approximation of C(x) about x- (Sec. 4), one row per basis vector l, with
  // angular Jacobians rA \xD7 l and rB \xD7 (-l)
  let n = basis[0];
  let t1 = basis[1];
  let t2 = basis[2];
  let keep = 1.0 - alpha;
  e.C = vec3f(
    k.c0x * keep + dot(n, A.dLin) - dot(n, B.dLin) + dot(cross(e.rAW, n), A.dAng) + dot(cross(e.rBW, -n), B.dAng),
    k.c0y * keep + dot(t1, A.dLin) - dot(t1, B.dLin) + dot(cross(e.rAW, t1), A.dAng) + dot(cross(e.rBW, -t1), B.dAng),
    k.c0z * keep + dot(t2, A.dLin) - dot(t2, B.dLin) + dot(cross(e.rAW, t2), A.dAng) + dot(cross(e.rBW, -t2), B.dAng));
  var F = k.pen * e.C + k.lam;
  // Normal pushes only; friction is clamped to the cone
  F.x = min(F.x, 0.0);
  e.bounds = abs(F.x) * friction;
  e.frictionScale = length(F.yz);
  if (e.frictionScale > e.bounds && e.frictionScale > 0.0) {
    F = vec3f(F.x, F.yz * (e.bounds / e.frictionScale));
  }
  e.F = F;
  return e;
}

// --- Warm start -------------------------------------------------------------------------------

@compute @workgroup_size(64)
fn warmStartJoints(@builtin(global_invocation_id) gid: vec3u) {
  let j = gid.x;
  if (j >= params.jointCount || info[j].x != T_JOINT) { return; }
  let k = joints[j];
  let a = info[j].y;
  let b = info[j].z;
  // Only the fields that change are stored back (not the anchors or the rests: a joint record is
  // 160 bytes, and a joint-heavy scene runs this over every one)
  joints[j].c0Lin = vec4f(jointLinC(k, a, b), 0.0);
  joints[j].c0Ang = vec4f(jointAngC(k, a, b), k.c0Ang.w);
  let decay = params.alpha * params.gamma;
  joints[j].lamLin = vec4f(k.lamLin.xyz * decay, k.lamLin.w);
  joints[j].lamAng = vec4f(k.lamAng.xyz * decay, k.lamAng.w);
  // Penalties decay, stay within bounds, and never exceed the material stiffness
  joints[j].penLin = vec4f(min(clamp(k.penLin.xyz * params.gamma, vec3f(PENALTY_MIN), vec3f(PENALTY_MAX)), vec3f(k.penLin.w)), k.penLin.w);
  joints[j].penAng = vec4f(min(clamp(k.penAng.xyz * params.gamma, vec3f(PENALTY_MIN), vec3f(PENALTY_MAX)), vec3f(k.penAng.w)), k.penAng.w);
}

/**
 * The wind on a sail (a thin plate): pressure drag \xBD\u03C1C_d A (n\xB7u)|n\xB7u| along its normal n, u
 * the wind relative to the plate, plus skin friction along the plate (6% of that
 * coefficient), which streams a flag out downwind. The wind gusts in time and across space,
 * sideways too (a few travelling sines), so a flag lying along it still catches it and
 * ripples. The pressure is linearised implicitly in the plate's normal speed (divided by
 * 1 + dt \u2202a/\u2202v): a light plate in real air is stiff, and explicit drag would blow up.
 */
fn windAccel(i: u32, x: vec3f, rot: vec4f, v: vec3f) -> vec3f {
  let t = f32(params.step) * params.dt;
  let w = params.wind.xyz;
  let speed = length(w);
  // Gusts travel downwind: phases in the wind's frame (a downwind, c across)
  let d = select(vec3f(1.0, 0.0, 0.0), w / speed, speed > 1e-6);
  let side = vec3f(-d.y, d.x, 0.0);
  let a = dot(x, d);
  let c = dot(x, side);
  let along = 0.5 * sin(1.1 * t - 0.35 * a + 0.2 * c) + 0.3 * sin(2.9 * t - 0.8 * a + 0.6 * x.z)
    + 0.2 * sin(6.1 * t - 1.7 * a + 1.3 * x.z + 0.9 * c);
  let across = 0.6 * sin(1.7 * t - 0.6 * a + 0.4 * x.z) + 0.4 * sin(4.3 * t - 1.3 * a - 0.7 * x.z);
  let lift = sin(2.3 * t - 0.9 * a + 1.1 * c);
  let g = params.gust.x;
  let u = w * (1.0 + g * along) + (side * (0.25 * across) + vec3f(0.0, 0.0, 0.1 * lift)) * (g * speed) - v;
  let n = qrotate(rot, vec3f(0.0, 0.0, 1.0));
  let size = bodies[i].size;
  let k = params.wind.w * size.x * size.y / size.w; // \xBD\u03C1C_d A / m
  let un = dot(u, n);
  let ut = u - n * un;
  return n * (k * un * abs(un) / (1.0 + 2.0 * params.dt * k * abs(un))) + ut * (0.06 * k * length(ut));
}

@compute @workgroup_size(64)
fn warmStartBodies(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= params.bodyCount) { return; }
  // Field-wise loads and stores: only the poses change (whole-record copies moved 320 bytes)
  let pos = bodies[i].pos;
  let rot = bodies[i].rot;
  let vel = bodies[i].vel;
  let angVel = bodies[i].angVel.xyz;
  let dt = params.dt;
  let g = params.gravity;
  let dynamic = bodies[i].size.w > 0.0;

  // Inertial target (Eq. 2), with the wind's push on sails as a second external force
  var inertialPos = pos.xyz + vel.xyz * dt;
  if (dynamic) { inertialPos += params.up.xyz * (g * (dt * dt)); }
  if (dynamic && bodies[i].angVel.w == SHAPE_SAIL) { inertialPos += windAccel(i, pos.xyz, rot, vel.xyz) * (dt * dt); }
  bodies[i].inertialPos = vec4f(inertialPos, bodies[i].inertialPos.w);
  bodies[i].inertialRot = qadd(rot, angVel * dt);

  // Adaptive warm start (original VBD paper), along up; vel.w holds last step's velocity along up. With
  // FLAG_START_AT_REST a body slower than REST_SPEED starts from x- instead: at few
  // iterations a resting stack never corrects the extrapolated guess, which pumps tall walls
  // until they buckle (docs/FINDINGS.md, Stage 8m)
  var w = 0.0;
  if (abs(g) > 0.0) { w = clamp((dot(vel.xyz, params.up.xyz) - vel.w) / dt * sign(g) / abs(g), 0.0, 1.0); }
  let slow = length(vel.xyz) + length(angVel) * bodies[i].moment.w < REST_SPEED;
  let atRest = (params.flags & FLAG_START_AT_REST) != 0u && slow;

  bodies[i].initialPos = pos;
  bodies[i].initialRot = rot;
  if (dynamic && !atRest) {
    bodies[i].pos = vec4f(pos.xyz + vel.xyz * dt + params.up.xyz * (g * (w * dt * dt)), pos.w);
    bodies[i].rot = qadd(rot, angVel * dt);
  }
  // A fixed body with a velocity is kinematic: it moves by it over the step, from where it
  // started (initialPos), so what it touches sees it slide and is pushed and carried along
  if (!dynamic && (any(vel.xyz != vec3f(0.0)) || any(angVel != vec3f(0.0)))) {
    bodies[i].pos = vec4f(pos.xyz + vel.xyz * dt, pos.w);
    bodies[i].rot = qadd(rot, angVel * dt);
  }
}

// --- Primal: one colour -----------------------------------------------------------------------

/** A partial system per body slot handed between lanes (primal). */
var<workgroup> partials: array<Acc, 32>;

/**
 * One colour's bodies, lanesFor(colour size) threads per body: each lane accumulates every
 * lanes-th adjacency entry, the partial systems are summed in workgroup memory (halving the
 * lanes each round), and lane 0 solves. Bodies of one colour share no constraint, so writing
 * poses in place never races with a neighbour's read for a proper colouring. A clashing
 * colour keeps the same buckets and lanes but runs its workgroup chunks in a defined order.
 */
var<workgroup> serialColor: u32;
@compute @workgroup_size(64)
fn primal(@builtin(local_invocation_id) lid: vec3u, @builtin(workgroup_id) wid: vec3u) {
  if (lid.x == 0u) { serialColor = select(0u, 1u, clashingColor(pc.color)); }
  let serial = workgroupUniformLoad(&serialColor);
  if (serial != 0u) { primalChunks(pc.color, lid.x); }
  else { primalColor(pc.color, lid.x, wid.x, 0u); }
}

fn clashingColor(c: u32) -> bool {
  return (counters[C_CLASHING_COLORS + (c >> 5u)] & (1u << (c & 31u))) != 0u;
}

var<workgroup> serialThreads: u32;
fn primalChunks(c: u32, local: u32) {
  if (local == 0u) {
    let count = color[params.colorStartOffset + c + 1u] - color[params.colorStartOffset + c];
    serialThreads = count * lanesFor(count);
  }
  let threads = workgroupUniformLoad(&serialThreads);
  for (var chunk = 0u; chunk < groupsFor(threads); chunk++) {
    primalColor(c, local, chunk, 1u);
    // Every pose write in this chunk is visible before the next chunk reads neighbours.
    storageBarrier();
  }
}

// All work stays in one workgroup, including buckets larger than one chunk. Colours
// remain ordered; independent bodies within a colour can be solved chunk by chunk.
var<workgroup> sparseThreads: u32;
@compute @workgroup_size(64)
fn primalSparse(@builtin(local_invocation_id) lid: vec3u) {
  for (var c = SPARSE_COLOR_START; c < params.colorCap; c++) {
    if (lid.x == 0u) {
      let count = color[params.colorStartOffset + c + 1u] - color[params.colorStartOffset + c];
      sparseThreads = count * lanesFor(count);
    }
    let threads = workgroupUniformLoad(&sparseThreads);
    if (lid.x == 0u) { serialColor = select(0u, 1u, clashingColor(c)); }
    let serial = workgroupUniformLoad(&serialColor);
    for (var chunk = 0u; chunk < groupsFor(threads); chunk++) {
      primalColor(c, lid.x, chunk, serial);
      if (serial != 0u) { storageBarrier(); }
    }
    storageBarrier();
  }
}

fn primalColor(c: u32, local: u32, group: u32, serial: u32) {
  let start = color[params.colorStartOffset + c];
  let count = color[params.colorStartOffset + c + 1u] - start;
  let lanes = lanesFor(count);
  let slot = local / lanes;
  let lane = local % lanes;
  let k = group * (64u / lanes) + slot;
  let live = k < count;
  var i = 0u;
  var acc: Acc;
  if (live) {
    i = color[params.colorBodiesOffset + start + k];
    acc = accumulate(i, lane, lanes);
  }
  // Lanes s..2s-1 hand their sums to lanes 0..s-1 (constant bounds keep the barriers uniform)
  for (var s = 4u; s > 0u; s >>= 1u) {
    let merging = s < lanes;
    if (merging && lane >= s && lane < 2u * s) { partials[slot * s + lane - s] = acc; }
    workgroupBarrier();
    if (merging && lane < s) {
      let other = partials[slot * s + lane];
      acc.lin += other.lin;
      acc.ang += other.ang;
      acc.cross += other.cross;
      acc.rLin += other.rLin;
      acc.rAng += other.rAng;
    }
    workgroupBarrier();
  }
  // Workgroup-memory reduction barriers do not order the storage reads against pose writes.
  if (serial != 0u) { storageBarrier(); }
  if (live && lane == 0u) { finishBody(i, acc); }
}

/**
 * Body i's Newton system from adjacency entries lane, lane + lanes, ... (lane 0 also adds the
 * inertia terms); lanes > 1 split a body's constraints across threads.
 */
fn accumulate(i: u32, lane: u32, lanes: u32) -> Acc {
  let pos = bodies[i].pos;
  let rot = bodies[i].rot;
  let dt2 = params.dt * params.dt;
  let m = bodies[i].size.w / dt2;
  let I = bodies[i].moment.xyz / dt2;
  var acc: Acc;
  if (lane == 0u) {
    acc.lin = mat3x3f(vec3f(m, 0.0, 0.0), vec3f(0.0, m, 0.0), vec3f(0.0, 0.0, m));
    acc.ang = mat3x3f(vec3f(I.x, 0.0, 0.0), vec3f(0.0, I.y, 0.0), vec3f(0.0, 0.0, I.z));
    acc.rLin = m * (pos.xyz - bodies[i].inertialPos.xyz);
    acc.rAng = I * qsub(rot, bodies[i].inertialRot);
  }

  // One flat loop over joints and contact points: each iteration handles one point, loading
  // its pair when the previous pair runs out. Only what the point needs stays live across
  // iterations (partner and own rotation/displacement, the normal): live registers limit
  // how many threads hide memory latency, and mixed piles run in small, latency-bound
  // per-colour dispatches.
  var e = adj[i] + lane;
  let end = adj[i + 1u];
  var c = 0u;
  var cEnd = 0u;
  var A: PairBody;
  var B: PairBody;
  var normal = vec3f(0.0);
  var friction = 0.0;
  var isA = false;
  loop {
    if (c == cEnd) {
      if (e >= end) { break; }
      let id = adj[params.adjListOffset + e];
      e += lanes;
      if (id < params.jointCount) {
        addJoint(&acc, id, pc.alpha, i);
        continue;
      }
      let mf = manifolds[id - params.jointCount];
      isA = i == mf.ids.x;
      A = pairBody(mf.ids.x);
      B = pairBody(mf.ids.y);
      normal = mf.geo.xyz;
      friction = mf.geo.w;
      c = mf.ids.z;
      cEnd = mf.ids.z + pairCount(mf);
      if (c == cEnd) { continue; }
    }
    let k = contacts[c];
    c++;
    let basis = orthonormal(normal);
    let ev = evalContact(k, basis, friction, A, B, pc.alpha);
    // This body's rows: linear \xB1l, angular r \xD7 (\xB1l)
    let sg = select(-1.0, 1.0, isA);
    let r = select(ev.rBW, ev.rAW, isA);
    let l0 = basis[0] * sg;
    let l1 = basis[1] * sg;
    let l2 = basis[2] * sg;
    addRow(&acc, l0, cross(r, l0), k.pen.x, ev.F.x);
    addRow(&acc, l1, cross(r, l1), k.pen.y, ev.F.y);
    addRow(&acc, l2, cross(r, l2), k.pen.z, ev.F.z);
  }
  return acc;
}

/** Solve body i's 6x6 system and apply the update (Eq. 4). */
fn finishBody(i: u32, acc: Acc) {
  let pos = bodies[i].pos;
  let rot = bodies[i].rot;
  // LDL\u1D40 solve of the 6x6 SPD system (maths.h solve), lower triangle only. Each pivot is floored
  // at 1e-5 of its diagonal: in f32 a direction held only by a light body's inertia, under
  // contacts near PENALTY_MAX (a sliver on its edge under a slab), cancels to noise and can come
  // out negative, and the step then climbs until the body is Inf, then NaN. The floor stiffens
  // just that direction, and only when it is that ill-conditioned (pivot.gpu.test.ts).
  let A11 = acc.lin[0][0];
  let A21 = acc.lin[0][1]; let A22 = acc.lin[1][1];
  let A31 = acc.lin[0][2]; let A32 = acc.lin[1][2]; let A33 = acc.lin[2][2];
  let A41 = acc.cross[0][0]; let A42 = acc.cross[1][0]; let A43 = acc.cross[2][0]; let A44 = acc.ang[0][0];
  let A51 = acc.cross[0][1]; let A52 = acc.cross[1][1]; let A53 = acc.cross[2][1]; let A54 = acc.ang[0][1]; let A55 = acc.ang[1][1];
  let A61 = acc.cross[0][2]; let A62 = acc.cross[1][2]; let A63 = acc.cross[2][2]; let A64 = acc.ang[0][2]; let A65 = acc.ang[1][2]; let A66 = acc.ang[2][2];

  let D1 = A11;
  let L21 = A21 / D1;
  let L31 = A31 / D1;
  let L41 = A41 / D1;
  let L51 = A51 / D1;
  let L61 = A61 / D1;
  let D2 = max(A22 - L21 * L21 * D1, A22 * PIVOT_FLOOR);
  let L32 = (A32 - L21 * L31 * D1) / D2;
  let L42 = (A42 - L21 * L41 * D1) / D2;
  let L52 = (A52 - L21 * L51 * D1) / D2;
  let L62 = (A62 - L21 * L61 * D1) / D2;
  let D3 = max(A33 - (L31 * L31 * D1 + L32 * L32 * D2), A33 * PIVOT_FLOOR);
  let L43 = (A43 - L31 * L41 * D1 - L32 * L42 * D2) / D3;
  let L53 = (A53 - L31 * L51 * D1 - L32 * L52 * D2) / D3;
  let L63 = (A63 - L31 * L61 * D1 - L32 * L62 * D2) / D3;
  let D4 = max(A44 - (L41 * L41 * D1 + L42 * L42 * D2 + L43 * L43 * D3), A44 * PIVOT_FLOOR);
  let L54 = (A54 - L41 * L51 * D1 - L42 * L52 * D2 - L43 * L53 * D3) / D4;
  let L64 = (A64 - L41 * L61 * D1 - L42 * L62 * D2 - L43 * L63 * D3) / D4;
  let D5 = max(A55 - (L51 * L51 * D1 + L52 * L52 * D2 + L53 * L53 * D3 + L54 * L54 * D4), A55 * PIVOT_FLOOR);
  let L65 = (A65 - L51 * L61 * D1 - L52 * L62 * D2 - L53 * L63 * D3 - L54 * L64 * D4) / D5;
  let D6 = max(A66 - (L61 * L61 * D1 + L62 * L62 * D2 + L63 * L63 * D3 + L64 * L64 * D4 + L65 * L65 * D5), A66 * PIVOT_FLOOR);

  let y1 = acc.rLin.x;
  let y2 = acc.rLin.y - L21 * y1;
  let y3 = acc.rLin.z - L31 * y1 - L32 * y2;
  let y4 = acc.rAng.x - L41 * y1 - L42 * y2 - L43 * y3;
  let y5 = acc.rAng.y - L51 * y1 - L52 * y2 - L53 * y3 - L54 * y4;
  let y6 = acc.rAng.z - L61 * y1 - L62 * y2 - L63 * y3 - L64 * y4 - L65 * y5;

  let w3 = y6 / D6;
  let w2 = y5 / D5 - L65 * w3;
  let w1 = y4 / D4 - L54 * w2 - L64 * w3;
  let v3 = y3 / D3 - L43 * w1 - L53 * w2 - L63 * w3;
  let v2 = y2 / D2 - L32 * v3 - L42 * w1 - L52 * w2 - L62 * w3;
  let v1 = y1 / D1 - L21 * v2 - L31 * v3 - L41 * w1 - L51 * w2 - L61 * w3;

  // dx = -A\u207B\xB9 rhs (Eq. 4)
  bodies[i].pos = vec4f(pos.xyz - vec3f(v1, v2, v3), pos.w);
  bodies[i].rot = qadd(rot, -vec3f(w1, w2, w3));
}

// --- Dual -------------------------------------------------------------------------------------

fn dualJoint(j: u32) {
  let t = info[j].x;
  if (t != T_JOINT) { return; }
  let a = info[j].y;
  let b = info[j].z;
  let k = joints[j];
  let alpha = pc.alpha;
  var penLin = k.penLin;
  var penAng = k.penAng;
  var lamLin = k.lamLin;
  var lamAng = k.lamAng;
  if (dot(penLin.xyz, penLin.xyz) > 0.0) {
    let C = jointLinRows(k, a, b, alpha);
    if (penLin.w >= HARD) { lamLin = vec4f(penLin.xyz * C + lamLin.xyz, lamLin.w); }
    penLin = vec4f(min(penLin.xyz + abs(C) * params.betaLin, vec3f(min(penLin.w, PENALTY_MAX))), penLin.w);
  }
  let frac = lamLin.w;
  let limit = abs(frac);
  var yielded = false;
  if (dot(penAng.xyz, penAng.xyz) > 0.0) {
    let C = jointAngRows(k, a, b, alpha);
    if (penAng.w >= HARD) {
      lamAng = vec4f(penAng.xyz * C + lamAng.xyz, lamAng.w);
      // Yield (a plastic joint, see layout.ts J_YIELD): the force asked of a rigid angle lock
      // is past yield but short of fracture, so the bend becomes the new rest (the error and
      // the step's reference error with it: else stabilization, Eq. 18, would pull 99% of the
      // bend back) and the force carried is cut back to yield. Perfectly plastic: the joint
      // holds the bend with nothing more than yield, and lets the rest go on bending.
      let yieldForce = k.c0Ang.w;
      if (yieldForce < BIG) {
        let force = length(lamAng.xyz);
        if (force > yieldForce && !(limit < BIG && force > limit)) {
          lamAng = vec4f(lamAng.xyz * (yieldForce / force), lamAng.w);
          yielded = true;
        }
      }
    }
    // A yielding row is at its bound, as a clamped force: its penalty is not ramped
    if (!yielded) {
      penAng = vec4f(min(penAng.xyz + abs(C) * params.betaAng, vec3f(min(penAng.w, PENALTY_MAX))), penAng.w);
    }
  }
  // A joint that gave moves its rest to where the bodies are. If it has then bent past its limit
  // (layout.ts J_BREAK_BEND: the turn from the rest it started with to this one) it breaks, which
  // is how a sustained overload tears a plastic joint: yield cuts its force back before the
  // fracture test below sees more than a sudden jump
  var rest = k.rest;
  var bentOff = false;
  if (yielded) {
    rest = normalize(qmul(qconj(rotA(a)), bodies[b].rot));
    if (k.rB.w < BIG) {
      let d = qmul(qconj(k.restStart), rest);
      bentOff = 2.0 * atan2(length(d.xyz), abs(d.w)) > k.rB.w;
    }
  }
  // Fracture: the joint stops acting for good (the CPU deletes it). A negative threshold (not in
  // the paper: GpuSolver3D.appendJoints) breaks on the linear force too, at the same limit
  let linear = frac < 0.0 && dot(lamLin.xyz, lamLin.xyz) > limit * limit;
  if ((limit < BIG && (dot(lamAng.xyz, lamAng.xyz) > limit * limit || linear)) || bentOff) {
    penLin = vec4f(0.0);
    penAng = vec4f(0.0);
    lamLin = vec4f(0.0, 0.0, 0.0, frac);
    lamAng = vec4f(0.0, 0.0, 0.0, lamAng.w);
  }
  joints[j].penLin = penLin;
  joints[j].penAng = penAng;
  joints[j].lamLin = lamLin;
  joints[j].lamAng = lamAng;
  if (yielded) {
    joints[j].rest = rest;
    joints[j].c0Ang = vec4f(0.0, 0.0, 0.0, k.c0Ang.w);
  }
}

fn dualManifold(m: u32) {
  let mf = manifolds[m];
  let A = pairBody(mf.ids.x);
  let B = pairBody(mf.ids.y);
  let basis = orthonormal(mf.geo.xyz);
  let end = mf.ids.z + pairCount(mf);
  for (var c = mf.ids.z; c < end; c++) {
    let k = contacts[c];
    let e = evalContact(k, basis, mf.geo.w, A, B, pc.alpha);
    // Write back only what changes (lambda, penalty, stick): the dual is bandwidth-bound
    contacts[c].lam = e.F;
    // Ramp the penalty where the force is within its bounds (Eq. 16)
    var pen = k.pen;
    if (e.F.x < 0.0) { pen.x = min(pen.x + params.betaLin * abs(e.C.x), PENALTY_MAX); }
    if (e.frictionScale <= e.bounds) {
      pen.y = min(pen.y + params.betaLin * abs(e.C.y), PENALTY_MAX);
      pen.z = min(pen.z + params.betaLin * abs(e.C.z), PENALTY_MAX);
      let stick = length(e.C.yz) < STICK_THRESH;
      contacts[c].key = (k.key & ~STICK_BIT) | select(0u, STICK_BIT, stick);
    }
    contacts[c].pen = pen;
  }
}

/** Dual update of every constraint: joints first, then contact pairs (one dispatch). */
@compute @workgroup_size(64)
fn dual(@builtin(global_invocation_id) gid: vec3u) {
  let id = gid.x;
  if (id < params.jointCount) { dualJoint(id); }
  else if (id - params.jointCount < manifoldCount()) { dualManifold(id - params.jointCount); }
}

@compute @workgroup_size(64)
fn updateVelocities(@builtin(global_invocation_id) gid: vec3u) {
  let i = gid.x;
  if (i >= params.bodyCount) { return; }
  // This step's starting velocity along up, for the next step's adaptive warm start
  let prevUp = dot(bodies[i].vel.xyz, params.up.xyz);
  if (bodies[i].size.w > 0.0) {
    bodies[i].vel = vec4f((bodies[i].pos.xyz - bodies[i].initialPos.xyz) / params.dt, prevUp);
    bodies[i].angVel = vec4f(qsub(bodies[i].rot, bodies[i].initialRot) / params.dt, bodies[i].angVel.w);
  } else {
    bodies[i].vel.w = prevUp;
  }
}
`;function Tn(o,e){let t=0,i=o.length-1;for(;t<i;){let r=o[e],s=t,n=i;do{for(;o[s]<r;)s++;for(;r<o[n];)n--;if(s<=n){let a=o[s];o[s]=o[n],o[n]=a,s++,n--}}while(s<=n);n<e&&(t=s),e<s&&(i=n)}return o[e]}function Lr(o){let e=o.length,t=e>0?Tn(o,e>>1):1,i=0;for(let r=0;r<e;r++)o[r]<=2*t&&(i=Math.max(i,o[r]));return e>64&&(i=Math.max(i,Tn(o,e-64-1))),i}var He=o=>o===1/0?3e38:o===-1/0?-3e38:o,Oe=o=>Math.ceil(o/64),On=o=>2**Math.ceil(Math.log2(Math.max(o,2))),xs=o=>Math.min(31,Math.max(0,Math.round(Math.log2(o))));function _n(o){o[Ce+3]=3e38,o[gt]=3e38,o[vt]=3e38,o[St+3]=1,o[_t+3]=1}function Rr(o,e){let t=o.length===4?Math.hypot(o[0],o[1],o[2],o[3]):NaN;if(!(t>0)||!Number.isFinite(t))throw new Error(`${e}: a rotation is four finite numbers (x, y, z, w), not all zero`);return[o[0]/t,o[1]/t,o[2]/t,o[3]/t]}function Ss(o,e){if(o!==1/0&&!(o>=0&&o<=Math.PI))throw new Error(`${e}: breakBend is an angle from 0 to \u03C0 (rad), not ${o}`)}var Oa=o=>Math.max(o,1)*re*4,_a=8,kr=3,Fa=8,Da=1.6,Ua=.8,Va=2,Hn=[0,0,1],zr=()=>({...vs(),matchNearest:!0,faceBias:!0,reuseContacts:!0,startAtRest:!0,massPenalty:!0,windSpeed:0,windAngle:0,windGust:.4,windPressure:.72,up:[0,1,0]});function Ha(o,e){let t=o.vertices.length/3,i=o.faces.length,r=o.faces.reduce((m,y)=>m+y.verts.length,0),s=Math.ceil(r/4),n=o.edges.length,a=new Float32Array((2+t+2*i+s+n)*4),l=new Uint32Array(a.buffer),c=e+2,u=c+t,f=u+2*i,h=f+s;l.set([c,t,u,i,h,n,f,0],0);for(let m=0;m<t;m++)a.set(o.vertices.subarray(m*3,m*3+3),(2+m)*4);let p=0;return o.faces.forEach((m,y)=>{let g=(2+t+2*y)*4;a.set(m.normal,g),a[g+3]=m.d,l[g+4]=p,l[g+5]=m.verts.length;for(let b of m.verts)l[(2+t+2*i)*4+p++]=b}),o.edges.forEach((m,y)=>l.set(m,(2+t+2*i+s+y)*4)),a}var As=.001;function ja(o,e){let t=o.length,i=o.map(g=>[0,1,2].map(b=>{let S=[0,0,0];return S[b]=1,ye(z(),g.positionAng,S)})),r=o.map((g,b)=>{if(_i(g))return[g.radius,g.radius,g.radius];let S=[0,0,0];for(let T=0;T<3;T++)for(let w=0;w<3;w++)S[w]+=g.size[T]*.5*Math.abs(i[b][T][w]);return S}),s=Lr(Float64Array.from(o,g=>g.radius)),n=Math.max(2*s,.001),a=(g,b)=>{let S=o[g],T=o[b];if(S.mass<=0&&T.mass<=0)return!1;let w=[0,1,2].map(L=>S.positionLin[L]-T.positionLin[L]),v=S.radius+T.radius;return w[0]*w[0]+w[1]*w[1]+w[2]*w[2]>v*v?!1:w.every((L,A)=>Math.abs(L)<=r[g][A]+r[b][A])},l=(g,b)=>g[0]*b[0]+g[1]*b[1]+g[2]*b[2],c=(g,b)=>{let S=o[g],T=o[b],w=[0,1,2].map(x=>T.positionLin[x]-S.positionLin[x]),[v,L]=[_i(S),_i(T)];if(v&&L)return Math.hypot(w[0],w[1],w[2])<=S.radius+T.radius+As;if(v||L){let[x,E,P]=v?[b,S.radius,-1]:[g,T.radius,1],C=0;for(let M=0;M<3;M++){let B=Math.abs(P*l(w,i[x][M]))-o[x].size[M]*.5;B>0&&(C+=B*B)}return C<=(E+As)**2}let A=(x,E)=>o[x].size[0]*.5*Math.abs(l(i[x][0],E))+o[x].size[1]*.5*Math.abs(l(i[x][1],E))+o[x].size[2]*.5*Math.abs(l(i[x][2],E)),_=x=>{let E=Math.hypot(x[0],x[1],x[2]);return E<1e-6?!1:Math.abs(l(w,x))-A(g,x)-A(b,x)>As*E};for(let x=0;x<3;x++)if(_(i[g][x])||_(i[b][x]))return!1;for(let x of i[g])for(let E of i[b])if(_([x[1]*E[2]-x[2]*E[1],x[2]*E[0]-x[0]*E[2],x[0]*E[1]-x[1]*E[0]]))return!1;return!0},u=new Set,f=new Map,h=(g,b,S)=>(g*73856093^b*19349663^S*83492791)>>>0,p=g=>[0,1,2].map(b=>Math.floor(o[g].positionLin[b]/n));for(let g=0;g<t;g++){if(o[g].radius>s){u.add(g);continue}let[b,S,T]=p(g),w=h(b,S,T),v=f.get(w);v?v.push(g):f.set(w,[g])}let m=0,y=0;for(let g=0;g<t;g++){if(u.has(g))continue;let[b,S,T]=p(g);for(let w=-1;w<=1;w++)for(let v=-1;v<=1;v++)for(let L=-1;L<=1;L++)for(let A of f.get(h(b+L,S+v,T+w))??[])A<g&&a(g,A)&&(m++,c(g,A)&&(y++,e[g]++,e[A]++))}for(let g of u)for(let b=0;b<t;b++)b!==g&&(!u.has(b)||b<g)&&a(g,b)&&(m++,c(g,b)&&(y++,e[g]++,e[b]++));return{pairs:m,touching:y}}function Ia(o){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let s of o)for(let n=0;n<3;n++)e[n]=Math.min(e[n],s.positionLin[n]),t[n]=Math.max(t[n],s.positionLin[n]);let i=s=>{let n=s&1023;return n=(n|n<<16)&50331903,n=(n|n<<8)&50393103,n=(n|n<<4)&51130563,n=(n|n<<2)&153391689,n},r=o.map(s=>{let n=[0,1,2].map(a=>Math.min(1023,Math.floor((s.positionLin[a]-e[a])/Math.max(t[a]-e[a],1e-9)*1024)));return(i(n[0])|i(n[1])<<1|i(n[2])<<2)>>>0});return o.map((s,n)=>n).sort((s,n)=>r[s]-r[n]||s-n)}var be=()=>GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,Fi=class{constructor(e,t,i={}){d(this,"device");d(this,"collisionBackend",null);d(this,"params",zr());d(this,"bodyCount",0);d(this,"bodyCapacity");d(this,"bodies",[]);d(this,"hulls");d(this,"hullBuffer");d(this,"hullCapacity",4096);d(this,"hullTop",0);d(this,"hullSlots",new Map);d(this,"contactShaders");d(this,"hullShaders",!1);d(this,"hullFree",[]);d(this,"refToGpu");d(this,"jointCount",0);d(this,"jointCapacity",0);d(this,"info",new Int32Array(0));d(this,"pairCapacity",0);d(this,"manifoldCapacity",0);d(this,"contactCapacity",0);d(this,"colorCap",12);d(this,"fixedColors",null);d(this,"primalLanes",[2**31,2**15,2**12]);d(this,"splitPasses",!1);d(this,"fuseSparseColors",!1);d(this,"useSparseColors",!1);d(this,"tailBodies",1/0);d(this,"shrinkVotes",0);d(this,"colorRounds");d(this,"bodyBuffer");d(this,"ownsBodyBuffer");d(this,"jointBuffer");d(this,"infoBuffer");d(this,"contactBuffers");d(this,"manifoldBuffers");d(this,"pairBuffer");d(this,"tableBuffer");d(this,"gridBuffer");d(this,"staticBuffer",null);d(this,"filterBuffer");d(this,"counterBuffer");d(this,"argsBuffer");d(this,"adjBuffer",null);d(this,"colorBuffer");d(this,"paramsBuffer");d(this,"refBuffer");d(this,"stepCount",0);d(this,"manifoldsValid",!1);d(this,"passBuffer",null);d(this,"passEntries",0);d(this,"passAlpha",NaN);d(this,"paramData",new ArrayBuffer(Yr*4));d(this,"paramF32",new Float32Array(this.paramData));d(this,"paramU32",new Uint32Array(this.paramData));d(this,"passData",new ArrayBuffer(0));d(this,"passU32",new Uint32Array(0));d(this,"passF32",new Float32Array(0));d(this,"passOffset",new Uint32Array(1));d(this,"parity",0);d(this,"tableSize");d(this,"hashSize",0);d(this,"cellSize",1);d(this,"coarseDynamic",!1);d(this,"fineCellSize",1);d(this,"fineRadius",0);d(this,"maxSmallRadius",0);d(this,"largeCount",0);d(this,"noCollideCount",0);d(this,"radiiDirty",!0);d(this,"noCollideDirty",!0);d(this,"large",[]);d(this,"entries",[]);d(this,"pendingEntries",[]);d(this,"releasedSlots",new Set);d(this,"freeSlots",[]);d(this,"layouts");d(this,"pipes",{});d(this,"groups");d(this,"passGroup",null);d(this,"gridScan");d(this,"colorHistScan");d(this,"colorGroups");d(this,"adjScan",null);d(this,"timing");d(this,"timingCallback",null);d(this,"timingBusy",!1);d(this,"destroyed",!1);if(i.shaders?.solve!==void 0&&!/\bfn\s+primalChunks\s*\(/.test(i.shaders.solve))throw new Error("GpuSolver3D shaders.solve must retain primalChunks and serialize clashing colours in primal/primalSparse; derive the module from the current solveWGSL.");this.device=e;let{dt:r,gravity:s,iterations:n,alpha:a,betaLin:l,betaAng:c,gamma:u}=t;if(Object.assign(this.params,{dt:r,gravity:s,iterations:n,alpha:a,betaLin:l,betaAng:c,gamma:u,up:Hn}),this.bodyCount=t.bodies.length,this.colorRounds=i.colorRounds??16,this.ownsBodyBuffer=!i.bodyBuffer,this.bodyCapacity=i.bodyBuffer?Math.floor(i.bodyBuffer.size/(re*4)):Math.max(i.bodyCapacity??this.bodyCount+1024,this.bodyCount,1),this.bodyCapacity<this.bodyCount)throw new Error("body buffer too small");this.bodyBuffer=i.bodyBuffer??e.createBuffer({label:"bodies 3d",size:Oa(this.bodyCapacity),usage:be()}),this.filterBuffer=e.createBuffer({label:"collision filters",size:Math.max(this.bodyCapacity,1)*8,usage:be()}),e.queue.writeBuffer(this.filterBuffer,0,new Uint32Array(Math.max(this.bodyCapacity,1)*2).fill(4294967295));let f=this.bodyCapacity;this.tableSize=On(2*f),this.gridBuffer=e.createBuffer({label:"grid 3d",size:(2*this.tableSize+1+4*f)*4,usage:be()}),this.counterBuffer=e.createBuffer({label:"counters",size:64,usage:be()}),this.argsBuffer=e.createBuffer({label:"indirect args",size:828,usage:be()|GPUBufferUsage.INDIRECT}),this.colorGroups=Math.ceil(f/256),this.colorBuffer=e.createBuffer({label:"colours",size:(3*f+65+64*this.colorGroups+1)*4,usage:be()}),this.paramsBuffer=e.createBuffer({label:"params 3d",size:Yr*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.refBuffer=e.createBuffer({label:"reference poses",size:f*32,usage:be()}),this.hulls=(i.hulls??!0)&&e.limits.maxStorageBuffersPerShaderStage>=9,this.hullBuffer=e.createBuffer({label:"hulls",size:this.hullCapacity*16,usage:be()}),e.queue.writeBuffer(this.colorBuffer,0,new Uint32Array(f).fill(255));let h=2*wi.length;this.timing=e.features.has("timestamp-query")?{querySet:e.createQuerySet({type:"timestamp",count:h}),resolve:e.createBuffer({size:h*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),read:e.createBuffer({size:h*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})}:null,this.layouts=this.createLayouts(),this.createPipelines(i.shaders??{}),this.gridScan=new It(e,this.gridBuffer,0,this.tableSize+1),this.colorHistScan=new It(e,this.colorBuffer,this.colorHistOffset,64*this.colorGroups+1);let p=i.spatialSort===!1?t.bodies.map((L,A)=>A):Ia(t.bodies);this.refToGpu=new Int32Array(p.length),p.forEach((L,A)=>this.refToGpu[L]=A);let m=new Map(t.bodies.map((L,A)=>[L,this.refToGpu[A]])),y=t.forces.filter(L=>L instanceof Wt||L instanceof Mi);for(let L of t.forces){if(!(L instanceof mr))continue;let A=m.get(L.bodyA),_=m.get(L.bodyB);this.pendingEntries.push([Math.max(A,_),Math.min(A,_),4294967295])}this.allocateJoints(Math.max(y.length+256,i.capacity?.joints??0));for(let L of y)this.writeJoint(this.jointCount++,L,m);let g=new Int32Array(t.bodies.length),{pairs:b,touching:S}=ja(t.bodies,g),T=new Map(t.bodies.map((L,A)=>[L,A]));for(let L of y)L.bodyA&&g[T.get(L.bodyA)]++,g[T.get(L.bodyB)]++;let w=0;t.bodies.forEach((L,A)=>{L.mass>0&&(w=Math.max(w,g[A]))}),this.colorCap=Math.min(64,Math.max(Fa,w+1+kr,i.capacity?.colors??0));let v=i.capacity??{};this.allocateContacts(Math.max(8192,4*f,_a*S,v.contacts??0),Math.max(4096,4*f,2*b,v.pairs??0),Math.max(4096,f,Da*S,v.manifolds??0)),this.writeBodies(0,p.map(L=>t.bodies[L]))}get hullStorage(){return this.hullBuffer}get colorHistOffset(){return 3*this.bodyCapacity+65}get filterStorage(){return this.filterBuffer}get contactStorage(){let e=1-this.parity;return{manifolds:this.manifoldBuffers[e],contacts:this.contactBuffers[e],counters:this.counterBuffer}}get isDestroyed(){return this.destroyed}gpuIndex(e){return e<this.refToGpu.length?this.refToGpu[e]:e}createLayouts(){let e=this.device,t=(n,a)=>e.createBindGroupLayout({label:n,entries:a.map((l,c)=>({binding:c,visibility:GPUShaderStage.COMPUTE,buffer:{type:l}}))}),i="read-only-storage",r="storage",s="uniform";return{broad:t("broadphase 3d",[s,i,r,r,r,i,i,i]),contacts:t("contacts 3d",[s,i,i,r,i,r,i,r,r,...this.hulls?[i]:[]]),topo:t("topology 3d",[s,i,i,i,i,r,r,r,i]),solve:t("solve 3d",[s,r,r,i,r,i,i,i,i]),pass:e.createBindGroupLayout({label:"pass",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}}]}),args:t("args 3d",[s,i,i,r]),refs:t("refs 3d",[s,r,r])}}createPipelines(e){let t=this.device,i=(n,a,l)=>{let c=t.createShaderModule({code:n}),u=t.createPipelineLayout({bindGroupLayouts:a});for(let f of l)this.pipes[f]=t.createComputePipeline({label:f,layout:u,compute:{module:c,entryPoint:f}})},r=this.layouts;i(qo,[r.broad],["beginFrame","gridCount","gridScatter","findPairs","findFixedLarge"]),i(Wo,[r.refs],["updateRefs"]);let s=["hashInsert","narrowphase",...e.contacts?[]:["reuseManifolds"]];i(e.contacts??Jo,[r.contacts],s),this.contactShaders={make:n=>i(n,[r.contacts],s),custom:!!e.contacts},i(ss(ki,jo,`atomicStore(&counters[${or}u], atomicLoad(&color[params.colorHistOffset + MAX_COLORS * params.colorGroups]) - atomicLoad(&color[params.colorHistOffset + ${Ci}u * params.colorGroups]));`,To),[r.topo],["degreeJoints","degreeContacts","fillJoints","fillContacts","sortAdjacency","colorCompact","colorMark","colorRoundAB","colorRoundBA","colorCount","colorStarts","colorScatter"]),i(e.solve??zn,[r.solve,r.pass],["warmStartJoints","warmStartBodies","primal","dual","updateVelocities",...e.solve?[]:["primalSparse"]]),i(So(ki,{...No,colors:`
      let sparse = (params.flags & FLAG_SPARSE_COLORS) != 0u;
      let n = colorThreads(color[params.colorStartOffset + c + 1u] - color[params.colorStartOffset + c]);
      let clashing = (counters[C_CLASHING_COLORS + (c >> 5u)] & (1u << (c & 31u))) != 0u;
      setArgs(IA_COLOR + 3u * c, select(n, 64u, clashing));
      if (c == 0u) {
        let total = color[params.colorStartOffset + max(params.colorCap, SPARSE_COLOR_START)] - color[params.colorStartOffset + SPARSE_COLOR_START];
        setArgs(${204}u, select(0u, 64u, sparse && total > 0u));
      }
    `}),[r.args],["argsPrev","argsPairs","argsContacts","argsColors"])}allocateJoints(e){let t=this.device,i=t.createBuffer({label:"joints 3d",size:Math.max(e,1)*W*4,usage:be()}),r=t.createBuffer({label:"joint info",size:Math.max(e,1)*16,usage:be()});if(this.jointBuffer){let n=t.createCommandEncoder();n.copyBufferToBuffer(this.jointBuffer,0,i,0,this.jointCapacity*W*4),n.copyBufferToBuffer(this.infoBuffer,0,r,0,this.jointCapacity*16),t.queue.submit([n.finish()]),this.jointBuffer.destroy(),this.infoBuffer.destroy()}let s=new Int32Array(e*4);s.set(this.info.subarray(0,Math.min(this.info.length,s.length))),this.info=s,this.jointBuffer=i,this.infoBuffer=r,this.jointCapacity=e,this.contactBuffers&&this.rebuildBindings()}allocateContacts(e,t,i){this.manifoldsValid=!1;let r=this.device,s=r.limits.maxStorageBufferBindingSize,n=Math.min(Math.ceil(e),Math.floor(s/(Ze*4))),a=Math.min(Math.ceil(t),Math.floor(s/8)),l=Math.min(Math.ceil(i),a,Math.floor(s/(Xe*4))),c={contacts:this.contactBuffers,manifolds:this.manifoldBuffers,contactCapacity:this.contactCapacity,manifoldCapacity:this.manifoldCapacity};for(let u of[this.pairBuffer,this.tableBuffer])u?.destroy();if(this.contactCapacity=n,this.pairCapacity=a,this.manifoldCapacity=l,this.hashSize=On(2*l),this.pairBuffer=r.createBuffer({label:"pairs",size:a*8,usage:be()}),this.tableBuffer=r.createBuffer({label:"manifold hash",size:this.hashSize*4,usage:be()}),this.contactBuffers=[0,1].map(u=>r.createBuffer({label:`contacts 3d ${u}`,size:n*Ze*4,usage:be()})),this.manifoldBuffers=[0,1].map(u=>r.createBuffer({label:`manifolds 3d ${u}`,size:l*Xe*4,usage:be()})),c.contacts){let u=r.createCommandEncoder(),f=Math.min(c.contactCapacity,n)*Ze*4,h=Math.min(c.manifoldCapacity,l)*Xe*4;c.contacts.forEach((p,m)=>u.copyBufferToBuffer(p,0,this.contactBuffers[m],0,f)),c.manifolds.forEach((p,m)=>u.copyBufferToBuffer(p,0,this.manifoldBuffers[m],0,h)),r.queue.submit([u.finish()]),[...c.contacts,...c.manifolds].forEach(p=>p.destroy())}this.rebuildBindings()}rebuildBindings(){let e=this.device,t=this.bodyCapacity;this.adjBuffer?.destroy(),this.adjBuffer=e.createBuffer({label:"adjacency",size:(2*t+1+2*(this.jointCapacity+this.manifoldCapacity))*4,usage:be()}),this.adjScan?.destroy(),this.adjScan=new It(e,this.adjBuffer,0,this.bodyCount+1),this.staticBuffer??(this.staticBuffer=e.createBuffer({label:"statics",size:16,usage:be()}));let i=(h,p)=>e.createBindGroup({layout:h,entries:p.map((m,y)=>({binding:y,resource:{buffer:m}}))}),r=this.paramsBuffer,[s,n]=this.contactBuffers,[a,l]=this.manifoldBuffers,c=this.adjBuffer,u=this.tableBuffer,f=this.counterBuffer;this.groups={broad:i(this.layouts.broad,[r,this.bodyBuffer,this.gridBuffer,this.pairBuffer,f,this.staticBuffer,this.jointBuffer,this.filterBuffer]),contacts:[i(this.layouts.contacts,[r,this.bodyBuffer,this.pairBuffer,s,n,a,l,u,f,...this.hulls?[this.hullBuffer]:[]]),i(this.layouts.contacts,[r,this.bodyBuffer,this.pairBuffer,n,s,l,a,u,f,...this.hulls?[this.hullBuffer]:[]])],topo:[a,l].map((h,p)=>i(this.layouts.topo,[r,this.bodyBuffer,this.jointBuffer,this.infoBuffer,h,f,c,this.colorBuffer,[s,n][p]])),solve:[0,1].map(h=>i(this.layouts.solve,[r,this.bodyBuffer,this.jointBuffer,this.infoBuffer,[s,n][h],c,this.colorBuffer,f,[a,l][h]])),args:i(this.layouts.args,[r,this.counterBuffer,this.colorBuffer,this.argsBuffer]),refs:i(this.layouts.refs,[r,this.bodyBuffer,this.refBuffer])}}writeBodies(e,t){this.manifoldsValid=!1;let i=new Float32Array(Math.max(t.length,1)*re);t.forEach((r,s)=>{let n=this.pack(r,i,s*re,this.bodies[e+s]?.hull);(this.bodies[e+s]?.radius!==n.radius||this.bodies[e+s]?.dynamic!==n.dynamic)&&(this.radiiDirty=!0),this.bodies[e+s]=n}),this.device.queue.writeBuffer(this.bodyBuffer,e*re*4,i,0,t.length*re)}rewriteFixed(e,t,i,r,s){if(this.manifoldsValid=!1,!e.length)return;let n=new Float32Array(re),a={positionLin:[0,0,0],positionAng:[0,0,0,1],initialLin:[0,0,0],initialAng:[0,0,0,1],inertialLin:[0,0,0],inertialAng:[0,0,0,1],velocityLin:[0,0,0],prevVelocityLin:[0,0,0],velocityAng:[0,0,0],size:[i[0],i[1],i[2]],mass:0,moment:[0,0,0],friction:r,radius:Math.hypot(i[0]/2,i[1]/2,i[2]/2)},l=this.pack(a,n,0);for(let c=0;c<e.length;){let u=c+1;for(;u<e.length&&e[u]===e[u-1]+1;)u++;let f=new Float32Array((u-c)*re);for(let h=c;h<u;h++){let p=(h-c)*re;f.set(n,p);for(let y=0;y<3;y++)f[p+Ne+y]=t[3*h+y];if(s)for(let y=0;y<4;y++)f[p+$e+y]=s[4*h+y];let m=this.bodies[e[h]];(m?.radius!==l.radius||m?.dynamic!==l.dynamic)&&(this.radiiDirty=!0),m?.hull&&this.releaseHull(m.hull),this.bodies[e[h]]={...l,size:[...l.size]}}this.device.queue.writeBuffer(this.bodyBuffer,e[c]*re*4,f),this.device.queue.writeBuffer(this.colorBuffer,e[c]*4,new Uint32Array(u-c).fill(255)),c=u}}pack(e,t,i,r){{t.set(e.positionLin,i+Ne),t[i+Ne+3]=e.friction,t.set(e.positionAng,i+$e),t.set(e.size,i+ii),t[i+ii+3]=e.mass,t.set(e.moment,i+ri),t[i+ri+3]=e.radius,t.set(e.initialLin,i+Lo),t.set(e.initialAng,i+Co),t.set(e.inertialLin,i+ko),t.set(e.inertialAng,i+Eo),t.set(e.velocityLin,i+Ke);let s=this.params.up;t[i+Ke+3]=e.prevVelocityLin[0]*s[0]+e.prevVelocityLin[1]*s[1]+e.prevVelocityLin[2]*s[2],t.set(e.velocityAng,i+at);let n=_i(e),a=this.hulls?Rn(e):void 0;r&&r!==a&&this.releaseHull(r);let l=a?r===a?this.hullSlots.get(a).offset:this.acquireHull(a):-1;return t[i+at+3]=n?Mo:l>=0?Kr+l:kn(e)?Go:Po,{radius:e.radius,dynamic:e.mass>0,sphere:n,size:[e.size[0],e.size[1],e.size[2]],hull:a}}}writeJoint(e,t,i){let r=new Float32Array(W),s=t.bodyA?i.get(t.bodyA):-1,n=i.get(t.bodyB);t instanceof Wt?(r.set(t.penaltyLin,Qe),r[Qe+3]=He(t.broken?0:t.stiffnessLin),r.set(t.penaltyAng,Bt),r[Bt+3]=He(t.broken?0:t.stiffnessAng),r.set(t.lambdaLin,Ce),r[Ce+3]=t.fractureLinear?-He(t.fracture):He(t.fracture),r.set(t.lambdaAng,Ye),r[Ye+3]=t.torqueArm,r.set(t.C0Lin,Ro),r.set(t.C0Ang,zo),r[gt]=He(t.yield),r[vt]=He(t.breakBend),r.set(t.rest??[0,0,0,1],St),r.set(t.restStart??t.rest??[0,0,0,1],_t),r.set(t.rA,mt),r.set(t.rB,Ot)):(r[Qe+3]=t.stiffness,r.set(t.rA,mt),r[mt+3]=t.rest,r.set(t.rB,Ot)),this.info.set([t instanceof Wt?nr:Qr,s,n,0],e*4),this.device.queue.writeBuffer(this.jointBuffer,e*W*4,r),this.device.queue.writeBuffer(this.infoBuffer,e*16,this.info,e*4,4),this.noCollide(s,n,e)}noCollide(e,t,i){this.manifoldsValid=!1,!(e<0)&&(this.pendingEntries.push([Math.max(e,t),Math.min(e,t),i]),this.noCollideDirty=!0)}uploadStatics(){if(this.radiiDirty){let r=this.bodyCount,s=new Float64Array(r);for(let h=0;h<r;h++)s[h]=this.bodies[h].radius;let n=Lr(s),a=1/0;for(let h=0;h<r;h++)s[h]>n&&(a=Math.min(a,s[h]));let l=a===1/0?n*1.5:(n+a)/2;this.maxSmallRadius=l,this.cellSize=Math.max(2*n*(1+1e-4),.001);let c=Float64Array.from(this.bodies.slice(0,r).filter(h=>h.dynamic),h=>h.radius),u=c.length?Math.min(n,2*Lr(c)):n,f=0;for(let h=0;h<r;h++)s[h]<=u&&(f=Math.max(f,s[h]));if(this.fineCellSize=this.cellSize,this.fineRadius=l,f>0&&f*2<n){let h=1/0;for(let p=0;p<r;p++)s[p]>f&&(h=Math.min(h,s[p]));this.fineCellSize=Math.max(2*f*(1+1e-4),.001),this.fineRadius=(f+h)/2}this.coarseDynamic=this.fineCellSize<this.cellSize&&this.bodies.slice(0,r).some(h=>h.dynamic&&h.radius>this.fineRadius&&h.radius<=l),this.large=[];for(let h=0;h<r;h++)this.bodies[h].radius>l&&this.large.push(h);this.radiiDirty=!1}if(this.noCollideDirty){let r=(l,c)=>l[0]-c[0]||l[1]-c[1],s=this.releasedSlots.size?this.entries.filter(l=>!this.releasedSlots.has(l[2])):this.entries;this.releasedSlots.clear();let n=this.pendingEntries.sort(r);this.pendingEntries=[];let a=[];for(let l=0,c=0;l<s.length||c<n.length;)c>=n.length||l<s.length&&r(s[l],n[c])<=0?a.push(s[l++]):a.push(n[c++]);this.entries=a,this.noCollideDirty=!1}let{large:e,entries:t}=this;this.largeCount=e.length,this.noCollideCount=t.length;let i=new Uint32Array(Math.max(e.length+3*t.length,4));i.set(e,0),t.forEach((r,s)=>i.set(r,e.length+3*s)),this.staticBuffer.size<i.byteLength&&(this.staticBuffer.destroy(),this.staticBuffer=this.device.createBuffer({label:"statics",size:i.byteLength,usage:be()}),this.rebuildBindings()),this.device.queue.writeBuffer(this.staticBuffer,0,i)}seedFrom(e){if(this.refToGpu.some((m,y)=>m!==y))throw new Error("seedFrom needs spatialSort: false");let t=new Map(e.bodies.map((m,y)=>[m,y]));this.writeBodies(0,e.bodies);let i=0;for(let m of e.forces)(m instanceof Wt||m instanceof Mi)&&this.writeJoint(i++,m,t);if(i!==this.jointCount)throw new Error("seedFrom: joints differ from the reference");let r=e.forces.filter(m=>m instanceof di),s=r.reduce((m,y)=>m+y.contacts.length,0);if(s>this.contactCapacity||r.length>this.manifoldCapacity)throw new Error("seedFrom: too many contacts");let n=new ArrayBuffer(Math.max(s,1)*Ze*4),a=new Uint32Array(n),l=new Float32Array(n),c=new ArrayBuffer(Math.max(r.length,1)*Xe*4),u=new Uint32Array(c),f=new Float32Array(c),h=0;r.forEach((m,y)=>{u.set([t.get(m.bodyA),t.get(m.bodyB),h,m.contacts.length],y*Xe),f.set([m.basis[0],m.basis[1],m.basis[2],m.friction],y*Xe+xi);for(let g of m.contacts){let b=h++*Ze;l.set(g.rA,b+Ft),a[b+Ft+3]=g.feature>>>0|(g.stick?Li:0),l.set([...g.rB,g.C0[0]],b+Ai),l.set([...g.penalty,g.C0[1]],b+Bi),l.set([...g.lambda,g.C0[2]],b+Si)}}),this.device.queue.writeBuffer(this.contactBuffers[1-this.parity],0,n),this.device.queue.writeBuffer(this.manifoldBuffers[1-this.parity],0,c);let p=new Uint32Array(16);p[1]=s,p[si]=r.length,this.device.queue.writeBuffer(this.counterBuffer,0,p)}sequentialColors(){let e=new Uint32Array(this.bodyCount).fill(255),t=0;for(let i=this.bodyCount-1;i>=0;i--)this.bodies[i].dynamic&&(e[i]=t++);if(t>64)throw new Error(`sequentialColors: ${t} dynamic bodies, at most ${64}`);return e}acquireHull(e){!this.hullShaders&&!this.contactShaders.custom&&(this.contactShaders.make($o),this.hullShaders=!0);let t=this.hullSlots.get(e);if(t)return t.refs++,t.offset;let i=2+e.vertices.length/3+2*e.faces.length+Math.ceil(e.faces.reduce((n,a)=>n+a.verts.length,0)/4)+e.edges.length,r=-1,s=this.hullFree.findIndex(n=>n.size>=i);if(s>=0){let n=this.hullFree[s];r=n.offset,n.size===i?this.hullFree.splice(s,1):Object.assign(n,{offset:n.offset+i,size:n.size-i})}else r=this.hullTop,this.hullTop+=i,this.hullTop>this.hullCapacity&&this.growHulls(this.hullTop);if(r+Kr>=2**24)throw new Error("hull buffer beyond 2^24 vec4s");return this.device.queue.writeBuffer(this.hullBuffer,r*16,Ha(e,r)),this.hullSlots.set(e,{offset:r,size:i,refs:1}),r}releaseHull(e){let t=this.hullSlots.get(e);if(!t||--t.refs>0)return;this.hullSlots.delete(e),this.hullFree.push({offset:t.offset,size:t.size}),this.hullFree.sort((r,s)=>r.offset-s.offset);let i=[];for(let r of this.hullFree){let s=i[i.length-1];s&&s.offset+s.size===r.offset?s.size+=r.size:i.push({...r})}this.hullFree=i}growHulls(e){let t=this.hullCapacity;for(;t<e;)t*=2;let i=this.device.createBuffer({label:"hulls",size:t*16,usage:be()}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(this.hullBuffer,0,i,0,this.hullCapacity*16),this.device.queue.submit([r.finish()]),this.hullBuffer.destroy(),this.hullBuffer=i,this.hullCapacity=t,this.contactBuffers&&this.rebuildBindings()}addBody(e){return this.addBodies([e])}addBodies(e){let t=Math.min(e.length,this.bodyCapacity-this.bodyCount);if(t<=0)return-1;let i=this.bodyCount;return this.bodyCount+=t,this.writeBodies(i,e.slice(0,t)),this.device.queue.writeBuffer(this.colorBuffer,i*4,new Uint32Array(t).fill(255)),this.adjScan.destroy(),this.adjScan=new It(this.device,this.adjBuffer,0,this.bodyCount+1),i}appendJoint(e,t,i,r,s,n){let a=this.jointCount;a>=this.jointCapacity&&this.allocateJoints(this.jointCapacity*2),this.jointCount++;let l=new Float32Array(W);_n(l),l[Qe+3]=He(s),l[Bt+3]=He(n),l.set([i[0],i[1],i[2]],mt),l.set([r[0],r[1],r[2]],Ot);let c=e>=0?this.bodies[e].size:[0,0,0],u=this.bodies[t].size;return l[Ye+3]=(c[0]+u[0])**2+(c[1]+u[1])**2+(c[2]+u[2])**2,this.info.set([nr,e,t,0],a*4),this.device.queue.writeBuffer(this.jointBuffer,a*W*4,l),this.device.queue.writeBuffer(this.infoBuffer,a*16,this.info,a*4,4),this.noCollide(e,t,a),a}appendJoints(e,t=1/0,i=!1){let r=e.map(n=>n.rest?Rr(n.rest,"appendJoints: rest"):null),s=this.bodyCount;for(let[n,a]of e.entries()){for(let[c,u]of[["a",a.a],["b",a.b]])if(!(Number.isInteger(u)&&u>=0&&u<s))throw new Error(`appendJoints: spec ${n}: ${c} must be the index of a body in the solver (an integer below ${s}), not ${u}`);let l=a.fracture??t;if(!(l>=0))throw new Error(`appendJoints: fracture is a force of at least 0 (a pull is limited with linear), not ${l}`);if(a.rest&&a.angular===0)throw new Error("appendJoints: rest needs an angle lock to hold it: a ball joint (angular: 0) has none");if(a.breakBend!==void 0&&(Ss(a.breakBend,"appendJoints"),a.breakBend<1/0&&!(a.yield!==void 0&&a.yield<1/0)))throw new Error("appendJoints: breakBend limits how far a plastic joint bends: it needs a yield");if(a.yield!==void 0){if(!(a.yield>=0))throw new Error(`appendJoints: yield is a force of at least 0, not ${a.yield}`);if(a.angular!==void 0)throw new Error("appendJoints: yield needs a rigid angle lock (leave angular out): a ball joint has none to bend")}}return this.appendConstraints(e.length,(n,a)=>{let l=e[n],{a:c,b:u,rA:f,rB:h,angular:p}=l;_n(a),a[Qe+3]=3e38,a[Bt+3]=p===void 0?3e38:He(p);let m=He(l.fracture??t);a[Ce+3]=l.linear??i?-m:m,l.yield!==void 0&&(a[gt]=He(l.yield)),l.breakBend!==void 0&&(a[vt]=He(l.breakBend));let y=r[n];y&&(a.set(y,St),a.set(y,_t)),a.set([f[0],f[1],f[2]],mt),a.set([h[0],h[1],h[2]],Ot);let[g,b]=[this.bodies[c].size,this.bodies[u].size];return a[Ye+3]=(g[0]+b[0])**2+(g[1]+b[1])**2+(g[2]+b[2])**2,[nr,c,u]})}appendSprings(e){return this.appendConstraints(e.length,(t,i)=>{let{a:r,b:s,rA:n,rB:a,stiffness:l,rest:c}=e[t];return i[Qe+3]=He(l),i.set([n[0],n[1],n[2],c],mt),i.set([a[0],a[1],a[2]],Ot),[Qr,r,s]})}appendConstraints(e,t){let i=[];if(this.freeSlots.length)for(this.freeSlots.sort((a,l)=>l-a);i.length<e&&this.freeSlots.length;)i.push(this.freeSlots.pop());let r=e-i.length,s=this.jointCapacity;for(;this.jointCount+r>s;)s*=2;s>this.jointCapacity&&this.allocateJoints(s);for(let a=0;a<r;a++)i.push(this.jointCount++);let n=new Float32Array(e*W);for(let a=0;a<e;a++){let[l,c,u]=t(a,n.subarray(a*W,(a+1)*W));this.info.set([l,c,u,0],i[a]*4),this.releasedSlots.delete(i[a]),this.noCollide(c,u,i[a])}for(let a=0;a<e;){let l=a+1;for(;l<e&&i[l]===i[l-1]+1;)l++;this.device.queue.writeBuffer(this.jointBuffer,i[a]*W*4,n,a*W,(l-a)*W),this.device.queue.writeBuffer(this.infoBuffer,i[a]*16,this.info,i[a]*4,(l-a)*4),a=l}return i}releaseJoints(e){this.manifoldsValid=!1;let t=[...new Set(Array.from(e))].filter(r=>r<this.jointCount&&this.info[r*4]!==0).sort((r,s)=>r-s);if(!t.length)return;for(let r of t)this.info.set([0,-1,-1,0],r*4),this.releasedSlots.add(r),this.freeSlots.push(r);let i=new Float32Array(0);for(let r=0;r<t.length;){let s=r+1;for(;s<t.length&&t[s]===t[s-1]+1;)s++;i.length<(s-r)*W&&(i=new Float32Array((s-r)*W)),this.device.queue.writeBuffer(this.jointBuffer,t[r]*W*4,i,0,(s-r)*W),this.device.queue.writeBuffer(this.infoBuffer,t[r]*16,this.info,t[r]*4,(s-r)*4),r=s}this.noCollideDirty=!0}rewriteBodies(e,t){for(let i=0;i<e.length;){let r=i+1;for(;r<e.length&&e[r]===e[r-1]+1;)r++;this.writeBodies(e[i],t.slice(i,r)),this.device.queue.writeBuffer(this.colorBuffer,e[i]*4,new Uint32Array(r-i).fill(255)),i=r}}setFilters(e,t,i){this.manifoldsValid=!1;for(let r=0;r<e.length;){let s=r+1;for(;s<e.length&&e[s]===e[s-1]+1;)s++;let n=new Uint32Array(2*(s-r));for(let a=r;a<s;a++)n.set([t[a]>>>0,i[a]>>>0],2*(a-r));this.device.queue.writeBuffer(this.filterBuffer,e[r]*8,n),r=s}}setWorldAnchor(e,t){this.device.queue.writeBuffer(this.jointBuffer,(e*W+mt)*4,new Float32Array([t[0],t[1],t[2]]))}disableConstraint(e){this.manifoldsValid=!1,this.device.queue.writeBuffer(this.jointBuffer,(e*W+Qe)*4,new Float32Array(8)),this.device.queue.writeBuffer(this.jointBuffer,(e*W+Ce)*4,new Float32Array(3)),this.device.queue.writeBuffer(this.jointBuffer,(e*W+Ye)*4,new Float32Array(3))}profileNextStep(e){this.timing&&!this.timingBusy&&(this.timingCallback=e)}writeParams(e=!1){let t=this.params,i=this.bodyCapacity,r=this.paramF32,s=this.paramU32;r[0]=t.dt,r[1]=t.gravity,r[2]=t.betaLin,r[3]=t.betaAng,r[4]=t.gamma,r[5]=t.alpha,s[6]=(t.matchNearest?Oo:0)|(t.faceBias?_o:0)|(t.reuseContacts?Fo:0)|(t.startAtRest?Do:0)|(t.massPenalty?Uo:0)|(e?Vo:0)|(this.useSparseColors?Ho:0),s[7]=this.bodyCount,s[8]=this.jointCount,s[9]=this.colorCap,r[10]=this.cellSize,s[11]=this.tableSize-1,r[12]=this.maxSmallRadius,s[13]=this.largeCount,s[14]=this.noCollideCount,s[15]=this.pairCapacity,s[16]=this.contactCapacity,s[17]=this.hashSize-1,s[18]=i+1,s[19]=2*i+1,s[20]=this.tableSize+1,s[21]=2*this.tableSize+1,s[22]=2*this.tableSize+1+i,s[23]=i,s[24]=this.colorHistOffset,s[25]=2*i,s[26]=this.colorGroups,s[27]=2*i+65,s[28]=this.colorRounds,s[29]=this.manifoldCapacity,s[30]=this.stepCount,s[31]=xs(this.primalLanes[0])|xs(this.primalLanes[1])<<8|xs(this.primalLanes[2])<<16,r[32]=t.windSpeed*Math.cos(t.windAngle),r[33]=t.windSpeed*Math.sin(t.windAngle),r[34]=0,r[35]=t.windPressure,r[36]=t.windGust,r[40]=t.up[0],r[41]=t.up[1],r[42]=t.up[2],r[43]=0,r[44]=this.fineCellSize,r[45]=this.fineRadius,r[46]=Number(this.coarseDynamic),r[47]=0,this.device.queue.writeBuffer(this.paramsBuffer,0,this.paramData)}writePassConstants(e){let t=this.colorCap+1;if((t>this.passEntries||!this.passGroup)&&(this.passBuffer?.destroy(),this.passBuffer=this.device.createBuffer({label:"pass constants",size:t*256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.passEntries=t,this.passAlpha=NaN,this.passGroup=this.device.createBindGroup({layout:this.layouts.pass,entries:[{binding:0,resource:{buffer:this.passBuffer,size:16}}]})),this.passAlpha===e)return;let i=this.passEntries*256;i>this.passData.byteLength&&(this.passData=new ArrayBuffer(i),this.passU32=new Uint32Array(this.passData),this.passF32=new Float32Array(this.passData));let r=this.passU32,s=this.passF32;for(let n=0;n<this.passEntries;n++){let a=n*256/4;r[a]=n,s[a+1]=e}this.device.queue.writeBuffer(this.passBuffer,0,this.passData,0,i),this.passAlpha=e}reserveCollisionCapacity(e){let t=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize);if(!Number.isSafeInteger(e)||e<1||e*Ze*4>t)throw new Error("Invalid collision capacity");(e>this.contactCapacity||e>this.manifoldCapacity)&&this.allocateContacts(Math.max(e,this.contactCapacity),Math.max(e,this.pairCapacity),Math.max(e,this.manifoldCapacity))}setCollisionBackend(e){if(this.destroyed)throw new Error("Solver is destroyed");if(e===this.collisionBackend)return;e?.prepare(this),this.collisionBackend?.destroy(),this.collisionBackend=e,this.manifoldsValid=!1;let t=this.device.createCommandEncoder();t.clearBuffer(this.counterBuffer),this.device.queue.submit([t.finish()])}setPass(e,t){this.passOffset[0]=t*256,e.setBindGroup(1,this.passGroup,this.passOffset,0,1)}run(e,t,i,r){r<=0||(e.setPipeline(this.pipes[t]),e.setBindGroup(0,i),e.dispatchWorkgroups(r))}runIndirect(e,t,i,r){e.setPipeline(this.pipes[t]),e.setBindGroup(0,i),e.dispatchWorkgroupsIndirect(this.argsBuffer,r*4)}step(e={}){this.collisionBackend?.prepare(this);let t=!this.collisionBackend&&!!e.reuseManifolds&&this.manifoldsValid&&!!this.pipes.reuseManifolds;(this.radiiDirty||this.noCollideDirty)&&this.uploadStatics();let i=this.params;this.fixedColors&&(this.device.queue.writeBuffer(this.colorBuffer,0,this.fixedColors),this.colorCap=Math.max(1,...this.fixedColors.map(b=>b===255?0:b+1)));let r=0;if(this.useSparseColors=!1,this.fuseSparseColors&&this.pipes.primalSparse&&this.colorCap>Ci){for(let S=0;S<this.bodyCount&&r<=1024;S++)this.bodies[S].dynamic&&r++;let b=this.tailBodies;if(this.fixedColors){b=0;for(let S=0;S<this.bodyCount;S++)this.bodies[S].dynamic&&this.fixedColors[S]!==255&&this.fixedColors[S]>=Ci&&b++}this.useSparseColors=r<=128||r<=1024&&b<=128}this.stepCount++,this.writeParams(t),this.writePassConstants(i.alpha);let s=this.parity,n=this.bodyCapacity,a=this.bodyCount,l=this.jointCount,c=this.device.createCommandEncoder({label:"avbd3d step"});t||(c.clearBuffer(this.gridBuffer,0,(2*this.tableSize+1)*4),c.clearBuffer(this.tableBuffer)),c.clearBuffer(this.adjBuffer,0,(2*n+1)*4);let u=this.timingCallback!==null&&this.timing!==null,f,h=0,p=u||this.splitPasses,m=()=>{f&&!p||(f?.end(),f=c.beginComputePass({label:p?wi[h]:"avbd3d step",timestampWrites:u?{querySet:this.timing.querySet,beginningOfPassWriteIndex:2*h,endOfPassWriteIndex:2*h+1}:void 0}),h++)},y=this.groups;if(m(),this.run(f,"beginFrame",y.broad,1),this.collisionBackend?this.collisionBackend.encode(f,{bodies:this.bodyBuffer,params:this.paramsBuffer,counters:this.counterBuffer,statics:this.staticBuffer,joints:this.jointBuffer,filters:this.filterBuffer,contacts:this.contactBuffers[s],previousContacts:this.contactBuffers[1-s],manifolds:this.manifoldBuffers[s]}):(i.reuseContacts&&this.run(f,"updateRefs",y.refs,Oe(a)),this.run(f,"argsPrev",y.args,1),t?this.runIndirect(f,"reuseManifolds",y.contacts[s],6):(this.runIndirect(f,"hashInsert",y.contacts[s],6),this.run(f,"gridCount",y.broad,Oe(a)),this.gridScan.encode(f),this.run(f,"gridScatter",y.broad,Oe(a)),this.run(f,"findPairs",y.broad,Oe(a)),(this.coarseDynamic||this.large.some(b=>this.bodies[b]?.dynamic))&&this.run(f,"findFixedLarge",y.broad,Oe(a)),this.run(f,"argsPairs",y.args,1),this.runIndirect(f,"narrowphase",y.contacts[s],0))),this.run(f,"argsContacts",y.args,1),m(),this.run(f,"degreeJoints",y.topo[s],Oe(l)),this.runIndirect(f,"degreeContacts",y.topo[s],3),this.adjScan.encode(f),this.run(f,"fillJoints",y.topo[s],Oe(l)),this.runIndirect(f,"fillContacts",y.topo[s],3),this.run(f,"sortAdjacency",y.topo[s],Oe(a)),m(),!this.fixedColors){this.run(f,"colorCompact",y.topo[s],Oe(a)),this.run(f,"colorMark",y.topo[s],Oe(a));for(let b=0;b<this.colorRounds;b++)this.run(f,b%2===0?"colorRoundAB":"colorRoundBA",y.topo[s],Oe(a))}this.run(f,"colorCount",y.topo[s],this.colorGroups),this.colorHistScan.encode(f),this.run(f,"colorStarts",y.topo[s],1),this.run(f,"colorScatter",y.topo[s],this.colorGroups),this.run(f,"argsColors",y.args,1),m(),f.setBindGroup(0,y.solve[s]),this.setPass(f,0),l>0&&(f.setPipeline(this.pipes.warmStartJoints),f.dispatchWorkgroups(Oe(l))),f.setPipeline(this.pipes.warmStartBodies),f.dispatchWorkgroups(Oe(a));for(let b=0;b<i.iterations;b++){f.setPipeline(this.pipes.primal);for(let S=0;S<(this.useSparseColors?Ci:this.colorCap);S++)this.setPass(f,S),f.dispatchWorkgroupsIndirect(this.argsBuffer,(12+3*S)*4);this.useSparseColors&&(f.setPipeline(this.pipes.primalSparse),f.dispatchWorkgroupsIndirect(this.argsBuffer,816)),this.setPass(f,this.colorCap),f.setPipeline(this.pipes.dual),f.dispatchWorkgroupsIndirect(this.argsBuffer,36)}f.setPipeline(this.pipes.updateVelocities),f.dispatchWorkgroups(Oe(a)),f.end();let g=2*wi.length;if(u){let{querySet:b,resolve:S,read:T}=this.timing;c.resolveQuerySet(b,0,g,S,0),c.copyBufferToBuffer(S,0,T,0,g*8)}if(this.device.queue.submit([c.finish()]),this.parity=1-s,this.manifoldsValid=!0,u){let b=this.timingCallback;this.timingCallback=null,this.timingBusy=!0;let S=this.timing.read;S.mapAsync(GPUMapMode.READ).then(()=>{let T=new BigUint64Array(S.getMappedRange()).slice();if(S.unmap(),this.timingBusy=!1,this.destroyed)return this.releaseTiming();let w=(L,A)=>Number(T[A]-T[L])/1e6,v={total:w(0,g-1)};wi.forEach((L,A)=>v[L]=w(2*A,2*A+1)),b(v)},()=>{this.timingBusy=!1,this.destroyed&&this.releaseTiming()})}}async readBodies(){return new Float32Array(await this.read(this.bodyBuffer,this.bodyCount*re*4))}async readJoints(){return new Float32Array(await this.read(this.jointBuffer,this.jointCount*W*4))}async readCounters(){let e=new Uint32Array(await this.read(this.counterBuffer,64));return{tailBodies:e[or],pairs:e[0],contacts:e[1],manifolds:e[si],overflow:e[3],clashes:e[4],colors:e[5]}}async readContactList(){let e=await this.readCounters(),t=Math.min(e.manifolds,this.manifoldCapacity),i=Math.min(e.contacts,this.contactCapacity),r=1-this.parity,[s,n]=await Promise.all([this.read(this.manifoldBuffers[r],t*Xe*4),this.read(this.contactBuffers[r],i*Ze*4)]),a=new Uint32Array(s),l=new Float32Array(s),c=new Uint32Array(n),u=new Float32Array(n),f=[];for(let h=0;h<t;h++){let p=h*Xe,m=[...l.subarray(p+xi,p+xi+3)];for(let y=a[p+2];y<a[p+2]+(a[p+3]&15);y++){let g=y*Ze,b=c[g+Ft+3];f.push({a:a[p],b:a[p+1],feature:(b&~(Li|$r))>>>0,stick:(b&Li)!==0,rolling:(b&$r)!==0,rA:[...u.subarray(g+Ft,g+Ft+3)],rB:[...u.subarray(g+Ai,g+Ai+3)],pen:[...u.subarray(g+Bi,g+Bi+3)],lam:[...u.subarray(g+Si,g+Si+3)],normal:m})}}return f}async readPairs(){let{pairs:e}=await this.readCounters();return new Uint32Array(await this.read(this.pairBuffer,Math.min(e,this.pairCapacity)*8))}jointInfo(){return this.info.subarray(0,this.jointCount*4)}adapt(e){if(this.adaptColors(e),this.fixedColors)return;let t=(n,a,l)=>(e.overflow&l)!==0||n>Ua*a?Math.max(Va*n,1.25*a):a,i=t(e.contacts,this.contactCapacity,2),r=t(e.pairs,this.pairCapacity,1),s=t(e.manifolds,this.manifoldCapacity,4);this.capacityCanGrow(i,r,s)&&this.allocateContacts(i,r,s)}adaptColors(e){if(this.tailBodies=e.tailBodies??1/0,this.fixedColors)return;let t=e.colors;e.clashes>0&&(this.colorRounds=Math.min(32,this.colorRounds*2)),e.clashes>0||this.colorCap-t<2?(this.colorCap=Math.min(64,Math.max(t+kr+2,this.colorCap+4)),this.shrinkVotes=0):t+kr+2<this.colorCap||this.colorRounds>4?++this.shrinkVotes>=3&&(this.colorCap=Math.min(64,t+kr),this.colorRounds=Math.max(4,this.colorRounds-4),this.shrinkVotes=0):this.shrinkVotes=0}capacityCanGrow(e,t,i){let r=this.device.limits.maxStorageBufferBindingSize;return Math.min(e,r/(Ze*4))>this.contactCapacity||Math.min(t,r/8)>this.pairCapacity||Math.min(i,t,r/(Xe*4))>this.manifoldCapacity}async read(e,t){if(t===0)return new ArrayBuffer(0);let i=this.device.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(e,0,i,0,t),this.device.queue.submit([r.finish()]),await i.mapAsync(GPUMapMode.READ);let s=i.getMappedRange().slice(0);return i.unmap(),i.destroy(),s}releaseTiming(){this.timing?.resolve.destroy(),this.timing?.read.destroy(),this.timing?.querySet.destroy()}destroy(){this.collisionBackend?.destroy(),this.collisionBackend=null,this.ownsBodyBuffer&&this.bodyBuffer.destroy();let e=[this.jointBuffer,this.infoBuffer,...this.contactBuffers,...this.manifoldBuffers,this.pairBuffer,this.tableBuffer,this.gridBuffer,this.staticBuffer,this.counterBuffer,this.argsBuffer,this.adjBuffer,this.colorBuffer,this.paramsBuffer,this.refBuffer,this.hullBuffer,this.passBuffer,this.filterBuffer];for(let t of e)t?.destroy();this.destroyed=!0,this.timingBusy||this.releaseTiming(),this.gridScan.destroy(),this.colorHistScan.destroy(),this.adjScan?.destroy()}};var Ls=4,hi=3,Pr=1,Na=2,Wa=`
struct Manifold { ids: vec4u, geo: vec4f }   // a, b (a > b), first contact, count (low 4 bits); normal (b to a)
struct Contact { rA: vec3f, key: u32, rB: vec3f, c0x: f32, pen: vec3f, c0y: f32, lam: vec3f, c0z: f32 }
struct Params { prev: u32, now: u32, mask: u32, capacity: u32, pairs: u32, step: u32, dt: f32, pad: u32 }

@group(0) @binding(0) var<storage, read> bodies: array<vec4f>;
@group(0) @binding(1) var<storage, read> manifolds: array<Manifold>;
@group(0) @binding(2) var<storage, read> contacts: array<Contact>;
@group(0) @binding(3) var<storage, read> counters: array<u32>;
@group(0) @binding(4) var<storage, read> watch: array<u32>;
@group(0) @binding(5) var<storage, read_write> table: array<atomic<u32>>;   // head, then two sets: per slot a + 1, b
@group(0) @binding(6) var<storage, read_write> events: array<vec4f>;
@group(0) @binding(7) var<uniform> params: Params;

const STRIDE = ${re/4}u;

fn hash32(x0: u32) -> u32 {
  var x = x0;
  x = (x ^ (x >> 16u)) * 0x7feb352du;
  x = (x ^ (x >> 15u)) * 0x846ca68bu;
  return x ^ (x >> 16u);
}

fn turn(q: vec4f, v: vec3f) -> vec3f {
  let t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}

fn slotOf(base: u32, h: u32) -> u32 {
  return ${Ls}u + 2u * (base + h);
}

fn insert(base: u32, a: u32, b: u32) {
  var h = hash32((a * 0x9e3779b1u) ^ hash32(b)) & params.mask;
  for (var probe = 0u; probe <= 2u * params.mask + 1u; probe++) {
    let s = slotOf(base, h);
    let r = atomicCompareExchangeWeak(&table[s], 0u, a + 1u);
    if (r.exchanged) {
      atomicStore(&table[s + 1u], b);
      return;
    }
    // (A weak exchange can fail with the slot still empty: try it again)
    if (r.old_value != 0u) { h = (h + 1u) & params.mask; }
  }
  atomicOr(&table[1], 1u);
}

fn has(base: u32, a: u32, b: u32) -> bool {
  var h = hash32((a * 0x9e3779b1u) ^ hash32(b)) & params.mask;
  for (var probe = 0u; probe <= params.mask; probe++) {
    let s = slotOf(base, h);
    let k = atomicLoad(&table[s]);
    if (k == 0u) { return false; }
    if (k == a + 1u && atomicLoad(&table[s + 1u]) == b) { return true; }
    h = (h + 1u) & params.mask;
  }
  return false;
}

fn emit(kind: u32, a: u32, b: u32, point: vec3f, impulse: f32, normal: vec3f) {
  let e = atomicAdd(&table[0], 1u);
  if (e >= params.capacity) { return; }
  events[${hi}u * e] = bitcast<vec4f>(vec4u(kind, a, b, params.step));
  events[${hi}u * e + 1u] = vec4f(point, impulse);
  events[${hi}u * e + 2u] = vec4f(normal, 0.0);
}

/** Per pair this step: into this step's set, and a begin if it wasn't in last step's. */
@compute @workgroup_size(64)
fn touching(@builtin(global_invocation_id) id: vec3u) {
  let m = id.x;
  if (m >= min(counters[${si}u], params.pairs)) { return; }
  let mf = manifolds[m];
  let count = mf.ids.w & 15u;
  let a = mf.ids.x;
  let b = mf.ids.y;
  if (count == 0u || (watch[a] | watch[b]) == 0u) { return; }
  insert(params.now, a, b);
  if (has(params.prev, a, b)) { return; }
  // Where (the points' average, on a) and how hard (the normal force over the step)
  let pA = bodies[a * STRIDE + ${Ne/4}u].xyz;
  let qA = bodies[a * STRIDE + ${$e/4}u];
  var point = vec3f(0.0);
  var force = 0.0;
  for (var i = 0u; i < count; i++) {
    let k = contacts[mf.ids.z + i];
    point += turn(qA, k.rA) + pA;
    force += k.lam.x;
  }
  emit(${Pr}u, a, b, point / f32(count), abs(force) * params.dt, mf.geo.xyz);
}

/** Per slot of last step's set: an end if the pair isn't in this step's. */
@compute @workgroup_size(64)
fn ended(@builtin(global_invocation_id) id: vec3u) {
  if (id.x > params.mask) { return; }
  let s = slotOf(params.prev, id.x);
  let k = atomicLoad(&table[s]);
  if (k == 0u) { return; }
  let b = atomicLoad(&table[s + 1u]);
  if (!has(params.now, k - 1u, b)) { emit(${Na}u, k - 1u, b, vec3f(0.0), 0.0, vec3f(0.0)); }
}
`,Tr=class{constructor(e,t,i,r,s){d(this,"device");d(this,"pipelines");d(this,"layout");d(this,"watch");d(this,"table");d(this,"events");d(this,"params");d(this,"setSlots");d(this,"capacity");d(this,"group",null);d(this,"bound",[]);d(this,"flip",0);d(this,"bodies");this.device=e,this.bodies=t,this.capacity=s,this.setSlots=2**Math.ceil(Math.log2(Math.max(64,2*r)));let n=e.createShaderModule({label:"contact events",code:Wa}),a=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","storage","uniform"];this.layout=e.createBindGroupLayout({label:"contact events",entries:a.map((f,h)=>({binding:h,visibility:GPUShaderStage.COMPUTE,buffer:{type:f}}))});let l=e.createPipelineLayout({bindGroupLayouts:[this.layout]}),c=f=>e.createComputePipeline({label:`contact events ${f}`,layout:l,compute:{module:n,entryPoint:f}});this.pipelines={touching:c("touching"),ended:c("ended")};let u=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;this.watch=e.createBuffer({label:"contact watch",size:Math.max(16,i*4),usage:u}),this.table=e.createBuffer({label:"contact sets",size:(Ls+4*this.setSlots)*4,usage:u}),this.events=e.createBuffer({label:"contact events",size:s*hi*16,usage:u}),this.params=e.createBuffer({label:"contact params",size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}setWatched(e,t){e.forEach((i,r)=>this.device.queue.writeBuffer(this.watch,i*4,new Uint32Array([t[r]?1:0])))}run(e,t,i,r){let s=this.device,n=[this.bodies,e.manifolds,e.contacts,e.counters,this.watch,this.table,this.events,this.params];(!this.group||n.some((h,p)=>h!==this.bound[p]))&&(this.bound=n,this.group=s.createBindGroup({layout:this.layout,entries:n.map((h,p)=>({binding:p,resource:{buffer:h}}))})),this.flip=1-this.flip;let[a,l]=this.flip?[0,this.setSlots]:[this.setSlots,0],c=new Uint32Array([a,l,this.setSlots-1,this.capacity,t,i,0,0]);new Float32Array(c.buffer)[6]=r,s.queue.writeBuffer(this.params,0,c);let u=s.createCommandEncoder({label:"contact events"});u.clearBuffer(this.table,(Ls+2*l)*4,2*this.setSlots*4);let f=u.beginComputePass({label:"contact events"});f.setBindGroup(0,this.group),f.setPipeline(this.pipelines.touching),f.dispatchWorkgroups(Math.max(1,Math.ceil(t/64))),f.setPipeline(this.pipelines.ended),f.dispatchWorkgroups(Math.ceil(this.setSlots/64)),f.end(),s.queue.submit([u.finish()])}async read(){let e=this.device,t=16+this.capacity*hi*16,i=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=e.createCommandEncoder({label:"read contact events"});r.copyBufferToBuffer(this.table,0,i,0,16),r.copyBufferToBuffer(this.events,0,i,16,t-16),r.clearBuffer(this.table,0,16),e.queue.submit([r.finish()]),await i.mapAsync(GPUMapMode.READ);let s=i.getMappedRange().slice(0);i.unmap(),i.destroy();let n=new Uint32Array(s),a=new Float32Array(s),l=Math.min(n[0],this.capacity),c=[];for(let u=0;u<l;u++){let f=4+u*hi*4;c.push({kind:n[f],a:n[f+1],b:n[f+2],step:n[f+3],point:[a[f+4],a[f+5],a[f+6]],impulse:a[f+7],normal:[a[f+8],a[f+9],a[f+10]]})}return c.sort((u,f)=>u.step-f.step),{events:c,dropped:n[0]-l,full:n[1]!==0}}destroy(){for(let e of[this.watch,this.table,this.events,this.params])e.destroy()}};var Cs=12,qa=`
struct Push {
  lin: vec4f,      // xyz: the whole linear impulse, w: the body (bits)
  offLin: vec4f,   // xyz: the part applied at points
  moment: vec4f,   // xyz: those parts' moment about the origin, plus angular impulses
}
@group(0) @binding(0) var<storage, read_write> bodies: array<vec4f>;
@group(0) @binding(1) var<storage, read> pushes: array<Push>;
@group(0) @binding(2) var<uniform> count: vec4u;

fn turn(q: vec4f, v: vec3f) -> vec3f {
  let t = 2.0 * cross(q.xyz, v);
  return v + q.w * t + cross(q.xyz, t);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= count.x) { return; }
  let p = pushes[id.x];
  let b = bitcast<u32>(p.lin.w) * ${re/4}u;
  let mass = bodies[b + ${ii/4}u].w;
  if (mass <= 0.0) { return; }
  let v = bodies[b + ${Ke/4}u];
  bodies[b + ${Ke/4}u] = vec4f(v.xyz + p.lin.xyz / mass, v.w);
  // The angular impulse about the centre of mass, where the GPU has it now
  let L = p.moment.xyz - cross(bodies[b + ${Ne/4}u].xyz, p.offLin.xyz);
  let q = bodies[b + ${$e/4}u];
  let local = turn(vec4f(-q.xyz, q.w), L) / max(bodies[b + ${ri/4}u].xyz, vec3f(1e-12));
  let w = bodies[b + ${at/4}u];
  bodies[b + ${at/4}u] = vec4f(w.xyz + turn(q, local), w.w);
}
`,ks=()=>({lin:[0,0,0],offLin:[0,0,0],moment:[0,0,0]});function Es(o,e,t){for(let i=0;i<3;i++)o.lin[i]+=e[i];if(t){for(let i=0;i<3;i++)o.offLin[i]+=e[i];o.moment[0]+=t[1]*e[2]-t[2]*e[1],o.moment[1]+=t[2]*e[0]-t[0]*e[2],o.moment[2]+=t[0]*e[1]-t[1]*e[0]}}var Mr=class{constructor(e,t){d(this,"device");d(this,"bodies");d(this,"pipeline");d(this,"count");d(this,"buffer",null);d(this,"group",null);d(this,"capacity",0);this.device=e,this.bodies=t,this.pipeline=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({label:"pushes",code:qa}),entryPoint:"main"}}),this.count=e.createBuffer({label:"push count",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}apply(e){let t=e.size;if(!t)return;t>this.capacity&&(this.buffer?.destroy(),this.capacity=Math.max(t,2*this.capacity,64),this.buffer=this.device.createBuffer({label:"pushes",size:this.capacity*Cs*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.group=this.device.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.bodies}},{binding:1,resource:{buffer:this.buffer}},{binding:2,resource:{buffer:this.count}}]}));let i=new Float32Array(t*Cs),r=new Uint32Array(i.buffer),s=0;for(let[l,c]of e){let u=s++*Cs;i.set(c.lin,u),r[u+3]=l,i.set(c.offLin,u+4),i.set(c.moment,u+8)}this.device.queue.writeBuffer(this.buffer,0,i),this.device.queue.writeBuffer(this.count,0,new Uint32Array([t,0,0,0]));let n=this.device.createCommandEncoder({label:"pushes"}),a=n.beginComputePass({label:"pushes"});a.setPipeline(this.pipeline),a.setBindGroup(0,this.group),a.dispatchWorkgroups(Math.ceil(t/64)),a.end(),this.device.queue.submit([n.finish()])}destroy(){this.buffer?.destroy(),this.count.destroy()}};function jn(o,e=!1){let t;if(o instanceof Dt)t=new Dt(structuredClone(o.spec));else if(o instanceof Xr)t=new Xr(o.dimensions,o.origin,o.cell,o.grid.slice(),o.bounds,e?o.surfaceTriangles?.slice():void 0);else throw new Error("Unsupported GPU SDF: bake custom fields to voxels first");return t.bounds.min=[...o.bounds.min],t.bounds.max=[...o.bounds.max],t.convex=o.convex,t.centerOfMass=[...o.centerOfMass],t.seeds=o.seeds.map(i=>[...i]),t}var Ja=10,Rs=1e5,In={density:1,friction:.5};function Gr(o){let e=Math.hypot(o[0],o[1],o[2],o[3])||1;return[o[0]/e,o[1]/e,o[2]/e,o[3]/e]}function zs(o,e){return[o[3]*e[0]+o[0]*e[3]+o[1]*e[2]-o[2]*e[1],o[3]*e[1]-o[0]*e[2]+o[1]*e[3]+o[2]*e[0],o[3]*e[2]+o[0]*e[1]-o[1]*e[0]+o[2]*e[3],o[3]*e[3]-o[0]*e[0]-o[1]*e[1]-o[2]*e[2]]}function $a(o,e){return Gr(zs([-o[0],-o[1],-o[2],o[3]],e))}function Nn(o,e){let[t,i,r,s]=[o[0],o[1],o[2],o[3]],n=[2*(i*e[2]-r*e[1]),2*(r*e[0]-t*e[2]),2*(t*e[1]-i*e[0])];return[e[0]+s*n[0]+(i*n[2]-r*n[1]),e[1]+s*n[1]+(r*n[0]-t*n[2]),e[2]+s*n[2]+(t*n[1]-i*n[0])]}var Ts=class{constructor(e,t,i,r,s,n=null){d(this,"world");d(this,"index");d(this,"shape");d(this,"hull");d(this,"size");d(this,"density");d(this,"massProperties");d(this,"friction");d(this,"state");d(this,"written",0);d(this,"addedAt",0);d(this,"reports");d(this,"groups");d(this,"mask");d(this,"isFixed");d(this,"isAlive",!0);d(this,"target",null);if(s.massProperties){let{mass:a,moments:l}=s.massProperties;if(!Array.isArray(l)||l.length!==3||![a,...l].every(c=>Math.fround(c)>0&&Number.isFinite(Math.fround(c))))throw new Error("Mass and principal moments must be finite and positive");this.massProperties=Object.freeze({mass:a,moments:Object.freeze([...l])})}this.world=e,this.index=t,this.shape=i,this.hull=n,this.size=r,this.density=s.density??In.density,this.friction=s.friction??In.friction,this.isFixed=s.fixed??!1,this.groups=s.group??1,this.mask=s.collidesWith??4294967295,this.reports=s.reportContacts??!1,this.state={position:s.position??[0,0,0],rotation:s.rotation??[0,0,0,1],velocity:s.velocity??[0,0,0],angularVelocity:s.angularVelocity??[0,0,0]}}get fixed(){return this.isFixed}get group(){return this.groups}get collidesWith(){return this.mask}setCollisionGroups(e,t=this.mask){this.groups=e,this.mask=t,this.world.refilter(this)}get reportContacts(){return this.reports}set reportContacts(e){this.reports=e,this.world.rewatch(this)}get alive(){return this.isAlive}get position(){return this.world.stateOf(this,Ne,3)}get rotation(){return this.world.stateOf(this,$e,4)}get velocity(){return this.world.stateOf(this,Ke,3)}get angularVelocity(){return this.world.stateOf(this,at,3)}set(e){this.state={position:e.position??this.position,rotation:e.rotation??this.rotation,velocity:e.velocity??this.velocity,angularVelocity:e.angularVelocity??this.angularVelocity},this.world.write(this)}moveTo(e,t){if(this.isAlive){if(!this.isFixed)return this.set({position:e,rotation:t});this.world.move(this,e,t??this.state.rotation)}}setFixed(e){e!==this.isFixed&&(this.state={position:this.position,rotation:this.rotation,velocity:[0,0,0],angularVelocity:[0,0,0]},this.isFixed=e,this.world.write(this))}applyImpulse(e,t){this.isAlive&&Es(this.world.pushesOf(this,!1),e,t)}applyAngularImpulse(e){this.isAlive&&this.world.pushesOf(this,!1).moment.forEach((t,i,r)=>r[i]+=e[i])}applyForce(e,t){this.isAlive&&Es(this.world.pushesOf(this,!0),e,t)}applyTorque(e){this.isAlive&&this.world.pushesOf(this,!0).moment.forEach((t,i,r)=>r[i]+=e[i])}clearForces(){this.world.clearForces(this)}remove(){this.isAlive&&(this.world.assertMutableTopology(),this.isAlive=!1,this.world.removeBody(this))}},Or=class{constructor(e,t,i,r){d(this,"world");d(this,"a");d(this,"b");d(this,"type");d(this,"anchorA");d(this,"anchorB");d(this,"breakForce");d(this,"breakOnPull");d(this,"restRotation");d(this,"yieldForce");d(this,"breakBend");d(this,"stiffness");d(this,"rest");d(this,"slot",-1);d(this,"placed",0);d(this,"state","held");d(this,"pull",0);d(this,"torque",0);d(this,"bent",0);this.world=e,this.a=t,this.b=i,this.type=r.spring?"spring":r.type??"fixed",this.anchorA=r.anchorA??[0,0,0],this.anchorB=r.anchorB??[0,0,0],this.breakForce=r.spring?1/0:r.breakForce??1/0,this.breakOnPull=r.breakOnPull??!1,this.restRotation=r.restRotation??null,this.yieldForce=r.yieldForce??1/0,this.breakBend=r.breakBend??1/0,this.stiffness=r.stiffness??1/0,this.rest=r.restLength??0}get force(){return{linear:this.pull,angular:this.torque}}get bend(){return this.bent}get breakable(){return this.breakForce<1/0||this.breakBend<1/0}update(e){this.pull=e.linear,this.torque=e.angular,this.bent=e.bend}get broken(){return this.state==="broken"}get holding(){return this.state==="held"}remove(){this.state==="held"&&(this.state="removed",this.world.removeJoint(this))}markBroken(){this.state="broken"}};var Di=class o{constructor(e,t,i,r){d(this,"solver");d(this,"device");d(this,"bodyAttribute");d(this,"maxBodies");d(this,"maxSubsteps",4);d(this,"readbackEvery",0);d(this,"slots",[]);d(this,"free",[]);d(this,"appends",[]);d(this,"rewrites",new Set);d(this,"pendingJoints",[]);d(this,"joints",new Set);d(this,"placements",0);d(this,"warned",new Set);d(this,"scratch",new Oi);d(this,"breakListeners",new Set);d(this,"contactListeners",new Set);d(this,"contactWatch",null);d(this,"rewatches",new Set);d(this,"reporting",new Set);d(this,"contactsLive",!1);d(this,"droppedEvents",0);d(this,"gone",[]);d(this,"contactOptions");d(this,"refilters",new Set);d(this,"moves",new Set);d(this,"sliding",new Map);d(this,"stepsThisUpdate",1);d(this,"impulses",new Map);d(this,"forces",new Map);d(this,"pusher");d(this,"raycaster",null);d(this,"snapshot");d(this,"readAt");d(this,"tracked",null);d(this,"writes",0);d(this,"steps",0);d(this,"owed",0);d(this,"reading",null);d(this,"jointsWanted",!1);d(this,"adapting",!1);d(this,"liveVersion",0);d(this,"sdfBridge",null);d(this,"sdfBindings",new Map);d(this,"sdfBroadphase",{});d(this,"sdfDirty",!1);d(this,"sdfError",null);d(this,"sdfState","off");d(this,"destroyed",!1);this.device=e,this.maxBodies=t.maxBodies,this.bodyAttribute=i,this.solver=new Fi(e,this.scratch,{bodyBuffer:r,bodyCapacity:t.maxBodies}),Object.assign(this.solver.params,zr(),{dt:t.dt??1/60,iterations:t.iterations??10}),this.gravity=t.gravity??[0,-9.81,0],this.pusher=new Mr(e,this.solver.bodyBuffer),this.snapshot=new Float32Array(t.maxBodies*re),this.readAt=new Float64Array(t.maxBodies).fill(-1),this.contactOptions={pairs:t.maxContactPairs??8192,events:t.maxContactEvents??4096}}static async create(e){if(!(e.maxBodies>0))throw new Error("World.create: maxBodies must be positive");if(e.renderer){let t=e.renderer;await t.init();let i=t.backend;if(!i.device)throw new Error("World.create: the renderer has no WebGPU device (WebGPU unavailable, or the WebGL fallback in use)");let r=new ar(new Float32Array(e.maxBodies*re),4);i.createStorageAttribute(r);let s=i.get(r).buffer;if(!s)throw new Error("World.create: Three.js made no GPU buffer for the bodies");return new o(i.device,e,r,s)}if(!e.device)throw new Error("World.create: pass a renderer or a device");return new o(e.device,e,null,void 0)}get gravity(){let{up:e,gravity:t}=this.solver.params;return[e[0]*t,e[1]*t,e[2]*t]}set gravity(e){let t=Math.hypot(e[0],e[1],e[2]),i=this.solver.params;i.gravity=-t,t>0&&(i.up=[-e[0]/t,-e[1]/t,-e[2]/t])}get dt(){return this.solver.params.dt}set dt(e){this.solver.params.dt=e}get iterations(){return this.solver.params.iterations}set iterations(e){this.solver.params.iterations=e}async enableSdfCollisions(e=[],t={},i={}){if(this.destroyed||this.sdfState!=="off")throw new Error("SDF collisions already enabled/preparing, or World destroyed");await this.installSdfCollisions(e,t,i)}async updateSdfCollisions(e=[],t={}){if(this.destroyed||this.sdfState!=="on"||!this.sdfBridge)throw new Error("SDF collisions must be enabled and not preparing");await this.installSdfCollisions(e,{...this.sdfBridge.params},{...this.sdfBroadphase,...t})}async installSdfCollisions(e,t,i){let r=this.sdfBridge,s={...i},n={...t};this.sdfState="preparing";try{if(s.maxPairs!==void 0&&(!Number.isSafeInteger(s.maxPairs)||s.maxPairs<1))throw new Error("Invalid SDF broadphase pair capacity");let a=new Map([...this.sdfBindings].filter(([T])=>T.alive)),l=new Set,c=new Map;for(let T of e){if(T.body.world!==this||!T.body.alive||l.has(T.body))throw new Error("Invalid or duplicate SDF body binding");l.add(T.body);let w=c.get(T.field);w||(w=jn(T.field,n.meshVertexContacts),c.set(T.field,w)),a.set(T.body,{field:w,scale:T.scale,rotation:T.rotation?Gr(T.rotation):void 0})}if(this.flush(),!this.solver.bodyCount)throw new Error("SDF collisions require at least one allocated body slot");let u=new Dt({kind:"sphere",radius:.05}),f=[],h=[],p=Array.from({length:this.solver.bodyCount},(T,w)=>{let v=this.slots[w];if(f.push(!!v&&a.has(v)&&a.get(v)===this.sdfBindings.get(v)),!v)return h.push(w),{field:u};let L=a.get(v);if(!L){if(v.shape==="sphere")L={field:new Dt({kind:"sphere",radius:v.size[0]/2})};else if(v.shape==="box")L={field:new Dt({kind:"box",halfExtents:v.size.map(A=>A/2)})};else throw new Error("SDF mode requires an explicit field for each hull in its principal-axis frame");a.set(v,L)}return L}),{SdfCollisionBridge:m}=await import("./sdf-bridge-T5KR3IMJ.js");if(this.destroyed)throw new Error("World destroyed during SDF setup");let{sdfBroadphaseOptions:y}=await import("./sdf-broadphase-GB3JBYGB.js"),g=y(this.device,p,s).maxPairs,b=r?{...s,maxPairs:Math.max(g,r.capacity)}:s;if(this.destroyed)throw new Error("World destroyed during SDF setup");let S=await m.createAutomatic(this.solver,p,n,b);try{if(this.destroyed)throw new Error("World destroyed during SDF setup");r&&S.inheritHistory(r,f),h.length&&this.solver.setFilters(h,h.map(()=>0),h.map(()=>0)),this.solver.setCollisionBackend(S),this.sdfBridge=S,this.sdfBindings=a,this.sdfBroadphase=s,this.sdfDirty=!1,this.sdfError=null}catch(T){throw S.destroy(),T}}finally{this.sdfState=this.sdfBridge?"on":"off"}}async readSdfResults(){if(this.assertSdfReady(),!this.sdfBridge)throw new Error("SDF collisions are not enabled");return this.sdfBridge.readResults()}get sdfCollisionsEnabled(){return this.sdfBridge!==null&&!this.destroyed}get sdfCollisionsNeedUpdate(){return this.sdfDirty}get sdfCollisionCapacity(){return this.sdfBridge?.capacity??0}get sdfCollisionError(){return this.sdfError}async adaptSdfCollisions(e){let t=this.sdfBridge;if(this.destroyed||!t||this.sdfState!=="on"||this.sdfDirty)return!1;let i=e??await this.solver.readCounters();if(this.destroyed||this.sdfBridge!==t||this.sdfState!=="on"||this.sdfDirty||i.pairs<=t.capacity)return!1;let r=t.grown(i.pairs);try{this.solver.setCollisionBackend(r),this.sdfBridge=r,this.sdfError=null}catch(s){throw r.destroy(),s}return!0}disableSdfCollisions(){if(this.sdfState==="preparing")throw new Error("Await SDF setup before disabling it");this.sdfBridge&&this.solver.setCollisionBackend(null),this.sdfBridge=null,this.sdfState="off",this.sdfBindings.clear(),this.sdfDirty=!1,this.sdfError=null}assertMutableTopology(){if(this.sdfState==="preparing")throw new Error("Await SDF setup before adding or removing bodies")}assertSdfReady(){if(this.sdfState==="preparing"||this.sdfDirty)throw new Error("Await updateSdfCollisions before stepping or querying changed SDF bodies")}addBox(e){return this.add("box",e.size,e)}addSphere(e){let t=2*e.radius;return this.add("sphere",[t,t,t],e)}addHull(e){let t=e.shape??(e.points?Br(e.points):null);if(!t)throw new Error("addHull: no hull (pass a shape, or points that aren't flat or all in one place)");let i=e.rotation??[0,0,0,1],r=e.position??[0,0,0],s=Nn(i,t.center),n=[r[0]+s[0],r[1]+s[1],r[2]+s[2]],a=zs(i,t.rotation);return this.add("hull",t.size,{...e,position:n,rotation:a},t)}get hullsEnabled(){return this.solver.hulls}add(e,t,i,r=null){this.assertMutableTopology();let s=this.free.length?this.free[this.free.length-1]:this.solver.bodyCount+this.appends.length;if(s>=this.maxBodies)return null;let n=new Ts(this,s,e,[t[0],t[1],t[2]],i,r);this.free.length&&this.free.pop();for(let a of this.rewrites)a.index===s&&this.rewrites.delete(a);return this.slots[s]=n,n.written=++this.writes,n.addedAt=this.steps+1,n.reportContacts&&this.rewatches.add(n),s>=this.solver.bodyCount?this.appends[s-this.solver.bodyCount]=n:this.rewrites.add(n),this.refilters.add(n),this.sdfBridge&&(this.sdfDirty=!0),this.liveVersion++,n}get bodies(){return this.slots.filter(e=>e!=null)}get version(){return this.liveVersion}write(e){e.alive&&(e.written=++this.writes,this.appends.includes(e)||this.rewrites.add(e))}removeBody(e){this.assertMutableTopology();for(let t of[...this.joints,...this.pendingJoints])(t.a===e||t.b===e)&&t.remove();this.impulses.delete(e),this.forces.delete(e),this.slots[e.index]=null,this.gone[e.index]=e,this.free.push(e.index),e.reportContacts&&this.rewatches.add(e),e.state={position:[Rs+2*e.index,Rs,Rs],rotation:[0,0,0,1],velocity:[0,0,0],angularVelocity:[0,0,0]},e.written=++this.writes,this.rewrites.add(e),this.sdfBridge&&(this.sdfDirty=!0),this.liveVersion++}addJoint(e,t,i={}){this.checkPair(e,t,"addJoint");let{rest:r,yieldForce:s,breakBend:n,...a}=i;if(i.type==="ball"&&(r!==void 0||s!==void 0||n!==void 0))throw new Error("addJoint: a ball joint has no angle lock to hold a turn or to bend: 'rest', 'yieldForce' and 'breakBend' are for fixed joints");if(s!==void 0&&!(s>=0))throw new Error(`addJoint: yieldForce is a force of at least 0, not ${s}`);if(n!==void 0&&(Ss(n,"addJoint"),n<1/0&&!(s!==void 0&&s<1/0)))throw new Error("addJoint: breakBend limits how far a plastic joint bends: it needs a yieldForce");let l=i.breakForce??1/0;if(!(l>=0))throw new Error(`addJoint: breakForce is a force of at least 0, not ${l}`);let c=r==null?void 0:r==="current"?Rr($a(e.rotation,t.rotation),"addJoint: rest 'current' (from the bodies' rotations)"):Rr(r,"addJoint: rest");s!==void 0&&s<1/0&&l<1/0&&(s>=l?this.warnOnce("never yields",`addJoint: yieldForce (${s}) is not below breakForce (${l}), so the joint breaks before it can yield and never bends: lower yieldForce, or raise breakForce`):!i.breakOnPull&&!(n!==void 0&&n<1/0)&&this.warnOnce("sudden jumps only",`addJoint: breakForce (${l}) is above yieldForce (${s}), and a joint that yields is cut back to its yield every iteration: it breaks only on a sudden jump of its torque, never under a sustained overload. Add breakBend (the bend, in radians, past which it breaks) or breakOnPull (breakForce then limits its pull too, in newtons) to have a load tear it`));let u=new Or(this,e,t,{...a,restRotation:c,yieldForce:s,breakBend:n});return this.pendingJoints.push(u),u}addSpring(e,t,i){this.checkPair(e,t,"addSpring");let r=i.anchorA??[0,0,0],s=i.anchorB??[0,0,0],n=(f,h)=>{let p=Nn(f.rotation,h),m=f.position;return[m[0]+p[0],m[1]+p[1],m[2]+p[2]]},[a,l]=[n(e,r),n(t,s)],c=i.rest??Math.hypot(a[0]-l[0],a[1]-l[1],a[2]-l[2]),u=new Or(this,e,t,{anchorA:r,anchorB:s,stiffness:i.stiffness,restLength:c,spring:!0});return this.pendingJoints.push(u),u}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),console.warn(`three-avbd: ${t}`))}checkPair(e,t,i){if(!e.alive||!t.alive)throw new Error(`${i}: both bodies must be in the world`);if(e.world!==this||t.world!==this)throw new Error(`${i}: bodies of another world`)}onBreak(e){return this.breakListeners.add(e),()=>this.breakListeners.delete(e)}onContact(e){return this.contactListeners.add(e),()=>this.contactListeners.delete(e)}get droppedContactEvents(){return this.droppedEvents}rewatch(e){e.alive&&this.rewatches.add(e)}removeJoint(e){if(e.slot<0){this.pendingJoints=this.pendingJoints.filter(t=>t!==e);return}this.joints.delete(e),this.solver.releaseJoints([e.slot])}get stepCount(){return this.steps}update(e){this.owed+=Math.max(0,e),this.stepsThisUpdate=Math.max(1,Math.min(this.maxSubsteps,Math.floor(this.owed/this.dt)));let t=0;for(;this.owed>=this.dt&&t<this.maxSubsteps;)this.step(),this.owed-=this.dt,t++;return this.stepsThisUpdate=1,this.owed=Math.min(this.owed,this.dt),t}step(e={}){this.assertSdfReady();let t=this.moves.size>0;if(this.flush(),this.push(),this.solver.step(t?{}:e),this.steps++,this.contactWatch&&(this.reporting.size||this.contactsLive)&&(this.contactWatch.run(this.sdfBridge?.contactEventStorage()??this.solver.contactStorage,this.solver.manifoldCapacity,this.steps,this.dt),this.contactsLive=this.reporting.size>0),this.steps%Ja===0&&!this.adapting){this.adapting=!0;let i=this.sdfBridge,r=i?this.solver.readCounters().then(n=>this.destroyed||this.sdfBridge!==i?!1:(this.solver.adaptColors(n),this.sdfBroadphase.autoGrow!==!1&&!this.sdfError?this.adaptSdfCollisions(n):!1)):this.solver.readCounters().then(n=>{!this.destroyed&&!this.sdfBridge&&this.sdfState==="off"&&this.solver.adapt(n)});(i?r.catch(n=>{this.sdfBridge===i&&(this.sdfError=n instanceof Error?n:new Error(String(n)))}):r).finally(()=>{this.adapting=!1})}this.readbackEvery>0&&this.steps%this.readbackEvery===0&&!this.reading&&this.read(this.tracked??void 0)}pushesOf(e,t){let i=t?this.forces:this.impulses,r=i.get(e);return r||i.set(e,r=ks()),r}move(e,t,i){if(this.appends.includes(e)||this.rewrites.has(e)){e.state={...e.state,position:t,rotation:i},e.written=++this.writes;return}e.target={position:t,rotation:Gr(i)},this.moves.add(e)}refilter(e){e.alive&&this.refilters.add(e)}clearForces(e){this.forces.delete(e)}push(){if(!this.impulses.size&&!this.forces.size)return;let e=new Map;for(let[i,r]of this.impulses)e.set(i.index,r);let t=this.dt;for(let[i,r]of this.forces){let s=e.get(i.index)??ks();for(let n=0;n<3;n++)s.lin[n]+=r.lin[n]*t,s.offLin[n]+=r.offLin[n]*t,s.moment[n]+=r.moment[n]*t;e.set(i.index,s)}this.pusher.apply(e),this.impulses.clear()}flush(){if(this.appends.length){if(this.solver.addBodies(this.appends.map(t=>this.rigid(t)))!==this.appends[0].index)throw new Error("three-avbd: body slots out of step with the solver");this.appends=[]}if(this.rewrites.size){let e=[...this.rewrites].sort((t,i)=>t.index-i.index);this.solver.rewriteBodies(e.map(t=>t.index),e.map(t=>this.rigid(t))),this.rewrites.clear()}if(this.slide(),this.rewatches.size){let e=[...this.rewatches];this.contactWatch??(this.contactWatch=new Tr(this.device,this.solver.bodyBuffer,this.maxBodies,this.contactOptions.pairs,this.contactOptions.events));let t=e.map(i=>i.alive&&i.reportContacts);this.contactWatch.setWatched(e.map(i=>i.index),t),e.forEach((i,r)=>t[r]?this.reporting.add(i):this.reporting.delete(i)),this.rewatches.clear()}if(this.refilters.size){let e=[...this.refilters].filter(t=>t.alive).sort((t,i)=>t.index-i.index);this.solver.setFilters(e.map(t=>t.index),e.map(t=>t.group),e.map(t=>t.collidesWith)),this.refilters.clear()}if(this.pendingJoints.length){let e=this.pendingJoints;this.pendingJoints=[];try{let t=e.filter(s=>s.type==="spring"),i=e.filter(s=>s.type!=="spring"),r=(s,n)=>s.forEach((a,l)=>{a.slot=n[l],a.placed=++this.placements,this.joints.add(a)});i.length&&r(i,this.solver.appendJoints(i.map(s=>({a:s.a.index,b:s.b.index,rA:s.anchorA,rB:s.anchorB,angular:s.type==="ball"?0:void 0,fracture:s.breakForce,linear:s.breakOnPull,rest:s.restRotation??void 0,yield:s.yieldForce<1/0?s.yieldForce:void 0,breakBend:s.breakBend<1/0?s.breakBend:void 0})))),t.length&&r(t,this.solver.appendSprings(t.map(s=>({a:s.a.index,b:s.b.index,rA:s.anchorA,rB:s.anchorB,stiffness:s.stiffness,rest:s.rest}))))}finally{for(let t of e)t.slot<0&&t.remove()}}}slide(){let e=this.solver.bodyBuffer,t=(i,r,s)=>{let n=i.index*re;this.device.queue.writeBuffer(e,(n+Ke)*4,new Float32Array([r[0],r[1],r[2]])),this.device.queue.writeBuffer(e,(n+at)*4,new Float32Array([s[0],s[1],s[2]]))};for(let[i,r]of this.sliding)r>1?this.sliding.set(i,r-1):(this.sliding.delete(i),i.alive&&!this.moves.has(i)&&(t(i,[0,0,0],[0,0,0]),i.state={...i.state,velocity:[0,0,0],angularVelocity:[0,0,0]}));for(let i of this.moves){if(!i.alive||!i.target)continue;let r=this.stepsThisUpdate*this.dt,[s,n]=[i.state.position,i.state.rotation],{position:a,rotation:l}=i.target,c=[(a[0]-s[0])/r,(a[1]-s[1])/r,(a[2]-s[2])/r],u=zs(l,[-n[0],-n[1],-n[2],n[3]]);u[3]<0&&(u=[-u[0],-u[1],-u[2],-u[3]]);let f=[2*u[0]/r,2*u[1]/r,2*u[2]/r];t(i,c,f),i.state={position:a,rotation:l,velocity:c,angularVelocity:f},i.written=++this.writes,i.target=null,this.sliding.set(i,this.stepsThisUpdate)}this.moves.clear()}rigid(e){let t=!e.alive,i=e.fixed||t?0:e.density,{position:r,rotation:s,velocity:n,angularVelocity:a}=e.state,l=t?new bt(this.scratch,[.1,.1,.1],0,0,r):e.shape==="sphere"?ys(this.scratch,e.size[0]/2,i,e.friction,r,n):e.hull?bs(this.scratch,e.hull,i,e.friction,r,s,n):new bt(this.scratch,e.size,i,e.friction,r,n);return!t&&!e.fixed&&e.massProperties&&(l.mass=e.massProperties.mass,l.moment.set(e.massProperties.moments)),l.positionAng.set(Gr(s)),t||l.velocityAng.set(a),this.scratch.bodies.length=0,l}async raycast(e,t,i={}){return(await this.raycasts([{origin:e,direction:t,maxDistance:i.maxDistance}],i))[0]}async raycasts(e,t={}){this.assertSdfReady(),this.flush();let i=this.slots.slice(0,this.solver.bodyCount);return this.sdfBridge||(this.raycaster??(this.raycaster=new Ko(this.device))),(await(this.sdfBridge?this.sdfBridge.raycasts(e,(t.ignore??[]).map(s=>s.index),t.collidesWith??4294967295):this.raycaster.cast(this.solver.bodyBuffer,this.solver.hullStorage,this.solver.filterStorage,this.solver.bodyCount,e,(t.ignore??[]).map(s=>s.index),t.collidesWith??4294967295))).map(s=>s?{body:i[s.index]??null,distance:s.distance,point:s.point,normal:s.normal}:null)}read(e){if(this.reading)return this.reading;this.flush();let t=this.writes,i=this.jointsWanted||[...this.joints].some(s=>s.breakable||s.yieldForce<1/0);this.jointsWanted=!1;let r=this.placements;return this.reading=(async()=>{let[,s,n]=await Promise.all([this.readBodies(e,t),i?this.solver.readJoints():Promise.resolve(null),this.contactWatch?.read()??Promise.resolve(null)]);if(s){let a=[],l={linear:0,angular:0,broken:!1,rest:[0,0,0,1],bend:0};for(let c of this.joints)c.type==="spring"||c.placed>r||(rs(s,c.slot,l),c.update(l),l.broken&&c.breakable&&a.push(c));if(a.length){for(let c of a)this.joints.delete(c),c.markBroken();this.solver.releaseJoints(a.map(c=>c.slot));for(let c of a)for(let u of this.breakListeners)u(c)}}if(n){this.droppedEvents+=n.dropped;let a=(l,c)=>{let u=this.slots[l];if(u&&u.addedAt<=c)return u;let f=this.gone[l];return f&&f.addedAt<=c?f:null};for(let l of n.events){let c=l.kind===Pr?l.step:l.step-1,[u,f]=[a(l.a,c),a(l.b,c)];if(!u||!f)continue;let h={type:l.kind===Pr?"begin":"end",a:u,b:f,point:l.point,normal:l.normal,impulse:l.impulse,step:l.step};for(let p of this.contactListeners)p(h)}}})().finally(()=>this.reading=null),this.reading}async readJoints(){for(;this.reading;)await this.reading;this.jointsWanted=!0,await this.read([])}track(e){this.tracked=e}async readBodies(e,t){if(!e){let l=await this.solver.readBodies();this.snapshot.set(l),this.readAt.fill(t,0,l.length/re);return}let i=[...new Set(e.filter(l=>l.alive&&l.index<this.solver.bodyCount).map(l=>l.index))].sort((l,c)=>l-c);if(!i.length)return;let r=re*4,s=this.device.createBuffer({size:i.length*r,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),n=this.device.createCommandEncoder({label:"read bodies"});for(let l=0;l<i.length;){let c=l+1;for(;c<i.length&&i[c]===i[c-1]+1;)c++;n.copyBufferToBuffer(this.solver.bodyBuffer,i[l]*r,s,l*r,(c-l)*r),l=c}this.device.queue.submit([n.finish()]),await s.mapAsync(GPUMapMode.READ);let a=new Float32Array(s.getMappedRange().slice(0));s.unmap(),s.destroy(),i.forEach((l,c)=>{this.snapshot.set(a.subarray(c*re,(c+1)*re),l*re),this.readAt[l]=t})}stateOf(e,t,i){if(this.readAt[e.index]>=e.written){let l=e.index*re+t;return Array.from(this.snapshot.subarray(l,l+i))}let{position:r,rotation:s,velocity:n,angularVelocity:a}=e.state;return[...t===Ne?r:t===$e?s:t===Ke?n:a]}destroy(){this.destroyed=!0,this.pusher.destroy(),this.contactWatch?.destroy(),this.solver.destroy()}};var Vi=9.81,Fr=1/60,Wn=12,pi=4,Ui=3e38,Ps=90,Ka=30,Qa=[60,75,90];function Ms(o,e){let t=o[e.a],i=o[e.b];return{anchorA:bi(sr(t.rot),rr(e.at,t.pos)),anchorB:bi(sr(i.rot),rr(e.at,i.pos)),rest:vo(sr(t.rot),i.rot)}}var _r=class o{constructor(e,t,i,r,s){d(this,"world");d(this,"pieces");d(this,"welds");d(this,"bodies");d(this,"joints");d(this,"springs",[]);d(this,"loadLin");d(this,"loadAng");d(this,"strength");d(this,"yieldAt");d(this,"mass");d(this,"weldsOf");d(this,"pieceAt",new Map);d(this,"weldOf",new Map);d(this,"broken",0);d(this,"order",[]);d(this,"mending",[]);d(this,"settled",0);d(this,"waiting",null);d(this,"armed",!1);d(this,"tuning");d(this,"kept",null);d(this,"first",null);this.world=e,this.pieces=t.pieces,this.welds=t.welds,this.bodies=i,this.joints=r,this.tuning=s,this.loadLin=new Float32Array(t.welds.length),this.loadAng=new Float32Array(t.welds.length),this.strength=new Float32Array(t.welds.length),this.yieldAt=new Float32Array(t.welds.length),this.mass=new Float32Array(t.pieces.map(n=>n.size[0]*n.size[1]*n.size[2]*(n.density??ti[n.mat].density)*s.density)),this.weldsOf=t.pieces.map(()=>[]),t.welds.forEach((n,a)=>{this.weldsOf[n.a].push(a),this.weldsOf[n.b].push(a)}),i.forEach((n,a)=>n&&this.pieceAt.set(n.index,a)),r.forEach((n,a)=>this.weldOf.set(n,a))}static build(e,t,i){e.gravity=[0,0,0];let r=t.pieces.map(a=>{let l=ti[a.mat];return e.addBox({size:a.size,position:a.pos,rotation:a.rot,density:(a.density??(l.density||1))*i.density,friction:Math.min(1.5,l.friction*i.friction),fixed:a.fixed,group:a.mat==="ground"?1|pi:1})}),s=t.welds.map(a=>e.addJoint(r[a.a],r[a.b],Ms(t.pieces,a))),n=new o(e,t,r,s,i);for(let a of t.welds){let l=t.pieces[a.a],c=t.pieces[a.b];l.fixed||c.fixed||!l.manual&&!c.manual||bo(l,c)>.006&&n.springs.push(e.addSpring(r[a.a],r[a.b],{stiffness:1e-6,rest:0}))}return n}get progress(){return this.armed?1:Math.min(.99,this.settled/Ps)}get pendingSettlement(){return this.waiting}settle(e){if(this.armed)return!0;if(this.waiting)return!1;for(let t=0;t<e&&this.settled<Ps;t++)if(this.settled++,this.world.gravity=[0,0,-Vi*Math.min(1,this.settled/Ka)],this.world.step(),Qa.includes(this.settled))return this.waiting=this.world.readJoints().then(()=>{this.joints.forEach((i,r)=>{if(!i)return;let s=i.force;this.loadLin[r]=Math.max(this.loadLin[r],s.linear),this.loadAng[r]=Math.max(this.loadAng[r],s.angular)}),this.waiting=this.settled>=Ps?this.arm().then(()=>void(this.armed=!0)):null}),!1;return!1}async arm(){let{strength:e,rules:t}=this.tuning,i=e,r=this.world.solver,s=await r.readJoints();this.welds.forEach((a,l)=>{let c=this.joints[l];if(!c)return;let u={...ir[a.kind],...t?.[a.kind]},f=u.pull,h=f?Math.max(this.loadLin[l],this.loadAng[l]):this.loadAng[l],p=[a.a,a.b].filter(x=>!this.pieces[x].fixed),m=Vi*Math.min(...p.map(x=>this.mass[x])),y=Math.min(...p.map(x=>Vi*this.mass[x]*Math.max(.1,Math.hypot(...rr(a.at,this.pieces[x].pos))))),g=this.pieces[a.a].size,b=this.pieces[a.b].size,S=(g[0]+b[0])**2+(g[1]+b[1])**2+(g[2]+b[2])**2,T=y/S,w=u.floor*i*(f?Math.max(m,T):T),v=Math.max(w,u.margin*e*h);this.strength[l]=v;let L=u.yieldMargin!==void 0&&u.bend!==void 0,A=L?Math.min(v*.9,Math.max((u.yieldFloor??0)*i*T,u.yieldMargin*this.loadAng[l])):Ui;this.yieldAt[l]=L?A:1/0;let _=c.slot*W;s[_+Ce+3]=f?-v:v,s[_+gt]=A,s[_+vt]=L?u.bend:Ui,Object.assign(c,{breakForce:v,breakOnPull:f,yieldForce:L?A:1/0,breakBend:L?u.bend:1/0})});let n=r.jointBuffer;this.world.device.queue.writeBuffer(n,0,s.buffer,s.byteOffset,s.byteLength)}remove(){let e=this.world.solver,t=e.releaseJoints,i=[];e.releaseJoints=r=>i.push(...Array.from(r));try{for(let r of this.joints)r?.remove();for(let r of this.springs)r.remove()}finally{e.releaseJoints=t}i.length&&t.call(e,i);for(let r of this.bodies)r?.remove();this.bodies.fill(null),this.joints.fill(null)}weldOfJoint(e){return this.weldOf.get(e)??-1}markBroken(e){let t=this.weldOf.get(e)??-1;return t>=0&&this.joints[t]&&(this.joints[t]=null,this.broken++,this.order.push(t),this.wake(this.welds[t].a),this.wake(this.welds[t].b)),t}reweld(e){let t=this.welds[e],i=this.bodies[t.a],r=this.bodies[t.b];if(this.joints[e]||!i||!r)return!1;let s=Ms(this.pieces,t),n=bi(i.rotation,s.anchorA),a=bi(r.rotation,s.anchorB);if(Math.hypot(i.position[0]+n[0]-r.position[0]-a[0],i.position[1]+n[1]-r.position[1]-a[1],i.position[2]+n[2]-r.position[2]-a[2])>.25)return!1;let l={...ir[t.kind],...this.tuning.rules?.[t.kind]},c=this.world.addJoint(i,r,Ms(this.pieces,t));return this.joints[e]=c,this.weldOf.set(c,e),this.broken=Math.max(0,this.broken-1),this.mending.push(e),!0}keep(e=null){let t=e?[...e]:null;return this.world.solver.readJoints().then(i=>{if(this.first||(this.first=new Float32Array(this.welds.length*W),this.joints.forEach((r,s)=>{r&&r.slot>=0&&(r.slot+1)*W<=i.length&&this.first.set(i.subarray(r.slot*W,(r.slot+1)*W),s*W)})),!this.kept||!t){this.kept=Float32Array.from(i);return}if(this.kept.length<i.length){let r=new Float32Array(i.length);r.set(this.kept),this.kept=r}for(let r of t){let s=this.joints[r];if(!s)continue;let n=s.slot*W;n+W<=i.length&&this.kept.set(i.subarray(n,n+W),n)}})}recall(e){if(!this.kept)return 0;let t=this.world.solver.jointBuffer,i=0;for(let r of e){let s=this.joints[r];if(!s)continue;let n=s.slot*W;n+W>this.kept.length||(this.world.device.queue.writeBuffer(t,n*4,this.kept,n,W),i++)}return i}remakeAll(){let e=0;return this.welds.forEach((t,i)=>{!this.joints[i]&&this.reweld(i)&&e++}),this.order.length=0,e}renew(){if(!this.first||!this.kept)return!1;let e=0;for(let i of this.joints)if(i){if(i.slot<0)return!1;e=Math.max(e,(i.slot+1)*W)}if(this.rearm(),this.kept.length<e){let i=new Float32Array(e);i.set(this.kept),this.kept=i}let t=this.world.solver.jointBuffer;return this.joints.forEach((i,r)=>{if(!i)return;let s=i.slot*W;this.kept.set(this.first.subarray(r*W,(r+1)*W),s),this.world.device.queue.writeBuffer(t,s*4,this.first,r*W,W)}),!0}remake(e){let t=this.joints[e];return t?(t.remove(),this.weldOf.delete(t),this.joints[e]=null,this.broken++,this.reweld(e)):!1}holdAbout(){if(!this.mending.length)return 0;let e=new Set;for(let n of this.mending)e.add(this.welds[n].a),e.add(this.welds[n].b);for(let n=0;n<2;n++)for(let a of[...e])for(let l of this.weldsOf[a])e.add(this.welds[l].a),e.add(this.welds[l].b);let t=new Set(this.mending),i=this.world.solver.jointBuffer,r=new Float32Array([Ui]),s=0;for(let n of e)for(let a of this.weldsOf[n]){if(t.has(a))continue;t.add(a);let l=this.joints[a];if(!l||!(this.strength[a]>0))continue;let c=l.slot*W;for(let u of[c+Ce+3,c+gt,c+vt])this.world.device.queue.writeBuffer(i,u*4,r);Object.assign(l,{breakForce:1/0,breakOnPull:!1,yieldForce:1/0,breakBend:1/0}),this.mending.push(a),s++}return s}rearm(e=1/0){let t=this.world.solver.jointBuffer,i=new Float32Array(1),r=(n,a)=>{i[0]=a,this.world.device.queue.writeBuffer(t,n*4,i)},s=0;for(let n of this.mending.splice(0,e)){let a=this.joints[n];if(!a||!(this.strength[n]>0))continue;let l=this.welds[n],c={...ir[l.kind],...this.tuning.rules?.[l.kind]},u=!!c.pull,f=c.yieldMargin!==void 0&&c.bend!==void 0&&this.yieldAt[n]<1/0,h=this.strength[n],p=a.slot*W;r(p+Ce+3,u?-h:h),r(p+gt,f?this.yieldAt[n]:Ui),r(p+vt,f?c.bend:Ui),Object.assign(a,{breakForce:h,breakOnPull:u,yieldForce:f?this.yieldAt[n]:1/0,breakBend:f?c.bend:1/0}),s++}return this.mending.length}cut(e){let t=this.joints[e];return t?(t.remove(),this.joints[e]=null,this.broken++,this.order.push(e),this.wake(this.welds[e].a),this.wake(this.welds[e].b),!0):!1}wake(e){let t=this.bodies[e];!t||this.pieces[e].fixed||t.applyImpulse([0,0,-this.mass[e]*.15])}holding(e){return this.weldsOf[e].filter(t=>this.joints[t])}release(e){let t=0;for(let i of this.weldsOf[e])this.cut(i)&&t++;return t}addLoose(e,t){let i=this.pieces.length;this.pieces.push({...e,id:i}),this.bodies.push(t),this.weldsOf.push([]);let r=new Float32Array(this.mass.length+1);return r.set(this.mass),r[i]=e.size[0]*e.size[1]*e.size[2]*(e.density??ti[e.mat].density)*this.tuning.density,this.mass=r,this.pieceAt.set(t.index,i),i}position(e){let t=this.bodies[e];return t?t.position:this.pieces[e].pos}};var Hi=40,ut=4,Dr=1.1,Ya=768,Os=(Hi*2/ut)**2+Ya;function Gs(o,e,t,i){let r=i/2,s=o(e,t),n=(o(e+r,t)-o(e-r,t))/i,a=(o(e,t+r)-o(e,t-r))/i,l=Math.hypot(n,a,1),c=-n/l,u=a/l,f=1/l,h=Math.hypot(c,u,1+f),p=i*Math.min(l,1.4);return{position:[e-c*Dr/2,-t-u*Dr/2,s-f*Dr/2-.015],rotation:[-u/h,c/h,0,(1+f)/h],size:[p,p,Dr],error:Math.max(...[-r,0,r].flatMap(m=>[-r,0,r].map(y=>Math.abs(o(e+m,t+y)-s-n*m-a*y))))}}function qn(o,e,t,i){let r=Gs(o,e,t,i);if(r.error<.14||i<=1)return[r];let s=i/4;return[-s,s].flatMap(n=>[-s,s].flatMap(a=>qn(o,e+n,t+a,i/2)))}function Jn(o,e){let t=[],i=new Set,r=0,s=0;function n(u){return u.map(({position:f,rotation:h,size:p})=>{let m=o.addBox({position:f,rotation:h,size:p,fixed:!0,group:pi,collidesWith:1,friction:ti.ground.friction});if(!m)throw new Error("The WebGPU floor ran out of body slots");return r++,m})}function a(u,f){for(let h of u.bodies)h.remove();r-=u.bodies.length,u.bodies=n(f)}for(let u=-Hi+ut/2;u<Hi;u+=ut)for(let f=-Hi+ut/2;f<Hi;f+=ut){let h=Gs(e.ground,u,f,ut);t.push({x:u,z:f,initial:h,bodies:n([h])})}function l(){for(let u of i)a(u,[u.initial]);i.clear(),s=0}function c(){let u=e.scars??[];if(u.length===s)return!1;u.length<s&&l();let f=u.slice(s);s=u.length;for(let h of t){let{x:p,z:m}=h;if(!f.some(b=>{let S=Math.max(0,Math.abs(p-b.x)-ut/2),T=Math.max(0,Math.abs(m-b.z)-ut/2);return Math.hypot(S,T)<=b.r*2.4}))continue;let y=qn(e.ground,p,m,ut),g=Os-r+h.bodies.length;a(h,y.length<=g?y:[Gs(e.ground,p,m,ut)]),i.add(h)}return!0}return{sync:c,reset:l,count:()=>r}}var mi=[0,0,0],$n=([o,e,t],i)=>i.set(o,t,-e),_s=({x:o,y:e,z:t})=>[o,-t,e],Xa=()=>new Promise(o=>setTimeout(o,0));function Za(o,e,t){if(o.pieces.length!==e.length||e.some((s,n)=>s.id!==n))throw new Error("The AVBD Builder and presentation pieces must share ordered IDs");let i=new yo;i.pieces.push(...o.pieces),i.welds.push(...o.welds);let r=[];for(let s of e){let n=i.pieces[s.id];if(!s.floor||n.fixed)continue;let[a,l,c]=n.pos,u=c-n.size[2]/2,f=i.box("ground",[a,l,u-.2],[.4,.4,.4],{fixed:!0,role:"footing"}),h=i.welds.length;i.weld(s.id,f,[a,l,u],"footing"),r.push({anchor:f,weld:h,x:a,z:-l,ground:t.ground(a,-l)})}return{layout:i,foundations:r}}async function el(o){for(;!o.settle(6);)await(o.pendingSettlement??Xa());await o.keep()}async function Kn({builder:o,pieces:e,terrain:t,onFailure:i}){let r,s,n="initializing",a,l;function c(u){n==="failed"||n==="disposed"||(a=u instanceof Error?u:new Error(u?.message||String(u)),n="failed",l?.(),i?.(a))}try{let N=function(k){A.set(k.rot.x,k.rot.y,k.rot.z),L.setFromEuler(A);let{x:D,y:H,z:J,w:K}=L;return[D,-J,H,K]},Y=function(k){return!k||n!=="ready"||e[k.id]!==k||f.pieces[k.id].fixed?null:g[k.id]},Q=function(){R=!0,F=0},$=function(k){let D=Y(k);return!D||_.has(k.id)?!1:(y.release(k.id),D.setFixed(!0),D.setCollisionGroups(0,0),D.reportContacts=!1,_.add(k.id),x[k.id]++,k.state="bound",Q(),ee(k))},ee=function(k){let D=Y(k);return!D||!_.has(k.id)?!1:(D.set({position:_s(k.pos),rotation:N(k),velocity:mi,angularVelocity:mi}),!0)},Z=function(k){let D=Y(k);if(!D)return!1;_.delete(k.id),y.release(k.id),D.setFixed(!1),D.setCollisionGroups(...b[k.id]),D.reportContacts=!0;let H=k.phase??0;D.set({position:_s(k.pos),rotation:N(k),velocity:mi,angularVelocity:[Math.sin(H)*2.4,Math.cos(H)*1.9,Math.sin(H*.6)*2.1]});let J=y.mass[k.id];return D.applyImpulse(_s(k.vel).map(K=>K*J)),x[k.id]++,E[k.id]=0,k.state="loose",k.owner=null,j++,Q(),!0},fe=function(k,D,H,J){$n(D,k.pos),$n(J,k.vel),L.set(H[0],H[2],-H[1],H[3]),A.setFromQuaternion(L),k.rot.set(A.x,A.y,A.z)},ie=function(k,D){let H=!1;for(let J of e){let{id:K}=J;if(_.has(K)||x[K]!==k[K]||f.pieces[K].fixed)continue;let se=g[K],_e=se.position,st=se.rotation,ot=se.velocity,At=Math.hypot(...se.angularVelocity);if(![..._e,...st,...ot,At].every(Number.isFinite))throw new Error(`WebGPU returned an invalid body pose for piece ${K}`);let nt=Math.hypot(...ot);H||(H=nt>.13||At>.24),fe(J,_e,st,ot);let Fe=J.pos.distanceToSquared(J.home),ae=f.pieces[K].rot,Wi=st.reduce((na,aa,la)=>na+aa*ae[la],0),qi=Math.abs(Wi)<.994;J.state==="standing"&&(Fe>.12**2||qi)&&(J.state="loose"),J.state!=="standing"&&(nt>.17||At>.28?E[K]=0:E[K]+=D,J.state=E[K]>.55?"settled":"loose")}H||_.size||D===0?F=0:F+=D,F>2.5&&(R=!1)},te=function(k){if(!k.length&&!T.size)return;let D=new Set;for(let H of k){let J=H.x+","+H.z;D.add(J);let K=H.maxHeight??H.h,se=H.y+H.h,_e=T.get(J);if(_e){Math.abs(se-_e.top)>.005&&(_e.body.set({position:[H.x,-H.z,se-K/2]}),_e.top=se,Q());continue}let st=s.addBox({position:[H.x,-H.z,se-K/2],size:[H.r*1.8,H.r*1.8,K],fixed:!0,group:w,collidesWith:1,friction:.75});if(!st)throw new Error("No GPU body slot available for a growing tree");T.set(J,{body:st,top:se}),Q()}for(let[H,{body:J}]of T)D.has(H)||(J.remove(),T.delete(H),Q())},it=function(k,D=[]){if(n!=="ready"||!Number.isFinite(k)||k<=0)return!1;try{if(te(D),S.sync()){for(let K of h)t.ground(K.x,K.z)<K.ground-.12&&y.cut(K.weld);Q()}if(!R||(O=Math.min(2*Fr,O+k),P))return!1;let H=s.update(O)*Fr;if(O=0,!H)return!1;let J=x.slice();return P=s.read(g).then(()=>{n==="ready"&&(ie(J,H),G++)}).catch(c).finally(()=>{P=null}),!0}catch(H){return c(H),!1}},Ee=function(){if(C)return C;if(n!=="ready")return Promise.resolve(!1);n="resetting",V++,O=0,_.clear(),E.fill(0);for(let k of e){let D=f.pieces[k.id];fe(k,D.pos,D.rot,mi),k.state="standing",k.owner=null}return C=(async()=>{if(await P,n!=="resetting")return!1;te([]),v=0,S.reset();for(let[k,D]of g.entries()){let H=f.pieces[k],J=s.pushesOf(D,!1);J.lin.fill(0),J.offLin.fill(0),J.moment.fill(0),D.setFixed(H.fixed),D.reportContacts=!1,D.setCollisionGroups(...b[k]),D.set({position:H.pos,rotation:H.rot,velocity:mi,angularVelocity:mi})}if(y.remakeAll(),await s.read([]),n!=="resetting")return!1;if(!y.renew())throw new Error("The AVBD weld snapshot could not be restored");return await s.read(g),n!=="resetting"?!1:(I=0,U=null,j=0,R=!1,n="ready",!0)})().catch(k=>(c(k),!1)).finally(()=>{C=null}),C},rt=function(){return M??(M=(async()=>{await(C??P);try{await r.queue.onSubmittedWorkDone()}catch{}try{s.destroy()}finally{r.destroy(),B=!0}})()),M},xt=function(){return n!=="failed"&&(n="disposed"),rt()},X=function(){let k=u.info;return{status:n,backend:"three-avbd WebGPU",adapter:{vendor:k?.vendor,architecture:k?.architecture,fallback:k?.isFallbackAdapter??null},bodies:g.length,foundations:h.length,trunks:T.size,trunkContacts:v,terrainTiles:S.count(),welds:y.joints.filter(Boolean).length,broken:y.broken,held:_.size,steps:s.stepCount,reads:G,launches:j,floorContacts:I,lastFloorHeight:U,generation:V,sleeping:!R,resourcesReleased:B,failure:a?.message}},u=await globalThis.navigator?.gpu?.requestAdapter({powerPreference:"high-performance"});if(!u)return c(new Error("WebGPU did not provide a compute adapter")),null;r=await u.requestDevice({requiredLimits:{maxStorageBufferBindingSize:Math.min(2**30,u.limits.maxStorageBufferBindingSize),maxBufferSize:Math.min(2**30,u.limits.maxBufferSize),maxStorageBuffersPerShaderStage:Math.min(10,u.limits.maxStorageBuffersPerShaderStage)}}),r.addEventListener("uncapturederror",({error:k})=>c(k)),r.lost.then(({reason:k,message:D})=>{c(new Error(`WebGPU device lost (${k})${D?`: ${D}`:""}`))});let{layout:f,foundations:h}=Za(o,e,t),p=Math.ceil((f.pieces.length+Os+32)/256)*256;s=await Di.create({device:r,maxBodies:p,gravity:[0,0,-Vi],iterations:Wn,dt:Fr}),s.maxSubsteps=2;let m=s.solver;m.allocateContacts(Math.max(m.contactCapacity,p*40),Math.max(m.pairCapacity,p*12),Math.max(m.manifoldCapacity,p*8));let y=_r.build(s,f,{strength:.6,density:1,friction:1}),g=y.bodies.slice(0,e.length),b=g.map(({group:k,collidesWith:D})=>[k,D]);for(let{anchor:k}of h)y.bodies[k].setCollisionGroups(0,0);let S=Jn(s,t),T=new Map,w=8,v=0,L=new Qs,A=new Zs,_=new Set,x=new Uint32Array(e.length),E=new Float32Array(e.length),P,C,M,B=!1,R=!1,O=0,F=0,G=0,j=0,I=0,U=null,V=0;s.onBreak(k=>y.markBroken(k)),s.onContact(k=>{n!=="ready"||k.type!=="begin"||((k.a.group|k.b.group)&w&&v++,!(!(k.a.group&pi)&&!(k.b.group&pi))&&(I++,U=k.point[2]))});async function Ie(){return await(M??C??P),n==="ready"}r.pushErrorScope("validation");try{await el(y),await s.read(g)}finally{let k=await r.popErrorScope();if(k)throw new Error(k.message)}if(n==="failed")throw a;return n="ready",ie(x,0),G++,l=()=>{rt().catch(console.error)},{step:it,capture:$,bind:ee,launch:Z,reset:Ee,flush:Ie,dispose:xt,stats:X}}catch(u){return c(u),s?.destroy(),r?.destroy(),null}}var ji=new oe;function qe(o,e,t,i,r,s){let n=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ji.copy(e),ji[i]=0,ji.normalize();let c=.5*n/(n+a),u=1-ji.angleTo(o)/l;return Math.sign(ji[t])===1?u*c:a/(n+a)+c+c*(1-u)}var Ur=class o extends no{constructor(e=1,t=1,i=1,r=2,s=.1){let n=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},n===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new oe,c=new oe,u=new oe(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,y=new oe,g=.5/n;for(let b=0,S=0;b<f.length;b+=3,S+=2)switch(l.fromArray(f,b),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[b+0]=u.x*Math.sign(l.x)+c.x*s,f[b+1]=u.y*Math.sign(l.y)+c.y*s,f[b+2]=u.z*Math.sign(l.z)+c.z*s,h[b+0]=c.x,h[b+1]=c.y,h[b+2]=c.z,Math.floor(b/m)){case 0:y.set(1,0,0),p[S+0]=qe(y,c,"z","y",s,i),p[S+1]=1-qe(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),p[S+0]=1-qe(y,c,"z","y",s,i),p[S+1]=1-qe(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),p[S+0]=1-qe(y,c,"x","z",s,e),p[S+1]=qe(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),p[S+0]=1-qe(y,c,"x","z",s,e),p[S+1]=1-qe(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),p[S+0]=1-qe(y,c,"x","y",s,e),p[S+1]=1-qe(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),p[S+0]=qe(y,c,"x","y",s,e),p[S+1]=1-qe(y,c,"y","x",s,t);break}}static fromJSON(e){return new o(e.width,e.height,e.depth,e.segments,e.radius)}};var Qn=`
float sgGlyph(float id, vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0;
  float g = mod(floor(id), 32.0);
  return texture2D(tRunes, (vec2(mod(g, 8.0), 3.0 - floor(g / 8.0)) + uv) / vec2(8.0, 4.0)).r;
}
// a stroke of half-width w, d away: never thinner than can be drawn, and fainter for it instead
float sgLine(float d, float w, float px) { float ww = max(w, px * 0.75); return (1.0 - smoothstep(ww - px * 0.75, ww + px * 0.75, d)) * min(1.0, w / ww); }
// c: -1 to 1 across the circle. sides: the corners of its figure. turn: how far its parts have turned. written: 0 to 1.
float sigil(vec2 c, float sides, float turn, float written, float px) {
  float r = length(c);
  if (r > 1.0 || written <= 0.0) return 0.0;
  float a = atan(c.y, c.x), seg = 6.2832 / sides, I = 0.0;
  // the rim, and the marks of a dial in it (every eighth one longer)
  I += sgLine(abs(r - 0.972), 0.02, px) + sgLine(abs(r - 0.9), 0.006, px);
  float ta = (a + turn * 0.3) / 6.2832 * 96.0;
  I += sgLine(abs(fract(ta) - 0.5) / 96.0 * 6.2832 * r, 0.004, px) * step(0.908, r) * step(r, 0.927 + 0.022 * step(mod(floor(ta), 8.0), 0.5));
  // a band of runes
  float k1 = (a + turn) / 6.2832 * 22.0;
  I += sgGlyph(floor(k1) * 5.0 + 3.0, vec2(fract(k1) * 1.16 - 0.08, (r - 0.757) / 0.13));
  I += sgLine(abs(r - 0.742), 0.006, px);
  // a broken ring
  I += sgLine(abs(r - 0.705), 0.005, px) * step(0.36, fract((a - turn * 0.6) / 6.2832 * 30.0));
  // the figure, turning the other way: al is the angle from the nearest corner, am from the middle of the nearest side
  float a2 = a - turn * 0.7, f = floor(a2 / seg + 0.5), al = a2 - f * seg, am = a2 + seg * 0.5; am -= floor(am / seg + 0.5) * seg;
  float dR = length(r * vec2(cos(al), sin(al)) - vec2(0.66, 0.0)), clear = smoothstep(0.088, 0.1, dR) * step(r, 0.672);
  I += sgLine(abs(r * cos(am) - 0.66 * cos(seg * 0.5)), 0.006, px) * clear;
  // the star through it (with three corners: the same figure again, turned between them), and the rosette
  float star = 9.0, rose = 9.0;
  for (int j = -1; j <= 1; j++) {
    float aj = al + float(j) * seg; vec2 p = r * vec2(cos(aj), sin(aj));
    if (sides > 3.5) star = min(star, abs(p.x - 0.66 * cos(seg)) + step(seg, abs(aj)) * 9.0);
    rose = min(rose, abs(length(p - vec2(0.33, 0.0)) - 0.33));
  }
  if (sides < 3.5) star = abs(r * cos(al) - 0.66 * cos(seg * 0.5));
  I += sgLine(star, 0.005, px) * clear * 0.9 + sgLine(rose, 0.004, px) * clear * step(0.37, r) * 0.55;
  // a roundel at each corner, with its rune
  vec2 q = r * vec2(cos(al), sin(al)) - vec2(0.66, 0.0);
  I += sgLine(abs(dR - 0.088), 0.006, px) + sgGlyph(f * 7.0 + 11.0, vec2(q.y, q.x) / 0.125 + 0.5) * step(dR, 0.08);
  // within: two rings, a smaller band of runes going the other way, a small figure, and the heart
  I += sgLine(abs(r - 0.36), 0.007, px) + sgLine(abs(r - 0.335), 0.004, px) + sgLine(abs(r - 0.225), 0.005, px);
  float k2 = (a - turn * 1.3) / 6.2832 * 12.0;
  I += sgGlyph(floor(k2) * 3.0 + 17.0, vec2(fract(k2) * 1.2 - 0.1, (r - 0.238) / 0.088));
  float a3 = a + turn * 1.1 + seg * 0.5; a3 -= floor(a3 / seg + 0.5) * seg;
  I += sgLine(abs(r * cos(a3) - 0.2 * cos(seg * 0.5)), 0.005, px) * step(r, 0.205);
  I += (1.0 - smoothstep(0.035, 0.05, r)) * 1.5 + sgLine(abs(r - 0.085), 0.004, px);
  // written: the rim first, then the runes and the figure, then what is within; each drawn round by a bright point
  float zone = r > 0.89 ? 0.0 : r > 0.69 ? 1.0 : r > 0.345 ? 2.0 : 3.0, pz = clamp(written * 4.6 - zone, 0.0, 1.0), af = fract(a / 6.2832 + 0.27 * zone + 0.5);
  return I * (step(af, pz) + (1.0 - step(1.0, pz)) * step(0.001, pz) * exp(-(af - pz) * (af - pz) * 1600.0) * 2.5);
}
`;var Fs=new oe(-.5,.56,-.66).normalize(),Vr={x0:-128,z0:-128,size:256},Je=(o,e=1)=>new de(o).multiplyScalar(e);function Hr(){let o={uNow:{value:0},uSun:{value:Fs.clone()},uSunCol:{value:Je("#fff0d2",1.22)},uSkyCol:{value:Je("#7c92ff",.72)},uHaze:{value:Je("#8fbdf6")},uHazeSun:{value:Je("#e9e2d2")},uAirK:{value:.0044},uWind:{value:new le(.86,.5,.55,0)},uPush:{value:[new le(0,0,1,0),new le(0,0,1,0),new le(0,0,1,0),new le(0,0,1,0)]},uRide:{value:Array.from({length:16},()=>new Xs)},tHeight:{value:null},tKind:{value:null},tState:{value:null},tTrees:{value:null},tRunes:{value:null},uLamp:{value:[0,1,2,3].map(()=>new le(0,-999,0,1))},uLampCol:{value:[0,1,2,3].map(()=>new oe)},uGust:{value:new le(0,0,1,0)},uGustDir:{value:new Mt(1,0)},uGustTail:{value:0},uLampOn:{value:0},uShock:{value:new le(0,0,0,0)},uHole:{value:new le(0,0,0,0)},uTwist:{value:new le(0,0,1,0)},uCut:{value:new le(0,1,0,-1e4)},uCutGlow:{value:new le(0,.07,0,0)},uCutO:{value:new le},uCutA:{value:new le(1,0,0,0)},uCutB:{value:new le(0,0,1,0)},uSeal:{value:new le(0,0,1,0)},uSealCol:{value:new oe(1,1,1)},uSealSides:{value:3},uRing:{value:[0,1,2,3,4,5].map(()=>new le(0,0,1,0))},uRingCol:{value:[0,1,2,3,4,5].map(()=>new oe(1,1,1))},uRingSides:{value:[3,3,3,3,3,3]},uMap:{value:new le(Vr.x0,Vr.z0,1/Vr.size,Vr.size)},uG1:{value:Je("#56b23a")},uG2:{value:Je("#8cc63a")},uG3:{value:Je("#cfd058")},uG4:{value:Je("#2a8c46")},uEarth:{value:Je("#d4a468")},uSand:{value:Je("#d9c896")},uAsh:{value:Je("#2a2622")},uFrost:{value:Je("#dff2ff")}},e=512,t=new Float32Array(e*3*4);for(let r=0;r<e;r++)t[(2*e+r)*4+3]=1;let i=new ei(t,e,3,Xi,$s);return i.magFilter=i.minFilter=qs,i.needsUpdate=!0,o.tParts={value:i},{uniforms:o,parts:{data:t,tex:i,W:e},share(r){for(let s of Object.keys(o))r.uniforms[s]=o[s]}}}var je=`
uniform float uNow; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uSkyCol; uniform vec3 uHaze; uniform vec3 uHazeSun; uniform float uAirK;
uniform vec4 uWind; uniform vec4 uPush[4]; uniform vec4 uGust; uniform vec2 uGustDir; uniform float uGustTail; uniform float uLampOn; uniform vec4 uShock; uniform vec4 uHole; uniform vec4 uTwist;
uniform vec4 uLamp[4]; uniform vec3 uLampCol[4]; uniform sampler2D tTrees;
// The Cleave's seam: a thin band of hot light where its cut lies, on whatever it cut (within its stretch only).
uniform vec4 uCut; uniform vec4 uCutGlow; uniform vec4 uCutO; uniform vec4 uCutA; uniform vec4 uCutB;
vec3 cutSeam(vec3 w) {
  if (uCutGlow.x <= 0.0) return vec3(0.0);
  // (wider further off, so that it is never thinner than a line on the screen)
  vec3 v = w - uCutO.xyz; float far = length(v), wd = uCutGlow.y * (1.0 + far * 0.035);
  float d = abs(dot(w, uCut.xyz) - uCut.w);
  if (d > wd) return vec3(0.0);
  float a = atan(dot(v, uCutB.xyz), dot(v, uCutA.xyz));
  float inside = step(-0.035, a) * step(a, uCutA.w + 0.035) * step(far, uCutO.w);
  float k = 1.0 - smoothstep(wd * 0.25, wd, d);
  return mix(vec3(2.4, 0.9, 0.22), vec3(3.2, 2.6, 1.6), k * k) * k * uCutGlow.x * inside;
}
// Parts of trees, which can be moved: for each, where it was grown, where it is now (and whether it has moved at all), and how it is turned. (0: no part.)
uniform sampler2D tParts; uniform sampler2D tHeight; uniform vec4 uMap; uniform mat4 uRide[16];
vec3 partTurn(float part, vec3 n) { if (part < 0.5) return n; int i = int(part + 0.5); if (texelFetch(tParts, ivec2(i, 1), 0).w < 0.5) return n; vec4 q = texelFetch(tParts, ivec2(i, 2), 0); return n + 2.0 * cross(q.xyz, cross(q.xyz, n) + q.w * n); }
vec3 partAt(float part, vec3 p) {
  if (part < 0.5) return p;
  int i = int(part + 0.5); vec4 cur = texelFetch(tParts, ivec2(i, 1), 0);
  if (cur.w < 0.5) return p;
  vec3 v = p - texelFetch(tParts, ivec2(i, 0), 0).xyz; vec4 q = texelFetch(tParts, ivec2(i, 2), 0);
  vec3 r = cur.xyz + v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
  // (a tree that lies is pressed against the ground: nothing of it goes under)
  if (cur.w > 1.5) r.y = max(r.y, texture2D(tHeight, (r.xz - uMap.xy) * uMap.z).r + 0.07);
  return r;
}
// how much of a part's leaves have been stripped from it (0 to 1)
float partStrip(float part) { return part < 0.5 ? 0.0 : texelFetch(tParts, ivec2(int(part + 0.5), 0), 0).w; }
float aHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float aNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(aHash(i), aHash(i + vec2(1, 0)), f.x), mix(aHash(i + vec2(0, 1)), aHash(i + vec2(1, 1)), f.x), f.y); }
float aHash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float aNoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(aHash3(i), aHash3(i + vec3(1, 0, 0)), f.x), mix(aHash3(i + vec3(0, 1, 0)), aHash3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(aHash3(i + vec3(0, 0, 1)), aHash3(i + vec3(1, 0, 1)), f.x), mix(aHash3(i + vec3(0, 1, 1)), aHash3(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// the air between the eye and a place
vec3 air(vec3 col, vec3 world) {
  vec3 v = world - cameraPosition; float d = length(v);
  float f = (1.0 - exp(-d * uAirK)) * 0.97;
  vec3 haze = mix(uHaze, uHazeSun, pow(max(dot(v / max(d, 1e-3), uSun), 0.0), 3.0) * 0.6);
  return mix(col, haze, f);
}
// the light of whatever is burning or aglow nearby, at a place
vec3 lamps(vec3 world) {
  vec3 s = vec3(0.0);
  if (uLampOn < 0.5) return s;
  for (int i = 0; i < 4; i++) { float d = distance(world, uLamp[i].xyz) / max(uLamp[i].w, 0.001); s += uLampCol[i] * (1.0 - smoothstep(0.6, 1.0, d)) / (1.0 + 7.0 * d * d); }
  return s;
}
// a thing's colour under so much sun (0 to 1) and so much open sky (0 to 1)
vec3 lit(vec3 albedo, float sun, float sky) { return albedo * (uSunCol * sun + uSkyCol * (0.42 + 0.58 * sky)); }
`,Ii=`
uniform sampler2D tKind; uniform sampler2D tState;
uniform vec3 uG1; uniform vec3 uG2; uniform vec3 uG3; uniform vec3 uG4; uniform vec3 uEarth; uniform vec3 uSand; uniform vec3 uAsh; uniform vec3 uFrost;
vec2 mapUv(vec2 xz) { return (xz - uMap.xy) * uMap.z; }
// what has been done to the ground at a place (its edges are ragged: it is read a little to one side, differently everywhere)
vec4 stateAt(vec2 xz) { return texture2D(tState, mapUv(xz + vec2(sin(xz.y * 1.31 + sin(xz.x * 0.53) * 2.0), sin(xz.x * 1.17 + sin(xz.y * 0.61) * 2.0)) * 0.55 + vec2(sin(xz.y * 4.3), sin(xz.x * 3.9)) * 0.16)); }
// A seal: the circle a spell draws on the ground where it works. Rings, a three-cornered figure turning inside
// them, and runes round the rim, in light.
uniform vec4 uSeal; uniform vec3 uSealCol; uniform float uSealSides; uniform vec4 uRing[6]; uniform vec3 uRingCol[6]; uniform float uRingSides[6]; uniform sampler2D tRunes;
`+Qn+`
float sealOf(vec2 xz, vec4 s, float sides) {
  if (s.w <= 0.0) return 0.0;
  vec2 q = (xz - s.xy) / s.z;
  if (dot(q, q) > 1.0) return 0.0;
  return min(sigil(q, sides, uNow * 0.45, 1.0, 0.014), 1.6) * s.w;
}
float seal(vec2 xz) { return sealOf(xz, uSeal, uSealSides); }
// the light of every circle there is at a place
vec3 sealLight(vec2 xz) { vec3 c = uSealCol * sealOf(xz, uSeal, uSealSides); for (int i = 0; i < 6; i++) c += uRingCol[i] * sealOf(xz, uRing[i], uRingSides[i]); return c; }
// the meadow's colour at a place: at the foot of its grass, and at the tips
void meadow(vec2 xz, out vec3 root, out vec3 tip) {
  float a = aNoise(xz * 0.03 + 3.0) * 0.65 + aNoise(xz * 0.09 + 31.0) * 0.35, lush = aNoise(xz * 0.07 + 17.0), dry = aNoise(xz * 0.016 + 40.0);
  tip = mix(uG1, uG2, smoothstep(0.3, 0.72, a));
  tip = mix(tip, uG3, smoothstep(0.6, 0.86, dry) * 0.45);
  tip = mix(tip, uG4, smoothstep(0.58, 0.9, lush) * 0.6);
  root = tip * vec3(0.2, 0.42, 0.5);
}
`;function gi(o,{side:e=Ns,vertexPars:t="",vertex:i="",fragmentPars:r="",fragment:s="",key:n,vertexColors:a=!1,alphaToCoverage:l=!1}){let c=new co({side:e,vertexColors:!1,alphaToCoverage:l});return c.onBeforeCompile=u=>{o.share(u),u.vertexShader=je+Ii+t+`
`+u.vertexShader.replace("#include <begin_vertex>",i),u.fragmentShader=je+Ii+r+`
`+u.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = directionalLights[0].direction;`).replace("#include <opaque_fragment>",s)},c.customProgramCacheKey=()=>n,c}var jr=`
vec3 fireCol(float hot) {
  vec3 c = mix(vec3(0.6, 0.03, 0.0), vec3(1.0, 0.24, 0.02), smoothstep(0.0, 0.32, hot));
  c = mix(c, vec3(1.0, 0.6, 0.1), smoothstep(0.28, 0.62, hot));
  c = mix(c, vec3(1.0, 0.92, 0.6), smoothstep(0.62, 0.98, hot));
  // (its heart is brighter than a screen can show: the page lets that glow)
  return c * (1.0 + 1.6 * hot * hot);
}
`;function Yn(o,e=2800){let t=o.uniforms,i=new pt;i.setAttribute("position",new dt([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]);let r=new Re(new Float32Array(e*4),4),s=new Re(new Float32Array(e*4),4);r.setUsage(Pt),s.setUsage(Pt),i.setAttribute("iP",r),i.setAttribute("iS",s),i.instanceCount=0;let n=new ht({transparent:!0,depthWrite:!1,side:ft,blending:Ji,blendSrc:Xt,blendDst:Ki,blendSrcAlpha:$i,blendDstAlpha:Xt,uniforms:Object.fromEntries(Object.keys(t).map(_=>[_,t[_]])),vertexShader:je+`
      attribute vec4 iP; attribute vec4 iS;
      varying vec2 vUv; varying vec3 vW; varying vec3 vQ; flat varying vec4 vI; flat varying vec2 vF;
      void main() {
        // (each card faces where the eye stands)
        vec2 f = normalize(cameraPosition.xz - iP.xz + vec2(1e-4, 0.0)), r = vec2(-f.y, f.x);
        vec3 w = iP.xyz + vec3(r.x, 0.0, r.y) * position.x * iS.x + vec3(0.0, position.y * iS.y, 0.0);
        vQ = w;
        // it leans with the wind, most at its top, and a gust lays it over
        float gust = uGust.w * (1.0 - smoothstep(uGust.z * 0.25, uGust.z, distance(iP.xz, uGust.xy)));
        w.xz += (uWind.xy * uWind.z * 0.3 + uGustDir * gust * 0.55) * position.y * position.y * iS.y;
        // a whirlwind drags it round and in
        if (uTwist.w > 0.0) { vec2 tv = iP.xz - uTwist.xy; float tl = length(tv); w.xz += (vec2(-tv.y, tv.x) * 0.7 - tv * 0.7) / max(tl, 0.1) * uTwist.w * position.y * position.y * iS.y * 0.7 * (1.0 - smoothstep(3.0, uTwist.z * 1.4, tl)); }
        // a singularity draws it up and over toward itself
        if (uHole.w > 0.0) { vec3 th = uHole.xyz - iP.xyz; float tl = length(th); w += (th / max(tl, 0.1)) * uHole.w * position.y * position.y * iS.y * 1.1 * (1.0 - smoothstep(8.0, 34.0, tl)); }
        vUv = position.xy; vW = w; vI = vec4(iP.w, iS.z, 0.0, iS.w); vF = vec2(iP.y, iS.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,fragmentShader:je+Ii+jr+`
      varying vec2 vUv; varying vec3 vW; varying vec3 vQ; flat varying vec4 vI; flat varying vec2 vF;
      void main() {
        float y = vUv.y, heat = vI.x;
        // On the ground, how strongly it burns is read from the ground itself at each point, not taken from the card:
        // so a fire is low at its edge and where it has only just caught, and climbs from there, with no steps in it.
        if (vI.w > 0.5) heat = stateAt(vQ.xz).b;
        float rise = pow(clamp(heat, 0.0, 1.0), 0.6);
        // Everything below is a matter of where the point is in the world (as it stood before the wind leaned it).
        // tongues: each sways more the higher it goes
        vec2 p = vQ.xz + (vec2(aNoise(vec2(vQ.x * 0.7 + vQ.z * 0.5, vQ.y * 0.8 - uNow * 1.6)), aNoise(vec2(vQ.z * 0.7 - vQ.x * 0.5 + 9.0, vQ.y * 0.8 - uNow * 1.6))) - 0.5) * 0.8 * y;
        // the fire stands higher here and lower there, and that wanders (mostly low, and here and there one that stands tall)
        float tn = aNoise3(vec3(p * 2.2, uNow * 0.9)) * 0.6 + aNoise3(vec3(p * 5.5 + 7.0, uNow * 1.8)) * 0.4;
        float top = min(0.14 + 1.5 * tn * tn, 1.0);
        // the air eats at it, upward and fast
        float lick = aNoise3(vec3(p.x * 2.6, vQ.y * 2.3 - uNow * 3.6, p.y * 2.6)) * 0.6 + aNoise3(vec3(p.x * 6.5, vQ.y * 5.2 - uNow * 6.0, p.y * 6.5)) * 0.4;
        float d = (top * rise - y) + (lick - 0.5) * 0.6 * (0.35 + y) * min(1.0, rise * 1.6 + 0.08);
        float side = 1.0 - smoothstep(0.5, 1.0, abs(vUv.x));
        d = d * side - (1.0 - side) * 0.35;
        float a = smoothstep(0.0, 0.05, d);
        // scraps of flame come away above it
        float scrap = smoothstep(0.74, 0.82, lick) * step(0.0, -d) * (1.0 - smoothstep(0.0, 0.3, -d)) * side;
        // hot at its heart and low down, redder at its edge and its top, and streaked upward as fire is
        float streak = aNoise3(vec3(p.x * 8.0, vQ.y * 1.4 - uNow * 4.5, p.y * 8.0));
        float hot = clamp(smoothstep(0.0, 0.5, d) * (1.0 - 0.5 * y) + (streak - 0.5) * 0.3, 0.0, 1.0) * a + scrap * 0.3;
        // (its foot is lost in what it burns: it has no bottom edge)
        // (and it fades in over the first hand's breadth above the ground, however tall or short it stands)
        a = max(a, scrap * rise) * smoothstep(0.0, 0.3, (vW.y - vF.x) + (lick - 0.5) * 0.12) * smoothstep(0.0, 0.1, heat);
        // (near at hand the fire is its flames: the wide cards go faint, those on the ground most)
        float nearby = smoothstep(6.0, 16.0, distance(cameraPosition.xz, vQ.xz));
        a *= vI.w > 0.5 ? 0.1 + 0.9 * nearby : 0.4 + 0.6 * nearby;
        if (a < 0.004) discard;
        gl_FragColor = vec4(fireCol(hot) * a, a * 0.85);
      }`}),a=new De(i,n);a.frustumCulled=!1,a.renderOrder=6;let l=new Float32Array(e*4),c=new Float32Array(e*4),u=new Float32Array(e),f=new Uint16Array(e),h=0,p=0,m=9e3,y=14,g=12,b=new pt;{let _=[],x=[];for(let E=0;E<=y;E++)for(let P=0;P<g;P++){let C=P/g*Math.PI*2;_.push(Math.cos(C),E/y,Math.sin(C))}for(let E=0;E<y;E++)for(let P=0;P<g;P++){let C=E*g+P,M=E*g+(P+1)%g;x.push(C,M,M+g,C,M+g,C+g)}b.setAttribute("position",new dt(_,3)),b.setIndex(x)}let S=new Re(new Float32Array(m*4),4),T=new Re(new Float32Array(m*4),4);S.setUsage(Pt),T.setUsage(Pt),b.setAttribute("iP",S),b.setAttribute("iS",T),b.instanceCount=0;let w=new De(b,new ht({side:ft,alphaToCoverage:!0,uniforms:Object.fromEntries(Object.keys(t).map(_=>[_,t[_]])),vertexShader:je+Ii+`
      attribute vec4 iP; attribute vec4 iS;
      varying vec3 vW; varying vec3 vN; varying vec3 vK;
      void main() {
        float seed = iS.x, v = position.y;
        float heat = iS.w > 0.5 ? stateAt(iP.xz).b : iP.w;
        float rise = pow(clamp(heat, 0.0, 1.0), 0.6) * smoothstep(0.0, 0.1, heat);
        // each time it stands up: how long that lasts, how far through it is, and two numbers of its own
        float T = 0.75 + 0.85 * fract(seed * 7.13), tt = uNow / T + seed * 13.7, ph = fract(tt);
        float r1 = aHash(vec2(floor(tt), seed * 91.0)), r2 = aHash(vec2(seed * 17.0, floor(tt) + 3.0));
        float H = iS.y * rise * (0.45 + 0.75 * r1);
        float grow = smoothstep(0.0, 0.25, ph) * (1.0 - smoothstep(0.82, 1.0, ph));
        // the neck that parts its top from it
        float neck = 0.5 + 0.2 * r2, parted = smoothstep(0.5, 0.72, ph), above = smoothstep(neck - 0.04, neck + 0.04, v);
        // its girth: full low down, drawn in to a point, with swellings that climb it
        float girth = (0.62 + 0.38 * smoothstep(0.0, 0.2, v)) * pow(max(1.0 - v, 0.0), 0.9);
        girth *= 1.0 + 0.32 * v * sin(v * 8.0 - uNow * (6.0 + 3.0 * r1) + seed * 9.0);
        girth *= 1.0 - parted * exp(-pow((v - neck) / 0.11, 2.0));
        girth *= mix(1.0, 1.0 - smoothstep(0.68, 1.0, ph), above);
        float far = 1.0 - smoothstep(17.0, 22.0, distance(cameraPosition.xz, iP.xz));
        float R = iS.z * (0.8 + 0.35 * H) * girth * sqrt(grow) * far * step(0.02, rise);
        float y = (v * grow + above * parted * (ph - 0.5) * 0.8) * H;
        // its middle line snakes, in bends that climb it
        float up = pow(v, 1.4) * H;
        vec2 bend = (vec2(aNoise(vec2(seed * 40.0, v * 2.2 - uNow * 2.4)), aNoise(vec2(seed * 23.0 + 9.0, v * 2.2 - uNow * 2.4))) - 0.5) * 0.9 * up;
        vec3 w = iP.xyz + vec3(bend.x, y, bend.y);
        // the wind leans it, a gust lays it over, a whirlwind drags it round, a singularity draws it up
        float gust = uGust.w * (1.0 - smoothstep(uGust.z * 0.25, uGust.z, distance(iP.xz, uGust.xy)));
        w.xz += (uWind.xy * uWind.z * 0.3 + uGustDir * gust * 0.55) * up * 1.4;
        if (uTwist.w > 0.0) { vec2 tv = iP.xz - uTwist.xy; float tl = length(tv); w.xz += (vec2(-tv.y, tv.x) * 0.7 - tv * 0.7) / max(tl, 0.1) * uTwist.w * up * (1.0 - smoothstep(3.0, uTwist.z * 1.4, tl)); }
        if (uHole.w > 0.0) { vec3 th = uHole.xyz - iP.xyz; float tl = length(th); w += (th / max(tl, 0.1)) * uHole.w * up * 1.4 * (1.0 - smoothstep(8.0, 34.0, tl)); }
        w.xz += position.xz * R;
        // (its skin faces outward, and a little upward where it draws in)
        vN = normalize(vec3(position.x, 0.4 + 0.5 * v, position.z));
        vW = w; vK = vec3(seed, above * parted, v);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,fragmentShader:je+jr+`
      varying vec3 vW; varying vec3 vN; varying vec3 vK;
      void main() {
        float v = vK.z;
        // what climbs through it: it eats the top ragged, and carries the tones up with it
        float eat = aNoise3(vec3(vW.x * 6.0 + 3.0, vW.y * 4.5 - uNow * 6.0, vW.z * 6.0));
        if (eat * smoothstep(0.5, 1.0, v) > 0.58) discard;
        // (one that stands right at the eye goes thin: it is walked through, not into)
        float a = smoothstep(0.4, 1.5, distance(cameraPosition, vW));
        if (a < 0.02) discard;
        float flow = aNoise3(vec3(vW.x * 4.0, vW.y * 3.2 - uNow * 4.2, vW.z * 4.0));
        float facing = abs(dot(normalize(vN), normalize(cameraPosition - vW)));
        // hot where it is looked into and low down; what has come away from it is redder
        float hot = clamp(pow(facing, 1.25) * 1.35 * (1.0 - 0.8 * pow(v, 0.85)) + (flow - 0.5) * 0.45 - 0.3 * vK.y, 0.0, 1.0);
        // three tones, laid flat as paint is
        float aa = fwidth(hot) * 1.2 + 0.008;
        float tone = 0.17 + 0.33 * smoothstep(0.32 - aa, 0.32 + aa, hot) + 0.36 * smoothstep(0.62 - aa, 0.62 + aa, hot);
        gl_FragColor = vec4(fireCol(tone), a);
      }`}));w.frustumCulled=!1,w.renderOrder=5,a.add(w);let v=_=>_-Math.floor(_),L=_=>{let x=0,E=S.array,P=T.array;for(let C=0;C<h&&x<m;C++){let M=C*4,B=Math.hypot(l[M]-_.x,l[M+2]-_.z);if(B>22)continue;let R=c[M+3]>.5,O=Math.ceil((R?4:5)*(B<9?1:1-(B-9)/13)),F=c[M+2],G=R?.55:c[M];for(let j=0;j<O&&x<m;j++){let I=v(Math.sin(F*127.1+j*311.7)*43758.5453),U=v(Math.sin(F*269.5+j*183.3)*43758.5453),V=v(Math.sin(F*419.2+j*71.9)*43758.5453),N=x*4;E[N]=l[M]+(I-.5)*2*G,E[N+1]=l[M+1]+(R?.2:V*c[M+1]*.55),E[N+2]=l[M+2]+(U-.5)*2*G,E[N+3]=l[M+3],P[N]=I*7.3+U+j,P[N+1]=c[M+1]*(R?.82:.5),P[N+2]=.11+.15*V*V,P[N+3]=R?1:0,x++}}for(let C of[S,T])C.clearUpdateRanges?.(),C.addUpdateRange?.(0,x*4),C.needsUpdate=!0;return b.instanceCount=x,x},A={mesh:a,extra:null,get count(){return h},get tongues(){return p},begin(){h=0},add(_,x,E,P,C,M,B,R=0){h>=e||(l.set([_,x,E,P],h*4),c.set([C,M,B,R],h*4),h++)},end(_){A.extra&&(A.add(A.extra[0],A.extra[1],A.extra[2],.3,.3,.3,.5),A.extra=null),p=L(_);for(let E=0;E<h;E++)u[E]=(l[E*4]-_.x)**2+(l[E*4+2]-_.z)**2,f[E]=E;let x=f.subarray(0,h).sort((E,P)=>u[P]-u[E]);for(let E=0;E<h;E++){let P=x[E]*4;r.array.set(l.subarray(P,P+4),E*4),s.array.set(c.subarray(P,P+4),E*4)}for(let E of[r,s])E.clearUpdateRanges?.(),E.addUpdateRange?.(0,h*4),E.needsUpdate=!0;i.instanceCount=h}};return A}var tl=je+`
  attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute vec3 iD;
  varying vec2 vC; flat varying vec4 vB; flat varying vec4 vCol; flat varying vec3 vP;
  void main() {
    vec4 mv = viewMatrix * vec4(iA.xyz, 1.0);
    vec2 c = position.xy; float kind = iB.z;
    if (kind > 4.5 && kind < 5.5) {
      // a line of air lies along the way it goes, in the world: one going away from the eye is seen going away
      vec3 al = normalize(iD + vec3(0.0, 1e-4, 0.0)), sd = normalize(cross(al, cameraPosition - iA.xyz) + vec3(1e-5, 0.0, 0.0));
      mv = viewMatrix * vec4(iA.xyz + (al * c.y * max(10.0, iB.w) + sd * c.x * 8.0) * iA.w, 1.0);
    } else if (kind > 0.5 && kind < 1.5) {
      // drawn out along the way it is going
      vec2 dir = (viewMatrix * vec4(iD, 0.0)).xy; float sp = length(dir); dir = sp > 1e-4 ? dir / sp : vec2(0.0, 1.0);
      float stretch = 1.0 + min(sp * 0.07, 3.0);
      mv.xy += (dir * c.y * stretch + vec2(-dir.y, dir.x) * c.x) * iA.w;
    } else {
      float a = iB.w; mv.xy += vec2(cos(a) * c.x - sin(a) * c.y, sin(a) * c.x + cos(a) * c.y) * iA.w * (kind < 0.5 ? vec2(0.7, 1.25) : vec2(1.0));
    }
    vC = c; vB = iB; vCol = iC; vP = iA.xyz;
    gl_Position = projectionMatrix * mv;
  }`,il=je+jr+`
  uniform sampler2D tRunes;
  varying vec2 vC; flat varying vec4 vB; flat varying vec4 vCol; flat varying vec3 vP;
  void main() {
    float life = vB.x, seed = vB.y, kind = vB.z, r = length(vC), a; vec3 col;
    if (kind < 0.5) {
      // a body of fire: hottest in its middle, narrower above, its edge eaten ragged, and eaten away as it dies
      float n = aNoise(vC * 2.1 + seed * 31.0 + vec2(0.0, -life * 2.2)) * 0.6 + aNoise(vC * 4.6 - seed * 13.0 + vec2(0.0, -life * 3.6)) * 0.4;
      float d = 1.0 - length(vC * vec2(1.0 + 0.6 * max(vC.y, 0.0), 1.0)) - (n - 0.3) * (0.55 + 0.8 * life) - life * 0.5;
      a = smoothstep(0.0, 0.1, d) * smoothstep(0.0, 0.08, life) * vCol.a;
      col = fireCol(clamp(d * 1.1 * (1.0 - 0.5 * life), 0.0, 1.0)) * vCol.rgb;
    } else if (kind < 1.5) {
      a = pow(max(1.0 - r, 0.0), 2.0) * (1.0 - life * life) * vCol.a; col = vCol.rgb * 3.5;
    } else if (kind < 3.5) {
      float star = pow(max(1.0 - r, 0.0), 3.0) + 0.7 * pow(max(max(1.0 - abs(vC.x) * 7.0 - abs(vC.y), 0.0), max(1.0 - abs(vC.y) * 7.0 - abs(vC.x), 0.0)), 2.0);
      a = star * sin(3.1416 * life) * vCol.a; col = vCol.rgb * 2.6;
    } else if (kind > 6.5) {
      float id = floor(seed * 32.0);
      a = texture2D(tRunes, (vec2(mod(id, 8.0), 3.0 - floor(id / 8.0)) + clamp(vC * 0.5 + 0.5, 0.0, 1.0)) / vec2(8.0, 4.0)).r * sin(3.1416 * clamp(life, 0.0, 1.0)) * vCol.a; col = vCol.rgb * 2.6;
    } else if (kind > 5.5) {
      a = pow(max(1.0 - r, 0.0), 2.2) * sin(3.1416 * clamp(life, 0.0, 1.0)) * vCol.a; col = vCol.rgb;
    } else {
      // a line of moving air: it wavers as it goes, and is thin at both ends
      float mid = 0.62 * sin(vC.y * 2.6 + seed * 40.0 + life * 5.0) * (1.0 - vC.y * vC.y);
      a = (1.0 - smoothstep(0.05, 0.2, abs(vC.x - mid))) * pow(max(1.0 - abs(vC.y), 0.0), 1.5) * sin(3.1416 * clamp(life, 0.0, 1.0)) * vCol.a; col = vCol.rgb * 2.0;
    }
    // (a flame is partly a thing in front of what is behind it, or against a bright sky it would have no colour)
    gl_FragColor = vec4(col * a, kind < 0.5 ? min(a * 0.75, 1.0) : 0.0);
  }`,rl=je+`
  varying vec2 vC; flat varying vec4 vB; flat varying vec4 vCol; flat varying vec3 vP;
  void main() {
    float life = vB.x, seed = vB.y, kind = vB.z, r = length(vC), a; vec3 col;
    if (kind < 3.0) {
      // a puff: its edge is ragged, and is eaten inward as it thins
      float n = aNoise(vC * 1.7 + seed * 17.0 + vec2(0.0, -life * 0.7)) * 0.6 + aNoise(vC * 4.0 + seed * 5.0) * 0.4;
      a = (1.0 - smoothstep(0.3 - 0.25 * life, 1.0, r + (n - 0.5) * (0.6 + 0.6 * life))) * smoothstep(0.0, 0.1, life) * (1.0 - smoothstep(0.4, 1.0, life)) * vCol.a;
      // lit from above by the sun, blue underneath
      col = vCol.rgb * (uSunCol * (0.35 + 0.5 * smoothstep(-0.6, 0.8, vC.y + (n - 0.5))) + uSkyCol * 0.7) + lamps(vP) * 0.2 * (1.0 - smoothstep(-0.9, 0.8, vC.y));
    } else {
      // a leaf: pointed at both ends, seen now flat and now edge-on as it turns
      float flip = 0.25 + 0.75 * abs(sin(life * 9.0 + seed * 20.0));
      a = step(abs(vC.x) / flip, 0.62 * pow(max(1.0 - vC.y * vC.y, 0.0), 0.7)) * (1.0 - smoothstep(0.8, 1.0, life)) * vCol.a;
      col = vCol.rgb * (uSunCol * (0.5 + 0.5 * flip) + uSkyCol * 0.6);
    }
    if (a < 0.01) discard;
    gl_FragColor = vec4(col * a, a);
  }`,Ni=class{constructor(e,t){this.cap=e,this.n=0,this.now=0,this.grave=[];let i=s=>new Float32Array(e*s);Object.assign(this,{p:i(3),v:i(3),life:i(1),max:i(1),size:i(2),col:i(4),kind:i(1),seed:i(1),rot:i(2),drag:i(1),grav:i(1),wind:i(1)});let r=new pt;r.setAttribute("position",new dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),this.iA=new Re(i(4),4),this.iB=new Re(i(4),4),this.iC=new Re(i(4),4),this.iD=new Re(i(3),3);for(let s of[this.iA,this.iB,this.iC,this.iD])s.setUsage(Pt);r.setAttribute("iA",this.iA),r.setAttribute("iB",this.iB),r.setAttribute("iC",this.iC),r.setAttribute("iD",this.iD),r.instanceCount=0,this.geometry=r,this.mesh=new De(r,new ht({vertexShader:tl,fragmentShader:t?il:rl,transparent:!0,depthWrite:!1,side:ft,blending:Ji,blendSrc:Xt,blendDst:Ki,blendSrcAlpha:$i,blendDstAlpha:Xt})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?8:7}add(e){if(this.n>=this.cap)return;let t=this.n++;this.p.set([e.x,e.y,e.z],t*3),this.v.set([e.vx??0,e.vy??0,e.vz??0],t*3),this.life[t]=0,this.max[t]=e.life??1;let i=e.size??.3;this.size.set(Array.isArray(i)?i:[i,i],t*2);let r=e.colour??[1,1,1];this.col.set([r[0],r[1],r[2],e.alpha??1],t*4),this.kind[t]=e.kind??0,this.seed[t]=Math.random(),this.rot.set([e.rot??(Math.random()-.5)*.6,e.spin??0],t*2),this.drag[t]=e.drag??0,this.grav[t]=e.grav??0,this.wind[t]=e.wind??0}update(e,t,i,r){let{p:s,v:n,life:a,max:l,size:c,col:u,kind:f,seed:h,rot:p,drag:m,grav:y,wind:g}=this,b=this.iA.array,S=this.iB.array,T=this.iC.array,w=this.iD.array;if(this.now+=e,e<0)for(;this.grave.length&&this.grave[this.grave.length-1].t>this.now&&this.n<this.cap;){let v=this.grave.pop(),L=this.n++;s.set(v.p,L*3),n.set(v.v,L*3),c.set(v.size,L*2),u.set(v.col,L*4),p.set(v.rot,L*2),l[L]=v.max,a[L]=v.max-.001-e,f[L]=v.kind,h[L]=v.seed,m[L]=v.drag,y[L]=v.grav,g[L]=v.wind}for(let v=0;v<this.n;){if(a[v]+=e,a[v]>=l[v]||a[v]<0){if(e>0&&a[v]>=l[v]){this.grave.length>14e3&&this.grave.splice(0,4e3);let E=v*3;this.grave.push({t:this.now,p:[s[E],s[E+1],s[E+2]],v:[n[E],n[E+1],n[E+2]],size:[c[v*2],c[v*2+1]],col:[u[v*4],u[v*4+1],u[v*4+2],u[v*4+3]],rot:[p[v*2],p[v*2+1]],max:l[v],kind:f[v],seed:h[v],drag:m[v],grav:y[v],wind:g[v]})}let x=--this.n;v!==x&&(s.copyWithin(v*3,x*3,x*3+3),n.copyWithin(v*3,x*3,x*3+3),c.copyWithin(v*2,x*2,x*2+2),u.copyWithin(v*4,x*4,x*4+4),p.copyWithin(v*2,x*2,x*2+2),a[v]=a[x],l[v]=l[x],f[v]=f[x],h[v]=h[x],m[v]=m[x],y[v]=y[x],g[v]=g[x]);continue}let L=e<0?1:Math.exp(-m[v]*e),A=v*3;if(r&&r.vortex){let x=(s[A+1]-r.y)/r.H;if(x>-.05&&x<1){let E=Math.max(0,x),P=E**1.6,C=s[A]-r.x-r.lx*P,M=s[A+2]-r.z-r.lz*P,B=Math.hypot(C,M)||.001;if(B<r.range){let R=r.r0+(r.r1-r.r0)*E**1.8,O=1-B/r.range,F=Math.min(1,r.grip*e*(.25+O)),G=Math.max(-8,Math.min(8,(R*1.05-B)*1.6)),j=r.spin*(.45+.55*O);n[A]+=(-M/B*j+C/B*G-n[A])*F,n[A+1]+=(r.lift*(.35+O)-n[A+1])*F,n[A+2]+=(C/B*j+M/B*G-n[A+2])*F}}}else if(r){let x=r.x-s[A],E=r.y-s[A+1],P=r.z-s[A+2],C=Math.hypot(x,E,P);if(C<r.kill)a[v]=l[v];else if(C<r.range){let M=r.pull*e/(1+C*.12)/C,B=Math.exp(-.9*e);n[A]=n[A]*B+(x+P*r.swirl)*M,n[A+1]=n[A+1]*B+E*M,n[A+2]=n[A+2]*B+(P-x*r.swirl)*M}}n[A]=n[A]*L+t*g[v]*e,n[A+1]=n[A+1]*L+y[v]*e,n[A+2]=n[A+2]*L+i*g[v]*e,s[A]+=n[A]*e,s[A+1]+=n[A+1]*e,s[A+2]+=n[A+2]*e,p[v*2]+=p[v*2+1]*e;let _=a[v]/l[v];b[v*4]=s[A],b[v*4+1]=s[A+1],b[v*4+2]=s[A+2],b[v*4+3]=c[v*2]+(c[v*2+1]-c[v*2])*_,S[v*4]=_,S[v*4+1]=h[v],S[v*4+2]=f[v],S[v*4+3]=p[v*2],T[v*4]=u[v*4],T[v*4+1]=u[v*4+1],T[v*4+2]=u[v*4+2],T[v*4+3]=u[v*4+3],w[A]=n[A],w[A+1]=n[A+1],w[A+2]=n[A+2],v++}this.geometry.instanceCount=this.n;for(let v of[this.iA,this.iB,this.iC,this.iD])v.clearUpdateRanges?.(),v.addUpdateRange?.(0,this.n*v.itemSize),v.needsUpdate=!0}};function Ir(o){let e=o.uniforms,t=new Ni(9e3,!0),i=new Ni(5e3,!1),r=new er,s=new Ni(7e3,!1);for(let a of[t,i,s])o.share(a.mesh.material),a.mesh.material.uniforms=Object.fromEntries(Object.keys(e).map(l=>[l,e[l]]));return r.add(i.mesh,s.mesh,t.mesh),{group:r,rnd:(a=1)=>(Math.random()-.5)*2*a,attract:null,get count(){return t.n+i.n+s.n},spawn(a){(a.quick?s:a.kind===2||a.kind===4?i:t).add(a)},update(a,l=a){let c=e.uWind.value;t.update(a,c.x*c.z*6,c.y*c.z*6,this.attract),i.update(a,c.x*c.z*6,c.y*c.z*6,this.attract),s.update(l,c.x*c.z*6,c.y*c.z*6,this.attract)}}}var Ds=Zi.clamp,vi=2*Math.PI;function sl(o,e){let t=o.geometry,i=t.getAttribute("position"),r=new Float32Array(i.count);for(let n=0;n<i.count;n++)r[n]=i.getY(n);t.setAttribute("aQuarryHeight",new ro(r,1)),t.setAttribute("aQuarryTint",t.getAttribute("color"));let s=gi(e,{key:"arena-quarry-air-v221",vertexPars:`
      attribute float aQuarryHeight;
      attribute vec3 aQuarryTint;
      varying vec3 vQuarryWorld, vQuarryNormal, vQuarryTint;
      varying float vQuarryDug;
    `,vertex:`
      #include <begin_vertex>
      vQuarryWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
      vQuarryNormal = mat3(modelMatrix) * normal;
      vQuarryTint = aQuarryTint;
      vQuarryDug = aQuarryHeight - transformed.y;
    `,fragmentPars:`
      varying vec3 vQuarryWorld, vQuarryNormal, vQuarryTint;
      varying float vQuarryDug;
    `,fragment:`
      vec3 world = vQuarryWorld;
      vec2 pos = world.xz;
      float distanceToEye = distance(world, cameraPosition);
      float grain = aNoise(pos * 11.0 + vec2(17.0, 4.0));
      float brush = aNoise(pos * 3.1 + vec2(4.0, 16.0)) * 0.66 + grain * 0.34;
      float drift = aNoise(pos * 0.24 + vec2(4.4, 3.1));
      float footprint = smoothstep(0.04, 0.28, abs(vQuarryDug) + (brush - 0.5) * 0.15);
      float depth = max(vQuarryDug, 0.0);
      vec3 root, tip;
      meadow(pos, root, tip);
      vec3 turf = mix(root * 1.46, tip * 0.81, smoothstep(7.0, 34.0, distanceToEye));
      float barePath = (1.0 - smoothstep(1.2, 2.9, abs(pos.x - 0.95 * sin(pos.y * 0.15)))) *
        (1.0 - smoothstep(14.0, 21.0, abs(pos.y))) * (0.36 + brush * 0.36);
      vec3 path = mix(uEarth * 0.66, uSand * 0.55, drift);
      vec3 base = mix(vQuarryTint, turf, 0.58);
      base = mix(base, path, barePath);
      float layer = depth + (drift - 0.5) * 0.35 + (brush - 0.5) * 0.13;
      vec3 clay = mix(uEarth * 0.5, uEarth * 0.94, smoothstep(0.18, 0.48, layer));
      clay = mix(clay, vec3(0.21, 0.19, 0.16), smoothstep(1.2, 2.15, layer));
      clay *= 1.0 - (1.0 - smoothstep(0.02, 0.08, abs(layer - 1.03))) * 0.19;
      clay *= 0.79 + brush * 0.39;
      base = mix(base, clay, footprint);
      vec4 groundState = stateAt(pos);
      float scorch = max(groundState.r, groundState.b * 0.42);
      vec3 charcoal = uAsh * (0.77 + grain * 0.52) + base * 0.11;
      base = mix(base, charcoal, scorch * 0.94);
      vec3 normalQ = normalize(vQuarryNormal);
      float sunQ = smoothstep(-0.12, 0.65, dot(normalQ, uSun));
      float shadowShade = clamp(reflectedLight.directDiffuse.g, 0.0, 1.0);
      float hollow = smoothstep(0.18, 2.28, depth);
      float openSky = 1.0 - hollow * 0.68;
      float detail = 0.80 + brush * 0.27 + drift * 0.16;
      vec3 color = lit(base * detail, sunQ * (0.11 + shadowShade * 0.91) * (1.0 - hollow * 0.6), openSky);
      color += base * lamps(world) * 0.90;
      gl_FragColor = vec4(air(color, world), 1.0);
    `});s.name="Original quarry terrain \u2013 Small Magic air and terrain shading",s.fog=!1,o.material.dispose(),o.material=s}function ol(o){let t=new Uint8Array(36864),i=Gt(3892);for(let s=0;s<96;s++)for(let n=0;n<96;n++){let a=n/96*vi,l=s/96*vi,c=Math.abs(Math.sin(l+.33*Math.sin(a*2)+.15*Math.cos(a*4+l))),u=Math.round(216+i()*34-36*Math.exp(-18*c));t.set([u,u,u,255],4*(s*96+n))}let r=new ei(t,96,96);r.generateMipmaps=!0,r.minFilter=Qi,r.magFilter=Zt,r.needsUpdate=!0,o.geometry.dispose(),o.geometry=new Ur(1,1,1,1,.065),o.material.map=r,o.material.bumpMap=r,o.material.bumpScale=.055,o.material.needsUpdate=!0}function Xn(o,e,t,i,r,s=Hr()){r&&ol(r);let n=Ir(s),a=s.uniforms,l=new de("#fff0d4").multiplyScalar(1.21),c=new de("#a1c4e4").multiplyScalar(.92),u=new de("#9bc5ce"),f=new de("#67839f"),h=o.children.find(G=>G.isDirectionalLight);h&&a.uSun.value.copy(h.position).sub(h.target.position).normalize(),a.uSunCol.value.copy(l),a.uSkyCol.value.copy(c),a.uHaze.value.copy(u),a.uHazeSun.value.set("#ead2b0"),a.uG1.value.set("#719758"),a.uG2.value.set("#9ca358"),a.uG3.value.set("#b7a36e"),a.uG4.value.set("#4d7753"),a.uEarth.value.set("#9c744f"),a.uSand.value.set("#cfb78d"),o.fog=new eo(u,.008);let p=Ao(o,s,je);i?.land?.geometry.hasAttribute("color")&&h&&sl(i.land,s),n.group.name="Small Magic v2.2.1 \u2013 GPU-batched spell particles",n.group.visible=!1,o.add(n.group);let m=Gt(91763),y=[[.43,.33,.24],[.6,.47,.34],[.5,.42,.33]],g=new de,b=new de("#8381aa"),S=[1,.72,.39],T=a.uLamp.value[0],w=a.uLampCol.value[0],v=(G,j)=>i?.ground(G,j)??0,L=G=>(m()*2-1)*G,A=0,_=i?.scars?.length??0,x=0,E=0,P=0,C=null;function M(G,j=1,I=4){if(!G)return;let{x:U,z:V}=G,N=G.y??v(U,V);if(C&&A-C.time<.18&&Math.hypot(C.x-U,C.z-V)<1.3)return;C={x:U,y:N,z:V,time:A};let Y=Ds(j,.35,1.8);P=Math.min(1,.7+Y*.38);for(let Q=0;Q<Math.round(36+Y*31);Q++){let $=vi*m(),ee=Math.cos($),Z=Math.sin($),fe=Q%3===0,ie=I*(.15+m()*.57),te=U+ee*ie,it=V+Z*ie,Ee=(fe?2:6)+m()*4*Y;n.spawn({kind:2,x:te,y:Math.max(v(te,it),N-I*.4)+.2+m()*.37,z:it,vx:ee*Ee,vy:(fe?4.2:.55)+m()*2.4*Y,vz:Z*Ee,life:1.12+m()*1.22,size:[.53+m()*.4,2+m()*1.15],alpha:fe?.76:.63,colour:y[Q%y.length],wind:.8,drag:1.25,grav:-.8,spin:L(.72)})}for(let Q=0;Q<Math.round(21*Y);Q++){let $=m()*vi,ee=I+m()*I*1.6;n.spawn({kind:Q%4===0?5:1,x:U+L(1),y:N+.5+m()*.8,z:V+L(1),vx:Math.cos($)*ee,vy:2+m()*6,vz:Math.sin($)*ee,life:.38+m()*.49,size:[.058+m()*.049,.016],colour:S,grav:-9,drag:.8,alpha:.87})}}function B(G,{color:j="#b9eaff",power:I=1}={}){if(!G)return;let{x:U,z:V}=G,N=G.y??v(U,V),Y=Ds(I,.25,2);g.set(j).lerp(b,.14);let Q=g.toArray();for(let $=0;$<Math.round(14*Y);$++){let ee=m()*vi,Z=1+m()*5;n.spawn({kind:$%4===0?3:1,x:U+L(.6),y:N+.45+m()*.9,z:V+L(.6),vx:Math.cos(ee)*Z,vy:L(3),vz:Math.sin(ee)*Z,life:.28+m()*.5,size:[.11+m()*.11,.026],colour:Q,drag:1.45,grav:-1.75,alpha:.9})}}function R(G,j,I,U,V){let N=m()*vi,Y=(V+.5)*(I==="fall"?.3:.78+m()*.79),Q=Math.cos(N),$=Math.sin(N),ee=G.x+Q*Y,Z=G.z+$*Y,ie=I==="fall"?j.y+m():v(ee,Z)+m()*(1+U*2.4),te=m()<.19?2:m()<.48?5:3;n.spawn({kind:te,x:ee,y:ie,z:Z,vx:-Q*.7-$*(.5+U*2),vy:1.2+m()*(3.6+U),vz:-$*.7+Q*(.5+U*2),life:(te===2?1:.52)+m()*.44,size:te===2?[.27,1.19]:[.088+m()*.077,.029],colour:te===2?y[1]:[.66,.46,.95],alpha:te===2?.39:.94,drag:.65,wind:.23,spin:L(1.4)})}function O(G,{time:j,charge:I=0,scarCount:U=i?.scars?.length??0,target:V,center:N,phase:Y="gather",radius:Q=2.5,shockAge:$=1,shockPoint:ee}={}){A+=G,a.uNow.value=j??A;let Z=Ds(I,0,1);V&&Y==="gather"?a.uTwist.value.set(V.x,V.z,3+9*Z,2.8*Z):a.uTwist.value.w=0,ee&&$<.6?a.uShock.value.set(ee.x,ee.z,.8+15*$,2.3*(1-$/.6)):a.uShock.value.w=0,x+=(Z-x)*(1-Math.exp(-G*5.5)),P=Math.max(0,P-G*2.3),a.uSunCol.value.copy(l).multiplyScalar(1-x*.47),a.uSkyCol.value.copy(c).multiplyScalar(1-x*.35),a.uHaze.value.copy(u).lerp(f,x*.68),a.uAirK.value=.0052+x*.00135,o.fog.color.copy(a.uHaze.value),o.fog.density=.008+x*.002,p(x);let fe=i?.scars;for(let ie=_;fe&&ie<U;ie++){let te=fe[ie];te&&M({x:te.x,y:v(te.x,te.z)+te.depth,z:te.z},te.r/4.8,te.r)}if(_=U,n.attract=null,V&&Z>.02){let ie=N??{x:V.x,y:V.y+2.8+Z*8.4,z:V.z};for(Y!=="fall"&&(n.attract={x:ie.x,y:ie.y,z:ie.z,kill:.5,range:12.5,pull:4+7*Z,swirl:.75}),E+=G*(26+Z*80);E>=1;E--)R(V,ie,Y,Z,Q);T.set(ie.x,ie.y,ie.z,7+Q*2.5),w.set(.55,.32,1.2).multiplyScalar(x*2.25)}else if(P>0&&C){let{x:ie,y:te,z:it}=C;T.set(ie,te+1.5,it,15),w.set(1.8,.87,.38).multiplyScalar(P)}else w.setScalar(0),E=0;a.uLampOn.value=+(w.lengthSq()>1e-4),n.count>0&&n.update(G),n.group.visible=n.count>0}function F(){A=x=E=P=0,_=i?.scars?.length??0,C=null,n.attract=null,n.count>0&&n.update(10),n.group.visible=!1,O(0,{time:0,scarCount:_})}return{update:O,reset:F,impact:M,burst:B,get particleCount(){return n.count}}}var Us=`
  vec2 gCell = seed.xy * uTile.x;
  vec2 gW = gCell + floor((cameraPosition.xz - gCell) / uTile.x + 0.5) * uTile.x;
  float gDist = distance(gW, cameraPosition.xz);
  vec2 gUv = mapUv(gW);
  float gY = texture2D(tHeight, gUv).r;
  vec4 gKind = texture2D(tKind, gUv), gState = stateAt(gW);
  // (what grows on a piece of land that was cut off and has gone on its way goes with it: world.cap)
  float gRide = texelFetch(tHeight, ivec2(clamp(gUv, 0.0, 0.9999) * vec2(textureSize(tHeight, 0))), 0).a;
  mat4 gRideM = mat4(1.0);
  if (gRide > 0.5) { vec4 gWas = texture2D(tHeight, gUv); gY = gWas.r - gWas.g; gRideM = uRide[int(gRide + 0.5) - 1]; }
  // (it thins out toward the edge of its tile, each blade at its own distance, so there is no line where grass stops)
  float gKeep = 1.0 - smoothstep(uFade.x, uFade.y, gDist + (seed.z - 0.5) * uFade.z);
  gKeep *= smoothstep(uFade.w - 2.0, uFade.w + 2.0, gDist + (seed.w - 0.5) * 3.0);
`,Vs=`
  float gAng = seed.z * 18.85;
  vec2 gFace = vec2(cos(gAng), sin(gAng)), gOwn = vec2(-gFace.y, gFace.x);
  // the wind comes over the meadow in gusts
  float gGust = aNoise(gW * 0.055 - uWind.xy * uNow * 0.85); gGust *= gGust;
  float gFlutter = sin(uNow * (2.3 + seed.w * 1.7) + seed.z * 40.0 + gW.x * 0.7);
  vec2 gLean = gFace * (0.16 + 0.26 * seed.w) + uWind.xy * uWind.z * (0.22 + 0.95 * gGust) + gOwn * gFlutter * 0.06 * uWind.z;
  // and it bends away from whoever is in it
  for (int i = 0; i < 4; i++) { vec2 dv = gW - uPush[i].xy; float dl = length(dv); gLean += (dv / max(dl, 0.05)) * (1.0 - smoothstep(0.0, uPush[i].z, dl)) * uPush[i].w; }
  // a gust lays it flat along the way it blows; frost holds it stiff
  // (and for a way behind its head the grass is still held down, springing back)
  vec2 gGd = gW - uGust.xy; float gBack = clamp(-dot(gGd, uGustDir), 0.0, uGustTail);
  gGd += uGustDir * gBack;
  float gBlow = uGust.w * (1.0 - smoothstep(uGust.z * 0.25, uGust.z, length(gGd))) * (1.0 - 0.8 * gBack / max(uGustTail, 0.01)) * (0.82 + 0.18 * sin(gBack * 1.4 - uNow * 22.0 + seed.z * 3.0));
  gLean += uGustDir * gBlow;
  // a blast goes out through it as a ring: flat where the ring is, and springing back behind it
  if (uShock.w > 0.0) { vec2 sv = gW - uShock.xy; float sl = length(sv); gLean += (sv / max(sl, 0.05)) * uShock.w * (sl < uShock.z ? smoothstep(uShock.z - 18.0, uShock.z, sl) : exp(-pow((sl - uShock.z) / 2.5, 2.0))); }
  // a whirlwind lays it round itself, and a little inward
  if (uTwist.w > 0.0) { vec2 tv = gW - uTwist.xy; float tl = length(tv); gLean += (vec2(-tv.y, tv.x) * 0.85 - tv * 0.45) / max(tl, 0.05) * uTwist.w * (1.0 - smoothstep(uTwist.z * 0.15, uTwist.z, tl)); }
  gLean *= 1.0 - 0.7 * gState.g;
  float gLL = length(gLean); if (gLL > 1.5) { gLean *= 1.5 / gLL; gLL = 1.5; }
`;function Zn(o,e){let t=Gt(e),i=new Float32Array(o*4);for(let r=0;r<o*4;r++)i[r]=t();return i}function Hs(o,{count:e,tile:t,segs:i,fade:r,size:s,seed:n}){let a=[],l=[];for(let p=0;p<i;p++)a.push(-1,p/i,0,1,p/i,0);a.push(0,1,0);for(let p=0;p<i-1;p++){let m=p*2;l.push(m,m+1,m+2,m+1,m+3,m+2)}{let p=(i-1)*2;l.push(p,p+1,p+2)}let c=new pt;c.setAttribute("position",new dt(a,3)),c.setIndex(l),c.setAttribute("seed",new Re(Zn(e,n),4)),c.instanceCount=e;let u={uTile:{value:new Mt(t,0)},uFade:{value:new le(...r)},uSize:{value:new oe(...s)}},f=gi(o,{side:ft,key:"grass",vertexPars:"attribute vec4 seed; uniform vec2 uTile; uniform vec4 uFade; uniform vec3 uSize; varying float vT; varying vec3 vTip; varying vec3 vRoot; varying vec3 vWorld; varying float vGust; varying vec3 vGlow; varying vec3 vSeal;",vertex:Us+Vs+`
  float gGrow = smoothstep(0.35, 0.6, gKind.a) * (1.0 - 0.82 * gState.r) * (1.0 + 1.1 * gState.a);
  float gH = uSize.y * (0.5 + 0.8 * seed.w * seed.w + 0.25 * seed.z) * gGrow * gKeep * (0.75 + 0.6 * aNoise(gW * 0.06 + 9.0));
  float gWd = uSize.x * (0.7 + 0.6 * seed.z) * (1.0 + gDist * uSize.z) * step(0.001, gH);
  float gT = position.y;
  // (its width is turned mostly square to the eye: a blade is never seen edge-on)
  vec2 gToEye = normalize(cameraPosition.xz - gW + 1e-4), gSq = vec2(-gToEye.y, gToEye.x);
  vec2 gAcross = normalize(mix(gOwn * sign(dot(gOwn, gSq) + 1e-4), gSq, 0.6));
  vec3 transformed = vec3(gW.x, gY - 0.03, gW.y);
  transformed.xz += gLean * gT * gT * gH + gAcross * position.x * gWd * pow(1.0 - gT, 0.7);
  transformed.y += gH * gT * (1.0 - 0.3 * gLL * gLL * gT);
  transformed = (gRideM * vec4(transformed, 1.0)).xyz;
  vec3 gRoot, gTip; meadow(gW, gRoot, gTip);
  gTip *= 0.8 + 0.4 * seed.w;
  gTip = mix(gTip, uG3 * 1.05, step(0.94, seed.z) * 0.7);
  // (alight, it is black at once, with fire at its tip)
  float gChar = max(gState.r, min(1.0, gState.b * 1.7));
  gTip = mix(gTip, uAsh, gChar); gRoot = mix(gRoot, uAsh * 0.6, gChar);
  // (rimed: white at the tip and blue below, so that light and mist still show against it)
  gTip = mix(gTip, uFrost * 0.94, gState.g * 0.85); gRoot = mix(gRoot, vec3(0.24, 0.42, 0.78), gState.g * 0.8);
  vT = gT; vTip = gTip; vRoot = gRoot; vWorld = transformed; vGust = gGust + gBlow * 3.2;
  vGlow = vec3(gState.b * (0.55 + 0.45 * sin(uNow * 16.0 + seed.z * 40.0)) * step(0.5, fract(seed.z * 7.0 + seed.w * 3.0)), 0.0, gState.g); vSeal = sealLight(gW);`,fragmentPars:"varying float vT; varying vec3 vTip; varying vec3 vRoot; varying vec3 vWorld; varying float vGust; varying vec3 vGlow; varying vec3 vSeal;",fragment:`
  float gSh = outgoingLight.g;
  vec3 gAlb = mix(vRoot, vTip, smoothstep(0.0, 0.85, vT));
  vec3 gV = normalize(cameraPosition - vWorld);
  // against the sun a blade is lit through
  float gBack = pow(max(dot(-gV, uSun), 0.0), 2.0);
  vec3 gC = lit(gAlb, gSh * (0.5 + 0.5 * vT), 0.3 + 0.7 * vT);
  gC += gAlb * uSunCol * vec3(0.85, 1.0, 0.3) * gBack * gSh * vT * 0.3;
  gC += uSunCol * 0.07 * gSh * vGust * vT * vT;
  gC += gAlb * lamps(vWorld) * (0.35 + 0.65 * vT);
  // alight: it glows from its tip down; and under a seal it is lit in the seal's lines
  gC += vec3(2.0, 0.45, 0.04) * vGlow.x * vT * vT * vT + vSeal * (0.3 + vT);
  // rimed, it glitters: here and there a crystal catches the sun, never the same one for long
  if (vGlow.z > 0.03) { vec2 gq = floor(vWorld.xz * 46.0 + vWorld.y * 23.0); float gh = aHash(gq); gC += vec3(1.3, 1.6, 2.0) * vGlow.z * step(0.95, aHash(gq + floor(uNow * 3.0 + gh * 5.0))) * (0.3 + 0.7 * vT) * (0.4 + 0.6 * gSh); }
  gl_FragColor = vec4(air(gC, vWorld), 1.0);`});f.onBeforeCompile=(p=>m=>{p(m),Object.assign(m.uniforms,u)})(f.onBeforeCompile);let h=new De(c,f);return h.frustumCulled=!1,h.receiveShadow=!0,h}var nl=`
  float fN = vKind.x, fRad = length(vC), fAng = atan(vC.y, vC.x), fR, fEye = 0.0, fTone = 0.0;
  if (fN < 1.5) {
    // a tuft: several small florets
    fR = 2.0;
    for (int i = 0; i < 6; i++) { float fi = float(i); vec2 h = fract(sin(vec2(fi * 12.9898 + vKind.y * 91.7, fi * 78.233 + vKind.y * 47.3)) * 43758.5453); float r = length(vC - (h - 0.5) * 1.1) / 0.42; if (r < fR) { fR = r; fTone = h.x * 2.0 - 1.0; } }
  } else {
    float turn = fAng / 6.2832 * fN + vKind.y, k = abs(fract(turn) - 0.5) * 2.0;
    float L = fN > 9.5 ? 0.78 + 0.2 * fract(sin(floor(turn) * 91.3 + vKind.y * 7.0) * 437.5) : 0.72 + 0.26 * sqrt(1.0 - k * k);
    float wide = fN > 9.5 ? 0.7 * sin(3.1416 * clamp(fRad / L, 0.0, 1.0)) + 0.1 : 2.0;
    fR = max(fRad / L, k / wide);
    fTone = k * 2.0 - 1.0;
    fEye = step(fRad, fN > 9.5 ? 0.3 : 0.2);
    if (fEye > 0.5) fR = fRad;
  }
`;function ea(o,{count:e,tile:t,fade:i,seed:r}){let s=Zn(e,r),n={uTile:{value:new Mt(t,0)},uFade:{value:new le(...i)}},a=`
  // which flower grows here, and whether one does: kinds keep to their own drifts
  float fZone = aNoise(gW * 0.045 + 70.0), fPick = fract(seed.z * 7.13 + seed.w * 3.7);
  float fKind = fZone < 0.34 ? (fPick < 0.7 ? 0.0 : 3.0) : fZone < 0.52 ? (fPick < 0.75 ? 1.0 : 2.0) : fZone < 0.7 ? (fPick < 0.65 ? 2.0 : 4.0) : (fPick < 0.6 ? 3.0 : 1.0);
  float fThere = step(seed.w, min(1.0, gKind.b * 1.15 + gState.a * 1.6)) * gKind.a * gKeep * (1.0 - smoothstep(0.1, 0.5, gState.r + gState.b)) * (1.0 - 0.7 * gState.g);
  float fTall = (fKind < 0.5 ? 0.46 : fKind < 1.5 ? 0.42 : fKind < 2.5 ? 0.34 : fKind < 3.5 ? 0.3 : 0.38) * (0.75 + 0.5 * seed.z) * fThere;
  vec3 fTop = vec3(gW.x, gY, gW.y); fTop.xz += gLean * 0.42 * fTall; fTop.y += fTall * (1.0 - 0.12 * gLL * gLL);
`,l="attribute vec4 seed; uniform vec2 uTile; uniform vec4 uFade;",c=new pt;c.setAttribute("position",new dt([-1,0,0,1,0,0,-1,.5,0,1,.5,0,0,1,0],3)),c.setIndex([0,1,2,1,3,2,2,3,4]),c.setAttribute("seed",new Re(s,4)),c.instanceCount=e;let u=gi(o,{side:ft,key:"stem",vertexPars:l+"varying vec3 vWorld; varying float vT;",vertex:Us+Vs+a+`
  vec2 fToEye = normalize(cameraPosition.xz - gW + 1e-4), fSq = vec2(-fToEye.y, fToEye.x);
  float fT = position.y;
  vec3 transformed = vec3(gW.x, gY - 0.02, gW.y);
  transformed.xz += gLean * 0.42 * fTall * fT * fT + fSq * position.x * 0.007 * step(0.001, fTall);
  transformed.y += fTall * (1.0 - 0.12 * gLL * gLL) * fT;
  transformed = (gRideM * vec4(transformed, 1.0)).xyz;
  vWorld = transformed; vT = fT;`,fragmentPars:"varying vec3 vWorld; varying float vT;",fragment:"gl_FragColor = vec4(air(lit(uG4 * (0.55 + 0.5 * vT), outgoingLight.g * (0.5 + 0.5 * vT), 0.4 + 0.6 * vT), vWorld), 1.0);"}),f=new pt;f.setAttribute("position",new dt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("seed",new Re(s,4)),f.instanceCount=e;let h=gi(o,{side:ft,key:"head",alphaToCoverage:!0,vertexPars:l+"uniform vec3 uPetal[5]; varying vec2 vC; flat varying vec3 vKind; varying vec3 vCol; varying vec3 vWorld;",vertex:Us+Vs+a+`
  vec3 transformed = (gRideM * vec4(fTop, 1.0)).xyz;
  float fSize = (fKind < 0.5 ? 0.085 : fKind < 1.5 ? 0.06 : fKind < 2.5 ? 0.055 : fKind < 3.5 ? 0.04 : 0.07) * (0.8 + 0.4 * seed.w) * step(0.001, fTall);
  vC = position.xy; vKind = vec3(fKind < 0.5 ? 4.0 : fKind < 1.5 ? 8.0 : fKind < 2.5 ? 13.0 : fKind < 3.5 ? 5.0 : 1.0, seed.z, fSize);
  vCol = uPetal[int(fKind)] * (0.82 + 0.36 * seed.w); vWorld = transformed;`,fragmentPars:"varying vec2 vC; flat varying vec3 vKind; varying vec3 vCol; varying vec3 vWorld;",fragment:nl.replace("  float fN","  float fN")+`
  float fAA = fwidth(fR) + 1e-4, fA = 1.0 - smoothstep(1.0 - fAA, 1.0 + fAA, fR);
  if (fA < 0.03) discard;
  vec3 fAlb = vCol * (1.0 + 0.16 * fTone);
  fAlb = mix(fAlb, fN > 9.5 ? vec3(0.9, 0.5, 0.03) : fN > 6.5 ? vec3(0.03, 0.03, 0.2) : fN > 4.5 ? vec3(0.75, 0.38, 0.02) : vec3(0.02, 0.015, 0.03), fEye);
  vec3 fV = normalize(cameraPosition - vWorld);
  vec3 fC = lit(fAlb, outgoingLight.g, 1.0) + fAlb * uSunCol * 0.5 * pow(max(dot(-fV, uSun), 0.0), 2.0) * outgoingLight.g + fAlb * lamps(vWorld);
  gl_FragColor = vec4(air(fC, vWorld), fA);`});h.onBeforeCompile=(g=>b=>{g(b),Object.assign(b.uniforms,n,{uPetal:{value:["#e8452f","#3f6fe6","#fff6e4","#f7cf2a","#f09ac8"].map(S=>new de(S))}}),b.vertexShader=b.vertexShader.replace("#include <project_vertex>",`vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
  mvPosition.xy += position.xy * fSize;
  gl_Position = projectionMatrix * mvPosition;`)})(h.onBeforeCompile),u.onBeforeCompile=(g=>b=>{g(b),Object.assign(b.uniforms,n)})(u.onBeforeCompile);let p=new De(c,u),m=new De(f,h);for(let g of[p,m])g.frustumCulled=!1,g.receiveShadow=!0;let y=new er;return y.add(p,m),y}function ta(o){let e=o.uniforms,t=new De(new lo(175,48,24),new ht({side:Ws,depthWrite:!1,depthTest:!1,uniforms:{uNow:e.uNow,uSun:e.uSun,uZenith:{value:new de("#427ab7")},uHorizon:{value:new de("#b9d9df")},uCloud:{value:new de("#fff2df").multiplyScalar(1.45)},uCloudMid:{value:new de("#eee3e8")},uCloudShade:{value:new de("#9ebaca")}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      varying vec3 vDir; uniform float uNow; uniform vec3 uSun; uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uCloud; uniform vec3 uCloudMid; uniform vec3 uCloudShade;
      float h2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
      // how much cloud there is one way: heaped clouds with level bottoms, bigger and closer together toward the horizon
      float cloud(vec3 d) {
        vec2 p = d.xz / (d.y + 0.2) * 1.35 + vec2(uNow * 0.006, 0.0);
        float m = fbm(p * 0.9 + 3.0) + 0.22 * fbm(p * 3.3);
        return smoothstep(0.6, 0.76, m) * smoothstep(0.0, 0.07, d.y);
      }
      void main() {
        vec3 d = normalize(vDir);
        float up = clamp(d.y, 0.0, 1.0), toSun = max(dot(d, uSun), 0.0);
        vec3 col = mix(uHorizon, uZenith, pow(up, 0.55));
        col = mix(col, vec3(1.0, 0.93, 0.8), pow(toSun, 6.0) * 0.5);
        col += vec3(1.0, 0.9, 0.7) * (pow(toSun, 900.0) * 30.0 + pow(toSun, 60.0) * 0.5);
        // clouds, painted in three tones: lit where they face the sun, rose in their bodies, blue underneath
        float c = cloud(d);
        if (c > 0.0) {
          vec3 toS = normalize(uSun - d * dot(uSun, d));
          float c2 = cloud(normalize(d + toS * 0.045)), c3 = cloud(normalize(d - vec3(0.0, 0.05, 0.0)));
          float light = clamp((c - c2) * 2.2 + 0.55, 0.0, 1.0), under = clamp((c3 - c) * 1.5 + 0.2, 0.0, 1.0);
          vec3 cc = mix(uCloudShade, uCloudMid, smoothstep(0.15, 0.5, light));
          cc = mix(cc, uCloud, smoothstep(0.5, 0.85, light));
          cc = mix(cc, uCloudShade * 0.9, under * 0.5);
          col = mix(col, cc, c * 0.96);
        }
        gl_FragColor = vec4(col, 1.0);
      }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Small Magic procedural sky",t}var{smoothstep:yi}=Zi,Nr=96,Le=192,wt=Nr/Le,Se=-Nr/2,ia=96;function js(o,e){let t=new ei(o,Le,Le,Xi,e);return t.magFilter=t.minFilter=Zt,t.needsUpdate=!0,t}function al(o,e,t,i){let r=Yn(e,ia),s=Ir(e),n=Gt(11381);r.mesh.name="Small Magic battlefield flames",s.group.name="Small Magic battlefield smoke",o.add(r.mesh,s.group);let a=[],l,c,u=-1,f=-1,h=0,p=0,m=0;function y(S){let T=i.image.data;T.fill(0),a.length=0;let w=wo.cellSize;S?.forEachActive(v=>{let{x:L,z:A,state:_,scorched:x}=v;if(_==="fire"&&a.push(v),!x&&_!=="fire")return;let E=Math.floor((L-w/2-Se)/wt),P=Math.floor((A-w/2-Se)/wt);for(let C=P;C<P+w/wt;C++)for(let M=E;M<E+w/wt;M++){let B=(C*Le+M)*4;T[B]=x?255:0,T[B+2]=_==="fire"?255:0}}),i.needsUpdate=!0}function g(S,T){let w=t.battlefield;w!==l&&(c?.dispose(),l=w,c=w?xo(o,t,w,{states:["wet"]}):null,u=w?.version??-1,f=w?.generation??-1,s.update(10),p=m=0,y(w)),w&&f!==w.generation&&(f=w.generation,s.update(10),p=m=0),w&&u!==w.version&&(u=w.version,y(w)),c?.update();let v=Math.min(.06,Math.max(0,T-h));h=T;let L=S.position,A=[],_=[];w?.forEachBurningCover(P=>_.push(P));for(let{x:P,z:C,id:M}of a)A.push({x:P,z:C,y:t.ground(P,C)-.045,r:.5,h:.94,seed:M,ground:!0});let x=({x:P,z:C})=>(P-L.x)**2+(C-L.z)**2,E=_.concat(A).filter(P=>x(P)<44**2).sort((P,C)=>x(P)-x(C)).slice(0,ia);r.begin();for(let P of E){let{x:C,y:M,z:B,r:R,h:O,seed:F,ground:G}=P,j=G?1:Math.min(1,P.remaining/.3);r.add(C,M,B,j,R*1.25,Math.max(.52,Math.min(3,O*1.08)),F,G?1:0)}if(r.end(L),r.mesh.visible=r.count>0,E.length)for(p+=v*Math.min(65,E.length*3.5);p>=1;p--){let P=E[m++%E.length];s.spawn({kind:2,x:P.x+(n()-.5)*.52,y:P.y+Math.min(1.5,P.h*.9),z:P.z+(n()-.5)*.52,vx:(n()-.5)*.6,vy:.75+n()*.85,vz:(n()-.5)*.6,size:[.23+n()*.21,.77+n()*.35],life:.7+n()*.74,colour:[.24,.21,.195],alpha:.38,wind:.68,drag:.55,grav:-.34})}else p=0;s.count&&s.update(v),s.group.visible=s.count>0}function b(){c?.dispose();for(let S of[r.mesh,s.group])S.removeFromParent(),S.traverse(({geometry:T,material:w})=>{T?.dispose(),w?.dispose()})}return{update:g,dispose:b,stats:()=>({flames:r.count,smoke:s.count})}}function ra(o,e,t){let i=e.uniforms,r=new Uint16Array(Le*Le*4),s=new Uint8Array(Le*Le*4),n=new Float32Array(Le*Le),a=js(r,Yi),l=js(s,Wr),c=js(new Uint8Array(Le*Le*4),Wr);i.uMap.value.set(Se,Se,1/Nr,Nr),i.tHeight.value=a,i.tKind.value=l,i.tState.value=c;let u=0;function f(w,v,L,A,_=!1){let x=P=>Math.max(0,Math.floor((P-Se)/wt)),E=P=>Math.min(Le,Math.ceil((P-Se)/wt));for(let P=x(v);P<E(A);P++){let C=Se+(P+.5)*wt;for(let M=x(w);M<E(L);M++){let B=Se+(M+.5)*wt,R=P*Le+M,O=R*4,F=t.ground(B,C);_&&(n[R]=F);let G=n[R]-F,j=1-yi(Math.hypot(B,C),31,46),I=(1-yi(Math.abs(B-.95*Math.sin(C*.15)),.9,2.6))*(1-yi(Math.abs(C),13,20)),U=yi(Math.abs(G),.05,.24),V=yi(Jr(B*.27+3,C*.24+7),.08,.58),N=j*(1-.8*I)*(.6+.4*V)*(1-U);r[O]=qr.toHalfFloat(F),r[O+1]=qr.toHalfFloat(G),s[O]=Math.round(255*Math.max(I,U)),s[O+2]=Math.round(255*N*yi(Jr(B*.13+813,C*.11),.38,.74)),s[O+3]=Math.round(255*N)}}a.needsUpdate=l.needsUpdate=!0}f(Se,Se,-Se,-Se,!0);let h=o.getObjectByName("Horizon sky, cirrus and sun");h&&(h.removeFromParent(),h.geometry.dispose(),h.material.dispose());let p=ta(e),m=Hs(e,{count:48500,tile:30,segs:3,fade:[11,15,6,-100],size:[.018,.39,.011],seed:124}),y=Hs(e,{count:56800,tile:80,segs:2,fade:[25,39,11,10],size:[.036,.39,.022],seed:208}),g=ea(e,{count:1950,tile:38,fade:[10,18,5,-100],seed:189});m.name="Small Magic near grass",y.name="Small Magic far grass",g.name="Small Magic flower stems and heads",o.add(p,m,y,g);let b=al(o,e,t,c);function S(w,v,L){i.uNow.value=L,p.position.copy(w.position);let A=v??[];for(let[x,E]of i.uPush.value.entries()){let P=A[x];if(!P?.position){E.w=0;continue}let{x:C,z:M}=P.position;E.set(C,M,1.1,.5+.25*Math.min(1,(P.speed??0)/4))}let _=t.scars??[];if(_.length<u)f(Se,Se,-Se,-Se);else if(_.length>u)for(let{x,z:E,r:P}of _.slice(u)){let C=P*2.4+wt;f(x-C,E-C,x+C,E+C)}u=_.length,b.update(w,L)}function T(){b.dispose();for(let w of[p,m,y,g])w.removeFromParent(),w.traverse(({geometry:v,material:L})=>{v?.dispose(),L?.dispose()});for(let w of[a,l,c])w.dispose()}return{update:S,dispose:T,stats:()=>({blades:m.geometry.instanceCount+y.geometry.instanceCount,flowerSeeds:1950,terrainMapCells:Le*Le,scars:u,...b.stats()})}}var ll="out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";function sa(o){let e=o.getDrawingBufferSize(new Mt),t=new Ys(e.x,e.y,{samples:Math.min(4,o.capabilities.maxSamples),type:Yi,depthBuffer:!0,generateMipmaps:!0,minFilter:Qi,magFilter:Zt});t.depthTexture=new oo(e.x,e.y,Js);let i=new ht({glslVersion:Ks,depthTest:!1,depthWrite:!1,uniforms:{tDrawn:{value:t.texture},tDepth:{value:t.depthTexture},uSize:{value:e.clone()},uSunUv:{value:new oe},uSunCol:{value:new de("#fff0d2")},uHeat:{value:0},uDoom:{value:0},uWhite:{value:0},uDoomCol:{value:new oe(.5,.06,.05)},uDoomKeep:{value:.05},uShock:{value:new le(.5,.5,0,0)}},vertexShader:ll,fragmentShader:`
      precision highp float;
      uniform sampler2D tDrawn; uniform sampler2D tDepth;
      uniform vec2 uSize; uniform vec3 uSunUv; uniform vec3 uSunCol;
      uniform float uHeat; uniform float uDoom; uniform float uWhite;
      uniform vec3 uDoomCol; uniform float uDoomKeep; uniform vec4 uShock;
      in vec2 vUv;
      layout(location = 0) out vec4 outC;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

      void main() {
        vec2 at = vUv, asp0 = vec2(uSize.x / uSize.y, 1.0), sd = (vUv - uShock.xy) * asp0;
        float sl = length(sd), bend = 0.0;
        if (uShock.w > 0.0) { float so = (sl - uShock.z) / (0.02 + uShock.z * 0.08); bend = exp(-so * so) * uShock.w; at -= (sd / max(sl, 1e-4)) / asp0 * bend * 0.035; }
        at = clamp(at, vec2(0.002), vec2(0.998));
        vec3 c = textureLod(tDrawn, at, 0.0).rgb;
        if (bend > 0.01) c.r = textureLod(tDrawn, at - (sd / max(sl, 1e-4)) / asp0 * bend * 0.012, 0.0).r;
        // --- shafts of sun ---
        if (uSunUv.z > 0.0) {
          vec2 asp = vec2(uSize.x / uSize.y, 1.0), to = uSunUv.xy - vUv;
          float acc = 0.0, j = hash(gl_FragCoord.xy);
          for (int i = 0; i < 24; i++) {
            vec2 uv = vUv + to * ((float(i) + j) / 24.0);
            if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) continue;
            acc += step(0.9999999, textureLod(tDepth, uv, 0.0).r) * exp(-length((uv - uSunUv.xy) * asp) * 3.2);
          }
          c += uSunCol * (acc / 24.0) * uSunUv.z * 0.5;
        }
        // --- glow ---
        vec3 glow = vec3(0.0);
        for (int i = 2; i <= 6; i++) glow += max(textureLod(tDrawn, vUv, float(i)).rgb - 0.95, 0.0) * (i < 4 ? 0.14 : 0.22);
        c += glow * (0.55 + 0.3 * uHeat);
        c *= mix(vec3(1.0), vec3(0.76, 0.6, 0.52), uHeat);
        float dl = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(c, dl * uDoomCol + c * uDoomKeep, uDoom * (1.0 - smoothstep(1.5, 3.0, dl)));
        // --- seen ---
        c *= 1.02;
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c *= (1.0 + l / 9.0) / (1.0 + l * 0.62);
        l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, 1.16);
        c = pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2));
        c = mix(c, c * c * (3.0 - 2.0 * c), 0.22);
        c = mix(c, vec3(1.0, 0.97, 0.9), uWhite);
        c *= 1.0 - (0.3 + 0.25 * uDoom) * pow(length(vUv - 0.5) * 1.25, 3.0);
        outC = vec4(c, 1.0);
      }`}),r=new De(new ao(2,2),i);r.frustumCulled=!1;let s=new tr;s.add(r);let n=new fo,a=new oe,l=new oe;return{depth:t.depthTexture,set heat(c){i.uniforms.uHeat.value=c},set doom(c){i.uniforms.uDoom.value=c},set white(c){i.uniforms.uWhite.value=c},doomTint(c,u,f,h=.05){i.uniforms.uDoomCol.value.set(c,u,f),i.uniforms.uDoomKeep.value=h},shock(c,u,f,h){let p=i.uniforms.uShock.value,m=c.position.distanceTo(u);if(a.copy(u).project(c),a.z>1||a.z<-1){p.w=0;return}p.set(a.x*.5+.5,a.y*.5+.5,f/(2*Math.tan(c.fov*Math.PI/360)*Math.max(m,1)),h)},resize(){o.getDrawingBufferSize(e),t.setSize(e.x,e.y),i.uniforms.uSize.value.copy(e)},async compile(c,u){o.setRenderTarget(t);let f=[o.compileAsync(c,u)];o.setRenderTarget(null),f.push(o.compileAsync(s,n)),await Promise.all(f)},render(c,u,f){u.getWorldDirection(l);let h=l.dot(f);a.copy(u.position).addScaledVector(f,1e3).project(u),i.uniforms.uSunUv.value.set(a.x*.5+.5,a.y*.5+.5,h>0?Math.min(1,h*1.6):0),o.setRenderTarget(t),o.setClearColor(0,1),o.clear(),o.render(c,u),o.setRenderTarget(null),o.render(s,n)},dispose(){t.dispose(),i.dispose(),r.geometry.dispose()}}}var oa=()=>new Promise(o=>setTimeout(o,0));async function cl(o){let e=o.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)throw new Error("WebGL could not fence the first frame");e.flush();try{let i=performance.now()+8e3;for(;;){let r=e.clientWaitSync(t,0,0);if(r===e.WAIT_FAILED)throw new Error("WebGL rejected the first frame");if(r!==e.TIMEOUT_EXPIRED)return;if(performance.now()>i)throw new Error("WebGL did not finish drawing the first frame");await new Promise(s=>setTimeout(s,4))}}finally{e.deleteSync(t)}}function ul(o){let e=new po("#fff1db",Math.PI);e.position.copy(Fs).multiplyScalar(66),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),Object.assign(e.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:12,far:125}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-6e-4,e.shadow.normalBias=.05,e.shadow.radius=1.4;let t=new uo(14479103,7963239,1.25);return o.add(e,e.target,t),{sun:e,ambient:t}}function fl(o){let e=new Set,t=new Set,i=new Set;o.traverse(r=>{if(r.geometry&&e.add(r.geometry),r.material){let s=Array.isArray(r.material)?r.material:[r.material];for(let n of s)t.add(n)}});for(let r of t){for(let s of Object.values(r))s?.isTexture&&i.add(s);r.dispose()}for(let r of e)r.dispose();for(let r of i)r.dispose();o.clear()}async function Hu({canvas:o,mount:e,onFailure:t,onProgress:i}){let r=new AbortController,s=X=>i?.(X),n,a,l,c,u,f,h,p,m,y,g=!1,b=!1,S=!1,T=!document.hidden,w=0,v=0,L=0,A=0,_=0,x=-2,E=0,P=!1,C=0,M=0,B=0,R=0,O={pace:1,time:0},F={position:new oe,target:new oe},G=new oe,j=new oe,I=new oe,U=new so,V=new io,N=new oe,Y=new oe,Q=matchMedia("(prefers-reduced-motion: reduce)");function $(){return r.signal.aborted}function ee(){return y||(r.abort(),n?.setAnimationLoop(null),m?.disconnect(),y=(async()=>{try{await f?.dispose?.(),await h?.physics.dispose()}finally{h?.environment.dispose(),c?.parts.tex.dispose(),u?.dispose(),a&&fl(a),n?.dispose()}})(),y)}function Z(X){g||$()||(g=!0,ee().catch(console.error),t?.(X))}function fe(){if($()||!n||!l)return;let X=Math.max(1,o.clientWidth),k=Math.max(1,o.clientHeight),D=Math.min(devicePixelRatio||1,1.5);w===X&&v===k&&L===D||(w=X,v=k,L=D,n.getPixelRatio()!==D&&n.setPixelRatio(D),n.setSize(X,k,!1),l.aspect=X/k,l.updateProjectionMatrix(),u?.resize())}async function ie({terrain:X,rocks:k}){return p??(p=(async()=>{s("\u6B63\u5728\u51C6\u5907 WebGPU \u521A\u4F53\u548C\u5EFA\u7B51\u7EA6\u675F\u2026");let D=k.presentationBodies(),H=await Kn({builder:k.builder,pieces:D,terrain:X,onFailure:Z});if(!H)throw new Error("The AVBD GPU world did not become ready");if($()||H.stats().adapter.fallback===!0)throw await H.dispose(),new Error("The native host requires a hardware WebGPU adapter");try{s("\u6B63\u5728\u751F\u6210\u5EAD\u9662\u690D\u88AB\u548C\u5929\u6C14\u2026");let J=ra(a,c,X);h={terrain:X,rocks:k,physics:H,environment:J},k.attachPhysics(H,D);let K=Xn(a,l,n,X,k.batch,c);return{physics:H,atmosphere:K}}catch(J){throw await H.dispose(),J}})()),p}function te(X){let k=f.titleSubject?.();if(!k?.position)return;let{position:D,heading:H=0,ground:J=h.terrain.ground}=k;Q.matches||(E+=X);let K=Math.sin(H),se=Math.cos(H),_e=se,st=-K,ot=l.aspect<1,At=(ot?4.65:4.7)+.35*Math.sin(E*.05),nt=(ot?1.22:2.25)+.45*Math.sin(E*.071+1),Fe=D.x+K*At+_e*nt,ae=D.z+se*At+st*nt;F.position.set(Fe,Math.max(J(Fe,ae)+.9,D.y+1.89+.12*Math.sin(E*.09)),ae);let Wi=ot?.02:Math.min(3.1,l.aspect*.98),qi=Math.hypot(Fe-D.x,ae-D.z);F.target.set(D.x-(ae-D.z)*Wi/qi,D.y+(ot?.92:1.4),D.z+(Fe-D.x)*Wi/qi),l.position.copy(F.position),l.lookAt(F.target)}function it({position:X,heading:k,pitch:D=.16,speed:H=0,stride:J,landed:K=0,ground:se,follow:_e=8,distance:st=6.8,side:ot=.8,lift:At=.7}){se??(se=h?.terrain.ground??(()=>0)),go.prototype.look.call({feet:X,yaw:k,pitch:D,speed:H,stride:J??O.time*H,landed:K},l),x!==_-1||!C||l.position.distanceToSquared(G)>25?G.copy(l.position):G.lerp(l.position,1-Math.exp(-C*_e)),x=_,l.position.copy(G),l.updateMatrixWorld(!0),l.position.addScaledVector(j.setFromMatrixColumn(l.matrixWorld,2),st).addScaledVector(j.setFromMatrixColumn(l.matrixWorld,0),ot),l.position.y=Math.max(l.position.y+At,se(l.position.x,l.position.z)+.35),I.copy(l.position).sub(G);let nt=I.length();if(nt<.01)return;U.set(G,I.multiplyScalar(1/nt));let Fe=nt;for(let ae of h?.rocks.pieces??[])ae.state!=="standing"||ae.size.y<.8||(Y.copy(ae.size).multiplyScalar(.5).addScalar(.12),V.min.copy(ae.pos).sub(Y),V.max.copy(ae.pos).add(Y),U.intersectBox(V,N)&&(Fe=Math.min(Fe,Math.max(.18,G.distanceTo(N)-.28))));for(let ae of f?.treeBlockers?.()??[])V.min.set(ae.x-ae.r,ae.y,ae.z-ae.r),V.max.set(ae.x+ae.r,ae.y+ae.h,ae.z+ae.r),U.intersectBox(V,N)&&(Fe=Math.min(Fe,Math.max(.18,G.distanceTo(N)-.16)));Fe<nt&&l.position.copy(G).addScaledVector(U.direction,Fe),l.position.y=Math.max(l.position.y,se(l.position.x,l.position.z)+.35)}function Ee(X,k=!1){C=Math.max(0,Math.min(X,1/20)),_++;let D=!!f.isTitle?.();return D&&!P&&(E=0),P=D,O.time+=C*O.pace,c.uniforms.uNow.value=O.time,f.frame(C,{titled:D,time:O.time,pace:O.pace,warming:k})===!1||f.isGuest?.()||$()?(R++,!1):(D&&te(C),l.updateMatrixWorld(!0),h.environment.update(l,f.subjects?.(),O.time),n.info.reset(),u.render(a,l,c.uniforms.uSun.value),k?B++:M++,!0)}function Ie(){A=performance.now();let X=b&&T&&!S&&!$();n.setAnimationLoop(X?()=>{try{fe();let k=performance.now();Ee((k-A)/1e3),A=k}catch(k){Z(k)}}:null)}function rt(){$()||(S=!0,Ie())}function xt(){$()||(S=!1,Ie())}try{s("\u6B63\u5728\u51C6\u5907 WebGL 2\u2026"),n=new mo({canvas:o,antialias:!1,powerPreference:"high-performance"}),n.autoClear=!1,n.info.autoReset=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Is;let X=n.getContext(),k=X.getExtension("WEBGL_debug_renderer_info"),D=k?String(X.getParameter(k.UNMASKED_RENDERER_WEBGL)):"";if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(D))throw new Error("WebGL hardware acceleration is unavailable");if(!X.getExtension("EXT_color_buffer_float"))throw new Error("WebGL HDR scene targets are unavailable");a=new tr,a.background=new de("#c1d9de"),a.fog=new to("#b9d3ca",48,150),l=new ho(62,1,.12,220),c=Hr();let{sun:H,ambient:J}=ul(a);fe(),u=sa(n);let K={signal:r.signal};if(window.addEventListener("resize",fe,K),window.addEventListener("pagehide",se=>{se.persisted||ee().catch(console.error)},K),document.addEventListener("visibilitychange",()=>{T=!document.hidden,Ie()},K),o.addEventListener("webglcontextlost",se=>{se.preventDefault(),Z(new Error("WebGL context lost"))},K),m=new ResizeObserver(fe),m.observe(o),f=await e({scene:a,camera:l,renderer:n,sun:H,ambient:J,air:c,post:u,clock:O,fail:Z,prepareArena:ie,chase:it,pause:rt,resume:xt}),$())return null;if(!h?.physics||typeof f?.frame!="function")throw new Error("Native mount must prepare the AVBD arena and provide its frame hook");s("\u6B63\u5728\u7F16\u8BD1\u98CE\u8349\u3001\u5929\u7A7A\u4E0E\u540E\u671F\u2026"),await oa(),f.isGuest?.()||await u.compile(a,l);for(let se=0;se<3&&!$();se++)Ee(1/60,!0)&&await cl(n),await oa();return $()?null:(fe(),b=!0,s("\u5F15\u64CE\u5DF2\u5C31\u7EEA"),Ie(),{pause:rt,resume:xt,dispose:ee,stats:()=>({source:"Small Magic v2.2.1 5a8fc4b",time:O.time,frames:M,warmFrames:B,skips:R,paused:S,shown:T,failed:g,viewport:[w,v],drawCalls:n.info.render.calls,environment:h.environment.stats(),physics:h.physics.stats()})})}catch(X){return Z(X),await y,null}}export{Hu as bootNativeApp};
