import{a as po,b as Ur,c as mi,d as Qt,e as Ki,f as Qi,g as gi,h as Yi,i as mo,j as go,k as vo,m as yo}from"./chunk-EFFLTRUI.js";import{b as Wo}from"./chunk-XHR35TAZ.js";import{$ as Bi,A as ct,B as Qe,C as yi,D as Ye,E as kt,F as bi,G as wi,H as xi,I as Ai,K as Vr,L as Zt,M as Xi,N as ko,O as Eo,P as Ro,Q as To,R as Hr,S as Zi,T as jr,U as Po,V as zo,W as Mo,X as Go,Y as Oo,Z as _o,_ as Fo,a as bo,aa as Ir,b as wo,ba as Si,c as vi,ca as Do,d as te,da as Uo,e as He,ea as Vo,f as qe,fa as Ho,g as xo,h as Ao,ha as jo,i as Yt,ia as Io,j as Xt,ja as No,k as Bo,l as So,la as Et,m as Je,ma as Nr,n as tt,o as j,p as $e,q as gt,r as Le,s as Ke,t as Lo,u as Co,v as at,w as Lt,x as vt,y as Ct,z as lt}from"./chunk-AO4QRSUF.js";import{A as $s,B as re,C as oe,D as Ks,E as Qs,F as Ys,H as Ji,I as ce,J as Xs,K as Zs,L as $i,M as eo,N as Dr,O as to,P as qt,T as io,V as et,W as Jt,X as nt,a as d,aa as ro,b as Fs,ba as so,d as Ds,e as Us,f as Nt,i as Vs,ia as oo,j as Hs,k as _r,ka as no,l as js,n as Is,na as $t,o as Wt,p as Ii,pa as ao,q as Fr,qa as lo,r as Ns,ra as co,s as Ws,sa as uo,t as Ni,u as Wi,ua as fo,va as Kt,w as qs,x as Js,xa as ho,y as qi,z as St}from"./chunk-XC2ZW2CN.js";var er=class{constructor(){throw new Error("three-avbd was given a renderer: this build runs it on a device of its own")}};var C=(o=0,e=0,t=0)=>Float64Array.of(o,e,t),ut=(o=0,e=0,t=0,i=1)=>Float64Array.of(o,e,t,i),ne=()=>new Float64Array(9);var Jo=o=>o<0?-1:o>0?1:0,je=(o,e)=>o<e?o:e,ra=(o,e)=>o>e?o:e,Te=(o,e,t)=>ra(e,je(t,o)),ae=(o,e)=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2],Pe=o=>ae(o,o),ii=o=>Math.sqrt(Pe(o));function Fe(o,e,t,i){return o[0]=e,o[1]=t,o[2]=i,o}var tr=(o,e,t)=>Fe(o,e[0]+t[0],e[1]+t[1],e[2]+t[2]),se=(o,e,t)=>Fe(o,e[0]-t[0],e[1]-t[1],e[2]-t[2]),Ae=(o,e,t)=>Fe(o,e[0]*t,e[1]*t,e[2]*t),Tt=(o,e,t)=>Fe(o,e[0]/t,e[1]/t,e[2]/t),ge=(o,e)=>Fe(o,-e[0],-e[1],-e[2]),Wr=(o,e)=>Fe(o,Math.abs(e[0]),Math.abs(e[1]),Math.abs(e[2])),q=(o,e,t,i)=>Fe(o,e[0]+t[0]*i,e[1]+t[1]*i,e[2]+t[2]*i),sa=(o,e)=>Tt(o,e,ii(e)),yt=(o,e,t)=>Fe(o,e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]);function ti(o,e,t,i,r){return o[0]=e,o[1]=t,o[2]=i,o[3]=r,o}function Li(o,e,t){let i=e[0],r=e[1],s=e[2],n=e[3],a=t[0],l=t[1],c=t[2],u=t[3];return ti(o,n*a+i*u+r*c-s*l,n*l-i*c+r*u+s*a,n*c+i*l-r*a+s*u,n*u-i*a-r*l-s*c)}var qr=(o,e)=>ti(o,-e[0],-e[1],-e[2],e[3]),$o=o=>Pe(o)+o[3]*o[3];function oa(o,e){let t=$o(e);return ti(o,-e[0]/t,-e[1]/t,-e[2]/t,e[3]/t)}function Jr(o,e){let t=Math.sqrt($o(e));return ti(o,e[0]/t,e[1]/t,e[2]/t,e[3]/t)}var ei=new Float64Array(4),Rt=new Float64Array(4);function bt(o,e,t){return Li(ei,e,oa(ei,t)),Fe(o,ei[0]*2,ei[1]*2,ei[2]*2)}function ir(o,e,t=0,i=0){if(o[t]===e[i]&&o[t+1]===e[i+1]&&o[t+2]===e[i+2]&&o[t+3]===e[i+3])return 0;let r=-o[t],s=-o[t+1],n=-o[t+2],a=o[t+3],l=e[i],c=e[i+1],u=e[i+2],f=e[i+3],h=a*l+r*f+s*u-n*c,p=a*c-r*u+s*f+n*l,m=a*u+r*c-s*l+n*f,y=a*f-r*l-s*c-n*u;return 2*Math.atan2(Math.sqrt(h*h+p*p+m*m),Math.abs(y))}function rr(o,e,t){return ti(Rt,t[0],t[1],t[2],0),Li(Rt,Rt,e),Jr(o,ti(o,e[0]+Rt[0]*.5,e[1]+Rt[1]*.5,e[2]+Rt[2]*.5,e[3]+Rt[3]*.5))}function ve(o,e,t){let i=e[0],r=e[1],s=e[2],n=e[3],a=(r*t[2]-s*t[1])*2,l=(s*t[0]-i*t[2])*2,c=(i*t[1]-r*t[0])*2;return Fe(o,t[0]+a*n+(r*c-s*l),t[1]+l*n+(s*a-i*c),t[2]+c*n+(i*l-r*a))}var qo=new Float64Array(3);function it(o,e,t,i){return ve(qo,t,i),tr(o,qo,e)}function ri(o,e,t){return ve(o,qr(ei,e),t)}function ze(o,e,t,i){return o.fill(0),o[0]=e,o[4]=t,o[8]=i,o}function $r(o,e){return o[0]=0,o[1]=-e[2],o[2]=e[1],o[3]=e[2],o[4]=0,o[5]=-e[0],o[6]=-e[1],o[7]=e[0],o[8]=0,o}function Pt(o,e){let t=e[1],i=e[2],r=e[5];return o[0]=e[0],o[1]=e[3],o[2]=e[6],o[3]=t,o[4]=e[4],o[5]=e[7],o[6]=i,o[7]=r,o[8]=e[8],o}function Me(o,e,t){let i=e[0],r=e[1],s=e[2],n=e[3],a=e[4],l=e[5],c=e[6],u=e[7],f=e[8],h=t[0],p=t[1],m=t[2],y=t[3],v=t[4],b=t[5],S=t[6],k=t[7],w=t[8];return o[0]=i*h+r*y+s*S,o[1]=i*p+r*v+s*k,o[2]=i*m+r*b+s*w,o[3]=n*h+a*y+l*S,o[4]=n*p+a*v+l*k,o[5]=n*m+a*b+l*w,o[6]=c*h+u*y+f*S,o[7]=c*p+u*v+f*k,o[8]=c*m+u*b+f*w,o}function ue(o,e,t){let i=t[0],r=t[1],s=t[2];return Fe(o,e[0]*i+e[1]*r+e[2]*s,e[3]*i+e[4]*r+e[5]*s,e[6]*i+e[7]*r+e[8]*s)}function Ce(o,e){for(let t=0;t<9;t++)o[t]+=e[t];return o}function zt(o,e,t){for(let i=0;i<9;i++)o[i]=e[i]*t;return o}function Ko(o,e){for(let t=0;t<9;t++)o[t]=-e[t];return o}function sr(o,e,t){for(let i=0;i<3;i++)for(let r=0;r<3;r++)o[i*3+r]=t[r]*e[i];return o}function Qo(o,e){let t=Math.sqrt(e[0]*e[0]+e[3]*e[3]+e[6]*e[6]),i=Math.sqrt(e[1]*e[1]+e[4]*e[4]+e[7]*e[7]),r=Math.sqrt(e[2]*e[2]+e[5]*e[5]+e[8]*e[8]);return ze(o,t,i,r)}function Yo(o,e){let t=Math.abs(e[0])>Math.abs(e[2])?C(-e[1],e[0],0):C(0,-e[2],e[1]);sa(t,t);let i=yt(C(),e,t);return o[0]=e[0],o[1]=e[1],o[2]=e[2],o.set(t,3),o.set(i,6),o}function Xo(o,e,t,i,r,s,n){let a=o[0],l=o[3],c=o[4],u=o[6],f=o[7],h=o[8],p=t[0],m=t[1],y=t[2],v=e[0],b=t[3],S=t[4],k=t[5],w=e[3],g=e[4],L=t[6],x=t[7],U=t[8],B=e[6],M=e[7],N=e[8],z=l/a,O=u/a,A=p/a,E=b/a,P=L/a,G=a,T=c-z*z*G,I=(f-z*O*G)/T,H=(m-z*A*G)/T,_=(S-z*E*G)/T,F=(x-z*P*G)/T,K=h-(O*O*G+I*I*T),Y=(y-O*A*G-I*H*T)/K,Z=(k-O*E*G-I*_*T)/K,J=(U-O*P*G-I*F*T)/K,ee=v-(A*A*G+H*H*T+Y*Y*K),$=(w-A*E*G-H*_*T-Y*Z*K)/ee,X=(B-A*P*G-H*F*T-Y*J*K)/ee,Ee=g-(E*E*G+_*_*T+Z*Z*K+$*$*ee),me=(M-E*P*G-_*F*T-Z*J*K-$*X*ee)/Ee,ht=N-(P*P*G+F*F*T+J*J*K+X*X*ee+me*me*Ee),Re=i[0],R=i[1]-z*Re,V=i[2]-O*Re-I*R,ie=r[0]-A*Re-H*R-Y*V,D=r[1]-E*Re-_*R-Z*V-$*ie,W=r[2]-P*Re-F*R-J*V-X*ie-me*D,Q=Re/G,le=R/T,Se=V/K,be=ie/ee,he=D/Ee,pt=W/ht;n[2]=pt,n[1]=he-me*n[2],n[0]=be-$*n[1]-X*n[2],s[2]=Se-Y*n[0]-Z*n[1]-J*n[2],s[1]=le-I*s[2]-H*n[0]-_*n[1]-F*n[2],s[0]=Q-z*s[1]-O*s[2]-A*n[0]-E*n[1]-P*n[2]}function na(o,e){let t=e*j;return ir(o,o,t+Ct,t+vt)}function Kr(o,e,t){let i=e*j,r=t??{linear:0,angular:0,broken:!1,rest:[0,0,0,1],bend:0};r.linear=Math.hypot(o[i+Le],o[i+Le+1],o[i+Le+2]),r.angular=Math.hypot(o[i+Ke],o[i+Ke+1],o[i+Ke+2]),r.broken=o[i+$e+3]===0&&o[i+gt+3]===0;for(let s=0;s<4;s++)r.rest[s]=o[i+vt+s];return r.bend=na(o,e),r}var aa=`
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
`,Mt=class{constructor(e,t,i,r){d(this,"levels",[]);d(this,"buffers",[]);d(this,"scanPipeline");d(this,"addPipeline");let s=e.createShaderModule({label:"prefix scan",code:aa}),n=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),a=e.createPipelineLayout({bindGroupLayouts:[n]});this.scanPipeline=e.createComputePipeline({label:"scanBlocks",layout:a,compute:{module:s,entryPoint:"scanBlocks"}}),this.addPipeline=e.createComputePipeline({label:"addBlocks",layout:a,compute:{module:s,entryPoint:"addBlocks"}});let l=t,c=i,u=r;for(;;){let f=Math.max(1,Math.ceil(u/512)),h=e.createBuffer({label:`scan sums ${this.levels.length}`,size:Math.max(f,4)*4,usage:GPUBufferUsage.STORAGE}),p=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Uint32Array(p.getMappedRange()).set([c,u,0,0]),p.unmap(),this.buffers.push(h,p);let m=e.createBindGroup({layout:n,entries:[{binding:0,resource:{buffer:p}},{binding:1,resource:{buffer:l}},{binding:2,resource:{buffer:h}}]});if(this.levels.push({n:u,blocks:f,group:m}),f===1)break;l=h,c=0,u=f}}encode(e){e.setPipeline(this.scanPipeline);for(let t of this.levels)e.setBindGroup(0,t.group),e.dispatchWorkgroups(t.blocks);e.setPipeline(this.addPipeline);for(let t=this.levels.length-2;t>=0;t--)e.setBindGroup(0,this.levels[t].group),e.dispatchWorkgroups(this.levels[t].blocks)}destroy(){for(let e of this.buffers)e.destroy()}};var la=`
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
`,Qr=(o,e,t="",i)=>`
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
`,dl=Qr(bo,la);var ki=1,rt=1e10,Zo=.01,en=1e-5,ft=class{constructor(e,t,i,r,s,n=[0,0,0]){d(this,"solver");d(this,"forces",[]);d(this,"positionLin");d(this,"positionAng",ut());d(this,"initialLin",C());d(this,"initialAng",ut());d(this,"inertialLin",C());d(this,"inertialAng",ut());d(this,"velocityLin");d(this,"velocityAng",C());d(this,"prevVelocityLin");d(this,"size");d(this,"mass");d(this,"moment");d(this,"friction");d(this,"radius");this.solver=e,this.size=C(t[0],t[1],t[2]),this.friction=r,this.positionLin=C(s[0],s[1],s[2]),this.velocityLin=C(n[0],n[1],n[2]),this.prevVelocityLin=C(n[0],n[1],n[2]);let[a,l,c]=this.size;this.mass=a*l*c*i,this.moment=C((l*l+c*c)/12*this.mass,(a*a+c*c)/12*this.mass,(a*a+l*l)/12*this.mass),this.radius=ii([a*.5,l*.5,c*.5]),e.bodies.push(this)}constrainedTo(e){for(let t of this.forces)if(t.bodyA===this&&t.bodyB===e||t.bodyA===e&&t.bodyB===this)return!0;return!1}},tn=()=>({lhsLin:ne(),lhsAng:ne(),lhsCross:ne(),rhsLin:C(),rhsAng:C()}),wt=class{constructor(e,t,i){d(this,"solver");d(this,"bodyA");d(this,"bodyB");this.solver=e,this.bodyA=t,this.bodyB=i,e.forces.push(this),t?.forces.push(this),i.forces.push(this)}destroy(){let e=this.solver.forces,t=e.indexOf(this);t>=0&&e.splice(t,1),this.unlinkFromBodies()}unlinkFromBodies(){for(let e of[this.bodyA,this.bodyB]){if(!e)continue;let t=e.forces.indexOf(this);t>=0&&e.forces.splice(t,1)}}};var Yr=ut(),Ei=ut(),Xe=ne(),or=ne(),Gt=ne(),Xr=ne(),si=ne(),Zr=ne(),De=ne(),nr=ne(),Ri=ne(),fe=C(),we=C(),de=C(),xt=C(),oi=C();function es(o,e,t){return ze(o,-t[e],-t[e],-t[e]),o[e]+=t[0],o[3+e]+=t[1],o[6+e]+=t[2],o}var ar=(o,e,t)=>Fe(o,je(e[0],t),je(e[1],t),je(e[2],t)),Ot=class extends wt{constructor(t,i,r,s,n,a=1/0,l=0,c=1/0){super(t,i,r);d(this,"rA");d(this,"rB");d(this,"C0Lin",C());d(this,"C0Ang",C());d(this,"penaltyLin",C());d(this,"penaltyAng",C());d(this,"lambdaLin",C());d(this,"lambdaAng",C());d(this,"stiffnessLin");d(this,"stiffnessAng");d(this,"fracture");d(this,"torqueArm");d(this,"broken",!1);d(this,"fractureLinear",!1);d(this,"rest",null);d(this,"yield",1/0);d(this,"restStart",null);d(this,"breakBend",1/0);this.rA=C(s[0],s[1],s[2]),this.rB=C(n[0],n[1],n[2]),this.stiffnessLin=a,this.stiffnessAng=l,this.fracture=c;let u=i?i.size:[0,0,0];this.torqueArm=Pe([u[0]+r.size[0],u[1]+r.size[1],u[2]+r.size[2]])}evaluateLin(t){let{bodyA:i,bodyB:r}=this;return i?it(xt,i.positionLin,i.positionAng,this.rA):xt.set(this.rA),se(t,xt,it(oi,r.positionLin,r.positionAng,this.rB))}evaluateAng(t){let i=this.bodyA?this.bodyA.positionAng:Yr,r=this.bodyB.positionAng,s=this.rest?Li(Ei,i,this.rest):i;return bt(t,s,r),s[0]*r[0]+s[1]*r[1]+s[2]*r[2]+s[3]*r[3]<0&&ge(t,t),Ae(t,t,this.torqueArm)}holdCurrentRotation(){let t=this.bodyA?this.bodyA.positionAng:Yr;Jr(Ei,Li(Ei,qr(Ei,t),this.bodyB.positionAng)),(this.rest??(this.rest=ut())).set(Ei)}get bend(){return this.restStart?ir(this.restStart,this.rest??Yr):0}initialize(){let{solver:t}=this;this.evaluateLin(this.C0Lin),this.evaluateAng(this.C0Ang);for(let i=0;i<3;i++)this.lambdaLin[i]=this.lambdaLin[i]*t.alpha*t.gamma,this.lambdaAng[i]=this.lambdaAng[i]*t.alpha*t.gamma,this.penaltyLin[i]=Te(this.penaltyLin[i]*t.gamma,ki,rt),this.penaltyAng[i]=Te(this.penaltyAng[i]*t.gamma,ki,rt);return ar(this.penaltyLin,this.penaltyLin,this.stiffnessLin),ar(this.penaltyAng,this.penaltyAng,this.stiffnessAng),!this.broken}updatePrimal(t,i,r){let s=t===this.bodyA;if(Pe(this.penaltyLin)>0){ze(Xe,this.penaltyLin[0],this.penaltyLin[1],this.penaltyLin[2]),this.evaluateLin(fe),this.stiffnessLin===1/0&&q(fe,fe,this.C0Lin,-i),ue(we,Xe,fe),q(we,we,this.lambdaLin,1);let n=s?1:-1;ze(or,n,n,n),s?$r(Gt,ge(de,ve(de,this.bodyA.positionAng,this.rA))):$r(Gt,ve(de,this.bodyB.positionAng,this.rB)),Pt(Xr,or),Pt(si,Gt),Me(Zr,si,Xe),Ce(r.lhsLin,Me(De,Me(De,Xr,Xe),or)),Ce(r.lhsAng,Me(De,Zr,Gt)),Ce(r.lhsCross,Me(De,Zr,or)),s?ve(de,this.bodyA.positionAng,this.rA):ge(de,ve(de,this.bodyB.positionAng,this.rB)),zt(nr,es(Ri,0,de),we[0]),Ce(nr,zt(Ri,es(Ri,1,de),we[1])),Ce(nr,zt(Ri,es(Ri,2,de),we[2])),Ce(r.lhsAng,Qo(De,nr)),q(r.rhsLin,r.rhsLin,ue(de,Xr,we),1),q(r.rhsAng,r.rhsAng,ue(de,si,we),1)}if(Pe(this.penaltyAng)>0){ze(Xe,this.penaltyAng[0],this.penaltyAng[1],this.penaltyAng[2]),this.evaluateAng(fe),this.stiffnessAng===1/0&&q(fe,fe,this.C0Ang,-i),ue(we,Xe,fe),q(we,we,this.lambdaAng,1);let n=(s?1:-1)*this.torqueArm;ze(Gt,n,n,n),Pt(si,Gt),Ce(r.lhsAng,Me(De,Me(De,si,Xe),Gt)),q(r.rhsAng,r.rhsAng,ue(de,si,we),1)}}updateDual(t){let{solver:i}=this;Pe(this.penaltyLin)>0&&(ze(Xe,this.penaltyLin[0],this.penaltyLin[1],this.penaltyLin[2]),this.evaluateLin(fe),this.stiffnessLin===1/0&&(q(fe,fe,this.C0Lin,-t),ue(we,Xe,fe),q(this.lambdaLin,we,this.lambdaLin,1)),q(this.penaltyLin,this.penaltyLin,Wr(de,fe),i.betaLin),ar(this.penaltyLin,this.penaltyLin,je(this.stiffnessLin,rt)));let r=!1;if(Pe(this.penaltyAng)>0){if(ze(Xe,this.penaltyAng[0],this.penaltyAng[1],this.penaltyAng[2]),this.evaluateAng(fe),this.stiffnessAng===1/0){q(fe,fe,this.C0Ang,-t),ue(we,Xe,fe),q(this.lambdaAng,we,this.lambdaAng,1);let s=Pe(this.lambdaAng);s>this.yield*this.yield&&s<=this.fracture*this.fracture&&(this.restStart??(this.restStart=this.rest?Float64Array.from(this.rest):ut()),this.holdCurrentRotation(),this.C0Ang.fill(0),Ae(this.lambdaAng,this.lambdaAng,this.yield/Math.sqrt(s)),r=!0)}r||(q(this.penaltyAng,this.penaltyAng,Wr(de,fe),i.betaAng),ar(this.penaltyAng,this.penaltyAng,je(this.stiffnessAng,rt)))}(Pe(this.lambdaAng)>this.fracture*this.fracture||this.fractureLinear&&Pe(this.lambdaLin)>this.fracture*this.fracture||r&&this.bend>this.breakBend)&&(this.penaltyLin.fill(0),this.penaltyAng.fill(0),this.lambdaLin.fill(0),this.lambdaAng.fill(0),this.broken=!0)}},Ti=class extends wt{constructor(t,i,r,s,n,a,l=-1){super(t,i,r);d(this,"rA");d(this,"rB");d(this,"rest");d(this,"stiffness");this.rA=C(s[0],s[1],s[2]),this.rB=C(n[0],n[1],n[2]),this.stiffness=a,this.rest=l,this.rest<0&&(it(xt,i.positionLin,i.positionAng,this.rA),it(oi,r.positionLin,r.positionAng,this.rB),this.rest=ii(se(fe,xt,oi)))}initialize(){return!0}updatePrimal(t,i,r){let s=this.bodyA,n=this.bodyB;it(xt,s.positionLin,s.positionAng,this.rA),it(oi,n.positionLin,n.positionAng,this.rB);let a=se(fe,xt,oi),l=ii(a);if(l<=1e-6)return;let c=Tt(we,a,l),u=l-this.rest,f=this.stiffness*u,h=xt,p=oi;t===s?(ve(de,s.positionAng,this.rA),h.set(c),yt(p,de,c)):(ve(de,n.positionAng,this.rB),ge(h,c),ge(p,yt(p,de,c))),Ce(r.lhsLin,zt(De,sr(De,h,h),this.stiffness)),Ce(r.lhsAng,zt(De,sr(De,p,p),this.stiffness)),Ce(r.lhsCross,zt(De,sr(De,p,h),this.stiffness)),q(r.rhsLin,r.rhsLin,Ae(de,h,f),1),q(r.rhsAng,r.rhsAng,Ae(de,p,f),1)}updateDual(){}},lr=class extends wt{initialize(){return!0}updatePrimal(){}updateDual(){}};var an=8,rn=16,Ft=1e-6,is=1e-5,ca=1e-6,rs=34028234663852886e22,cr=0,ln=1,ur=2;function sn(o){let e=o.positionAng;return{center:o.positionLin,half:Ae(C(),o.size,.5),axis:[ve(C(),e,[1,0,0]),ve(C(),e,[0,1,0]),ve(C(),e,[0,0,1])]}}var _t=(o,e)=>Math.abs(ae(o,e));function fr(o,e){let t=ae(e,o.axis[0])>=0?1:-1,i=ae(e,o.axis[1])>=0?1:-1,r=ae(e,o.axis[2])>=0?1:-1,s=q(C(),o.center,o.axis[0],o.half[0]*t);return q(s,s,o.axis[1],o.half[1]*i),q(s,s,o.axis[2],o.half[2]*r)}function cn(o,e){return e===0?{u:o.axis[1],v:o.axis[2],extentU:o.half[1],extentV:o.half[2]}:e===1?{u:o.axis[0],v:o.axis[2],extentU:o.half[0],extentV:o.half[2]}:{u:o.axis[0],v:o.axis[1],extentU:o.half[0],extentV:o.half[1]}}function ua(o,e,t){let i=ae(t,o.axis[e])>=0?1:-1,r=Ae(C(),o.axis[e],i),s=q(C(),o.center,r,o.half[e]);return{normal:r,center:s,...cn(o,e)}}function fa(o,e){let t=0,i=-rs;for(let r=0;r<3;r++){let s=_t(o.axis[r],e);s>i&&(i=s,t=r)}return t}function da(o,e,t){let i=ae(o.axis[e],t)>0?-1:1,r=Ae(C(),o.axis[e],i),s=q(C(),o.center,r,o.half[e]),{u:n,v:a,extentU:l,extentV:c}=cn(o,e),u=(f,h)=>{let p=q(C(),s,n,f*l);return q(p,p,a,h*c)};return[u(1,1),u(-1,1),u(-1,-1),u(1,-1)]}function ha(o,e,t){let i=[];if(o.length===0)return i;let r=o[o.length-1],s=ae(e,r)-t;for(let n of o){let a=ae(e,n)-t,l=s<=is,c=a<=is;if(l!==c){let u=0,f=s-a;Math.abs(f)>Ft&&(u=Te(s/f,0,1)),i.length<rn&&i.push(q(C(),r,se(C(),n,r),u))}c&&i.length<rn&&i.push(n),r=n,s=a}return i}var dr=class{constructor(e,t){d(this,"contacts",[]);d(this,"midpoints",[]);d(this,"bodyA");d(this,"bodyB");this.bodyA=e,this.bodyB=t}add(e,t,i){let r=Ae(C(),tr(C(),e,t),.5);for(let a of this.midpoints)if(Pe(se(C(),r,a))<ca)return;if(this.contacts.length>=an)return;let{bodyA:s,bodyB:n}=this;this.contacts.push({feature:i,rA:ri(C(),s.positionAng,se(C(),e,s.positionLin)),rB:ri(C(),n.positionAng,se(C(),t,n.positionLin))}),this.midpoints.push(r)}};function ts(o,e,t,i,r,s,n,a){let l=Pe(i);if(l<Ft)return!0;let c=1/Math.sqrt(l),u=Ae(C(),i,c);ae(u,t)<0&&ge(u,u);let f=Math.abs(ae(t,u)),h=o.half[0]*_t(u,o.axis[0])+o.half[1]*_t(u,o.axis[1])+o.half[2]*_t(u,o.axis[2]),p=e.half[0]*_t(u,e.axis[0])+e.half[1]*_t(u,e.axis[1])+e.half[2]*_t(u,e.axis[2]),m=f-(h+p);return m>0?!1:((!a.valid||m>a.separation)&&(a.valid=!0,a.type=r,a.indexA=s,a.indexB=n,a.separation=m,a.normalAB=u),!0)}function on(o,e,t){let i=(e+1)%3,r=(e+2)%3,s=ae(t,o.axis[i])>=0?1:-1,n=ae(t,o.axis[r])>=0?1:-1,a=q(C(),o.center,o.axis[i],o.half[i]*s);q(a,a,o.axis[r],o.half[r]*n);let l=Ae(C(),o.axis[e],o.half[e]);return[se(C(),a,l),tr(C(),a,l)]}function pa(o,e,t,i){let r=se(C(),e,o),s=se(C(),i,t),n=se(C(),o,t),a=ae(r,r),l=ae(s,s),c=ae(s,n),u=0,f=0;if(a<=Ft&&l<=Ft)return[o,t];if(a<=Ft)f=Te(c/l,0,1);else{let h=ae(r,n);if(l<=Ft)u=Te(-h/a,0,1);else{let p=ae(r,s),m=a*l-p*p;Math.abs(m)>Ft&&(u=Te((p*c-h*l)/m,0,1)),f=(p*u+c)/l,f<0?(f=0,u=Te(-h/a,0,1)):f>1&&(f=1,u=Te((p-h)/a,0,1))}}return[q(C(),o,r,u),q(C(),t,s,f)]}function nn(o,e,t,i,r,s,n){let a=r?t:i,l=r?i:t,c=r?n:ge(C(),n),u=ua(a,s,c),f=fa(l,u.normal),h=da(l,f,u.normal),p=[[u.u,u.extentU],[ge(C(),u.u),u.extentU],[u.v,u.extentV],[ge(C(),u.v),u.extentV]];for(let[v,b]of p)if(h=ha(h,v,ae(v,u.center)+b),!h.length)return[];let m=new dr(o,e),y=(r?cr:ln)<<24|(s&255)<<16|(f&255)<<8;for(let v=0;v<h.length&&m.contacts.length<an;v++){let b=h[v],S=ae(se(C(),b,u.center),u.normal);if(S>is)continue;let k=q(C(),b,u.normal,-S),w=r?k:b,g=r?b:k;m.add(w,g,y|v&255)}return m.contacts.length||m.add(fr(t,n),fr(i,ge(C(),n)),y),m.contacts}function ma(o,e,t,i,r,s,n){let[a,l]=on(t,r,n),[c,u]=on(i,s,ge(C(),n)),[f,h]=pa(a,l,c,u),p=new dr(o,e),m=ur<<24|(r&255)<<8|s&255;return p.add(f,h,m),p.contacts.length||p.add(fr(t,n),fr(i,ge(C(),n)),m),p.contacts}function un(o,e,t){let i=sn(o),r=sn(e),s=se(C(),r.center,i.center),n={type:cr,indexA:0,indexB:0,separation:-rs,normalAB:C(),valid:!1},a={type:ur,indexA:0,indexB:0,separation:-rs,normalAB:C(),valid:!1};for(let u=0;u<3;u++)if(!ts(i,r,s,i.axis[u],cr,u,-1,n))return[];for(let u=0;u<3;u++)if(!ts(i,r,s,r.axis[u],ln,-1,u,n))return[];let l=C();for(let u=0;u<3;u++)for(let f=0;f<3;f++)if(yt(l,i.axis[u],r.axis[f]),!ts(i,r,s,l,ur,u,f,a))return[];if(!n.valid)return[];let c=n;return a.valid&&.95*a.separation>n.separation+.01&&(c=a),Yo(t,ge(C(),c.normalAB)),c.type===ur?ma(o,e,i,r,c.indexA,c.indexB,c.normalAB):c.type===cr?nn(o,e,i,r,!0,c.indexA,c.normalAB):nn(o,e,i,r,!1,c.indexB,c.normalAB)}var fn=C(),dn=C(),hn=C(),pn=C(),mn=C(),gn=C(),hr=ne(),ss=ne(),os=ne(),pr=ne(),ns=ne(),as=ne(),ls=ne(),mr=ne(),xe=C(),Be=C(),Dt=C(),At=C(),vn=C(),yn=C(),ni=0,Pi=0;function bn(o,e,t){for(let i=0;i<3;i++)At[0]=t[i*3],At[1]=t[i*3+1],At[2]=t[i*3+2],yt(At,e,At),o[i*3]=At[0],o[i*3+1]=At[1],o[i*3+2]=At[2];return o}var ai=class extends wt{constructor(t,i,r){super(t,i,r);d(this,"contacts",[]);d(this,"basis",ne());d(this,"friction",0)}get numContacts(){return this.contacts.length}initialize(){let t=this.bodyA,i=this.bodyB,{solver:r}=this;this.friction=Math.sqrt(t.friction*i.friction);let s=this.contacts;this.contacts=un(t,i,this.basis).map(n=>{let a=s.find(l=>l.feature===n.feature);return a?{feature:n.feature,rA:a.stick?a.rA:n.rA,rB:a.stick?a.rB:n.rB,C0:C(),penalty:a.penalty.slice(),lambda:a.lambda.slice(),stick:a.stick}:{feature:n.feature,rA:n.rA,rB:n.rB,C0:C(),penalty:C(),lambda:C(),stick:!1}});for(let n of this.contacts){it(vn,t.positionLin,t.positionAng,n.rA),it(yn,i.positionLin,i.positionAng,n.rB),ue(n.C0,this.basis,se(Dt,vn,yn)),n.C0[0]+=Zo;for(let a=0;a<3;a++)n.lambda[a]=n.lambda[a]*r.alpha*r.gamma,n.penalty[a]=Te(n.penalty[a]*r.gamma,ki,rt)}return this.contacts.length>0}evaluate(t,i){let r=this.bodyA,s=this.bodyB,n=this.basis;ve(mn,r.positionAng,t.rA),ve(gn,s.positionAng,t.rB),Ko(hr,n),bn(ss,mn,n),bn(os,gn,hr),ze(pr,t.penalty[0],t.penalty[1],t.penalty[2]),Ae(xe,t.C0,1-i),q(xe,xe,ue(Dt,n,fn),1),q(xe,xe,ue(Dt,hr,hn),1),q(xe,xe,ue(Dt,ss,dn),1),q(xe,xe,ue(Dt,os,pn),1),ue(Be,pr,xe),q(Be,Be,t.lambda,1),Be[0]=je(Be[0],0),Pi=Math.abs(Be[0])*this.friction,ni=Math.sqrt(Be[1]*Be[1]+Be[2]*Be[2]),ni>Pi&&ni>0&&(Be[1]*=Pi/ni,Be[2]*=Pi/ni)}computeDisplacements(){let t=this.bodyA,i=this.bodyB;se(fn,t.positionLin,t.initialLin),bt(dn,t.positionAng,t.initialAng),se(hn,i.positionLin,i.initialLin),bt(pn,i.positionAng,i.initialAng)}updatePrimal(t,i,r){this.computeDisplacements();let s=t===this.bodyA;for(let n of this.contacts){this.evaluate(n,i);let a=s?this.basis:hr,l=s?ss:os;Pt(ns,a),Pt(as,l),Me(ls,as,pr),Ce(r.lhsLin,Me(mr,Me(mr,ns,pr),a)),Ce(r.lhsAng,Me(mr,ls,l)),Ce(r.lhsCross,Me(mr,ls,a)),q(r.rhsLin,r.rhsLin,ue(Dt,ns,Be),1),q(r.rhsAng,r.rhsAng,ue(Dt,as,Be),1)}}updateDual(t){let{solver:i}=this;this.computeDisplacements();for(let r of this.contacts)this.evaluate(r,t),r.lambda.set(Be),Be[0]<0&&(r.penalty[0]=je(r.penalty[0]+i.betaLin*Math.abs(xe[0]),rt)),ni<=Pi&&(r.penalty[1]=je(r.penalty[1]+i.betaLin*Math.abs(xe[1]),rt),r.penalty[2]=je(r.penalty[2]+i.betaLin*Math.abs(xe[2]),rt),r.stick=Math.sqrt(xe[1]*xe[1]+xe[2]*xe[2])<en)}};var cs=()=>({dt:1/60,gravity:-10,iterations:10,betaLin:1e4,betaAng:100,alpha:.99,gamma:.999}),zi=class{constructor(){d(this,"dt",1/60);d(this,"gravity",-10);d(this,"iterations",10);d(this,"alpha",.99);d(this,"betaLin",1e4);d(this,"betaAng",100);d(this,"gamma",.999);d(this,"bodies",[]);d(this,"forces",[]);d(this,"collisionDetection",null);d(this,"sys",tn());d(this,"dxLin",C());d(this,"dxAng",C());d(this,"dp",C());d(this,"accel",C());this.defaultParams()}defaultParams(){Object.assign(this,cs())}clear(){this.forces=[],this.bodies=[]}pick(e,t){let r=null,s=C(),n=C();for(let a=this.bodies.length-1;a>=0;a--){let l=this.bodies[a];if(l.mass<=0)continue;ri(s,l.positionAng,se(s,e,l.positionLin)),ri(n,l.positionAng,t);let c=0,u=1/0,f=!0;for(let p=0;p<3&&f;p++){let m=l.size[p]*.5;if(Math.abs(n[p])<1e-6){(s[p]<-m||s[p]>m)&&(f=!1);continue}let y=1/n[p],v=(-m-s[p])*y,b=(m-s[p])*y;v>b&&([v,b]=[b,v]),c=Math.max(c,v),u=Math.min(u,b),c>u&&(f=!1)}if(!f)continue;let h=c>=0?c:u;h<0||(!r||h<r.t)&&(r={body:l,local:q(C(),s,n,h),t:h})}return r}step(){let{dt:e,gravity:t,bodies:i,sys:r,dp:s}=this;if(this.collisionDetection)this.collisionDetection(this);else for(let a=i.length-1;a>=0;a--){let l=i[a];for(let c=a-1;c>=0;c--){let u=i[c];se(s,l.positionLin,u.positionLin);let f=l.radius+u.radius;ae(s,s)<=f*f&&!l.constrainedTo(u)&&new ai(this,l,u)}}let n=[];for(let a of this.forces)a.initialize()?n.push(a):a.unlinkFromBodies();this.forces=n;for(let a=i.length-1;a>=0;a--){let l=i[a];q(l.inertialLin,l.positionLin,l.velocityLin,e),l.mass>0&&(l.inertialLin[2]+=t*(e*e)),rr(l.inertialAng,l.positionAng,wn(l.velocityAng,e)),Tt(this.accel,se(this.accel,l.velocityLin,l.prevVelocityLin),e);let c=this.accel[2]*Jo(t),u=Te(c/Math.abs(t),0,1);Number.isFinite(u)||(u=0),l.initialLin.set(l.positionLin),l.initialAng.set(l.positionAng),l.mass>0&&(q(l.positionLin,l.positionLin,l.velocityLin,e),l.positionLin[2]+=t*(u*e*e),rr(l.positionAng,l.positionAng,wn(l.velocityAng,e)))}for(let a=0;a<this.iterations;a++){for(let l=i.length-1;l>=0;l--){let c=i[l];if(c.mass<=0)continue;let u=c.mass,f=c.moment;ze(r.lhsLin,u/(e*e),u/(e*e),u/(e*e)),ze(r.lhsAng,f[0]/(e*e),f[1]/(e*e),f[2]/(e*e)),r.lhsCross.fill(0),ue(r.rhsLin,r.lhsLin,se(s,c.positionLin,c.inertialLin)),ue(r.rhsAng,r.lhsAng,bt(s,c.positionAng,c.inertialAng));let h=c.forces;for(let p=h.length-1;p>=0;p--)h[p].updatePrimal(c,this.alpha,r);Xo(r.lhsLin,r.lhsAng,r.lhsCross,ge(r.rhsLin,r.rhsLin),ge(r.rhsAng,r.rhsAng),this.dxLin,this.dxAng),q(c.positionLin,c.positionLin,this.dxLin,1),rr(c.positionAng,c.positionAng,this.dxAng)}for(let l of this.forces)l.updateDual(this.alpha)}for(let a of i)a.prevVelocityLin.set(a.velocityLin),a.mass>0&&(Tt(a.velocityLin,se(a.velocityLin,a.positionLin,a.initialLin),e),Tt(a.velocityAng,bt(a.velocityAng,a.positionAng,a.initialAng),e))}},ga=C(),wn=(o,e)=>Ae(ga,o,e);var pe=(o,e)=>[o[0]-e[0],o[1]-e[1],o[2]-e[2]],Ze=(o,e)=>o[0]*e[0]+o[1]*e[1]+o[2]*e[2],Ut=(o,e)=>[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]],Ge=o=>Math.sqrt(Ze(o,o));function gr(o){let e=xn(o);return!e||e.vertices.length/3<=32?e:xn(va(e,32))}function va(o,e){let[t,i,r,s]=o.rotation,n=f=>{let h=[2*(i*f[2]-r*f[1]),2*(r*f[0]-t*f[2]),2*(t*f[1]-i*f[0])];return[f[0]+s*h[0]+(i*h[2]-r*h[1])+o.center[0],f[1]+s*h[1]+(r*h[0]-t*h[2])+o.center[1],f[2]+s*h[2]+(t*h[1]-i*h[0])+o.center[2]]},a=[];for(let f=0;f<o.vertices.length;f+=3)a.push(n([o.vertices[f],o.vertices[f+1],o.vertices[f+2]]));let l=0;a.forEach((f,h)=>{Ge(pe(f,o.center))>Ge(pe(a[l],o.center))&&(l=h)});let c=[l],u=a.map(f=>Ge(pe(f,a[l])));for(;c.length<e;){let f=0;u.forEach((h,p)=>{h>u[f]&&(f=p)}),c.push(f),a.forEach((h,p)=>{u[p]=Math.min(u[p],Ge(pe(h,a[f])))})}return c.flatMap(f=>a[f])}function xn(o){let e=0;for(let w=0;w<o.length;w++)e=Math.max(e,Math.abs(o[w]));let t=Math.max(e,1e-9)*1e-6,i=new Set,r=[];for(let w=0;w+2<o.length;w+=3){let g=[o[w],o[w+1],o[w+2]],L=g.map(x=>Math.round(x/t)).join(",");i.has(L)||(i.add(L),r.push(g))}if(r.length<4)return null;let s=Math.max(e,1e-9)*1e-10,n=0;for(let w=1;w<r.length;w++)r[w][0]<r[n][0]&&(n=w);let a=-1,l=0;for(let w=0;w<r.length;w++){let g=Ge(pe(r[w],r[n]));g>l&&(l=g,a=w)}if(a<0||l<s)return null;let c=-1;l=0;let u=pe(r[a],r[n]);for(let w=0;w<r.length;w++){let g=Ge(Ut(u,pe(r[w],r[n])));g>l&&(l=g,c=w)}if(c<0||l<s*Ge(u))return null;let f=Ut(u,pe(r[c],r[n])),h=-1;l=0;for(let w=0;w<r.length;w++){let g=Math.abs(Ze(f,pe(r[w],r[n])));g>l&&(l=g,h=w)}if(h<0||l<s*Ge(f))return null;let p=[],m=(w,g,L)=>{let x=Ut(pe(r[g],r[w]),pe(r[L],r[w])),U=Ge(x)||1,B=[x[0]/U,x[1]/U,x[2]/U];return{v:[w,g,L],n:B,d:Ze(B,r[w])}},v=Ze(f,pe(r[h],r[n]))>0?[n,c,a]:[n,a,c];p.push(m(v[0],v[1],v[2])),p.push(m(v[0],h,v[1])),p.push(m(v[1],h,v[2])),p.push(m(v[2],h,v[0]));let b=new Set([n,a,c,h]),S=r.map((w,g)=>g).filter(w=>!b.has(w)),k=[n,a,c,h].reduce((w,g)=>[w[0]+r[g][0]/4,w[1]+r[g][1]/4,w[2]+r[g][2]/4],[0,0,0]);S.sort((w,g)=>Ge(pe(r[g],k))-Ge(pe(r[w],k)));for(let w of S){let g=p.filter(z=>Ze(z.n,r[w])-z.d>s);if(!g.length)continue;let L=new Map;for(let z of p)for(let O=0;O<3;O++)L.set(`${z.v[O]},${z.v[(O+1)%3]}`,z);let x=new Set(g),U=[...g];for(;U.length;){let z=U.pop();for(let O=0;O<3;O++){let A=L.get(`${z.v[(O+1)%3]},${z.v[O]}`);A&&!x.has(A)&&Ze(A.n,r[w])-A.d>-s&&(x.add(A),U.push(A))}}let B=[...x],M=new Set;for(let z of B)for(let O=0;O<3;O++)M.add(`${z.v[O]},${z.v[(O+1)%3]}`);let N=[];for(let z of B)for(let O=0;O<3;O++){let A=z.v[O],E=z.v[(O+1)%3];M.has(`${E},${A}`)||N.push([A,E])}for(let z of B)p.splice(p.indexOf(z),1);for(let[z,O]of N)p.push(m(z,O,w))}return ya(r.flat(),p.flatMap(w=>w.v))}function ya(o,e){let t=[];for(let A=0;A+2<o.length;A+=3)t.push([o[A],o[A+1],o[A+2]]);let i=0;for(let A of t)i=Math.max(i,Math.abs(A[0]),Math.abs(A[1]),Math.abs(A[2]));let r=Math.max(i,1e-9)*1e-5,s=[];for(let A=0;A+2<e.length;A+=3){let E=[e[A],e[A+1],e[A+2]],P=Ut(pe(t[E[1]],t[E[0]]),pe(t[E[2]],t[E[0]])),G=Ge(P);if(!(G>0))continue;let T=[P[0]/G,P[1]/G,P[2]/G];s.push({v:E,n:T,d:Ze(T,t[E[0]])})}let n=new Map;s.forEach((A,E)=>{for(let P=0;P<3;P++)n.set(`${A.v[P]},${A.v[(P+1)%3]}`,E)});let a=new Array(s.length).fill(-1),l=[];s.forEach((A,E)=>{if(a[E]>=0)return;let P=[E];a[E]=l.length;for(let G=0;G<P.length;G++){let T=s[P[G]];for(let I=0;I<3;I++){let H=n.get(`${T.v[(I+1)%3]},${T.v[I]}`);if(H===void 0||a[H]>=0)continue;let _=s[H];Ze(A.n,_.n)>1-1e-5&&_.v.every(F=>Math.abs(Ze(A.n,t[F])-A.d)<=r)&&(a[H]=l.length,P.push(H))}}l.push(P)});let c=[];for(let A of l){let E=new Set;for(let _ of A)for(let F=0;F<3;F++)E.add(`${s[_].v[F]},${s[_].v[(F+1)%3]}`);let P=new Map;for(let _ of A)for(let F=0;F<3;F++){let K=s[_].v[F],Y=s[_].v[(F+1)%3];if(!E.has(`${Y},${K}`)){if(P.has(K))return null;P.set(K,Y)}}let G=[0,0,0];for(let _ of A){let F=s[_],K=Ut(pe(t[F.v[1]],t[F.v[0]]),pe(t[F.v[2]],t[F.v[0]]));G[0]+=K[0],G[1]+=K[1],G[2]+=K[2]}let T=Ge(G)||1,I=P.keys().next().value,H=[I];for(let _=P.get(I);_!==I&&H.length<=P.size;_=P.get(_))H.push(_);if(H.length!==P.size)return null;c.push({n:[G[0]/T,G[1]/T,G[2]/T],verts:H})}let u=new Map,f=[];for(let A of c)for(let E of A.verts)u.has(E)||(u.set(E,f.length),f.push(t[E]));for(let A of c)A.verts=A.verts.map(E=>u.get(E));let h=new Set,p=0;for(let A of c)A.verts.forEach((E,P)=>{h.add(`${E},${A.verts[(P+1)%A.verts.length]}`),p++});if(h.size!==p||![...h].every(A=>{let[E,P]=A.split(",");return h.has(`${P},${E}`)})||f.length-h.size/2+c.length!==2)return null;let m=0,y=[0,0,0],v=[0,0,0,0,0,0];for(let A of c){let E=f[A.verts[0]];for(let P=1;P+1<A.verts.length;P++){let G=f[A.verts[P]],T=f[A.verts[P+1]],I=Ze(E,Ut(G,T));m+=I/6;for(let _=0;_<3;_++)y[_]+=I/24*(E[_]+G[_]+T[_]);let H=(_,F)=>I/120*(E[_]*E[F]+G[_]*G[F]+T[_]*T[F]+(E[_]+G[_]+T[_])*(E[F]+G[F]+T[F]));v[0]+=H(0,0),v[1]+=H(1,1),v[2]+=H(2,2),v[3]+=H(0,1),v[4]+=H(0,2),v[5]+=H(1,2)}}if(!(m>0))return null;for(let A=0;A<3;A++)y[A]/=m;v[0]-=m*y[0]*y[0],v[1]-=m*y[1]*y[1],v[2]-=m*y[2]*y[2],v[3]-=m*y[0]*y[1],v[4]-=m*y[0]*y[2],v[5]-=m*y[1]*y[2];let b=v[0]+v[1]+v[2],S=[[b-v[0],-v[3],-v[4]],[-v[3],b-v[1],-v[5]],[-v[4],-v[5],b-v[2]]],{values:k,vectors:w}=ba(S),g=w,L=A=>{let E=pe(A,y);return[g[0][0]*E[0]+g[1][0]*E[1]+g[2][0]*E[2],g[0][1]*E[0]+g[1][1]*E[1]+g[2][1]*E[2],g[0][2]*E[0]+g[1][2]*E[1]+g[2][2]*E[2]]},x=f.map(L),U=new Float32Array(x.flat()),B=c.map(A=>{let E=A.n,P=[g[0][0]*E[0]+g[1][0]*E[1]+g[2][0]*E[2],g[0][1]*E[0]+g[1][1]*E[1]+g[2][1]*E[2],g[0][2]*E[0]+g[1][2]*E[1]+g[2][2]*E[2]],G=-1/0;for(let T of A.verts)G=Math.max(G,Ze(P,x[T]));return{normal:P,d:G,verts:A.verts}}),M=new Map;B.forEach((A,E)=>A.verts.forEach((P,G)=>M.set(`${P},${A.verts[(G+1)%A.verts.length]}`,E)));let N=[];B.forEach((A,E)=>A.verts.forEach((P,G)=>{let T=A.verts[(G+1)%A.verts.length],I=M.get(`${T},${P}`);P<T&&I!==void 0&&N.push([P,T,E,I])}));let z=[0,0,0],O=0;for(let A of x){for(let E=0;E<3;E++)z[E]=Math.max(z[E],2*Math.abs(A[E]));O=Math.max(O,Ge(A))}return{vertices:U,faces:B,edges:N,volume:m,moments:[k[0],k[1],k[2]],size:z,radius:O,center:y,rotation:wa(g)}}function ba(o){let e=o.map(a=>[...a]),t=[[1,0,0],[0,1,0],[0,0,1]];for(let a=0;a<50&&!(e[0][1]**2+e[0][2]**2+e[1][2]**2<1e-30*(e[0][0]**2+e[1][1]**2+e[2][2]**2+1e-300));a++)for(let c=0;c<3;c++)for(let u=c+1;u<3;u++){if(Math.abs(e[c][u])<1e-300)continue;let f=(e[u][u]-e[c][c])/(2*e[c][u]),h=Math.sign(f||1)/(Math.abs(f)+Math.sqrt(f*f+1)),p=1/Math.sqrt(h*h+1),m=h*p;for(let y=0;y<3;y++){let v=e[y][c],b=e[y][u];e[y][c]=p*v-m*b,e[y][u]=m*v+p*b}for(let y=0;y<3;y++){let v=e[c][y],b=e[u][y];e[c][y]=p*v-m*b,e[u][y]=m*v+p*b}for(let y=0;y<3;y++){let v=t[y][c],b=t[y][u];t[y][c]=p*v-m*b,t[y][u]=m*v+p*b}}let i=[t[0][0],t[1][0],t[2][0]],r=[t[0][1],t[1][1],t[2][1]],s=Ut(i,r),n=[[i[0],r[0],s[0]],[i[1],r[1],s[1]],[i[2],r[2],s[2]]];return{values:[e[0][0],e[1][1],e[2][2]],vectors:n}}function wa(o){let e=o[0][0]+o[1][1]+o[2][2],t,i,r,s;if(e>0){let a=.5/Math.sqrt(e+1);s=.25/a,t=(o[2][1]-o[1][2])*a,i=(o[0][2]-o[2][0])*a,r=(o[1][0]-o[0][1])*a}else if(o[0][0]>o[1][1]&&o[0][0]>o[2][2]){let a=2*Math.sqrt(1+o[0][0]-o[1][1]-o[2][2]);s=(o[2][1]-o[1][2])/a,t=.25*a,i=(o[0][1]+o[1][0])/a,r=(o[0][2]+o[2][0])/a}else if(o[1][1]>o[2][2]){let a=2*Math.sqrt(1+o[1][1]-o[0][0]-o[2][2]);s=(o[0][2]-o[2][0])/a,t=(o[0][1]+o[1][0])/a,i=.25*a,r=(o[1][2]+o[2][1])/a}else{let a=2*Math.sqrt(1+o[2][2]-o[0][0]-o[1][1]);s=(o[1][0]-o[0][1])/a,t=(o[0][2]+o[2][0])/a,i=(o[1][2]+o[2][1])/a,r=.25*a}let n=Math.hypot(t,i,r,s);return[t/n,i/n,r/n,s/n]}var An=new WeakSet,Mi=o=>An.has(o),Aa=new WeakSet;var Bn=o=>Aa.has(o);function us(o,e,t,i,r,s=[0,0,0]){let n=new ft(o,[2*e,2*e,2*e],t,i,r,s);n.mass=t>0?4/3*Math.PI*e*e*e*t:0;let a=.4*n.mass*e*e;return n.moment.set([a,a,a]),n.radius=e,An.add(n),n}var Sn=new WeakMap,Ln=o=>Sn.get(o);function fs(o,e,t,i,r,s=[0,0,0,1],n=[0,0,0]){if(e.vertices.length/3>32||e.faces.length>255||e.edges.length>255)throw new Error(`hull: ${e.vertices.length/3} vertices, ${e.faces.length} faces, ${e.edges.length} edges (at most ${32} vertices, 255 faces and edges)`);let a=new ft(o,e.size,t,i,r,n);return a.positionAng.set([s[0],s[1],s[2],s[3]]),a.mass=t>0?e.volume*t:0,a.moment.set(e.moments.map(l=>l*Math.max(t,0))),a.radius=e.radius,Sn.set(a,e),a}var Cn=`
${Si}
${Uo}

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
`;function kn(o,e){let t=0,i=o.length-1;for(;t<i;){let r=o[e],s=t,n=i;do{for(;o[s]<r;)s++;for(;r<o[n];)n--;if(s<=n){let a=o[s];o[s]=o[n],o[n]=a,s++,n--}}while(s<=n);n<e&&(t=s),e<s&&(i=n)}return o[e]}function yr(o){let e=o.length,t=e>0?kn(o,e>>1):1,i=0;for(let r=0;r<e;r++)o[r]<=2*t&&(i=Math.max(i,o[r]));return e>64&&(i=Math.max(i,kn(o,e-64-1))),i}var Ue=o=>o===1/0?3e38:o===-1/0?-3e38:o,Oe=o=>Math.ceil(o/64),Pn=o=>2**Math.ceil(Math.log2(Math.max(o,2))),hs=o=>Math.min(31,Math.max(0,Math.round(Math.log2(o))));function zn(o){o[Le+3]=3e38,o[lt]=3e38,o[ct]=3e38,o[vt+3]=1,o[Ct+3]=1}function Ar(o,e){let t=o.length===4?Math.hypot(o[0],o[1],o[2],o[3]):NaN;if(!(t>0)||!Number.isFinite(t))throw new Error(`${e}: a rotation is four finite numbers (x, y, z, w), not all zero`);return[o[0]/t,o[1]/t,o[2]/t,o[3]/t]}function gs(o,e){if(o!==1/0&&!(o>=0&&o<=Math.PI))throw new Error(`${e}: breakBend is an angle from 0 to \u03C0 (rad), not ${o}`)}var Ea=o=>Math.max(o,1)*te*4,Ra=8,wr=3,Ta=8,Pa=1.6,za=.8,Ma=2,Fn=[0,0,1],Br=()=>({...cs(),matchNearest:!0,faceBias:!0,reuseContacts:!0,startAtRest:!0,massPenalty:!0,windSpeed:0,windAngle:0,windGust:.4,windPressure:.72,up:[0,1,0]});function Ga(o,e){let t=o.vertices.length/3,i=o.faces.length,r=o.faces.reduce((m,y)=>m+y.verts.length,0),s=Math.ceil(r/4),n=o.edges.length,a=new Float32Array((2+t+2*i+s+n)*4),l=new Uint32Array(a.buffer),c=e+2,u=c+t,f=u+2*i,h=f+s;l.set([c,t,u,i,h,n,f,0],0);for(let m=0;m<t;m++)a.set(o.vertices.subarray(m*3,m*3+3),(2+m)*4);let p=0;return o.faces.forEach((m,y)=>{let v=(2+t+2*y)*4;a.set(m.normal,v),a[v+3]=m.d,l[v+4]=p,l[v+5]=m.verts.length;for(let b of m.verts)l[(2+t+2*i)*4+p++]=b}),o.edges.forEach((m,y)=>l.set(m,(2+t+2*i+s+y)*4)),a}var ps=.001;function Oa(o,e){let t=o.length,i=o.map(v=>[0,1,2].map(b=>{let S=[0,0,0];return S[b]=1,ve(C(),v.positionAng,S)})),r=o.map((v,b)=>{if(Mi(v))return[v.radius,v.radius,v.radius];let S=[0,0,0];for(let k=0;k<3;k++)for(let w=0;w<3;w++)S[w]+=v.size[k]*.5*Math.abs(i[b][k][w]);return S}),s=yr(Float64Array.from(o,v=>v.radius)),n=Math.max(2*s,.001),a=(v,b)=>{let S=o[v],k=o[b];if(S.mass<=0&&k.mass<=0)return!1;let w=[0,1,2].map(L=>S.positionLin[L]-k.positionLin[L]),g=S.radius+k.radius;return w[0]*w[0]+w[1]*w[1]+w[2]*w[2]>g*g?!1:w.every((L,x)=>Math.abs(L)<=r[v][x]+r[b][x])},l=(v,b)=>v[0]*b[0]+v[1]*b[1]+v[2]*b[2],c=(v,b)=>{let S=o[v],k=o[b],w=[0,1,2].map(B=>k.positionLin[B]-S.positionLin[B]),[g,L]=[Mi(S),Mi(k)];if(g&&L)return Math.hypot(w[0],w[1],w[2])<=S.radius+k.radius+ps;if(g||L){let[B,M,N]=g?[b,S.radius,-1]:[v,k.radius,1],z=0;for(let O=0;O<3;O++){let A=Math.abs(N*l(w,i[B][O]))-o[B].size[O]*.5;A>0&&(z+=A*A)}return z<=(M+ps)**2}let x=(B,M)=>o[B].size[0]*.5*Math.abs(l(i[B][0],M))+o[B].size[1]*.5*Math.abs(l(i[B][1],M))+o[B].size[2]*.5*Math.abs(l(i[B][2],M)),U=B=>{let M=Math.hypot(B[0],B[1],B[2]);return M<1e-6?!1:Math.abs(l(w,B))-x(v,B)-x(b,B)>ps*M};for(let B=0;B<3;B++)if(U(i[v][B])||U(i[b][B]))return!1;for(let B of i[v])for(let M of i[b])if(U([B[1]*M[2]-B[2]*M[1],B[2]*M[0]-B[0]*M[2],B[0]*M[1]-B[1]*M[0]]))return!1;return!0},u=new Set,f=new Map,h=(v,b,S)=>(v*73856093^b*19349663^S*83492791)>>>0,p=v=>[0,1,2].map(b=>Math.floor(o[v].positionLin[b]/n));for(let v=0;v<t;v++){if(o[v].radius>s){u.add(v);continue}let[b,S,k]=p(v),w=h(b,S,k),g=f.get(w);g?g.push(v):f.set(w,[v])}let m=0,y=0;for(let v=0;v<t;v++){if(u.has(v))continue;let[b,S,k]=p(v);for(let w=-1;w<=1;w++)for(let g=-1;g<=1;g++)for(let L=-1;L<=1;L++)for(let x of f.get(h(b+L,S+g,k+w))??[])x<v&&a(v,x)&&(m++,c(v,x)&&(y++,e[v]++,e[x]++))}for(let v of u)for(let b=0;b<t;b++)b!==v&&(!u.has(b)||b<v)&&a(v,b)&&(m++,c(v,b)&&(y++,e[v]++,e[b]++));return{pairs:m,touching:y}}function _a(o){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let s of o)for(let n=0;n<3;n++)e[n]=Math.min(e[n],s.positionLin[n]),t[n]=Math.max(t[n],s.positionLin[n]);let i=s=>{let n=s&1023;return n=(n|n<<16)&50331903,n=(n|n<<8)&50393103,n=(n|n<<4)&51130563,n=(n|n<<2)&153391689,n},r=o.map(s=>{let n=[0,1,2].map(a=>Math.min(1023,Math.floor((s.positionLin[a]-e[a])/Math.max(t[a]-e[a],1e-9)*1024)));return(i(n[0])|i(n[1])<<1|i(n[2])<<2)>>>0});return o.map((s,n)=>n).sort((s,n)=>r[s]-r[n]||s-n)}var ye=()=>GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,Gi=class{constructor(e,t,i={}){d(this,"device");d(this,"collisionBackend",null);d(this,"params",Br());d(this,"bodyCount",0);d(this,"bodyCapacity");d(this,"bodies",[]);d(this,"hulls");d(this,"hullBuffer");d(this,"hullCapacity",4096);d(this,"hullTop",0);d(this,"hullSlots",new Map);d(this,"contactShaders");d(this,"hullShaders",!1);d(this,"hullFree",[]);d(this,"refToGpu");d(this,"jointCount",0);d(this,"jointCapacity",0);d(this,"info",new Int32Array(0));d(this,"pairCapacity",0);d(this,"manifoldCapacity",0);d(this,"contactCapacity",0);d(this,"colorCap",12);d(this,"fixedColors",null);d(this,"primalLanes",[2**31,2**15,2**12]);d(this,"splitPasses",!1);d(this,"fuseSparseColors",!1);d(this,"useSparseColors",!1);d(this,"tailBodies",1/0);d(this,"shrinkVotes",0);d(this,"colorRounds");d(this,"bodyBuffer");d(this,"ownsBodyBuffer");d(this,"jointBuffer");d(this,"infoBuffer");d(this,"contactBuffers");d(this,"manifoldBuffers");d(this,"pairBuffer");d(this,"tableBuffer");d(this,"gridBuffer");d(this,"staticBuffer",null);d(this,"filterBuffer");d(this,"counterBuffer");d(this,"argsBuffer");d(this,"adjBuffer",null);d(this,"colorBuffer");d(this,"paramsBuffer");d(this,"refBuffer");d(this,"stepCount",0);d(this,"manifoldsValid",!1);d(this,"passBuffer",null);d(this,"passEntries",0);d(this,"passAlpha",NaN);d(this,"paramData",new ArrayBuffer(Ir*4));d(this,"paramF32",new Float32Array(this.paramData));d(this,"paramU32",new Uint32Array(this.paramData));d(this,"passData",new ArrayBuffer(0));d(this,"passU32",new Uint32Array(0));d(this,"passF32",new Float32Array(0));d(this,"passOffset",new Uint32Array(1));d(this,"parity",0);d(this,"tableSize");d(this,"hashSize",0);d(this,"cellSize",1);d(this,"coarseDynamic",!1);d(this,"fineCellSize",1);d(this,"fineRadius",0);d(this,"maxSmallRadius",0);d(this,"largeCount",0);d(this,"noCollideCount",0);d(this,"radiiDirty",!0);d(this,"noCollideDirty",!0);d(this,"large",[]);d(this,"entries",[]);d(this,"pendingEntries",[]);d(this,"releasedSlots",new Set);d(this,"freeSlots",[]);d(this,"layouts");d(this,"pipes",{});d(this,"groups");d(this,"passGroup",null);d(this,"gridScan");d(this,"colorHistScan");d(this,"colorGroups");d(this,"adjScan",null);d(this,"timing");d(this,"timingCallback",null);d(this,"timingBusy",!1);d(this,"destroyed",!1);if(i.shaders?.solve!==void 0&&!/\bfn\s+primalChunks\s*\(/.test(i.shaders.solve))throw new Error("GpuSolver3D shaders.solve must retain primalChunks and serialize clashing colours in primal/primalSparse; derive the module from the current solveWGSL.");this.device=e;let{dt:r,gravity:s,iterations:n,alpha:a,betaLin:l,betaAng:c,gamma:u}=t;if(Object.assign(this.params,{dt:r,gravity:s,iterations:n,alpha:a,betaLin:l,betaAng:c,gamma:u,up:Fn}),this.bodyCount=t.bodies.length,this.colorRounds=i.colorRounds??16,this.ownsBodyBuffer=!i.bodyBuffer,this.bodyCapacity=i.bodyBuffer?Math.floor(i.bodyBuffer.size/(te*4)):Math.max(i.bodyCapacity??this.bodyCount+1024,this.bodyCount,1),this.bodyCapacity<this.bodyCount)throw new Error("body buffer too small");this.bodyBuffer=i.bodyBuffer??e.createBuffer({label:"bodies 3d",size:Ea(this.bodyCapacity),usage:ye()}),this.filterBuffer=e.createBuffer({label:"collision filters",size:Math.max(this.bodyCapacity,1)*8,usage:ye()}),e.queue.writeBuffer(this.filterBuffer,0,new Uint32Array(Math.max(this.bodyCapacity,1)*2).fill(4294967295));let f=this.bodyCapacity;this.tableSize=Pn(2*f),this.gridBuffer=e.createBuffer({label:"grid 3d",size:(2*this.tableSize+1+4*f)*4,usage:ye()}),this.counterBuffer=e.createBuffer({label:"counters",size:64,usage:ye()}),this.argsBuffer=e.createBuffer({label:"indirect args",size:828,usage:ye()|GPUBufferUsage.INDIRECT}),this.colorGroups=Math.ceil(f/256),this.colorBuffer=e.createBuffer({label:"colours",size:(3*f+65+64*this.colorGroups+1)*4,usage:ye()}),this.paramsBuffer=e.createBuffer({label:"params 3d",size:Ir*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.refBuffer=e.createBuffer({label:"reference poses",size:f*32,usage:ye()}),this.hulls=(i.hulls??!0)&&e.limits.maxStorageBuffersPerShaderStage>=9,this.hullBuffer=e.createBuffer({label:"hulls",size:this.hullCapacity*16,usage:ye()}),e.queue.writeBuffer(this.colorBuffer,0,new Uint32Array(f).fill(255));let h=2*vi.length;this.timing=e.features.has("timestamp-query")?{querySet:e.createQuerySet({type:"timestamp",count:h}),resolve:e.createBuffer({size:h*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),read:e.createBuffer({size:h*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})}:null,this.layouts=this.createLayouts(),this.createPipelines(i.shaders??{}),this.gridScan=new Mt(e,this.gridBuffer,0,this.tableSize+1),this.colorHistScan=new Mt(e,this.colorBuffer,this.colorHistOffset,64*this.colorGroups+1);let p=i.spatialSort===!1?t.bodies.map((L,x)=>x):_a(t.bodies);this.refToGpu=new Int32Array(p.length),p.forEach((L,x)=>this.refToGpu[L]=x);let m=new Map(t.bodies.map((L,x)=>[L,this.refToGpu[x]])),y=t.forces.filter(L=>L instanceof Ot||L instanceof Ti);for(let L of t.forces){if(!(L instanceof lr))continue;let x=m.get(L.bodyA),U=m.get(L.bodyB);this.pendingEntries.push([Math.max(x,U),Math.min(x,U),4294967295])}this.allocateJoints(Math.max(y.length+256,i.capacity?.joints??0));for(let L of y)this.writeJoint(this.jointCount++,L,m);let v=new Int32Array(t.bodies.length),{pairs:b,touching:S}=Oa(t.bodies,v),k=new Map(t.bodies.map((L,x)=>[L,x]));for(let L of y)L.bodyA&&v[k.get(L.bodyA)]++,v[k.get(L.bodyB)]++;let w=0;t.bodies.forEach((L,x)=>{L.mass>0&&(w=Math.max(w,v[x]))}),this.colorCap=Math.min(64,Math.max(Ta,w+1+wr,i.capacity?.colors??0));let g=i.capacity??{};this.allocateContacts(Math.max(8192,4*f,Ra*S,g.contacts??0),Math.max(4096,4*f,2*b,g.pairs??0),Math.max(4096,f,Pa*S,g.manifolds??0)),this.writeBodies(0,p.map(L=>t.bodies[L]))}get hullStorage(){return this.hullBuffer}get colorHistOffset(){return 3*this.bodyCapacity+65}get filterStorage(){return this.filterBuffer}get contactStorage(){let e=1-this.parity;return{manifolds:this.manifoldBuffers[e],contacts:this.contactBuffers[e],counters:this.counterBuffer}}get isDestroyed(){return this.destroyed}gpuIndex(e){return e<this.refToGpu.length?this.refToGpu[e]:e}createLayouts(){let e=this.device,t=(n,a)=>e.createBindGroupLayout({label:n,entries:a.map((l,c)=>({binding:c,visibility:GPUShaderStage.COMPUTE,buffer:{type:l}}))}),i="read-only-storage",r="storage",s="uniform";return{broad:t("broadphase 3d",[s,i,r,r,r,i,i,i]),contacts:t("contacts 3d",[s,i,i,r,i,r,i,r,r,...this.hulls?[i]:[]]),topo:t("topology 3d",[s,i,i,i,i,r,r,r,i]),solve:t("solve 3d",[s,r,r,i,r,i,i,i,i]),pass:e.createBindGroupLayout({label:"pass",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}}]}),args:t("args 3d",[s,i,i,r]),refs:t("refs 3d",[s,r,r])}}createPipelines(e){let t=this.device,i=(n,a,l)=>{let c=t.createShaderModule({code:n}),u=t.createPipelineLayout({bindGroupLayouts:a});for(let f of l)this.pipes[f]=t.createComputePipeline({label:f,layout:u,compute:{module:c,entryPoint:f}})},r=this.layouts;i(jo,[r.broad],["beginFrame","gridCount","gridScatter","findPairs","findFixedLarge"]),i(Ho,[r.refs],["updateRefs"]);let s=["hashInsert","narrowphase",...e.contacts?[]:["reuseManifolds"]];i(e.contacts??Io,[r.contacts],s),this.contactShaders={make:n=>i(n,[r.contacts],s),custom:!!e.contacts},i(Qr(Si,Do,`atomicStore(&counters[${Xi}u], atomicLoad(&color[params.colorHistOffset + MAX_COLORS * params.colorGroups]) - atomicLoad(&color[params.colorHistOffset + ${Bi}u * params.colorGroups]));`,ko),[r.topo],["degreeJoints","degreeContacts","fillJoints","fillContacts","sortAdjacency","colorCompact","colorMark","colorRoundAB","colorRoundBA","colorCount","colorStarts","colorScatter"]),i(e.solve??Cn,[r.solve,r.pass],["warmStartJoints","warmStartBodies","primal","dual","updateVelocities",...e.solve?[]:["primalSparse"]]),i(wo(Si,{...Vo,colors:`
      let sparse = (params.flags & FLAG_SPARSE_COLORS) != 0u;
      let n = colorThreads(color[params.colorStartOffset + c + 1u] - color[params.colorStartOffset + c]);
      let clashing = (counters[C_CLASHING_COLORS + (c >> 5u)] & (1u << (c & 31u))) != 0u;
      setArgs(IA_COLOR + 3u * c, select(n, 64u, clashing));
      if (c == 0u) {
        let total = color[params.colorStartOffset + max(params.colorCap, SPARSE_COLOR_START)] - color[params.colorStartOffset + SPARSE_COLOR_START];
        setArgs(${204}u, select(0u, 64u, sparse && total > 0u));
      }
    `}),[r.args],["argsPrev","argsPairs","argsContacts","argsColors"])}allocateJoints(e){let t=this.device,i=t.createBuffer({label:"joints 3d",size:Math.max(e,1)*j*4,usage:ye()}),r=t.createBuffer({label:"joint info",size:Math.max(e,1)*16,usage:ye()});if(this.jointBuffer){let n=t.createCommandEncoder();n.copyBufferToBuffer(this.jointBuffer,0,i,0,this.jointCapacity*j*4),n.copyBufferToBuffer(this.infoBuffer,0,r,0,this.jointCapacity*16),t.queue.submit([n.finish()]),this.jointBuffer.destroy(),this.infoBuffer.destroy()}let s=new Int32Array(e*4);s.set(this.info.subarray(0,Math.min(this.info.length,s.length))),this.info=s,this.jointBuffer=i,this.infoBuffer=r,this.jointCapacity=e,this.contactBuffers&&this.rebuildBindings()}allocateContacts(e,t,i){this.manifoldsValid=!1;let r=this.device,s=r.limits.maxStorageBufferBindingSize,n=Math.min(Math.ceil(e),Math.floor(s/(Ye*4))),a=Math.min(Math.ceil(t),Math.floor(s/8)),l=Math.min(Math.ceil(i),a,Math.floor(s/(Qe*4))),c={contacts:this.contactBuffers,manifolds:this.manifoldBuffers,contactCapacity:this.contactCapacity,manifoldCapacity:this.manifoldCapacity};for(let u of[this.pairBuffer,this.tableBuffer])u?.destroy();if(this.contactCapacity=n,this.pairCapacity=a,this.manifoldCapacity=l,this.hashSize=Pn(2*l),this.pairBuffer=r.createBuffer({label:"pairs",size:a*8,usage:ye()}),this.tableBuffer=r.createBuffer({label:"manifold hash",size:this.hashSize*4,usage:ye()}),this.contactBuffers=[0,1].map(u=>r.createBuffer({label:`contacts 3d ${u}`,size:n*Ye*4,usage:ye()})),this.manifoldBuffers=[0,1].map(u=>r.createBuffer({label:`manifolds 3d ${u}`,size:l*Qe*4,usage:ye()})),c.contacts){let u=r.createCommandEncoder(),f=Math.min(c.contactCapacity,n)*Ye*4,h=Math.min(c.manifoldCapacity,l)*Qe*4;c.contacts.forEach((p,m)=>u.copyBufferToBuffer(p,0,this.contactBuffers[m],0,f)),c.manifolds.forEach((p,m)=>u.copyBufferToBuffer(p,0,this.manifoldBuffers[m],0,h)),r.queue.submit([u.finish()]),[...c.contacts,...c.manifolds].forEach(p=>p.destroy())}this.rebuildBindings()}rebuildBindings(){let e=this.device,t=this.bodyCapacity;this.adjBuffer?.destroy(),this.adjBuffer=e.createBuffer({label:"adjacency",size:(2*t+1+2*(this.jointCapacity+this.manifoldCapacity))*4,usage:ye()}),this.adjScan?.destroy(),this.adjScan=new Mt(e,this.adjBuffer,0,this.bodyCount+1),this.staticBuffer??(this.staticBuffer=e.createBuffer({label:"statics",size:16,usage:ye()}));let i=(h,p)=>e.createBindGroup({layout:h,entries:p.map((m,y)=>({binding:y,resource:{buffer:m}}))}),r=this.paramsBuffer,[s,n]=this.contactBuffers,[a,l]=this.manifoldBuffers,c=this.adjBuffer,u=this.tableBuffer,f=this.counterBuffer;this.groups={broad:i(this.layouts.broad,[r,this.bodyBuffer,this.gridBuffer,this.pairBuffer,f,this.staticBuffer,this.jointBuffer,this.filterBuffer]),contacts:[i(this.layouts.contacts,[r,this.bodyBuffer,this.pairBuffer,s,n,a,l,u,f,...this.hulls?[this.hullBuffer]:[]]),i(this.layouts.contacts,[r,this.bodyBuffer,this.pairBuffer,n,s,l,a,u,f,...this.hulls?[this.hullBuffer]:[]])],topo:[a,l].map((h,p)=>i(this.layouts.topo,[r,this.bodyBuffer,this.jointBuffer,this.infoBuffer,h,f,c,this.colorBuffer,[s,n][p]])),solve:[0,1].map(h=>i(this.layouts.solve,[r,this.bodyBuffer,this.jointBuffer,this.infoBuffer,[s,n][h],c,this.colorBuffer,f,[a,l][h]])),args:i(this.layouts.args,[r,this.counterBuffer,this.colorBuffer,this.argsBuffer]),refs:i(this.layouts.refs,[r,this.bodyBuffer,this.refBuffer])}}writeBodies(e,t){this.manifoldsValid=!1;let i=new Float32Array(Math.max(t.length,1)*te);t.forEach((r,s)=>{let n=this.pack(r,i,s*te,this.bodies[e+s]?.hull);(this.bodies[e+s]?.radius!==n.radius||this.bodies[e+s]?.dynamic!==n.dynamic)&&(this.radiiDirty=!0),this.bodies[e+s]=n}),this.device.queue.writeBuffer(this.bodyBuffer,e*te*4,i,0,t.length*te)}rewriteFixed(e,t,i,r,s){if(this.manifoldsValid=!1,!e.length)return;let n=new Float32Array(te),a={positionLin:[0,0,0],positionAng:[0,0,0,1],initialLin:[0,0,0],initialAng:[0,0,0,1],inertialLin:[0,0,0],inertialAng:[0,0,0,1],velocityLin:[0,0,0],prevVelocityLin:[0,0,0],velocityAng:[0,0,0],size:[i[0],i[1],i[2]],mass:0,moment:[0,0,0],friction:r,radius:Math.hypot(i[0]/2,i[1]/2,i[2]/2)},l=this.pack(a,n,0);for(let c=0;c<e.length;){let u=c+1;for(;u<e.length&&e[u]===e[u-1]+1;)u++;let f=new Float32Array((u-c)*te);for(let h=c;h<u;h++){let p=(h-c)*te;f.set(n,p);for(let y=0;y<3;y++)f[p+He+y]=t[3*h+y];if(s)for(let y=0;y<4;y++)f[p+qe+y]=s[4*h+y];let m=this.bodies[e[h]];(m?.radius!==l.radius||m?.dynamic!==l.dynamic)&&(this.radiiDirty=!0),m?.hull&&this.releaseHull(m.hull),this.bodies[e[h]]={...l,size:[...l.size]}}this.device.queue.writeBuffer(this.bodyBuffer,e[c]*te*4,f),this.device.queue.writeBuffer(this.colorBuffer,e[c]*4,new Uint32Array(u-c).fill(255)),c=u}}pack(e,t,i,r){{t.set(e.positionLin,i+He),t[i+He+3]=e.friction,t.set(e.positionAng,i+qe),t.set(e.size,i+Yt),t[i+Yt+3]=e.mass,t.set(e.moment,i+Xt),t[i+Xt+3]=e.radius,t.set(e.initialLin,i+xo),t.set(e.initialAng,i+Ao),t.set(e.inertialLin,i+Bo),t.set(e.inertialAng,i+So),t.set(e.velocityLin,i+Je);let s=this.params.up;t[i+Je+3]=e.prevVelocityLin[0]*s[0]+e.prevVelocityLin[1]*s[1]+e.prevVelocityLin[2]*s[2],t.set(e.velocityAng,i+tt);let n=Mi(e),a=this.hulls?Ln(e):void 0;r&&r!==a&&this.releaseHull(r);let l=a?r===a?this.hullSlots.get(a).offset:this.acquireHull(a):-1;return t[i+tt+3]=n?Ro:l>=0?Hr+l:Bn(e)?To:Eo,{radius:e.radius,dynamic:e.mass>0,sphere:n,size:[e.size[0],e.size[1],e.size[2]],hull:a}}}writeJoint(e,t,i){let r=new Float32Array(j),s=t.bodyA?i.get(t.bodyA):-1,n=i.get(t.bodyB);t instanceof Ot?(r.set(t.penaltyLin,$e),r[$e+3]=Ue(t.broken?0:t.stiffnessLin),r.set(t.penaltyAng,gt),r[gt+3]=Ue(t.broken?0:t.stiffnessAng),r.set(t.lambdaLin,Le),r[Le+3]=t.fractureLinear?-Ue(t.fracture):Ue(t.fracture),r.set(t.lambdaAng,Ke),r[Ke+3]=t.torqueArm,r.set(t.C0Lin,Lo),r.set(t.C0Ang,Co),r[lt]=Ue(t.yield),r[ct]=Ue(t.breakBend),r.set(t.rest??[0,0,0,1],vt),r.set(t.restStart??t.rest??[0,0,0,1],Ct),r.set(t.rA,at),r.set(t.rB,Lt)):(r[$e+3]=t.stiffness,r.set(t.rA,at),r[at+3]=t.rest,r.set(t.rB,Lt)),this.info.set([t instanceof Ot?Zi:jr,s,n,0],e*4),this.device.queue.writeBuffer(this.jointBuffer,e*j*4,r),this.device.queue.writeBuffer(this.infoBuffer,e*16,this.info,e*4,4),this.noCollide(s,n,e)}noCollide(e,t,i){this.manifoldsValid=!1,!(e<0)&&(this.pendingEntries.push([Math.max(e,t),Math.min(e,t),i]),this.noCollideDirty=!0)}uploadStatics(){if(this.radiiDirty){let r=this.bodyCount,s=new Float64Array(r);for(let h=0;h<r;h++)s[h]=this.bodies[h].radius;let n=yr(s),a=1/0;for(let h=0;h<r;h++)s[h]>n&&(a=Math.min(a,s[h]));let l=a===1/0?n*1.5:(n+a)/2;this.maxSmallRadius=l,this.cellSize=Math.max(2*n*(1+1e-4),.001);let c=Float64Array.from(this.bodies.slice(0,r).filter(h=>h.dynamic),h=>h.radius),u=c.length?Math.min(n,2*yr(c)):n,f=0;for(let h=0;h<r;h++)s[h]<=u&&(f=Math.max(f,s[h]));if(this.fineCellSize=this.cellSize,this.fineRadius=l,f>0&&f*2<n){let h=1/0;for(let p=0;p<r;p++)s[p]>f&&(h=Math.min(h,s[p]));this.fineCellSize=Math.max(2*f*(1+1e-4),.001),this.fineRadius=(f+h)/2}this.coarseDynamic=this.fineCellSize<this.cellSize&&this.bodies.slice(0,r).some(h=>h.dynamic&&h.radius>this.fineRadius&&h.radius<=l),this.large=[];for(let h=0;h<r;h++)this.bodies[h].radius>l&&this.large.push(h);this.radiiDirty=!1}if(this.noCollideDirty){let r=(l,c)=>l[0]-c[0]||l[1]-c[1],s=this.releasedSlots.size?this.entries.filter(l=>!this.releasedSlots.has(l[2])):this.entries;this.releasedSlots.clear();let n=this.pendingEntries.sort(r);this.pendingEntries=[];let a=[];for(let l=0,c=0;l<s.length||c<n.length;)c>=n.length||l<s.length&&r(s[l],n[c])<=0?a.push(s[l++]):a.push(n[c++]);this.entries=a,this.noCollideDirty=!1}let{large:e,entries:t}=this;this.largeCount=e.length,this.noCollideCount=t.length;let i=new Uint32Array(Math.max(e.length+3*t.length,4));i.set(e,0),t.forEach((r,s)=>i.set(r,e.length+3*s)),this.staticBuffer.size<i.byteLength&&(this.staticBuffer.destroy(),this.staticBuffer=this.device.createBuffer({label:"statics",size:i.byteLength,usage:ye()}),this.rebuildBindings()),this.device.queue.writeBuffer(this.staticBuffer,0,i)}seedFrom(e){if(this.refToGpu.some((m,y)=>m!==y))throw new Error("seedFrom needs spatialSort: false");let t=new Map(e.bodies.map((m,y)=>[m,y]));this.writeBodies(0,e.bodies);let i=0;for(let m of e.forces)(m instanceof Ot||m instanceof Ti)&&this.writeJoint(i++,m,t);if(i!==this.jointCount)throw new Error("seedFrom: joints differ from the reference");let r=e.forces.filter(m=>m instanceof ai),s=r.reduce((m,y)=>m+y.contacts.length,0);if(s>this.contactCapacity||r.length>this.manifoldCapacity)throw new Error("seedFrom: too many contacts");let n=new ArrayBuffer(Math.max(s,1)*Ye*4),a=new Uint32Array(n),l=new Float32Array(n),c=new ArrayBuffer(Math.max(r.length,1)*Qe*4),u=new Uint32Array(c),f=new Float32Array(c),h=0;r.forEach((m,y)=>{u.set([t.get(m.bodyA),t.get(m.bodyB),h,m.contacts.length],y*Qe),f.set([m.basis[0],m.basis[1],m.basis[2],m.friction],y*Qe+yi);for(let v of m.contacts){let b=h++*Ye;l.set(v.rA,b+kt),a[b+kt+3]=v.feature>>>0|(v.stick?Ai:0),l.set([...v.rB,v.C0[0]],b+bi),l.set([...v.penalty,v.C0[1]],b+wi),l.set([...v.lambda,v.C0[2]],b+xi)}}),this.device.queue.writeBuffer(this.contactBuffers[1-this.parity],0,n),this.device.queue.writeBuffer(this.manifoldBuffers[1-this.parity],0,c);let p=new Uint32Array(16);p[1]=s,p[Zt]=r.length,this.device.queue.writeBuffer(this.counterBuffer,0,p)}sequentialColors(){let e=new Uint32Array(this.bodyCount).fill(255),t=0;for(let i=this.bodyCount-1;i>=0;i--)this.bodies[i].dynamic&&(e[i]=t++);if(t>64)throw new Error(`sequentialColors: ${t} dynamic bodies, at most ${64}`);return e}acquireHull(e){!this.hullShaders&&!this.contactShaders.custom&&(this.contactShaders.make(No),this.hullShaders=!0);let t=this.hullSlots.get(e);if(t)return t.refs++,t.offset;let i=2+e.vertices.length/3+2*e.faces.length+Math.ceil(e.faces.reduce((n,a)=>n+a.verts.length,0)/4)+e.edges.length,r=-1,s=this.hullFree.findIndex(n=>n.size>=i);if(s>=0){let n=this.hullFree[s];r=n.offset,n.size===i?this.hullFree.splice(s,1):Object.assign(n,{offset:n.offset+i,size:n.size-i})}else r=this.hullTop,this.hullTop+=i,this.hullTop>this.hullCapacity&&this.growHulls(this.hullTop);if(r+Hr>=2**24)throw new Error("hull buffer beyond 2^24 vec4s");return this.device.queue.writeBuffer(this.hullBuffer,r*16,Ga(e,r)),this.hullSlots.set(e,{offset:r,size:i,refs:1}),r}releaseHull(e){let t=this.hullSlots.get(e);if(!t||--t.refs>0)return;this.hullSlots.delete(e),this.hullFree.push({offset:t.offset,size:t.size}),this.hullFree.sort((r,s)=>r.offset-s.offset);let i=[];for(let r of this.hullFree){let s=i[i.length-1];s&&s.offset+s.size===r.offset?s.size+=r.size:i.push({...r})}this.hullFree=i}growHulls(e){let t=this.hullCapacity;for(;t<e;)t*=2;let i=this.device.createBuffer({label:"hulls",size:t*16,usage:ye()}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(this.hullBuffer,0,i,0,this.hullCapacity*16),this.device.queue.submit([r.finish()]),this.hullBuffer.destroy(),this.hullBuffer=i,this.hullCapacity=t,this.contactBuffers&&this.rebuildBindings()}addBody(e){return this.addBodies([e])}addBodies(e){let t=Math.min(e.length,this.bodyCapacity-this.bodyCount);if(t<=0)return-1;let i=this.bodyCount;return this.bodyCount+=t,this.writeBodies(i,e.slice(0,t)),this.device.queue.writeBuffer(this.colorBuffer,i*4,new Uint32Array(t).fill(255)),this.adjScan.destroy(),this.adjScan=new Mt(this.device,this.adjBuffer,0,this.bodyCount+1),i}appendJoint(e,t,i,r,s,n){let a=this.jointCount;a>=this.jointCapacity&&this.allocateJoints(this.jointCapacity*2),this.jointCount++;let l=new Float32Array(j);zn(l),l[$e+3]=Ue(s),l[gt+3]=Ue(n),l.set([i[0],i[1],i[2]],at),l.set([r[0],r[1],r[2]],Lt);let c=e>=0?this.bodies[e].size:[0,0,0],u=this.bodies[t].size;return l[Ke+3]=(c[0]+u[0])**2+(c[1]+u[1])**2+(c[2]+u[2])**2,this.info.set([Zi,e,t,0],a*4),this.device.queue.writeBuffer(this.jointBuffer,a*j*4,l),this.device.queue.writeBuffer(this.infoBuffer,a*16,this.info,a*4,4),this.noCollide(e,t,a),a}appendJoints(e,t=1/0,i=!1){let r=e.map(n=>n.rest?Ar(n.rest,"appendJoints: rest"):null),s=this.bodyCount;for(let[n,a]of e.entries()){for(let[c,u]of[["a",a.a],["b",a.b]])if(!(Number.isInteger(u)&&u>=0&&u<s))throw new Error(`appendJoints: spec ${n}: ${c} must be the index of a body in the solver (an integer below ${s}), not ${u}`);let l=a.fracture??t;if(!(l>=0))throw new Error(`appendJoints: fracture is a force of at least 0 (a pull is limited with linear), not ${l}`);if(a.rest&&a.angular===0)throw new Error("appendJoints: rest needs an angle lock to hold it: a ball joint (angular: 0) has none");if(a.breakBend!==void 0&&(gs(a.breakBend,"appendJoints"),a.breakBend<1/0&&!(a.yield!==void 0&&a.yield<1/0)))throw new Error("appendJoints: breakBend limits how far a plastic joint bends: it needs a yield");if(a.yield!==void 0){if(!(a.yield>=0))throw new Error(`appendJoints: yield is a force of at least 0, not ${a.yield}`);if(a.angular!==void 0)throw new Error("appendJoints: yield needs a rigid angle lock (leave angular out): a ball joint has none to bend")}}return this.appendConstraints(e.length,(n,a)=>{let l=e[n],{a:c,b:u,rA:f,rB:h,angular:p}=l;zn(a),a[$e+3]=3e38,a[gt+3]=p===void 0?3e38:Ue(p);let m=Ue(l.fracture??t);a[Le+3]=l.linear??i?-m:m,l.yield!==void 0&&(a[lt]=Ue(l.yield)),l.breakBend!==void 0&&(a[ct]=Ue(l.breakBend));let y=r[n];y&&(a.set(y,vt),a.set(y,Ct)),a.set([f[0],f[1],f[2]],at),a.set([h[0],h[1],h[2]],Lt);let[v,b]=[this.bodies[c].size,this.bodies[u].size];return a[Ke+3]=(v[0]+b[0])**2+(v[1]+b[1])**2+(v[2]+b[2])**2,[Zi,c,u]})}appendSprings(e){return this.appendConstraints(e.length,(t,i)=>{let{a:r,b:s,rA:n,rB:a,stiffness:l,rest:c}=e[t];return i[$e+3]=Ue(l),i.set([n[0],n[1],n[2],c],at),i.set([a[0],a[1],a[2]],Lt),[jr,r,s]})}appendConstraints(e,t){let i=[];if(this.freeSlots.length)for(this.freeSlots.sort((a,l)=>l-a);i.length<e&&this.freeSlots.length;)i.push(this.freeSlots.pop());let r=e-i.length,s=this.jointCapacity;for(;this.jointCount+r>s;)s*=2;s>this.jointCapacity&&this.allocateJoints(s);for(let a=0;a<r;a++)i.push(this.jointCount++);let n=new Float32Array(e*j);for(let a=0;a<e;a++){let[l,c,u]=t(a,n.subarray(a*j,(a+1)*j));this.info.set([l,c,u,0],i[a]*4),this.releasedSlots.delete(i[a]),this.noCollide(c,u,i[a])}for(let a=0;a<e;){let l=a+1;for(;l<e&&i[l]===i[l-1]+1;)l++;this.device.queue.writeBuffer(this.jointBuffer,i[a]*j*4,n,a*j,(l-a)*j),this.device.queue.writeBuffer(this.infoBuffer,i[a]*16,this.info,i[a]*4,(l-a)*4),a=l}return i}releaseJoints(e){this.manifoldsValid=!1;let t=[...new Set(Array.from(e))].filter(r=>r<this.jointCount&&this.info[r*4]!==0).sort((r,s)=>r-s);if(!t.length)return;for(let r of t)this.info.set([0,-1,-1,0],r*4),this.releasedSlots.add(r),this.freeSlots.push(r);let i=new Float32Array(0);for(let r=0;r<t.length;){let s=r+1;for(;s<t.length&&t[s]===t[s-1]+1;)s++;i.length<(s-r)*j&&(i=new Float32Array((s-r)*j)),this.device.queue.writeBuffer(this.jointBuffer,t[r]*j*4,i,0,(s-r)*j),this.device.queue.writeBuffer(this.infoBuffer,t[r]*16,this.info,t[r]*4,(s-r)*4),r=s}this.noCollideDirty=!0}rewriteBodies(e,t){for(let i=0;i<e.length;){let r=i+1;for(;r<e.length&&e[r]===e[r-1]+1;)r++;this.writeBodies(e[i],t.slice(i,r)),this.device.queue.writeBuffer(this.colorBuffer,e[i]*4,new Uint32Array(r-i).fill(255)),i=r}}setFilters(e,t,i){this.manifoldsValid=!1;for(let r=0;r<e.length;){let s=r+1;for(;s<e.length&&e[s]===e[s-1]+1;)s++;let n=new Uint32Array(2*(s-r));for(let a=r;a<s;a++)n.set([t[a]>>>0,i[a]>>>0],2*(a-r));this.device.queue.writeBuffer(this.filterBuffer,e[r]*8,n),r=s}}setWorldAnchor(e,t){this.device.queue.writeBuffer(this.jointBuffer,(e*j+at)*4,new Float32Array([t[0],t[1],t[2]]))}disableConstraint(e){this.manifoldsValid=!1,this.device.queue.writeBuffer(this.jointBuffer,(e*j+$e)*4,new Float32Array(8)),this.device.queue.writeBuffer(this.jointBuffer,(e*j+Le)*4,new Float32Array(3)),this.device.queue.writeBuffer(this.jointBuffer,(e*j+Ke)*4,new Float32Array(3))}profileNextStep(e){this.timing&&!this.timingBusy&&(this.timingCallback=e)}writeParams(e=!1){let t=this.params,i=this.bodyCapacity,r=this.paramF32,s=this.paramU32;r[0]=t.dt,r[1]=t.gravity,r[2]=t.betaLin,r[3]=t.betaAng,r[4]=t.gamma,r[5]=t.alpha,s[6]=(t.matchNearest?Po:0)|(t.faceBias?zo:0)|(t.reuseContacts?Mo:0)|(t.startAtRest?Go:0)|(t.massPenalty?Oo:0)|(e?_o:0)|(this.useSparseColors?Fo:0),s[7]=this.bodyCount,s[8]=this.jointCount,s[9]=this.colorCap,r[10]=this.cellSize,s[11]=this.tableSize-1,r[12]=this.maxSmallRadius,s[13]=this.largeCount,s[14]=this.noCollideCount,s[15]=this.pairCapacity,s[16]=this.contactCapacity,s[17]=this.hashSize-1,s[18]=i+1,s[19]=2*i+1,s[20]=this.tableSize+1,s[21]=2*this.tableSize+1,s[22]=2*this.tableSize+1+i,s[23]=i,s[24]=this.colorHistOffset,s[25]=2*i,s[26]=this.colorGroups,s[27]=2*i+65,s[28]=this.colorRounds,s[29]=this.manifoldCapacity,s[30]=this.stepCount,s[31]=hs(this.primalLanes[0])|hs(this.primalLanes[1])<<8|hs(this.primalLanes[2])<<16,r[32]=t.windSpeed*Math.cos(t.windAngle),r[33]=t.windSpeed*Math.sin(t.windAngle),r[34]=0,r[35]=t.windPressure,r[36]=t.windGust,r[40]=t.up[0],r[41]=t.up[1],r[42]=t.up[2],r[43]=0,r[44]=this.fineCellSize,r[45]=this.fineRadius,r[46]=Number(this.coarseDynamic),r[47]=0,this.device.queue.writeBuffer(this.paramsBuffer,0,this.paramData)}writePassConstants(e){let t=this.colorCap+1;if((t>this.passEntries||!this.passGroup)&&(this.passBuffer?.destroy(),this.passBuffer=this.device.createBuffer({label:"pass constants",size:t*256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.passEntries=t,this.passAlpha=NaN,this.passGroup=this.device.createBindGroup({layout:this.layouts.pass,entries:[{binding:0,resource:{buffer:this.passBuffer,size:16}}]})),this.passAlpha===e)return;let i=this.passEntries*256;i>this.passData.byteLength&&(this.passData=new ArrayBuffer(i),this.passU32=new Uint32Array(this.passData),this.passF32=new Float32Array(this.passData));let r=this.passU32,s=this.passF32;for(let n=0;n<this.passEntries;n++){let a=n*256/4;r[a]=n,s[a+1]=e}this.device.queue.writeBuffer(this.passBuffer,0,this.passData,0,i),this.passAlpha=e}reserveCollisionCapacity(e){let t=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize);if(!Number.isSafeInteger(e)||e<1||e*Ye*4>t)throw new Error("Invalid collision capacity");(e>this.contactCapacity||e>this.manifoldCapacity)&&this.allocateContacts(Math.max(e,this.contactCapacity),Math.max(e,this.pairCapacity),Math.max(e,this.manifoldCapacity))}setCollisionBackend(e){if(this.destroyed)throw new Error("Solver is destroyed");if(e===this.collisionBackend)return;e?.prepare(this),this.collisionBackend?.destroy(),this.collisionBackend=e,this.manifoldsValid=!1;let t=this.device.createCommandEncoder();t.clearBuffer(this.counterBuffer),this.device.queue.submit([t.finish()])}setPass(e,t){this.passOffset[0]=t*256,e.setBindGroup(1,this.passGroup,this.passOffset,0,1)}run(e,t,i,r){r<=0||(e.setPipeline(this.pipes[t]),e.setBindGroup(0,i),e.dispatchWorkgroups(r))}runIndirect(e,t,i,r){e.setPipeline(this.pipes[t]),e.setBindGroup(0,i),e.dispatchWorkgroupsIndirect(this.argsBuffer,r*4)}step(e={}){this.collisionBackend?.prepare(this);let t=!this.collisionBackend&&!!e.reuseManifolds&&this.manifoldsValid&&!!this.pipes.reuseManifolds;(this.radiiDirty||this.noCollideDirty)&&this.uploadStatics();let i=this.params;this.fixedColors&&(this.device.queue.writeBuffer(this.colorBuffer,0,this.fixedColors),this.colorCap=Math.max(1,...this.fixedColors.map(b=>b===255?0:b+1)));let r=0;if(this.useSparseColors=!1,this.fuseSparseColors&&this.pipes.primalSparse&&this.colorCap>Bi){for(let S=0;S<this.bodyCount&&r<=1024;S++)this.bodies[S].dynamic&&r++;let b=this.tailBodies;if(this.fixedColors){b=0;for(let S=0;S<this.bodyCount;S++)this.bodies[S].dynamic&&this.fixedColors[S]!==255&&this.fixedColors[S]>=Bi&&b++}this.useSparseColors=r<=128||r<=1024&&b<=128}this.stepCount++,this.writeParams(t),this.writePassConstants(i.alpha);let s=this.parity,n=this.bodyCapacity,a=this.bodyCount,l=this.jointCount,c=this.device.createCommandEncoder({label:"avbd3d step"});t||(c.clearBuffer(this.gridBuffer,0,(2*this.tableSize+1)*4),c.clearBuffer(this.tableBuffer)),c.clearBuffer(this.adjBuffer,0,(2*n+1)*4);let u=this.timingCallback!==null&&this.timing!==null,f,h=0,p=u||this.splitPasses,m=()=>{f&&!p||(f?.end(),f=c.beginComputePass({label:p?vi[h]:"avbd3d step",timestampWrites:u?{querySet:this.timing.querySet,beginningOfPassWriteIndex:2*h,endOfPassWriteIndex:2*h+1}:void 0}),h++)},y=this.groups;if(m(),this.run(f,"beginFrame",y.broad,1),this.collisionBackend?this.collisionBackend.encode(f,{bodies:this.bodyBuffer,params:this.paramsBuffer,counters:this.counterBuffer,statics:this.staticBuffer,joints:this.jointBuffer,filters:this.filterBuffer,contacts:this.contactBuffers[s],previousContacts:this.contactBuffers[1-s],manifolds:this.manifoldBuffers[s]}):(i.reuseContacts&&this.run(f,"updateRefs",y.refs,Oe(a)),this.run(f,"argsPrev",y.args,1),t?this.runIndirect(f,"reuseManifolds",y.contacts[s],6):(this.runIndirect(f,"hashInsert",y.contacts[s],6),this.run(f,"gridCount",y.broad,Oe(a)),this.gridScan.encode(f),this.run(f,"gridScatter",y.broad,Oe(a)),this.run(f,"findPairs",y.broad,Oe(a)),(this.coarseDynamic||this.large.some(b=>this.bodies[b]?.dynamic))&&this.run(f,"findFixedLarge",y.broad,Oe(a)),this.run(f,"argsPairs",y.args,1),this.runIndirect(f,"narrowphase",y.contacts[s],0))),this.run(f,"argsContacts",y.args,1),m(),this.run(f,"degreeJoints",y.topo[s],Oe(l)),this.runIndirect(f,"degreeContacts",y.topo[s],3),this.adjScan.encode(f),this.run(f,"fillJoints",y.topo[s],Oe(l)),this.runIndirect(f,"fillContacts",y.topo[s],3),this.run(f,"sortAdjacency",y.topo[s],Oe(a)),m(),!this.fixedColors){this.run(f,"colorCompact",y.topo[s],Oe(a)),this.run(f,"colorMark",y.topo[s],Oe(a));for(let b=0;b<this.colorRounds;b++)this.run(f,b%2===0?"colorRoundAB":"colorRoundBA",y.topo[s],Oe(a))}this.run(f,"colorCount",y.topo[s],this.colorGroups),this.colorHistScan.encode(f),this.run(f,"colorStarts",y.topo[s],1),this.run(f,"colorScatter",y.topo[s],this.colorGroups),this.run(f,"argsColors",y.args,1),m(),f.setBindGroup(0,y.solve[s]),this.setPass(f,0),l>0&&(f.setPipeline(this.pipes.warmStartJoints),f.dispatchWorkgroups(Oe(l))),f.setPipeline(this.pipes.warmStartBodies),f.dispatchWorkgroups(Oe(a));for(let b=0;b<i.iterations;b++){f.setPipeline(this.pipes.primal);for(let S=0;S<(this.useSparseColors?Bi:this.colorCap);S++)this.setPass(f,S),f.dispatchWorkgroupsIndirect(this.argsBuffer,(12+3*S)*4);this.useSparseColors&&(f.setPipeline(this.pipes.primalSparse),f.dispatchWorkgroupsIndirect(this.argsBuffer,816)),this.setPass(f,this.colorCap),f.setPipeline(this.pipes.dual),f.dispatchWorkgroupsIndirect(this.argsBuffer,36)}f.setPipeline(this.pipes.updateVelocities),f.dispatchWorkgroups(Oe(a)),f.end();let v=2*vi.length;if(u){let{querySet:b,resolve:S,read:k}=this.timing;c.resolveQuerySet(b,0,v,S,0),c.copyBufferToBuffer(S,0,k,0,v*8)}if(this.device.queue.submit([c.finish()]),this.parity=1-s,this.manifoldsValid=!0,u){let b=this.timingCallback;this.timingCallback=null,this.timingBusy=!0;let S=this.timing.read;S.mapAsync(GPUMapMode.READ).then(()=>{let k=new BigUint64Array(S.getMappedRange()).slice();if(S.unmap(),this.timingBusy=!1,this.destroyed)return this.releaseTiming();let w=(L,x)=>Number(k[x]-k[L])/1e6,g={total:w(0,v-1)};vi.forEach((L,x)=>g[L]=w(2*x,2*x+1)),b(g)},()=>{this.timingBusy=!1,this.destroyed&&this.releaseTiming()})}}async readBodies(){return new Float32Array(await this.read(this.bodyBuffer,this.bodyCount*te*4))}async readJoints(){return new Float32Array(await this.read(this.jointBuffer,this.jointCount*j*4))}async readCounters(){let e=new Uint32Array(await this.read(this.counterBuffer,64));return{tailBodies:e[Xi],pairs:e[0],contacts:e[1],manifolds:e[Zt],overflow:e[3],clashes:e[4],colors:e[5]}}async readContactList(){let e=await this.readCounters(),t=Math.min(e.manifolds,this.manifoldCapacity),i=Math.min(e.contacts,this.contactCapacity),r=1-this.parity,[s,n]=await Promise.all([this.read(this.manifoldBuffers[r],t*Qe*4),this.read(this.contactBuffers[r],i*Ye*4)]),a=new Uint32Array(s),l=new Float32Array(s),c=new Uint32Array(n),u=new Float32Array(n),f=[];for(let h=0;h<t;h++){let p=h*Qe,m=[...l.subarray(p+yi,p+yi+3)];for(let y=a[p+2];y<a[p+2]+(a[p+3]&15);y++){let v=y*Ye,b=c[v+kt+3];f.push({a:a[p],b:a[p+1],feature:(b&~(Ai|Vr))>>>0,stick:(b&Ai)!==0,rolling:(b&Vr)!==0,rA:[...u.subarray(v+kt,v+kt+3)],rB:[...u.subarray(v+bi,v+bi+3)],pen:[...u.subarray(v+wi,v+wi+3)],lam:[...u.subarray(v+xi,v+xi+3)],normal:m})}}return f}async readPairs(){let{pairs:e}=await this.readCounters();return new Uint32Array(await this.read(this.pairBuffer,Math.min(e,this.pairCapacity)*8))}jointInfo(){return this.info.subarray(0,this.jointCount*4)}adapt(e){if(this.adaptColors(e),this.fixedColors)return;let t=(n,a,l)=>(e.overflow&l)!==0||n>za*a?Math.max(Ma*n,1.25*a):a,i=t(e.contacts,this.contactCapacity,2),r=t(e.pairs,this.pairCapacity,1),s=t(e.manifolds,this.manifoldCapacity,4);this.capacityCanGrow(i,r,s)&&this.allocateContacts(i,r,s)}adaptColors(e){if(this.tailBodies=e.tailBodies??1/0,this.fixedColors)return;let t=e.colors;e.clashes>0&&(this.colorRounds=Math.min(32,this.colorRounds*2)),e.clashes>0||this.colorCap-t<2?(this.colorCap=Math.min(64,Math.max(t+wr+2,this.colorCap+4)),this.shrinkVotes=0):t+wr+2<this.colorCap||this.colorRounds>4?++this.shrinkVotes>=3&&(this.colorCap=Math.min(64,t+wr),this.colorRounds=Math.max(4,this.colorRounds-4),this.shrinkVotes=0):this.shrinkVotes=0}capacityCanGrow(e,t,i){let r=this.device.limits.maxStorageBufferBindingSize;return Math.min(e,r/(Ye*4))>this.contactCapacity||Math.min(t,r/8)>this.pairCapacity||Math.min(i,t,r/(Qe*4))>this.manifoldCapacity}async read(e,t){if(t===0)return new ArrayBuffer(0);let i=this.device.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(e,0,i,0,t),this.device.queue.submit([r.finish()]),await i.mapAsync(GPUMapMode.READ);let s=i.getMappedRange().slice(0);return i.unmap(),i.destroy(),s}releaseTiming(){this.timing?.resolve.destroy(),this.timing?.read.destroy(),this.timing?.querySet.destroy()}destroy(){this.collisionBackend?.destroy(),this.collisionBackend=null,this.ownsBodyBuffer&&this.bodyBuffer.destroy();let e=[this.jointBuffer,this.infoBuffer,...this.contactBuffers,...this.manifoldBuffers,this.pairBuffer,this.tableBuffer,this.gridBuffer,this.staticBuffer,this.counterBuffer,this.argsBuffer,this.adjBuffer,this.colorBuffer,this.paramsBuffer,this.refBuffer,this.hullBuffer,this.passBuffer,this.filterBuffer];for(let t of e)t?.destroy();this.destroyed=!0,this.timingBusy||this.releaseTiming(),this.gridScan.destroy(),this.colorHistScan.destroy(),this.adjScan?.destroy()}};var vs=4,li=3,Lr=1,Fa=2,Da=`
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

const STRIDE = ${te/4}u;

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
  return ${vs}u + 2u * (base + h);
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
  events[${li}u * e] = bitcast<vec4f>(vec4u(kind, a, b, params.step));
  events[${li}u * e + 1u] = vec4f(point, impulse);
  events[${li}u * e + 2u] = vec4f(normal, 0.0);
}

/** Per pair this step: into this step's set, and a begin if it wasn't in last step's. */
@compute @workgroup_size(64)
fn touching(@builtin(global_invocation_id) id: vec3u) {
  let m = id.x;
  if (m >= min(counters[${Zt}u], params.pairs)) { return; }
  let mf = manifolds[m];
  let count = mf.ids.w & 15u;
  let a = mf.ids.x;
  let b = mf.ids.y;
  if (count == 0u || (watch[a] | watch[b]) == 0u) { return; }
  insert(params.now, a, b);
  if (has(params.prev, a, b)) { return; }
  // Where (the points' average, on a) and how hard (the normal force over the step)
  let pA = bodies[a * STRIDE + ${He/4}u].xyz;
  let qA = bodies[a * STRIDE + ${qe/4}u];
  var point = vec3f(0.0);
  var force = 0.0;
  for (var i = 0u; i < count; i++) {
    let k = contacts[mf.ids.z + i];
    point += turn(qA, k.rA) + pA;
    force += k.lam.x;
  }
  emit(${Lr}u, a, b, point / f32(count), abs(force) * params.dt, mf.geo.xyz);
}

/** Per slot of last step's set: an end if the pair isn't in this step's. */
@compute @workgroup_size(64)
fn ended(@builtin(global_invocation_id) id: vec3u) {
  if (id.x > params.mask) { return; }
  let s = slotOf(params.prev, id.x);
  let k = atomicLoad(&table[s]);
  if (k == 0u) { return; }
  let b = atomicLoad(&table[s + 1u]);
  if (!has(params.now, k - 1u, b)) { emit(${Fa}u, k - 1u, b, vec3f(0.0), 0.0, vec3f(0.0)); }
}
`,Sr=class{constructor(e,t,i,r,s){d(this,"device");d(this,"pipelines");d(this,"layout");d(this,"watch");d(this,"table");d(this,"events");d(this,"params");d(this,"setSlots");d(this,"capacity");d(this,"group",null);d(this,"bound",[]);d(this,"flip",0);d(this,"bodies");this.device=e,this.bodies=t,this.capacity=s,this.setSlots=2**Math.ceil(Math.log2(Math.max(64,2*r)));let n=e.createShaderModule({label:"contact events",code:Da}),a=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","storage","uniform"];this.layout=e.createBindGroupLayout({label:"contact events",entries:a.map((f,h)=>({binding:h,visibility:GPUShaderStage.COMPUTE,buffer:{type:f}}))});let l=e.createPipelineLayout({bindGroupLayouts:[this.layout]}),c=f=>e.createComputePipeline({label:`contact events ${f}`,layout:l,compute:{module:n,entryPoint:f}});this.pipelines={touching:c("touching"),ended:c("ended")};let u=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;this.watch=e.createBuffer({label:"contact watch",size:Math.max(16,i*4),usage:u}),this.table=e.createBuffer({label:"contact sets",size:(vs+4*this.setSlots)*4,usage:u}),this.events=e.createBuffer({label:"contact events",size:s*li*16,usage:u}),this.params=e.createBuffer({label:"contact params",size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}setWatched(e,t){e.forEach((i,r)=>this.device.queue.writeBuffer(this.watch,i*4,new Uint32Array([t[r]?1:0])))}run(e,t,i,r){let s=this.device,n=[this.bodies,e.manifolds,e.contacts,e.counters,this.watch,this.table,this.events,this.params];(!this.group||n.some((h,p)=>h!==this.bound[p]))&&(this.bound=n,this.group=s.createBindGroup({layout:this.layout,entries:n.map((h,p)=>({binding:p,resource:{buffer:h}}))})),this.flip=1-this.flip;let[a,l]=this.flip?[0,this.setSlots]:[this.setSlots,0],c=new Uint32Array([a,l,this.setSlots-1,this.capacity,t,i,0,0]);new Float32Array(c.buffer)[6]=r,s.queue.writeBuffer(this.params,0,c);let u=s.createCommandEncoder({label:"contact events"});u.clearBuffer(this.table,(vs+2*l)*4,2*this.setSlots*4);let f=u.beginComputePass({label:"contact events"});f.setBindGroup(0,this.group),f.setPipeline(this.pipelines.touching),f.dispatchWorkgroups(Math.max(1,Math.ceil(t/64))),f.setPipeline(this.pipelines.ended),f.dispatchWorkgroups(Math.ceil(this.setSlots/64)),f.end(),s.queue.submit([u.finish()])}async read(){let e=this.device,t=16+this.capacity*li*16,i=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=e.createCommandEncoder({label:"read contact events"});r.copyBufferToBuffer(this.table,0,i,0,16),r.copyBufferToBuffer(this.events,0,i,16,t-16),r.clearBuffer(this.table,0,16),e.queue.submit([r.finish()]),await i.mapAsync(GPUMapMode.READ);let s=i.getMappedRange().slice(0);i.unmap(),i.destroy();let n=new Uint32Array(s),a=new Float32Array(s),l=Math.min(n[0],this.capacity),c=[];for(let u=0;u<l;u++){let f=4+u*li*4;c.push({kind:n[f],a:n[f+1],b:n[f+2],step:n[f+3],point:[a[f+4],a[f+5],a[f+6]],impulse:a[f+7],normal:[a[f+8],a[f+9],a[f+10]]})}return c.sort((u,f)=>u.step-f.step),{events:c,dropped:n[0]-l,full:n[1]!==0}}destroy(){for(let e of[this.watch,this.table,this.events,this.params])e.destroy()}};var ys=12,Ua=`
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
  let b = bitcast<u32>(p.lin.w) * ${te/4}u;
  let mass = bodies[b + ${Yt/4}u].w;
  if (mass <= 0.0) { return; }
  let v = bodies[b + ${Je/4}u];
  bodies[b + ${Je/4}u] = vec4f(v.xyz + p.lin.xyz / mass, v.w);
  // The angular impulse about the centre of mass, where the GPU has it now
  let L = p.moment.xyz - cross(bodies[b + ${He/4}u].xyz, p.offLin.xyz);
  let q = bodies[b + ${qe/4}u];
  let local = turn(vec4f(-q.xyz, q.w), L) / max(bodies[b + ${Xt/4}u].xyz, vec3f(1e-12));
  let w = bodies[b + ${tt/4}u];
  bodies[b + ${tt/4}u] = vec4f(w.xyz + turn(q, local), w.w);
}
`,bs=()=>({lin:[0,0,0],offLin:[0,0,0],moment:[0,0,0]});function ws(o,e,t){for(let i=0;i<3;i++)o.lin[i]+=e[i];if(t){for(let i=0;i<3;i++)o.offLin[i]+=e[i];o.moment[0]+=t[1]*e[2]-t[2]*e[1],o.moment[1]+=t[2]*e[0]-t[0]*e[2],o.moment[2]+=t[0]*e[1]-t[1]*e[0]}}var Cr=class{constructor(e,t){d(this,"device");d(this,"bodies");d(this,"pipeline");d(this,"count");d(this,"buffer",null);d(this,"group",null);d(this,"capacity",0);this.device=e,this.bodies=t,this.pipeline=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({label:"pushes",code:Ua}),entryPoint:"main"}}),this.count=e.createBuffer({label:"push count",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}apply(e){let t=e.size;if(!t)return;t>this.capacity&&(this.buffer?.destroy(),this.capacity=Math.max(t,2*this.capacity,64),this.buffer=this.device.createBuffer({label:"pushes",size:this.capacity*ys*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.group=this.device.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.bodies}},{binding:1,resource:{buffer:this.buffer}},{binding:2,resource:{buffer:this.count}}]}));let i=new Float32Array(t*ys),r=new Uint32Array(i.buffer),s=0;for(let[l,c]of e){let u=s++*ys;i.set(c.lin,u),r[u+3]=l,i.set(c.offLin,u+4),i.set(c.moment,u+8)}this.device.queue.writeBuffer(this.buffer,0,i),this.device.queue.writeBuffer(this.count,0,new Uint32Array([t,0,0,0]));let n=this.device.createCommandEncoder({label:"pushes"}),a=n.beginComputePass({label:"pushes"});a.setPipeline(this.pipeline),a.setBindGroup(0,this.group),a.dispatchWorkgroups(Math.ceil(t/64)),a.end(),this.device.queue.submit([n.finish()])}destroy(){this.buffer?.destroy(),this.count.destroy()}};function Dn(o,e=!1){let t;if(o instanceof Et)t=new Et(structuredClone(o.spec));else if(o instanceof Nr)t=new Nr(o.dimensions,o.origin,o.cell,o.grid.slice(),o.bounds,e?o.surfaceTriangles?.slice():void 0);else throw new Error("Unsupported GPU SDF: bake custom fields to voxels first");return t.bounds.min=[...o.bounds.min],t.bounds.max=[...o.bounds.max],t.convex=o.convex,t.centerOfMass=[...o.centerOfMass],t.seeds=o.seeds.map(i=>[...i]),t}var Va=10,xs=1e5,Un={density:1,friction:.5};function kr(o){let e=Math.hypot(o[0],o[1],o[2],o[3])||1;return[o[0]/e,o[1]/e,o[2]/e,o[3]/e]}function As(o,e){return[o[3]*e[0]+o[0]*e[3]+o[1]*e[2]-o[2]*e[1],o[3]*e[1]-o[0]*e[2]+o[1]*e[3]+o[2]*e[0],o[3]*e[2]+o[0]*e[1]-o[1]*e[0]+o[2]*e[3],o[3]*e[3]-o[0]*e[0]-o[1]*e[1]-o[2]*e[2]]}function Ha(o,e){return kr(As([-o[0],-o[1],-o[2],o[3]],e))}function Vn(o,e){let[t,i,r,s]=[o[0],o[1],o[2],o[3]],n=[2*(i*e[2]-r*e[1]),2*(r*e[0]-t*e[2]),2*(t*e[1]-i*e[0])];return[e[0]+s*n[0]+(i*n[2]-r*n[1]),e[1]+s*n[1]+(r*n[0]-t*n[2]),e[2]+s*n[2]+(t*n[1]-i*n[0])]}var Bs=class{constructor(e,t,i,r,s,n=null){d(this,"world");d(this,"index");d(this,"shape");d(this,"hull");d(this,"size");d(this,"density");d(this,"massProperties");d(this,"friction");d(this,"state");d(this,"written",0);d(this,"addedAt",0);d(this,"reports");d(this,"groups");d(this,"mask");d(this,"isFixed");d(this,"isAlive",!0);d(this,"target",null);if(s.massProperties){let{mass:a,moments:l}=s.massProperties;if(!Array.isArray(l)||l.length!==3||![a,...l].every(c=>Math.fround(c)>0&&Number.isFinite(Math.fround(c))))throw new Error("Mass and principal moments must be finite and positive");this.massProperties=Object.freeze({mass:a,moments:Object.freeze([...l])})}this.world=e,this.index=t,this.shape=i,this.hull=n,this.size=r,this.density=s.density??Un.density,this.friction=s.friction??Un.friction,this.isFixed=s.fixed??!1,this.groups=s.group??1,this.mask=s.collidesWith??4294967295,this.reports=s.reportContacts??!1,this.state={position:s.position??[0,0,0],rotation:s.rotation??[0,0,0,1],velocity:s.velocity??[0,0,0],angularVelocity:s.angularVelocity??[0,0,0]}}get fixed(){return this.isFixed}get group(){return this.groups}get collidesWith(){return this.mask}setCollisionGroups(e,t=this.mask){this.groups=e,this.mask=t,this.world.refilter(this)}get reportContacts(){return this.reports}set reportContacts(e){this.reports=e,this.world.rewatch(this)}get alive(){return this.isAlive}get position(){return this.world.stateOf(this,He,3)}get rotation(){return this.world.stateOf(this,qe,4)}get velocity(){return this.world.stateOf(this,Je,3)}get angularVelocity(){return this.world.stateOf(this,tt,3)}set(e){this.state={position:e.position??this.position,rotation:e.rotation??this.rotation,velocity:e.velocity??this.velocity,angularVelocity:e.angularVelocity??this.angularVelocity},this.world.write(this)}moveTo(e,t){if(this.isAlive){if(!this.isFixed)return this.set({position:e,rotation:t});this.world.move(this,e,t??this.state.rotation)}}setFixed(e){e!==this.isFixed&&(this.state={position:this.position,rotation:this.rotation,velocity:[0,0,0],angularVelocity:[0,0,0]},this.isFixed=e,this.world.write(this))}applyImpulse(e,t){this.isAlive&&ws(this.world.pushesOf(this,!1),e,t)}applyAngularImpulse(e){this.isAlive&&this.world.pushesOf(this,!1).moment.forEach((t,i,r)=>r[i]+=e[i])}applyForce(e,t){this.isAlive&&ws(this.world.pushesOf(this,!0),e,t)}applyTorque(e){this.isAlive&&this.world.pushesOf(this,!0).moment.forEach((t,i,r)=>r[i]+=e[i])}clearForces(){this.world.clearForces(this)}remove(){this.isAlive&&(this.world.assertMutableTopology(),this.isAlive=!1,this.world.removeBody(this))}},Er=class{constructor(e,t,i,r){d(this,"world");d(this,"a");d(this,"b");d(this,"type");d(this,"anchorA");d(this,"anchorB");d(this,"breakForce");d(this,"breakOnPull");d(this,"restRotation");d(this,"yieldForce");d(this,"breakBend");d(this,"stiffness");d(this,"rest");d(this,"slot",-1);d(this,"placed",0);d(this,"state","held");d(this,"pull",0);d(this,"torque",0);d(this,"bent",0);this.world=e,this.a=t,this.b=i,this.type=r.spring?"spring":r.type??"fixed",this.anchorA=r.anchorA??[0,0,0],this.anchorB=r.anchorB??[0,0,0],this.breakForce=r.spring?1/0:r.breakForce??1/0,this.breakOnPull=r.breakOnPull??!1,this.restRotation=r.restRotation??null,this.yieldForce=r.yieldForce??1/0,this.breakBend=r.breakBend??1/0,this.stiffness=r.stiffness??1/0,this.rest=r.restLength??0}get force(){return{linear:this.pull,angular:this.torque}}get bend(){return this.bent}get breakable(){return this.breakForce<1/0||this.breakBend<1/0}update(e){this.pull=e.linear,this.torque=e.angular,this.bent=e.bend}get broken(){return this.state==="broken"}get holding(){return this.state==="held"}remove(){this.state==="held"&&(this.state="removed",this.world.removeJoint(this))}markBroken(){this.state="broken"}};var Oi=class o{constructor(e,t,i,r){d(this,"solver");d(this,"device");d(this,"bodyAttribute");d(this,"maxBodies");d(this,"maxSubsteps",4);d(this,"readbackEvery",0);d(this,"slots",[]);d(this,"free",[]);d(this,"appends",[]);d(this,"rewrites",new Set);d(this,"pendingJoints",[]);d(this,"joints",new Set);d(this,"placements",0);d(this,"warned",new Set);d(this,"scratch",new zi);d(this,"breakListeners",new Set);d(this,"contactListeners",new Set);d(this,"contactWatch",null);d(this,"rewatches",new Set);d(this,"reporting",new Set);d(this,"contactsLive",!1);d(this,"droppedEvents",0);d(this,"gone",[]);d(this,"contactOptions");d(this,"refilters",new Set);d(this,"moves",new Set);d(this,"sliding",new Map);d(this,"stepsThisUpdate",1);d(this,"impulses",new Map);d(this,"forces",new Map);d(this,"pusher");d(this,"raycaster",null);d(this,"snapshot");d(this,"readAt");d(this,"tracked",null);d(this,"writes",0);d(this,"steps",0);d(this,"owed",0);d(this,"reading",null);d(this,"jointsWanted",!1);d(this,"adapting",!1);d(this,"liveVersion",0);d(this,"sdfBridge",null);d(this,"sdfBindings",new Map);d(this,"sdfBroadphase",{});d(this,"sdfDirty",!1);d(this,"sdfError",null);d(this,"sdfState","off");d(this,"destroyed",!1);this.device=e,this.maxBodies=t.maxBodies,this.bodyAttribute=i,this.solver=new Gi(e,this.scratch,{bodyBuffer:r,bodyCapacity:t.maxBodies}),Object.assign(this.solver.params,Br(),{dt:t.dt??1/60,iterations:t.iterations??10}),this.gravity=t.gravity??[0,-9.81,0],this.pusher=new Cr(e,this.solver.bodyBuffer),this.snapshot=new Float32Array(t.maxBodies*te),this.readAt=new Float64Array(t.maxBodies).fill(-1),this.contactOptions={pairs:t.maxContactPairs??8192,events:t.maxContactEvents??4096}}static async create(e){if(!(e.maxBodies>0))throw new Error("World.create: maxBodies must be positive");if(e.renderer){let t=e.renderer;await t.init();let i=t.backend;if(!i.device)throw new Error("World.create: the renderer has no WebGPU device (WebGPU unavailable, or the WebGL fallback in use)");let r=new er(new Float32Array(e.maxBodies*te),4);i.createStorageAttribute(r);let s=i.get(r).buffer;if(!s)throw new Error("World.create: Three.js made no GPU buffer for the bodies");return new o(i.device,e,r,s)}if(!e.device)throw new Error("World.create: pass a renderer or a device");return new o(e.device,e,null,void 0)}get gravity(){let{up:e,gravity:t}=this.solver.params;return[e[0]*t,e[1]*t,e[2]*t]}set gravity(e){let t=Math.hypot(e[0],e[1],e[2]),i=this.solver.params;i.gravity=-t,t>0&&(i.up=[-e[0]/t,-e[1]/t,-e[2]/t])}get dt(){return this.solver.params.dt}set dt(e){this.solver.params.dt=e}get iterations(){return this.solver.params.iterations}set iterations(e){this.solver.params.iterations=e}async enableSdfCollisions(e=[],t={},i={}){if(this.destroyed||this.sdfState!=="off")throw new Error("SDF collisions already enabled/preparing, or World destroyed");await this.installSdfCollisions(e,t,i)}async updateSdfCollisions(e=[],t={}){if(this.destroyed||this.sdfState!=="on"||!this.sdfBridge)throw new Error("SDF collisions must be enabled and not preparing");await this.installSdfCollisions(e,{...this.sdfBridge.params},{...this.sdfBroadphase,...t})}async installSdfCollisions(e,t,i){let r=this.sdfBridge,s={...i},n={...t};this.sdfState="preparing";try{if(s.maxPairs!==void 0&&(!Number.isSafeInteger(s.maxPairs)||s.maxPairs<1))throw new Error("Invalid SDF broadphase pair capacity");let a=new Map([...this.sdfBindings].filter(([k])=>k.alive)),l=new Set,c=new Map;for(let k of e){if(k.body.world!==this||!k.body.alive||l.has(k.body))throw new Error("Invalid or duplicate SDF body binding");l.add(k.body);let w=c.get(k.field);w||(w=Dn(k.field,n.meshVertexContacts),c.set(k.field,w)),a.set(k.body,{field:w,scale:k.scale,rotation:k.rotation?kr(k.rotation):void 0})}if(this.flush(),!this.solver.bodyCount)throw new Error("SDF collisions require at least one allocated body slot");let u=new Et({kind:"sphere",radius:.05}),f=[],h=[],p=Array.from({length:this.solver.bodyCount},(k,w)=>{let g=this.slots[w];if(f.push(!!g&&a.has(g)&&a.get(g)===this.sdfBindings.get(g)),!g)return h.push(w),{field:u};let L=a.get(g);if(!L){if(g.shape==="sphere")L={field:new Et({kind:"sphere",radius:g.size[0]/2})};else if(g.shape==="box")L={field:new Et({kind:"box",halfExtents:g.size.map(x=>x/2)})};else throw new Error("SDF mode requires an explicit field for each hull in its principal-axis frame");a.set(g,L)}return L}),{SdfCollisionBridge:m}=await import("./sdf-bridge-2LWHQGTQ.js");if(this.destroyed)throw new Error("World destroyed during SDF setup");let{sdfBroadphaseOptions:y}=await import("./sdf-broadphase-BIOMHDM3.js"),v=y(this.device,p,s).maxPairs,b=r?{...s,maxPairs:Math.max(v,r.capacity)}:s;if(this.destroyed)throw new Error("World destroyed during SDF setup");let S=await m.createAutomatic(this.solver,p,n,b);try{if(this.destroyed)throw new Error("World destroyed during SDF setup");r&&S.inheritHistory(r,f),h.length&&this.solver.setFilters(h,h.map(()=>0),h.map(()=>0)),this.solver.setCollisionBackend(S),this.sdfBridge=S,this.sdfBindings=a,this.sdfBroadphase=s,this.sdfDirty=!1,this.sdfError=null}catch(k){throw S.destroy(),k}}finally{this.sdfState=this.sdfBridge?"on":"off"}}async readSdfResults(){if(this.assertSdfReady(),!this.sdfBridge)throw new Error("SDF collisions are not enabled");return this.sdfBridge.readResults()}get sdfCollisionsEnabled(){return this.sdfBridge!==null&&!this.destroyed}get sdfCollisionsNeedUpdate(){return this.sdfDirty}get sdfCollisionCapacity(){return this.sdfBridge?.capacity??0}get sdfCollisionError(){return this.sdfError}async adaptSdfCollisions(e){let t=this.sdfBridge;if(this.destroyed||!t||this.sdfState!=="on"||this.sdfDirty)return!1;let i=e??await this.solver.readCounters();if(this.destroyed||this.sdfBridge!==t||this.sdfState!=="on"||this.sdfDirty||i.pairs<=t.capacity)return!1;let r=t.grown(i.pairs);try{this.solver.setCollisionBackend(r),this.sdfBridge=r,this.sdfError=null}catch(s){throw r.destroy(),s}return!0}disableSdfCollisions(){if(this.sdfState==="preparing")throw new Error("Await SDF setup before disabling it");this.sdfBridge&&this.solver.setCollisionBackend(null),this.sdfBridge=null,this.sdfState="off",this.sdfBindings.clear(),this.sdfDirty=!1,this.sdfError=null}assertMutableTopology(){if(this.sdfState==="preparing")throw new Error("Await SDF setup before adding or removing bodies")}assertSdfReady(){if(this.sdfState==="preparing"||this.sdfDirty)throw new Error("Await updateSdfCollisions before stepping or querying changed SDF bodies")}addBox(e){return this.add("box",e.size,e)}addSphere(e){let t=2*e.radius;return this.add("sphere",[t,t,t],e)}addHull(e){let t=e.shape??(e.points?gr(e.points):null);if(!t)throw new Error("addHull: no hull (pass a shape, or points that aren't flat or all in one place)");let i=e.rotation??[0,0,0,1],r=e.position??[0,0,0],s=Vn(i,t.center),n=[r[0]+s[0],r[1]+s[1],r[2]+s[2]],a=As(i,t.rotation);return this.add("hull",t.size,{...e,position:n,rotation:a},t)}get hullsEnabled(){return this.solver.hulls}add(e,t,i,r=null){this.assertMutableTopology();let s=this.free.length?this.free[this.free.length-1]:this.solver.bodyCount+this.appends.length;if(s>=this.maxBodies)return null;let n=new Bs(this,s,e,[t[0],t[1],t[2]],i,r);this.free.length&&this.free.pop();for(let a of this.rewrites)a.index===s&&this.rewrites.delete(a);return this.slots[s]=n,n.written=++this.writes,n.addedAt=this.steps+1,n.reportContacts&&this.rewatches.add(n),s>=this.solver.bodyCount?this.appends[s-this.solver.bodyCount]=n:this.rewrites.add(n),this.refilters.add(n),this.sdfBridge&&(this.sdfDirty=!0),this.liveVersion++,n}get bodies(){return this.slots.filter(e=>e!=null)}get version(){return this.liveVersion}write(e){e.alive&&(e.written=++this.writes,this.appends.includes(e)||this.rewrites.add(e))}removeBody(e){this.assertMutableTopology();for(let t of[...this.joints,...this.pendingJoints])(t.a===e||t.b===e)&&t.remove();this.impulses.delete(e),this.forces.delete(e),this.slots[e.index]=null,this.gone[e.index]=e,this.free.push(e.index),e.reportContacts&&this.rewatches.add(e),e.state={position:[xs+2*e.index,xs,xs],rotation:[0,0,0,1],velocity:[0,0,0],angularVelocity:[0,0,0]},e.written=++this.writes,this.rewrites.add(e),this.sdfBridge&&(this.sdfDirty=!0),this.liveVersion++}addJoint(e,t,i={}){this.checkPair(e,t,"addJoint");let{rest:r,yieldForce:s,breakBend:n,...a}=i;if(i.type==="ball"&&(r!==void 0||s!==void 0||n!==void 0))throw new Error("addJoint: a ball joint has no angle lock to hold a turn or to bend: 'rest', 'yieldForce' and 'breakBend' are for fixed joints");if(s!==void 0&&!(s>=0))throw new Error(`addJoint: yieldForce is a force of at least 0, not ${s}`);if(n!==void 0&&(gs(n,"addJoint"),n<1/0&&!(s!==void 0&&s<1/0)))throw new Error("addJoint: breakBend limits how far a plastic joint bends: it needs a yieldForce");let l=i.breakForce??1/0;if(!(l>=0))throw new Error(`addJoint: breakForce is a force of at least 0, not ${l}`);let c=r==null?void 0:r==="current"?Ar(Ha(e.rotation,t.rotation),"addJoint: rest 'current' (from the bodies' rotations)"):Ar(r,"addJoint: rest");s!==void 0&&s<1/0&&l<1/0&&(s>=l?this.warnOnce("never yields",`addJoint: yieldForce (${s}) is not below breakForce (${l}), so the joint breaks before it can yield and never bends: lower yieldForce, or raise breakForce`):!i.breakOnPull&&!(n!==void 0&&n<1/0)&&this.warnOnce("sudden jumps only",`addJoint: breakForce (${l}) is above yieldForce (${s}), and a joint that yields is cut back to its yield every iteration: it breaks only on a sudden jump of its torque, never under a sustained overload. Add breakBend (the bend, in radians, past which it breaks) or breakOnPull (breakForce then limits its pull too, in newtons) to have a load tear it`));let u=new Er(this,e,t,{...a,restRotation:c,yieldForce:s,breakBend:n});return this.pendingJoints.push(u),u}addSpring(e,t,i){this.checkPair(e,t,"addSpring");let r=i.anchorA??[0,0,0],s=i.anchorB??[0,0,0],n=(f,h)=>{let p=Vn(f.rotation,h),m=f.position;return[m[0]+p[0],m[1]+p[1],m[2]+p[2]]},[a,l]=[n(e,r),n(t,s)],c=i.rest??Math.hypot(a[0]-l[0],a[1]-l[1],a[2]-l[2]),u=new Er(this,e,t,{anchorA:r,anchorB:s,stiffness:i.stiffness,restLength:c,spring:!0});return this.pendingJoints.push(u),u}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),console.warn(`three-avbd: ${t}`))}checkPair(e,t,i){if(!e.alive||!t.alive)throw new Error(`${i}: both bodies must be in the world`);if(e.world!==this||t.world!==this)throw new Error(`${i}: bodies of another world`)}onBreak(e){return this.breakListeners.add(e),()=>this.breakListeners.delete(e)}onContact(e){return this.contactListeners.add(e),()=>this.contactListeners.delete(e)}get droppedContactEvents(){return this.droppedEvents}rewatch(e){e.alive&&this.rewatches.add(e)}removeJoint(e){if(e.slot<0){this.pendingJoints=this.pendingJoints.filter(t=>t!==e);return}this.joints.delete(e),this.solver.releaseJoints([e.slot])}get stepCount(){return this.steps}update(e){this.owed+=Math.max(0,e),this.stepsThisUpdate=Math.max(1,Math.min(this.maxSubsteps,Math.floor(this.owed/this.dt)));let t=0;for(;this.owed>=this.dt&&t<this.maxSubsteps;)this.step(),this.owed-=this.dt,t++;return this.stepsThisUpdate=1,this.owed=Math.min(this.owed,this.dt),t}step(e={}){this.assertSdfReady();let t=this.moves.size>0;if(this.flush(),this.push(),this.solver.step(t?{}:e),this.steps++,this.contactWatch&&(this.reporting.size||this.contactsLive)&&(this.contactWatch.run(this.sdfBridge?.contactEventStorage()??this.solver.contactStorage,this.solver.manifoldCapacity,this.steps,this.dt),this.contactsLive=this.reporting.size>0),this.steps%Va===0&&!this.adapting){this.adapting=!0;let i=this.sdfBridge,r=i?this.solver.readCounters().then(n=>this.destroyed||this.sdfBridge!==i?!1:(this.solver.adaptColors(n),this.sdfBroadphase.autoGrow!==!1&&!this.sdfError?this.adaptSdfCollisions(n):!1)):this.solver.readCounters().then(n=>{!this.destroyed&&!this.sdfBridge&&this.sdfState==="off"&&this.solver.adapt(n)});(i?r.catch(n=>{this.sdfBridge===i&&(this.sdfError=n instanceof Error?n:new Error(String(n)))}):r).finally(()=>{this.adapting=!1})}this.readbackEvery>0&&this.steps%this.readbackEvery===0&&!this.reading&&this.read(this.tracked??void 0)}pushesOf(e,t){let i=t?this.forces:this.impulses,r=i.get(e);return r||i.set(e,r=bs()),r}move(e,t,i){if(this.appends.includes(e)||this.rewrites.has(e)){e.state={...e.state,position:t,rotation:i},e.written=++this.writes;return}e.target={position:t,rotation:kr(i)},this.moves.add(e)}refilter(e){e.alive&&this.refilters.add(e)}clearForces(e){this.forces.delete(e)}push(){if(!this.impulses.size&&!this.forces.size)return;let e=new Map;for(let[i,r]of this.impulses)e.set(i.index,r);let t=this.dt;for(let[i,r]of this.forces){let s=e.get(i.index)??bs();for(let n=0;n<3;n++)s.lin[n]+=r.lin[n]*t,s.offLin[n]+=r.offLin[n]*t,s.moment[n]+=r.moment[n]*t;e.set(i.index,s)}this.pusher.apply(e),this.impulses.clear()}flush(){if(this.appends.length){if(this.solver.addBodies(this.appends.map(t=>this.rigid(t)))!==this.appends[0].index)throw new Error("three-avbd: body slots out of step with the solver");this.appends=[]}if(this.rewrites.size){let e=[...this.rewrites].sort((t,i)=>t.index-i.index);this.solver.rewriteBodies(e.map(t=>t.index),e.map(t=>this.rigid(t))),this.rewrites.clear()}if(this.slide(),this.rewatches.size){let e=[...this.rewatches];this.contactWatch??(this.contactWatch=new Sr(this.device,this.solver.bodyBuffer,this.maxBodies,this.contactOptions.pairs,this.contactOptions.events));let t=e.map(i=>i.alive&&i.reportContacts);this.contactWatch.setWatched(e.map(i=>i.index),t),e.forEach((i,r)=>t[r]?this.reporting.add(i):this.reporting.delete(i)),this.rewatches.clear()}if(this.refilters.size){let e=[...this.refilters].filter(t=>t.alive).sort((t,i)=>t.index-i.index);this.solver.setFilters(e.map(t=>t.index),e.map(t=>t.group),e.map(t=>t.collidesWith)),this.refilters.clear()}if(this.pendingJoints.length){let e=this.pendingJoints;this.pendingJoints=[];try{let t=e.filter(s=>s.type==="spring"),i=e.filter(s=>s.type!=="spring"),r=(s,n)=>s.forEach((a,l)=>{a.slot=n[l],a.placed=++this.placements,this.joints.add(a)});i.length&&r(i,this.solver.appendJoints(i.map(s=>({a:s.a.index,b:s.b.index,rA:s.anchorA,rB:s.anchorB,angular:s.type==="ball"?0:void 0,fracture:s.breakForce,linear:s.breakOnPull,rest:s.restRotation??void 0,yield:s.yieldForce<1/0?s.yieldForce:void 0,breakBend:s.breakBend<1/0?s.breakBend:void 0})))),t.length&&r(t,this.solver.appendSprings(t.map(s=>({a:s.a.index,b:s.b.index,rA:s.anchorA,rB:s.anchorB,stiffness:s.stiffness,rest:s.rest}))))}finally{for(let t of e)t.slot<0&&t.remove()}}}slide(){let e=this.solver.bodyBuffer,t=(i,r,s)=>{let n=i.index*te;this.device.queue.writeBuffer(e,(n+Je)*4,new Float32Array([r[0],r[1],r[2]])),this.device.queue.writeBuffer(e,(n+tt)*4,new Float32Array([s[0],s[1],s[2]]))};for(let[i,r]of this.sliding)r>1?this.sliding.set(i,r-1):(this.sliding.delete(i),i.alive&&!this.moves.has(i)&&(t(i,[0,0,0],[0,0,0]),i.state={...i.state,velocity:[0,0,0],angularVelocity:[0,0,0]}));for(let i of this.moves){if(!i.alive||!i.target)continue;let r=this.stepsThisUpdate*this.dt,[s,n]=[i.state.position,i.state.rotation],{position:a,rotation:l}=i.target,c=[(a[0]-s[0])/r,(a[1]-s[1])/r,(a[2]-s[2])/r],u=As(l,[-n[0],-n[1],-n[2],n[3]]);u[3]<0&&(u=[-u[0],-u[1],-u[2],-u[3]]);let f=[2*u[0]/r,2*u[1]/r,2*u[2]/r];t(i,c,f),i.state={position:a,rotation:l,velocity:c,angularVelocity:f},i.written=++this.writes,i.target=null,this.sliding.set(i,this.stepsThisUpdate)}this.moves.clear()}rigid(e){let t=!e.alive,i=e.fixed||t?0:e.density,{position:r,rotation:s,velocity:n,angularVelocity:a}=e.state,l=t?new ft(this.scratch,[.1,.1,.1],0,0,r):e.shape==="sphere"?us(this.scratch,e.size[0]/2,i,e.friction,r,n):e.hull?fs(this.scratch,e.hull,i,e.friction,r,s,n):new ft(this.scratch,e.size,i,e.friction,r,n);return!t&&!e.fixed&&e.massProperties&&(l.mass=e.massProperties.mass,l.moment.set(e.massProperties.moments)),l.positionAng.set(kr(s)),t||l.velocityAng.set(a),this.scratch.bodies.length=0,l}async raycast(e,t,i={}){return(await this.raycasts([{origin:e,direction:t,maxDistance:i.maxDistance}],i))[0]}async raycasts(e,t={}){this.assertSdfReady(),this.flush();let i=this.slots.slice(0,this.solver.bodyCount);return this.sdfBridge||(this.raycaster??(this.raycaster=new Wo(this.device))),(await(this.sdfBridge?this.sdfBridge.raycasts(e,(t.ignore??[]).map(s=>s.index),t.collidesWith??4294967295):this.raycaster.cast(this.solver.bodyBuffer,this.solver.hullStorage,this.solver.filterStorage,this.solver.bodyCount,e,(t.ignore??[]).map(s=>s.index),t.collidesWith??4294967295))).map(s=>s?{body:i[s.index]??null,distance:s.distance,point:s.point,normal:s.normal}:null)}read(e){if(this.reading)return this.reading;this.flush();let t=this.writes,i=this.jointsWanted||[...this.joints].some(s=>s.breakable||s.yieldForce<1/0);this.jointsWanted=!1;let r=this.placements;return this.reading=(async()=>{let[,s,n]=await Promise.all([this.readBodies(e,t),i?this.solver.readJoints():Promise.resolve(null),this.contactWatch?.read()??Promise.resolve(null)]);if(s){let a=[],l={linear:0,angular:0,broken:!1,rest:[0,0,0,1],bend:0};for(let c of this.joints)c.type==="spring"||c.placed>r||(Kr(s,c.slot,l),c.update(l),l.broken&&c.breakable&&a.push(c));if(a.length){for(let c of a)this.joints.delete(c),c.markBroken();this.solver.releaseJoints(a.map(c=>c.slot));for(let c of a)for(let u of this.breakListeners)u(c)}}if(n){this.droppedEvents+=n.dropped;let a=(l,c)=>{let u=this.slots[l];if(u&&u.addedAt<=c)return u;let f=this.gone[l];return f&&f.addedAt<=c?f:null};for(let l of n.events){let c=l.kind===Lr?l.step:l.step-1,[u,f]=[a(l.a,c),a(l.b,c)];if(!u||!f)continue;let h={type:l.kind===Lr?"begin":"end",a:u,b:f,point:l.point,normal:l.normal,impulse:l.impulse,step:l.step};for(let p of this.contactListeners)p(h)}}})().finally(()=>this.reading=null),this.reading}async readJoints(){for(;this.reading;)await this.reading;this.jointsWanted=!0,await this.read([])}track(e){this.tracked=e}async readBodies(e,t){if(!e){let l=await this.solver.readBodies();this.snapshot.set(l),this.readAt.fill(t,0,l.length/te);return}let i=[...new Set(e.filter(l=>l.alive&&l.index<this.solver.bodyCount).map(l=>l.index))].sort((l,c)=>l-c);if(!i.length)return;let r=te*4,s=this.device.createBuffer({size:i.length*r,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),n=this.device.createCommandEncoder({label:"read bodies"});for(let l=0;l<i.length;){let c=l+1;for(;c<i.length&&i[c]===i[c-1]+1;)c++;n.copyBufferToBuffer(this.solver.bodyBuffer,i[l]*r,s,l*r,(c-l)*r),l=c}this.device.queue.submit([n.finish()]),await s.mapAsync(GPUMapMode.READ);let a=new Float32Array(s.getMappedRange().slice(0));s.unmap(),s.destroy(),i.forEach((l,c)=>{this.snapshot.set(a.subarray(c*te,(c+1)*te),l*te),this.readAt[l]=t})}stateOf(e,t,i){if(this.readAt[e.index]>=e.written){let l=e.index*te+t;return Array.from(this.snapshot.subarray(l,l+i))}let{position:r,rotation:s,velocity:n,angularVelocity:a}=e.state;return[...t===He?r:t===qe?s:t===Je?n:a]}destroy(){this.destroyed=!0,this.pusher.destroy(),this.contactWatch?.destroy(),this.solver.destroy()}};var Fi=9.81,Tr=1/60,Hn=12,ci=4,_i=3e38,Ss=90,ja=30,Ia=[60,75,90];function Ls(o,e){let t=o[e.a],i=o[e.b];return{anchorA:gi(Yi(t.rot),Qi(e.at,t.pos)),anchorB:gi(Yi(i.rot),Qi(e.at,i.pos)),rest:mo(Yi(t.rot),i.rot)}}var Rr=class o{constructor(e,t,i,r,s){d(this,"world");d(this,"pieces");d(this,"welds");d(this,"bodies");d(this,"joints");d(this,"springs",[]);d(this,"loadLin");d(this,"loadAng");d(this,"strength");d(this,"yieldAt");d(this,"mass");d(this,"weldsOf");d(this,"pieceAt",new Map);d(this,"weldOf",new Map);d(this,"broken",0);d(this,"order",[]);d(this,"mending",[]);d(this,"settled",0);d(this,"waiting",null);d(this,"armed",!1);d(this,"tuning");d(this,"kept",null);d(this,"first",null);this.world=e,this.pieces=t.pieces,this.welds=t.welds,this.bodies=i,this.joints=r,this.tuning=s,this.loadLin=new Float32Array(t.welds.length),this.loadAng=new Float32Array(t.welds.length),this.strength=new Float32Array(t.welds.length),this.yieldAt=new Float32Array(t.welds.length),this.mass=new Float32Array(t.pieces.map(n=>n.size[0]*n.size[1]*n.size[2]*(n.density??Qt[n.mat].density)*s.density)),this.weldsOf=t.pieces.map(()=>[]),t.welds.forEach((n,a)=>{this.weldsOf[n.a].push(a),this.weldsOf[n.b].push(a)}),i.forEach((n,a)=>n&&this.pieceAt.set(n.index,a)),r.forEach((n,a)=>this.weldOf.set(n,a))}static build(e,t,i){e.gravity=[0,0,0];let r=t.pieces.map(a=>{let l=Qt[a.mat];return e.addBox({size:a.size,position:a.pos,rotation:a.rot,density:(a.density??(l.density||1))*i.density,friction:Math.min(1.5,l.friction*i.friction),fixed:a.fixed,group:a.mat==="ground"?1|ci:1})}),s=t.welds.map(a=>e.addJoint(r[a.a],r[a.b],Ls(t.pieces,a))),n=new o(e,t,r,s,i);for(let a of t.welds){let l=t.pieces[a.a],c=t.pieces[a.b];l.fixed||c.fixed||!l.manual&&!c.manual||vo(l,c)>.006&&n.springs.push(e.addSpring(r[a.a],r[a.b],{stiffness:1e-6,rest:0}))}return n}get progress(){return this.armed?1:Math.min(.99,this.settled/Ss)}get pendingSettlement(){return this.waiting}settle(e){if(this.armed)return!0;if(this.waiting)return!1;for(let t=0;t<e&&this.settled<Ss;t++)if(this.settled++,this.world.gravity=[0,0,-Fi*Math.min(1,this.settled/ja)],this.world.step(),Ia.includes(this.settled))return this.waiting=this.world.readJoints().then(()=>{this.joints.forEach((i,r)=>{if(!i)return;let s=i.force;this.loadLin[r]=Math.max(this.loadLin[r],s.linear),this.loadAng[r]=Math.max(this.loadAng[r],s.angular)}),this.waiting=this.settled>=Ss?this.arm().then(()=>void(this.armed=!0)):null}),!1;return!1}async arm(){let{strength:e,rules:t}=this.tuning,i=e,r=this.world.solver,s=await r.readJoints();this.welds.forEach((a,l)=>{let c=this.joints[l];if(!c)return;let u={...Ki[a.kind],...t?.[a.kind]},f=u.pull,h=f?Math.max(this.loadLin[l],this.loadAng[l]):this.loadAng[l],p=[a.a,a.b].filter(B=>!this.pieces[B].fixed),m=Fi*Math.min(...p.map(B=>this.mass[B])),y=Math.min(...p.map(B=>Fi*this.mass[B]*Math.max(.1,Math.hypot(...Qi(a.at,this.pieces[B].pos))))),v=this.pieces[a.a].size,b=this.pieces[a.b].size,S=(v[0]+b[0])**2+(v[1]+b[1])**2+(v[2]+b[2])**2,k=y/S,w=u.floor*i*(f?Math.max(m,k):k),g=Math.max(w,u.margin*e*h);this.strength[l]=g;let L=u.yieldMargin!==void 0&&u.bend!==void 0,x=L?Math.min(g*.9,Math.max((u.yieldFloor??0)*i*k,u.yieldMargin*this.loadAng[l])):_i;this.yieldAt[l]=L?x:1/0;let U=c.slot*j;s[U+Le+3]=f?-g:g,s[U+lt]=x,s[U+ct]=L?u.bend:_i,Object.assign(c,{breakForce:g,breakOnPull:f,yieldForce:L?x:1/0,breakBend:L?u.bend:1/0})});let n=r.jointBuffer;this.world.device.queue.writeBuffer(n,0,s.buffer,s.byteOffset,s.byteLength)}remove(){let e=this.world.solver,t=e.releaseJoints,i=[];e.releaseJoints=r=>i.push(...Array.from(r));try{for(let r of this.joints)r?.remove();for(let r of this.springs)r.remove()}finally{e.releaseJoints=t}i.length&&t.call(e,i);for(let r of this.bodies)r?.remove();this.bodies.fill(null),this.joints.fill(null)}weldOfJoint(e){return this.weldOf.get(e)??-1}markBroken(e){let t=this.weldOf.get(e)??-1;return t>=0&&this.joints[t]&&(this.joints[t]=null,this.broken++,this.order.push(t),this.wake(this.welds[t].a),this.wake(this.welds[t].b)),t}reweld(e){let t=this.welds[e],i=this.bodies[t.a],r=this.bodies[t.b];if(this.joints[e]||!i||!r)return!1;let s=Ls(this.pieces,t),n=gi(i.rotation,s.anchorA),a=gi(r.rotation,s.anchorB);if(Math.hypot(i.position[0]+n[0]-r.position[0]-a[0],i.position[1]+n[1]-r.position[1]-a[1],i.position[2]+n[2]-r.position[2]-a[2])>.25)return!1;let l={...Ki[t.kind],...this.tuning.rules?.[t.kind]},c=this.world.addJoint(i,r,Ls(this.pieces,t));return this.joints[e]=c,this.weldOf.set(c,e),this.broken=Math.max(0,this.broken-1),this.mending.push(e),!0}keep(e=null){let t=e?[...e]:null;return this.world.solver.readJoints().then(i=>{if(this.first||(this.first=new Float32Array(this.welds.length*j),this.joints.forEach((r,s)=>{r&&r.slot>=0&&(r.slot+1)*j<=i.length&&this.first.set(i.subarray(r.slot*j,(r.slot+1)*j),s*j)})),!this.kept||!t){this.kept=Float32Array.from(i);return}if(this.kept.length<i.length){let r=new Float32Array(i.length);r.set(this.kept),this.kept=r}for(let r of t){let s=this.joints[r];if(!s)continue;let n=s.slot*j;n+j<=i.length&&this.kept.set(i.subarray(n,n+j),n)}})}recall(e){if(!this.kept)return 0;let t=this.world.solver.jointBuffer,i=0;for(let r of e){let s=this.joints[r];if(!s)continue;let n=s.slot*j;n+j>this.kept.length||(this.world.device.queue.writeBuffer(t,n*4,this.kept,n,j),i++)}return i}remakeAll(){let e=0;return this.welds.forEach((t,i)=>{!this.joints[i]&&this.reweld(i)&&e++}),this.order.length=0,e}renew(){if(!this.first||!this.kept)return!1;let e=0;for(let i of this.joints)if(i){if(i.slot<0)return!1;e=Math.max(e,(i.slot+1)*j)}if(this.rearm(),this.kept.length<e){let i=new Float32Array(e);i.set(this.kept),this.kept=i}let t=this.world.solver.jointBuffer;return this.joints.forEach((i,r)=>{if(!i)return;let s=i.slot*j;this.kept.set(this.first.subarray(r*j,(r+1)*j),s),this.world.device.queue.writeBuffer(t,s*4,this.first,r*j,j)}),!0}remake(e){let t=this.joints[e];return t?(t.remove(),this.weldOf.delete(t),this.joints[e]=null,this.broken++,this.reweld(e)):!1}holdAbout(){if(!this.mending.length)return 0;let e=new Set;for(let n of this.mending)e.add(this.welds[n].a),e.add(this.welds[n].b);for(let n=0;n<2;n++)for(let a of[...e])for(let l of this.weldsOf[a])e.add(this.welds[l].a),e.add(this.welds[l].b);let t=new Set(this.mending),i=this.world.solver.jointBuffer,r=new Float32Array([_i]),s=0;for(let n of e)for(let a of this.weldsOf[n]){if(t.has(a))continue;t.add(a);let l=this.joints[a];if(!l||!(this.strength[a]>0))continue;let c=l.slot*j;for(let u of[c+Le+3,c+lt,c+ct])this.world.device.queue.writeBuffer(i,u*4,r);Object.assign(l,{breakForce:1/0,breakOnPull:!1,yieldForce:1/0,breakBend:1/0}),this.mending.push(a),s++}return s}rearm(e=1/0){let t=this.world.solver.jointBuffer,i=new Float32Array(1),r=(n,a)=>{i[0]=a,this.world.device.queue.writeBuffer(t,n*4,i)},s=0;for(let n of this.mending.splice(0,e)){let a=this.joints[n];if(!a||!(this.strength[n]>0))continue;let l=this.welds[n],c={...Ki[l.kind],...this.tuning.rules?.[l.kind]},u=!!c.pull,f=c.yieldMargin!==void 0&&c.bend!==void 0&&this.yieldAt[n]<1/0,h=this.strength[n],p=a.slot*j;r(p+Le+3,u?-h:h),r(p+lt,f?this.yieldAt[n]:_i),r(p+ct,f?c.bend:_i),Object.assign(a,{breakForce:h,breakOnPull:u,yieldForce:f?this.yieldAt[n]:1/0,breakBend:f?c.bend:1/0}),s++}return this.mending.length}cut(e){let t=this.joints[e];return t?(t.remove(),this.joints[e]=null,this.broken++,this.order.push(e),this.wake(this.welds[e].a),this.wake(this.welds[e].b),!0):!1}wake(e){let t=this.bodies[e];!t||this.pieces[e].fixed||t.applyImpulse([0,0,-this.mass[e]*.15])}holding(e){return this.weldsOf[e].filter(t=>this.joints[t])}release(e){let t=0;for(let i of this.weldsOf[e])this.cut(i)&&t++;return t}addLoose(e,t){let i=this.pieces.length;this.pieces.push({...e,id:i}),this.bodies.push(t),this.weldsOf.push([]);let r=new Float32Array(this.mass.length+1);return r.set(this.mass),r[i]=e.size[0]*e.size[1]*e.size[2]*(e.density??Qt[e.mat].density)*this.tuning.density,this.mass=r,this.pieceAt.set(t.index,i),i}position(e){let t=this.bodies[e];return t?t.position:this.pieces[e].pos}};var Di=40,st=4,Pr=1.1,Na=768,ks=(Di*2/st)**2+Na;function Cs(o,e,t,i){let r=i/2,s=o(e,t),n=(o(e+r,t)-o(e-r,t))/i,a=(o(e,t+r)-o(e,t-r))/i,l=Math.hypot(n,a,1),c=-n/l,u=a/l,f=1/l,h=Math.hypot(c,u,1+f),p=i*Math.min(l,1.4);return{position:[e-c*Pr/2,-t-u*Pr/2,s-f*Pr/2-.015],rotation:[-u/h,c/h,0,(1+f)/h],size:[p,p,Pr],error:Math.max(...[-r,0,r].flatMap(m=>[-r,0,r].map(y=>Math.abs(o(e+m,t+y)-s-n*m-a*y))))}}function jn(o,e,t,i){let r=Cs(o,e,t,i);if(r.error<.14||i<=1)return[r];let s=i/4;return[-s,s].flatMap(n=>[-s,s].flatMap(a=>jn(o,e+n,t+a,i/2)))}function In(o,e){let t=[],i=new Set,r=0,s=0;function n(u){return u.map(({position:f,rotation:h,size:p})=>{let m=o.addBox({position:f,rotation:h,size:p,fixed:!0,group:ci,collidesWith:1,friction:Qt.ground.friction});if(!m)throw new Error("The WebGPU floor ran out of body slots");return r++,m})}function a(u,f){for(let h of u.bodies)h.remove();r-=u.bodies.length,u.bodies=n(f)}for(let u=-Di+st/2;u<Di;u+=st)for(let f=-Di+st/2;f<Di;f+=st){let h=Cs(e.ground,u,f,st);t.push({x:u,z:f,initial:h,bodies:n([h])})}function l(){for(let u of i)a(u,[u.initial]);i.clear(),s=0}function c(){let u=e.scars??[];if(u.length===s)return!1;u.length<s&&l();let f=u.slice(s);s=u.length;for(let h of t){let{x:p,z:m}=h;if(!f.some(b=>{let S=Math.max(0,Math.abs(p-b.x)-st/2),k=Math.max(0,Math.abs(m-b.z)-st/2);return Math.hypot(S,k)<=b.r*2.4}))continue;let y=jn(e.ground,p,m,st),v=ks-r+h.bodies.length;a(h,y.length<=v?y:[Cs(e.ground,p,m,st)]),i.add(h)}return!0}return{sync:c,reset:l,count:()=>r}}var ui=[0,0,0],Nn=([o,e,t],i)=>i.set(o,t,-e),Es=({x:o,y:e,z:t})=>[o,-t,e],Wa=()=>new Promise(o=>setTimeout(o,0));function qa(o,e,t){if(o.pieces.length!==e.length||e.some((s,n)=>s.id!==n))throw new Error("The AVBD Builder and presentation pieces must share ordered IDs");let i=new go;i.pieces.push(...o.pieces),i.welds.push(...o.welds);let r=[];for(let s of e){let n=i.pieces[s.id];if(!s.floor||n.fixed)continue;let[a,l,c]=n.pos,u=c-n.size[2]/2,f=i.box("ground",[a,l,u-.2],[.4,.4,.4],{fixed:!0,role:"footing"}),h=i.welds.length;i.weld(s.id,f,[a,l,u],"footing"),r.push({anchor:f,weld:h,x:a,z:-l,ground:t.ground(a,-l)})}return{layout:i,foundations:r}}async function Ja(o){for(;!o.settle(6);)await(o.pendingSettlement??Wa());await o.keep()}async function Wn({builder:o,pieces:e,terrain:t,onFailure:i}){let r,s,n="initializing",a,l;function c(u){n==="failed"||n==="disposed"||(a=u instanceof Error?u:new Error(u?.message||String(u)),n="failed",l?.(),i?.(a))}try{let H=function(R){w.set(R.rot.x,R.rot.y,R.rot.z),k.setFromEuler(w);let{x:V,y:ie,z:D,w:W}=k;return[V,-D,ie,W]},_=function(R){return!R||n!=="ready"||e[R.id]!==R||f.pieces[R.id].fixed?null:v[R.id]},F=function(){z=!0,A=0},K=function(R){let V=_(R);return!V||g.has(R.id)?!1:(y.release(R.id),V.setFixed(!0),V.setCollisionGroups(0,0),V.reportContacts=!1,g.add(R.id),L[R.id]++,R.state="bound",F(),Y(R))},Y=function(R){let V=_(R);return!V||!g.has(R.id)?!1:(V.set({position:Es(R.pos),rotation:H(R),velocity:ui,angularVelocity:ui}),!0)},Z=function(R){let V=_(R);if(!V)return!1;g.delete(R.id),y.release(R.id),V.setFixed(!1),V.setCollisionGroups(...b[R.id]),V.reportContacts=!0;let ie=R.phase??0;V.set({position:Es(R.pos),rotation:H(R),velocity:ui,angularVelocity:[Math.sin(ie)*2.4,Math.cos(ie)*1.9,Math.sin(ie*.6)*2.1]});let D=y.mass[R.id];return V.applyImpulse(Es(R.vel).map(W=>W*D)),L[R.id]++,x[R.id]=0,R.state="loose",R.owner=null,P++,F(),!0},J=function(R,V,ie,D){Nn(V,R.pos),Nn(D,R.vel),k.set(ie[0],ie[2],-ie[1],ie[3]),w.setFromQuaternion(k),R.rot.set(w.x,w.y,w.z)},ee=function(R,V){let ie=!1;for(let D of e){let{id:W}=D;if(g.has(W)||L[W]!==R[W]||f.pieces[W].fixed)continue;let Q=v[W],le=Q.position,Se=Q.rotation,be=Q.velocity,he=Math.hypot(...Q.angularVelocity);if(![...le,...Se,...be,he].every(Number.isFinite))throw new Error(`WebGPU returned an invalid body pose for piece ${W}`);let pt=Math.hypot(...be);ie||(ie=pt>.13||he>.24),J(D,le,Se,be);let pi=D.pos.distanceToSquared(D.home),mt=f.pieces[W].rot,It=Se.reduce((We,Ve,ji)=>We+Ve*mt[ji],0),ot=Math.abs(It)<.994;D.state==="standing"&&(pi>.12**2||ot)&&(D.state="loose"),D.state!=="standing"&&(pt>.17||he>.28?x[W]=0:x[W]+=V,D.state=x[W]>.55?"settled":"loose")}ie||g.size||V===0?A=0:A+=V,A>2.5&&(z=!1)},$=function(R){if(n!=="ready"||!Number.isFinite(R)||R<=0)return!1;try{if(S.sync()){for(let D of h)t.ground(D.x,D.z)<D.ground-.12&&y.cut(D.weld);F()}if(!z||(O=Math.min(2*Tr,O+R),U))return!1;let V=s.update(O)*Tr;if(O=0,!V)return!1;let ie=L.slice();return U=s.read(v).then(()=>{n==="ready"&&(ee(ie,V),E++)}).catch(c).finally(()=>{U=null}),!0}catch(V){return c(V),!1}},X=function(){if(B)return B;if(n!=="ready")return Promise.resolve(!1);n="resetting",I++,O=0,g.clear(),x.fill(0);for(let R of e){let V=f.pieces[R.id];J(R,V.pos,V.rot,ui),R.state="standing",R.owner=null}return B=(async()=>{if(await U,n!=="resetting")return!1;S.reset();for(let[R,V]of v.entries()){let ie=f.pieces[R],D=s.pushesOf(V,!1);D.lin.fill(0),D.offLin.fill(0),D.moment.fill(0),V.setFixed(ie.fixed),V.reportContacts=!1,V.setCollisionGroups(...b[R]),V.set({position:ie.pos,rotation:ie.rot,velocity:ui,angularVelocity:ui})}if(y.remakeAll(),await s.read([]),n!=="resetting")return!1;if(!y.renew())throw new Error("The AVBD weld snapshot could not be restored");return await s.read(v),n!=="resetting"?!1:(G=0,T=null,P=0,z=!1,n="ready",!0)})().catch(R=>(c(R),!1)).finally(()=>{B=null}),B},me=function(){return M??(M=(async()=>{await(B??U);try{await r.queue.onSubmittedWorkDone()}catch{}try{s.destroy()}finally{r.destroy(),N=!0}})()),M},ht=function(){return n!=="failed"&&(n="disposed"),me()},Re=function(){let R=u.info;return{status:n,backend:"three-avbd WebGPU",adapter:{vendor:R?.vendor,architecture:R?.architecture,fallback:R?.isFallbackAdapter??null},bodies:v.length,foundations:h.length,terrainTiles:S.count(),welds:y.joints.filter(Boolean).length,broken:y.broken,held:g.size,steps:s.stepCount,reads:E,launches:P,floorContacts:G,lastFloorHeight:T,generation:I,sleeping:!z,resourcesReleased:N,failure:a?.message}},u=await globalThis.navigator?.gpu?.requestAdapter({powerPreference:"high-performance"});if(!u)return c(new Error("WebGPU did not provide a compute adapter")),null;r=await u.requestDevice({requiredLimits:{maxStorageBufferBindingSize:Math.min(2**30,u.limits.maxStorageBufferBindingSize),maxBufferSize:Math.min(2**30,u.limits.maxBufferSize),maxStorageBuffersPerShaderStage:Math.min(10,u.limits.maxStorageBuffersPerShaderStage)}}),r.addEventListener("uncapturederror",({error:R})=>c(R)),r.lost.then(({reason:R,message:V})=>{c(new Error(`WebGPU device lost (${R})${V?`: ${V}`:""}`))});let{layout:f,foundations:h}=qa(o,e,t),p=Math.ceil((f.pieces.length+ks)/256)*256;s=await Oi.create({device:r,maxBodies:p,gravity:[0,0,-Fi],iterations:Hn,dt:Tr}),s.maxSubsteps=2;let m=s.solver;m.allocateContacts(Math.max(m.contactCapacity,p*40),Math.max(m.pairCapacity,p*12),Math.max(m.manifoldCapacity,p*8));let y=Rr.build(s,f,{strength:.6,density:1,friction:1}),v=y.bodies.slice(0,e.length),b=v.map(({group:R,collidesWith:V})=>[R,V]);for(let{anchor:R}of h)y.bodies[R].setCollisionGroups(0,0);let S=In(s,t),k=new $s,w=new Ys,g=new Set,L=new Uint32Array(e.length),x=new Float32Array(e.length),U,B,M,N=!1,z=!1,O=0,A=0,E=0,P=0,G=0,T=null,I=0;s.onBreak(R=>y.markBroken(R)),s.onContact(R=>{n!=="ready"||R.type!=="begin"||!(R.a.group&ci)&&!(R.b.group&ci)||(G++,T=R.point[2])});async function Ee(){return await(M??B??U),n==="ready"}r.pushErrorScope("validation");try{await Ja(y),await s.read(v)}finally{let R=await r.popErrorScope();if(R)throw new Error(R.message)}if(n==="failed")throw a;return n="ready",ee(L,0),E++,l=()=>{me().catch(console.error)},{step:$,capture:K,bind:Y,launch:Z,reset:X,flush:Ee,dispose:ht,stats:Re}}catch(u){return c(u),s?.destroy(),r?.destroy(),null}}var Ui=new re;function Ie(o,e,t,i,r,s){let n=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ui.copy(e),Ui[i]=0,Ui.normalize();let c=.5*n/(n+a),u=1-Ui.angleTo(o)/l;return Math.sign(Ui[t])===1?u*c:a/(n+a)+c+c*(1-u)}var zr=class o extends so{constructor(e=1,t=1,i=1,r=2,s=.1){let n=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,n,n,n),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},n===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new re,c=new re,u=new re(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,m=f.length/6,y=new re,v=.5/n;for(let b=0,S=0;b<f.length;b+=3,S+=2)switch(l.fromArray(f,b),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),f[b+0]=u.x*Math.sign(l.x)+c.x*s,f[b+1]=u.y*Math.sign(l.y)+c.y*s,f[b+2]=u.z*Math.sign(l.z)+c.z*s,h[b+0]=c.x,h[b+1]=c.y,h[b+2]=c.z,Math.floor(b/m)){case 0:y.set(1,0,0),p[S+0]=Ie(y,c,"z","y",s,i),p[S+1]=1-Ie(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),p[S+0]=1-Ie(y,c,"z","y",s,i),p[S+1]=1-Ie(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),p[S+0]=1-Ie(y,c,"x","z",s,e),p[S+1]=Ie(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),p[S+0]=1-Ie(y,c,"x","z",s,e),p[S+1]=1-Ie(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),p[S+0]=1-Ie(y,c,"x","y",s,e),p[S+1]=1-Ie(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),p[S+0]=Ie(y,c,"x","y",s,e),p[S+1]=1-Ie(y,c,"y","x",s,t);break}}static fromJSON(e){return new o(e.width,e.height,e.depth,e.segments,e.radius)}};var qn=`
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
`;var Ts=new re(-.5,.56,-.66).normalize(),Mr={x0:-128,z0:-128,size:256},Ne=(o,e=1)=>new ce(o).multiplyScalar(e);function Gr(){let o={uNow:{value:0},uSun:{value:Ts.clone()},uSunCol:{value:Ne("#fff0d2",1.22)},uSkyCol:{value:Ne("#7c92ff",.72)},uHaze:{value:Ne("#8fbdf6")},uHazeSun:{value:Ne("#e9e2d2")},uAirK:{value:.0044},uWind:{value:new oe(.86,.5,.55,0)},uPush:{value:[new oe(0,0,1,0),new oe(0,0,1,0),new oe(0,0,1,0),new oe(0,0,1,0)]},uRide:{value:Array.from({length:16},()=>new Qs)},tHeight:{value:null},tKind:{value:null},tState:{value:null},tTrees:{value:null},tRunes:{value:null},uLamp:{value:[0,1,2,3].map(()=>new oe(0,-999,0,1))},uLampCol:{value:[0,1,2,3].map(()=>new re)},uGust:{value:new oe(0,0,1,0)},uGustDir:{value:new St(1,0)},uGustTail:{value:0},uLampOn:{value:0},uShock:{value:new oe(0,0,0,0)},uHole:{value:new oe(0,0,0,0)},uTwist:{value:new oe(0,0,1,0)},uCut:{value:new oe(0,1,0,-1e4)},uCutGlow:{value:new oe(0,.07,0,0)},uCutO:{value:new oe},uCutA:{value:new oe(1,0,0,0)},uCutB:{value:new oe(0,0,1,0)},uSeal:{value:new oe(0,0,1,0)},uSealCol:{value:new re(1,1,1)},uSealSides:{value:3},uRing:{value:[0,1,2,3,4,5].map(()=>new oe(0,0,1,0))},uRingCol:{value:[0,1,2,3,4,5].map(()=>new re(1,1,1))},uRingSides:{value:[3,3,3,3,3,3]},uMap:{value:new oe(Mr.x0,Mr.z0,1/Mr.size,Mr.size)},uG1:{value:Ne("#56b23a")},uG2:{value:Ne("#8cc63a")},uG3:{value:Ne("#cfd058")},uG4:{value:Ne("#2a8c46")},uEarth:{value:Ne("#d4a468")},uSand:{value:Ne("#d9c896")},uAsh:{value:Ne("#2a2622")},uFrost:{value:Ne("#dff2ff")}},e=512,t=new Float32Array(e*3*4);for(let r=0;r<e;r++)t[(2*e+r)*4+3]=1;let i=new Jt(t,e,3,Wi,Ws);return i.magFilter=i.minFilter=Is,i.needsUpdate=!0,o.tParts={value:i},{uniforms:o,parts:{data:t,tex:i,W:e},share(r){for(let s of Object.keys(o))r.uniforms[s]=o[s]}}}var dt=`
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
`,Rs=`
uniform sampler2D tKind; uniform sampler2D tState;
uniform vec3 uG1; uniform vec3 uG2; uniform vec3 uG3; uniform vec3 uG4; uniform vec3 uEarth; uniform vec3 uSand; uniform vec3 uAsh; uniform vec3 uFrost;
vec2 mapUv(vec2 xz) { return (xz - uMap.xy) * uMap.z; }
// what has been done to the ground at a place (its edges are ragged: it is read a little to one side, differently everywhere)
vec4 stateAt(vec2 xz) { return texture2D(tState, mapUv(xz + vec2(sin(xz.y * 1.31 + sin(xz.x * 0.53) * 2.0), sin(xz.x * 1.17 + sin(xz.y * 0.61) * 2.0)) * 0.55 + vec2(sin(xz.y * 4.3), sin(xz.x * 3.9)) * 0.16)); }
// A seal: the circle a spell draws on the ground where it works. Rings, a three-cornered figure turning inside
// them, and runes round the rim, in light.
uniform vec4 uSeal; uniform vec3 uSealCol; uniform float uSealSides; uniform vec4 uRing[6]; uniform vec3 uRingCol[6]; uniform float uRingSides[6]; uniform sampler2D tRunes;
`+qn+`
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
`;function fi(o,{side:e=Ds,vertexPars:t="",vertex:i="",fragmentPars:r="",fragment:s="",key:n,vertexColors:a=!1,alphaToCoverage:l=!1}){let c=new ao({side:e,vertexColors:!1,alphaToCoverage:l});return c.onBeforeCompile=u=>{o.share(u),u.vertexShader=dt+Rs+t+`
`+u.vertexShader.replace("#include <begin_vertex>",i),u.fragmentShader=dt+Rs+r+`
`+u.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = directionalLights[0].direction;`).replace("#include <opaque_fragment>",s)},c.customProgramCacheKey=()=>n,c}var Jn=`
vec3 fireCol(float hot) {
  vec3 c = mix(vec3(0.6, 0.03, 0.0), vec3(1.0, 0.24, 0.02), smoothstep(0.0, 0.32, hot));
  c = mix(c, vec3(1.0, 0.6, 0.1), smoothstep(0.28, 0.62, hot));
  c = mix(c, vec3(1.0, 0.92, 0.6), smoothstep(0.62, 0.98, hot));
  // (its heart is brighter than a screen can show: the page lets that glow)
  return c * (1.0 + 1.6 * hot * hot);
}
`;var $a=dt+`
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
  }`,Ka=dt+Jn+`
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
  }`,Qa=dt+`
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
  }`,Vi=class{constructor(e,t){this.cap=e,this.n=0,this.now=0,this.grave=[];let i=s=>new Float32Array(e*s);Object.assign(this,{p:i(3),v:i(3),life:i(1),max:i(1),size:i(2),col:i(4),kind:i(1),seed:i(1),rot:i(2),drag:i(1),grav:i(1),wind:i(1)});let r=new Kt;r.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),r.setIndex([0,1,2,0,2,3]),this.iA=new nt(i(4),4),this.iB=new nt(i(4),4),this.iC=new nt(i(4),4),this.iD=new nt(i(3),3);for(let s of[this.iA,this.iB,this.iC,this.iD])s.setUsage(qs);r.setAttribute("iA",this.iA),r.setAttribute("iB",this.iB),r.setAttribute("iC",this.iC),r.setAttribute("iD",this.iD),r.instanceCount=0,this.geometry=r,this.mesh=new et(r,new $t({vertexShader:$a,fragmentShader:t?Ka:Qa,transparent:!0,depthWrite:!1,side:Nt,blending:Vs,blendSrc:_r,blendDst:js,blendSrcAlpha:Hs,blendDstAlpha:_r})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t?8:7}add(e){if(this.n>=this.cap)return;let t=this.n++;this.p.set([e.x,e.y,e.z],t*3),this.v.set([e.vx??0,e.vy??0,e.vz??0],t*3),this.life[t]=0,this.max[t]=e.life??1;let i=e.size??.3;this.size.set(Array.isArray(i)?i:[i,i],t*2);let r=e.colour??[1,1,1];this.col.set([r[0],r[1],r[2],e.alpha??1],t*4),this.kind[t]=e.kind??0,this.seed[t]=Math.random(),this.rot.set([e.rot??(Math.random()-.5)*.6,e.spin??0],t*2),this.drag[t]=e.drag??0,this.grav[t]=e.grav??0,this.wind[t]=e.wind??0}update(e,t,i,r){let{p:s,v:n,life:a,max:l,size:c,col:u,kind:f,seed:h,rot:p,drag:m,grav:y,wind:v}=this,b=this.iA.array,S=this.iB.array,k=this.iC.array,w=this.iD.array;if(this.now+=e,e<0)for(;this.grave.length&&this.grave[this.grave.length-1].t>this.now&&this.n<this.cap;){let g=this.grave.pop(),L=this.n++;s.set(g.p,L*3),n.set(g.v,L*3),c.set(g.size,L*2),u.set(g.col,L*4),p.set(g.rot,L*2),l[L]=g.max,a[L]=g.max-.001-e,f[L]=g.kind,h[L]=g.seed,m[L]=g.drag,y[L]=g.grav,v[L]=g.wind}for(let g=0;g<this.n;){if(a[g]+=e,a[g]>=l[g]||a[g]<0){if(e>0&&a[g]>=l[g]){this.grave.length>14e3&&this.grave.splice(0,4e3);let M=g*3;this.grave.push({t:this.now,p:[s[M],s[M+1],s[M+2]],v:[n[M],n[M+1],n[M+2]],size:[c[g*2],c[g*2+1]],col:[u[g*4],u[g*4+1],u[g*4+2],u[g*4+3]],rot:[p[g*2],p[g*2+1]],max:l[g],kind:f[g],seed:h[g],drag:m[g],grav:y[g],wind:v[g]})}let B=--this.n;g!==B&&(s.copyWithin(g*3,B*3,B*3+3),n.copyWithin(g*3,B*3,B*3+3),c.copyWithin(g*2,B*2,B*2+2),u.copyWithin(g*4,B*4,B*4+4),p.copyWithin(g*2,B*2,B*2+2),a[g]=a[B],l[g]=l[B],f[g]=f[B],h[g]=h[B],m[g]=m[B],y[g]=y[B],v[g]=v[B]);continue}let L=e<0?1:Math.exp(-m[g]*e),x=g*3;if(r&&r.vortex){let B=(s[x+1]-r.y)/r.H;if(B>-.05&&B<1){let M=Math.max(0,B),N=M**1.6,z=s[x]-r.x-r.lx*N,O=s[x+2]-r.z-r.lz*N,A=Math.hypot(z,O)||.001;if(A<r.range){let E=r.r0+(r.r1-r.r0)*M**1.8,P=1-A/r.range,G=Math.min(1,r.grip*e*(.25+P)),T=Math.max(-8,Math.min(8,(E*1.05-A)*1.6)),I=r.spin*(.45+.55*P);n[x]+=(-O/A*I+z/A*T-n[x])*G,n[x+1]+=(r.lift*(.35+P)-n[x+1])*G,n[x+2]+=(z/A*I+O/A*T-n[x+2])*G}}}else if(r){let B=r.x-s[x],M=r.y-s[x+1],N=r.z-s[x+2],z=Math.hypot(B,M,N);if(z<r.kill)a[g]=l[g];else if(z<r.range){let O=r.pull*e/(1+z*.12)/z,A=Math.exp(-.9*e);n[x]=n[x]*A+(B+N*r.swirl)*O,n[x+1]=n[x+1]*A+M*O,n[x+2]=n[x+2]*A+(N-B*r.swirl)*O}}n[x]=n[x]*L+t*v[g]*e,n[x+1]=n[x+1]*L+y[g]*e,n[x+2]=n[x+2]*L+i*v[g]*e,s[x]+=n[x]*e,s[x+1]+=n[x+1]*e,s[x+2]+=n[x+2]*e,p[g*2]+=p[g*2+1]*e;let U=a[g]/l[g];b[g*4]=s[x],b[g*4+1]=s[x+1],b[g*4+2]=s[x+2],b[g*4+3]=c[g*2]+(c[g*2+1]-c[g*2])*U,S[g*4]=U,S[g*4+1]=h[g],S[g*4+2]=f[g],S[g*4+3]=p[g*2],k[g*4]=u[g*4],k[g*4+1]=u[g*4+1],k[g*4+2]=u[g*4+2],k[g*4+3]=u[g*4+3],w[x]=n[x],w[x+1]=n[x+1],w[x+2]=n[x+2],g++}this.geometry.instanceCount=this.n;for(let g of[this.iA,this.iB,this.iC,this.iD])g.clearUpdateRanges?.(),g.addUpdateRange?.(0,this.n*g.itemSize),g.needsUpdate=!0}};function $n(o){let e=o.uniforms,t=new Vi(9e3,!0),i=new Vi(5e3,!1),r=new Ji,s=new Vi(7e3,!1);for(let a of[t,i,s])o.share(a.mesh.material),a.mesh.material.uniforms=Object.fromEntries(Object.keys(e).map(l=>[l,e[l]]));return r.add(i.mesh,s.mesh,t.mesh),{group:r,rnd:(a=1)=>(Math.random()-.5)*2*a,attract:null,get count(){return t.n+i.n+s.n},spawn(a){(a.quick?s:a.kind===2||a.kind===4?i:t).add(a)},update(a,l=a){let c=e.uWind.value;t.update(a,c.x*c.z*6,c.y*c.z*6,this.attract),i.update(a,c.x*c.z*6,c.y*c.z*6,this.attract),s.update(l,c.x*c.z*6,c.y*c.z*6,this.attract)}}}var Ps=qi.clamp,di=2*Math.PI;function Ya(o,e){let t=o.geometry,i=t.getAttribute("position"),r=new Float32Array(i.count);for(let n=0;n<i.count;n++)r[n]=i.getY(n);t.setAttribute("aQuarryHeight",new to(r,1)),t.setAttribute("aQuarryTint",t.getAttribute("color"));let s=fi(e,{key:"arena-quarry-air-v221",vertexPars:`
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
      vec3 normalQ = normalize(vQuarryNormal);
      float sunQ = smoothstep(-0.12, 0.65, dot(normalQ, uSun));
      float shadowShade = clamp(reflectedLight.directDiffuse.g, 0.0, 1.0);
      float hollow = smoothstep(0.18, 2.28, depth);
      float openSky = 1.0 - hollow * 0.68;
      float detail = 0.80 + brush * 0.27 + drift * 0.16;
      vec3 color = lit(base * detail, sunQ * (0.11 + shadowShade * 0.91) * (1.0 - hollow * 0.6), openSky);
      color += base * lamps(world) * 0.90;
      gl_FragColor = vec4(air(color, world), 1.0);
    `});s.name="Original quarry terrain \u2013 Small Magic air and terrain shading",s.fog=!1,o.material.dispose(),o.material=s}function Xa(o){let t=new Uint8Array(36864),i=mi(3892);for(let s=0;s<96;s++)for(let n=0;n<96;n++){let a=n/96*di,l=s/96*di,c=Math.abs(Math.sin(l+.33*Math.sin(a*2)+.15*Math.cos(a*4+l))),u=Math.round(216+i()*34-36*Math.exp(-18*c));t.set([u,u,u,255],4*(s*96+n))}let r=new Jt(t,96,96);r.generateMipmaps=!0,r.minFilter=Ii,r.magFilter=Wt,r.needsUpdate=!0,o.geometry.dispose(),o.geometry=new zr(1,1,1,1,.065),o.material.map=r,o.material.bumpMap=r,o.material.bumpScale=.055,o.material.needsUpdate=!0}function Kn(o,e,t,i,r,s=Gr()){r&&Xa(r);let n=$n(s),a=s.uniforms,l=new ce("#fff0d4").multiplyScalar(1.21),c=new ce("#a1c4e4").multiplyScalar(.92),u=new ce("#9bc5ce"),f=new ce("#67839f"),h=o.children.find(T=>T.isDirectionalLight);h&&a.uSun.value.copy(h.position).sub(h.target.position).normalize(),a.uSunCol.value.copy(l),a.uSkyCol.value.copy(c),a.uHaze.value.copy(u),a.uHazeSun.value.set("#ead2b0"),a.uG1.value.set("#719758"),a.uG2.value.set("#9ca358"),a.uG3.value.set("#b7a36e"),a.uG4.value.set("#4d7753"),a.uEarth.value.set("#9c744f"),a.uSand.value.set("#cfb78d"),o.fog=new Xs(u,.008);let p=yo(o,s,dt);i?.land?.geometry.hasAttribute("color")&&h&&Ya(i.land,s),n.group.name="Small Magic v2.2.1 \u2013 GPU-batched spell particles",n.group.visible=!1,o.add(n.group);let m=mi(91763),y=[[.43,.33,.24],[.6,.47,.34],[.5,.42,.33]],v=new ce,b=new ce("#8381aa"),S=[1,.72,.39],k=a.uLamp.value[0],w=a.uLampCol.value[0],g=(T,I)=>i?.ground(T,I)??0,L=T=>(m()*2-1)*T,x=0,U=i?.scars?.length??0,B=0,M=0,N=0,z=null;function O(T,I=1,H=4){if(!T)return;let{x:_,z:F}=T,K=T.y??g(_,F);if(z&&x-z.time<.18&&Math.hypot(z.x-_,z.z-F)<1.3)return;z={x:_,y:K,z:F,time:x};let Y=Ps(I,.35,1.8);N=Math.min(1,.7+Y*.38);for(let Z=0;Z<Math.round(36+Y*31);Z++){let J=di*m(),ee=Math.cos(J),$=Math.sin(J),X=Z%3===0,Ee=H*(.15+m()*.57),me=_+ee*Ee,ht=F+$*Ee,Re=(X?2:6)+m()*4*Y;n.spawn({kind:2,x:me,y:Math.max(g(me,ht),K-H*.4)+.2+m()*.37,z:ht,vx:ee*Re,vy:(X?4.2:.55)+m()*2.4*Y,vz:$*Re,life:1.12+m()*1.22,size:[.53+m()*.4,2+m()*1.15],alpha:X?.76:.63,colour:y[Z%y.length],wind:.8,drag:1.25,grav:-.8,spin:L(.72)})}for(let Z=0;Z<Math.round(21*Y);Z++){let J=m()*di,ee=H+m()*H*1.6;n.spawn({kind:Z%4===0?5:1,x:_+L(1),y:K+.5+m()*.8,z:F+L(1),vx:Math.cos(J)*ee,vy:2+m()*6,vz:Math.sin(J)*ee,life:.38+m()*.49,size:[.058+m()*.049,.016],colour:S,grav:-9,drag:.8,alpha:.87})}}function A(T,{color:I="#b9eaff",power:H=1}={}){if(!T)return;let{x:_,z:F}=T,K=T.y??g(_,F),Y=Ps(H,.25,2);v.set(I).lerp(b,.14);let Z=v.toArray();for(let J=0;J<Math.round(14*Y);J++){let ee=m()*di,$=1+m()*5;n.spawn({kind:J%4===0?3:1,x:_+L(.6),y:K+.45+m()*.9,z:F+L(.6),vx:Math.cos(ee)*$,vy:L(3),vz:Math.sin(ee)*$,life:.28+m()*.5,size:[.11+m()*.11,.026],colour:Z,drag:1.45,grav:-1.75,alpha:.9})}}function E(T,I,H,_,F){let K=m()*di,Y=(F+.5)*(H==="fall"?.3:.78+m()*.79),Z=Math.cos(K),J=Math.sin(K),ee=T.x+Z*Y,$=T.z+J*Y,Ee=H==="fall"?I.y+m():g(ee,$)+m()*(1+_*2.4),me=m()<.19?2:m()<.48?5:3;n.spawn({kind:me,x:ee,y:Ee,z:$,vx:-Z*.7-J*(.5+_*2),vy:1.2+m()*(3.6+_),vz:-J*.7+Z*(.5+_*2),life:(me===2?1:.52)+m()*.44,size:me===2?[.27,1.19]:[.088+m()*.077,.029],colour:me===2?y[1]:[.66,.46,.95],alpha:me===2?.39:.94,drag:.65,wind:.23,spin:L(1.4)})}function P(T,{time:I,charge:H=0,scarCount:_=i?.scars?.length??0,target:F,center:K,phase:Y="gather",radius:Z=2.5}={}){x+=T,a.uNow.value=I??x;let J=Ps(H,0,1);B+=(J-B)*(1-Math.exp(-T*5.5)),N=Math.max(0,N-T*2.3),a.uSunCol.value.copy(l).multiplyScalar(1-B*.47),a.uSkyCol.value.copy(c).multiplyScalar(1-B*.35),a.uHaze.value.copy(u).lerp(f,B*.68),a.uAirK.value=.0052+B*.00135,o.fog.color.copy(a.uHaze.value),o.fog.density=.008+B*.002,p(B);let ee=i?.scars;for(let $=U;ee&&$<_;$++){let X=ee[$];X&&O({x:X.x,y:g(X.x,X.z)+X.depth,z:X.z},X.r/4.8,X.r)}if(U=_,n.attract=null,F&&J>.02){let $=K??{x:F.x,y:F.y+2.8+J*8.4,z:F.z};for(Y!=="fall"&&(n.attract={x:$.x,y:$.y,z:$.z,kill:.5,range:12.5,pull:4+7*J,swirl:.75}),M+=T*(26+J*80);M>=1;M--)E(F,$,Y,J,Z);k.set($.x,$.y,$.z,7+Z*2.5),w.set(.55,.32,1.2).multiplyScalar(B*2.25)}else if(N>0&&z){let{x:$,y:X,z:Ee}=z;k.set($,X+1.5,Ee,15),w.set(1.8,.87,.38).multiplyScalar(N)}else w.setScalar(0),M=0;a.uLampOn.value=+(w.lengthSq()>1e-4),n.count>0&&n.update(T),n.group.visible=n.count>0}function G(){x=B=M=N=0,U=i?.scars?.length??0,z=null,n.attract=null,n.count>0&&n.update(10),n.group.visible=!1,P(0,{time:0,scarCount:U})}return{update:P,reset:G,impact:O,burst:A,get particleCount(){return n.count}}}var zs=`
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
`,Ms=`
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
`;function Qn(o,e){let t=mi(e),i=new Float32Array(o*4);for(let r=0;r<o*4;r++)i[r]=t();return i}function Gs(o,{count:e,tile:t,segs:i,fade:r,size:s,seed:n}){let a=[],l=[];for(let p=0;p<i;p++)a.push(-1,p/i,0,1,p/i,0);a.push(0,1,0);for(let p=0;p<i-1;p++){let m=p*2;l.push(m,m+1,m+2,m+1,m+3,m+2)}{let p=(i-1)*2;l.push(p,p+1,p+2)}let c=new Kt;c.setAttribute("position",new qt(a,3)),c.setIndex(l),c.setAttribute("seed",new nt(Qn(e,n),4)),c.instanceCount=e;let u={uTile:{value:new St(t,0)},uFade:{value:new oe(...r)},uSize:{value:new re(...s)}},f=fi(o,{side:Nt,key:"grass",vertexPars:"attribute vec4 seed; uniform vec2 uTile; uniform vec4 uFade; uniform vec3 uSize; varying float vT; varying vec3 vTip; varying vec3 vRoot; varying vec3 vWorld; varying float vGust; varying vec3 vGlow; varying vec3 vSeal;",vertex:zs+Ms+`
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
  gl_FragColor = vec4(air(gC, vWorld), 1.0);`});f.onBeforeCompile=(p=>m=>{p(m),Object.assign(m.uniforms,u)})(f.onBeforeCompile);let h=new et(c,f);return h.frustumCulled=!1,h.receiveShadow=!0,h}var Za=`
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
`;function Yn(o,{count:e,tile:t,fade:i,seed:r}){let s=Qn(e,r),n={uTile:{value:new St(t,0)},uFade:{value:new oe(...i)}},a=`
  // which flower grows here, and whether one does: kinds keep to their own drifts
  float fZone = aNoise(gW * 0.045 + 70.0), fPick = fract(seed.z * 7.13 + seed.w * 3.7);
  float fKind = fZone < 0.34 ? (fPick < 0.7 ? 0.0 : 3.0) : fZone < 0.52 ? (fPick < 0.75 ? 1.0 : 2.0) : fZone < 0.7 ? (fPick < 0.65 ? 2.0 : 4.0) : (fPick < 0.6 ? 3.0 : 1.0);
  float fThere = step(seed.w, min(1.0, gKind.b * 1.15 + gState.a * 1.6)) * gKind.a * gKeep * (1.0 - smoothstep(0.1, 0.5, gState.r + gState.b)) * (1.0 - 0.7 * gState.g);
  float fTall = (fKind < 0.5 ? 0.46 : fKind < 1.5 ? 0.42 : fKind < 2.5 ? 0.34 : fKind < 3.5 ? 0.3 : 0.38) * (0.75 + 0.5 * seed.z) * fThere;
  vec3 fTop = vec3(gW.x, gY, gW.y); fTop.xz += gLean * 0.42 * fTall; fTop.y += fTall * (1.0 - 0.12 * gLL * gLL);
`,l="attribute vec4 seed; uniform vec2 uTile; uniform vec4 uFade;",c=new Kt;c.setAttribute("position",new qt([-1,0,0,1,0,0,-1,.5,0,1,.5,0,0,1,0],3)),c.setIndex([0,1,2,1,3,2,2,3,4]),c.setAttribute("seed",new nt(s,4)),c.instanceCount=e;let u=fi(o,{side:Nt,key:"stem",vertexPars:l+"varying vec3 vWorld; varying float vT;",vertex:zs+Ms+a+`
  vec2 fToEye = normalize(cameraPosition.xz - gW + 1e-4), fSq = vec2(-fToEye.y, fToEye.x);
  float fT = position.y;
  vec3 transformed = vec3(gW.x, gY - 0.02, gW.y);
  transformed.xz += gLean * 0.42 * fTall * fT * fT + fSq * position.x * 0.007 * step(0.001, fTall);
  transformed.y += fTall * (1.0 - 0.12 * gLL * gLL) * fT;
  transformed = (gRideM * vec4(transformed, 1.0)).xyz;
  vWorld = transformed; vT = fT;`,fragmentPars:"varying vec3 vWorld; varying float vT;",fragment:"gl_FragColor = vec4(air(lit(uG4 * (0.55 + 0.5 * vT), outgoingLight.g * (0.5 + 0.5 * vT), 0.4 + 0.6 * vT), vWorld), 1.0);"}),f=new Kt;f.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("seed",new nt(s,4)),f.instanceCount=e;let h=fi(o,{side:Nt,key:"head",alphaToCoverage:!0,vertexPars:l+"uniform vec3 uPetal[5]; varying vec2 vC; flat varying vec3 vKind; varying vec3 vCol; varying vec3 vWorld;",vertex:zs+Ms+a+`
  vec3 transformed = (gRideM * vec4(fTop, 1.0)).xyz;
  float fSize = (fKind < 0.5 ? 0.085 : fKind < 1.5 ? 0.06 : fKind < 2.5 ? 0.055 : fKind < 3.5 ? 0.04 : 0.07) * (0.8 + 0.4 * seed.w) * step(0.001, fTall);
  vC = position.xy; vKind = vec3(fKind < 0.5 ? 4.0 : fKind < 1.5 ? 8.0 : fKind < 2.5 ? 13.0 : fKind < 3.5 ? 5.0 : 1.0, seed.z, fSize);
  vCol = uPetal[int(fKind)] * (0.82 + 0.36 * seed.w); vWorld = transformed;`,fragmentPars:"varying vec2 vC; flat varying vec3 vKind; varying vec3 vCol; varying vec3 vWorld;",fragment:Za.replace("  float fN","  float fN")+`
  float fAA = fwidth(fR) + 1e-4, fA = 1.0 - smoothstep(1.0 - fAA, 1.0 + fAA, fR);
  if (fA < 0.03) discard;
  vec3 fAlb = vCol * (1.0 + 0.16 * fTone);
  fAlb = mix(fAlb, fN > 9.5 ? vec3(0.9, 0.5, 0.03) : fN > 6.5 ? vec3(0.03, 0.03, 0.2) : fN > 4.5 ? vec3(0.75, 0.38, 0.02) : vec3(0.02, 0.015, 0.03), fEye);
  vec3 fV = normalize(cameraPosition - vWorld);
  vec3 fC = lit(fAlb, outgoingLight.g, 1.0) + fAlb * uSunCol * 0.5 * pow(max(dot(-fV, uSun), 0.0), 2.0) * outgoingLight.g + fAlb * lamps(vWorld);
  gl_FragColor = vec4(air(fC, vWorld), fA);`});h.onBeforeCompile=(v=>b=>{v(b),Object.assign(b.uniforms,n,{uPetal:{value:["#e8452f","#3f6fe6","#fff6e4","#f7cf2a","#f09ac8"].map(S=>new ce(S))}}),b.vertexShader=b.vertexShader.replace("#include <project_vertex>",`vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
  mvPosition.xy += position.xy * fSize;
  gl_Position = projectionMatrix * mvPosition;`)})(h.onBeforeCompile),u.onBeforeCompile=(v=>b=>{v(b),Object.assign(b.uniforms,n)})(u.onBeforeCompile);let p=new et(c,u),m=new et(f,h);for(let v of[p,m])v.frustumCulled=!1,v.receiveShadow=!0;let y=new Ji;return y.add(p,m),y}function Xn(o){let e=o.uniforms,t=new et(new no(175,48,24),new $t({side:Us,depthWrite:!1,depthTest:!1,uniforms:{uNow:e.uNow,uSun:e.uSun,uZenith:{value:new ce("#427ab7")},uHorizon:{value:new ce("#b9d9df")},uCloud:{value:new ce("#fff2df").multiplyScalar(1.45)},uCloudMid:{value:new ce("#eee3e8")},uCloudShade:{value:new ce("#9ebaca")}},vertexShader:"varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
      }`}));return t.frustumCulled=!1,t.renderOrder=-10,t.name="Small Magic procedural sky",t}var{smoothstep:hi}=qi,Or=96,ke=192,Hi=Or/ke,_e=-Or/2;function Os(o,e){let t=new Jt(o,ke,ke,Wi,e);return t.magFilter=t.minFilter=Wt,t.needsUpdate=!0,t}function Zn(o,e,t){let i=e.uniforms,r=new Uint16Array(ke*ke*4),s=new Uint8Array(ke*ke*4),n=new Float32Array(ke*ke),a=Os(r,Ni),l=Os(s,Fr),c=Os(new Uint8Array(ke*ke*4),Fr);i.uMap.value.set(_e,_e,1/Or,Or),i.tHeight.value=a,i.tKind.value=l,i.tState.value=c;let u=0;function f(k,w,g,L,x=!1){let U=M=>Math.max(0,Math.floor((M-_e)/Hi)),B=M=>Math.min(ke,Math.ceil((M-_e)/Hi));for(let M=U(w);M<B(L);M++){let N=_e+(M+.5)*Hi;for(let z=U(k);z<B(g);z++){let O=_e+(z+.5)*Hi,A=M*ke+z,E=A*4,P=t.ground(O,N);x&&(n[A]=P);let G=n[A]-P,T=1-hi(Math.hypot(O,N),31,46),I=(1-hi(Math.abs(O-.95*Math.sin(N*.15)),.9,2.6))*(1-hi(Math.abs(N),13,20)),H=hi(Math.abs(G),.05,.24),_=hi(Ur(O*.27+3,N*.24+7),.08,.58),F=T*(1-.8*I)*(.6+.4*_)*(1-H);r[E]=Dr.toHalfFloat(P),r[E+1]=Dr.toHalfFloat(G),s[E]=Math.round(255*Math.max(I,H)),s[E+2]=Math.round(255*F*hi(Ur(O*.13+813,N*.11),.38,.74)),s[E+3]=Math.round(255*F)}}a.needsUpdate=l.needsUpdate=!0}f(_e,_e,-_e,-_e,!0);let h=o.getObjectByName("Horizon sky, cirrus and sun");h&&(h.removeFromParent(),h.geometry.dispose(),h.material.dispose());let p=Xn(e),m=Gs(e,{count:48500,tile:30,segs:3,fade:[11,15,6,-100],size:[.018,.39,.011],seed:124}),y=Gs(e,{count:56800,tile:80,segs:2,fade:[25,39,11,10],size:[.036,.39,.022],seed:208}),v=Yn(e,{count:1950,tile:38,fade:[10,18,5,-100],seed:189});m.name="Small Magic near grass",y.name="Small Magic far grass",v.name="Small Magic flower stems and heads",o.add(p,m,y,v);function b(k,w,g){i.uNow.value=g,p.position.copy(k.position);let L=w??[];for(let[U,B]of i.uPush.value.entries()){let M=L[U];if(!M?.position){B.w=0;continue}let{x:N,z}=M.position;B.set(N,z,1.1,.5+.25*Math.min(1,(M.speed??0)/4))}let x=t.scars??[];if(x.length<u)f(_e,_e,-_e,-_e);else if(x.length>u)for(let{x:U,z:B,r:M}of x.slice(u)){let N=M*2.4+Hi;f(U-N,B-N,U+N,B+N)}u=x.length}function S(){for(let k of[p,m,y,v])k.removeFromParent(),k.traverse(({geometry:w,material:g})=>{w?.dispose(),g?.dispose()});for(let k of[a,l,c])k.dispose()}return{update:b,dispose:S,stats:()=>({blades:m.geometry.instanceCount+y.geometry.instanceCount,flowerSeeds:1950,terrainMapCells:ke*ke,scars:u})}}var el="out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }";function ea(o){let e=o.getDrawingBufferSize(new St),t=new Ks(e.x,e.y,{samples:Math.min(4,o.capabilities.maxSamples),type:Ni,depthBuffer:!0,generateMipmaps:!0,minFilter:Ii,magFilter:Wt});t.depthTexture=new ro(e.x,e.y,Ns);let i=new $t({glslVersion:Js,depthTest:!1,depthWrite:!1,uniforms:{tDrawn:{value:t.texture},tDepth:{value:t.depthTexture},uSize:{value:e.clone()},uSunUv:{value:new re},uSunCol:{value:new ce("#fff0d2")},uHeat:{value:0},uDoom:{value:0},uWhite:{value:0},uDoomCol:{value:new re(.5,.06,.05)},uDoomKeep:{value:.05},uShock:{value:new oe(.5,.5,0,0)}},vertexShader:el,fragmentShader:`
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
      }`}),r=new et(new oo(2,2),i);r.frustumCulled=!1;let s=new $i;s.add(r);let n=new co,a=new re,l=new re;return{depth:t.depthTexture,set heat(c){i.uniforms.uHeat.value=c},set doom(c){i.uniforms.uDoom.value=c},set white(c){i.uniforms.uWhite.value=c},doomTint(c,u,f,h=.05){i.uniforms.uDoomCol.value.set(c,u,f),i.uniforms.uDoomKeep.value=h},shock(c,u,f,h){let p=i.uniforms.uShock.value,m=c.position.distanceTo(u);if(a.copy(u).project(c),a.z>1||a.z<-1){p.w=0;return}p.set(a.x*.5+.5,a.y*.5+.5,f/(2*Math.tan(c.fov*Math.PI/360)*Math.max(m,1)),h)},resize(){o.getDrawingBufferSize(e),t.setSize(e.x,e.y),i.uniforms.uSize.value.copy(e)},async compile(c,u){o.setRenderTarget(t);let f=[o.compileAsync(c,u)];o.setRenderTarget(null),f.push(o.compileAsync(s,n)),await Promise.all(f)},render(c,u,f){u.getWorldDirection(l);let h=l.dot(f);a.copy(u.position).addScaledVector(f,1e3).project(u),i.uniforms.uSunUv.value.set(a.x*.5+.5,a.y*.5+.5,h>0?Math.min(1,h*1.6):0),o.setRenderTarget(t),o.setClearColor(0,1),o.clear(),o.render(c,u),o.setRenderTarget(null),o.render(s,n)},dispose(){t.dispose(),i.dispose(),r.geometry.dispose()}}}var ta=()=>new Promise(o=>setTimeout(o,0));async function tl(o){let e=o.getContext(),t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)throw new Error("WebGL could not fence the first frame");e.flush();try{let i=performance.now()+8e3;for(;;){let r=e.clientWaitSync(t,0,0);if(r===e.WAIT_FAILED)throw new Error("WebGL rejected the first frame");if(r!==e.TIMEOUT_EXPIRED)return;if(performance.now()>i)throw new Error("WebGL did not finish drawing the first frame");await new Promise(s=>setTimeout(s,4))}}finally{e.deleteSync(t)}}function il(o){let e=new fo("#fff1db",Math.PI);e.position.copy(Ts).multiplyScalar(66),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),Object.assign(e.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:12,far:125}),e.shadow.camera.updateProjectionMatrix(),e.shadow.bias=-6e-4,e.shadow.normalBias=.05,e.shadow.radius=1.4;let t=new lo(14479103,7963239,1.25);return o.add(e,e.target,t),{sun:e,ambient:t}}function rl(o){let e=new Set,t=new Set,i=new Set;o.traverse(r=>{if(r.geometry&&e.add(r.geometry),r.material){let s=Array.isArray(r.material)?r.material:[r.material];for(let n of s)t.add(n)}});for(let r of t){for(let s of Object.values(r))s?.isTexture&&i.add(s);r.dispose()}for(let r of e)r.dispose();for(let r of i)r.dispose();o.clear()}async function Tu({canvas:o,mount:e,onFailure:t,onProgress:i}){let r=new AbortController,s=D=>i?.(D),n,a,l,c,u,f,h,p,m,y,v=!1,b=!1,S=!1,k=!document.hidden,w=0,g=0,L=0,x=0,U=0,B=-2,M=0,N=!1,z=0,O=0,A=0,E=0,P={pace:1,time:0},G={position:new re,target:new re},T=new re,I=new re,H=new re,_=new io,F=new eo,K=new re,Y=new re,Z=matchMedia("(prefers-reduced-motion: reduce)");function J(){return r.signal.aborted}function ee(){return y||(r.abort(),n?.setAnimationLoop(null),m?.disconnect(),y=(async()=>{try{await f?.dispose?.(),await h?.physics.dispose()}finally{h?.environment.dispose(),c?.parts.tex.dispose(),u?.dispose(),a&&rl(a),n?.dispose()}})(),y)}function $(D){v||J()||(v=!0,ee().catch(console.error),t?.(D))}function X(){if(J()||!n||!l)return;let D=Math.max(1,o.clientWidth),W=Math.max(1,o.clientHeight),Q=Math.min(devicePixelRatio||1,1.5);w===D&&g===W&&L===Q||(w=D,g=W,L=Q,n.getPixelRatio()!==Q&&n.setPixelRatio(Q),n.setSize(D,W,!1),l.aspect=D/W,l.updateProjectionMatrix(),u?.resize())}async function Ee({terrain:D,rocks:W}){return p??(p=(async()=>{s("\u6B63\u5728\u51C6\u5907 WebGPU \u521A\u4F53\u548C\u5EFA\u7B51\u7EA6\u675F\u2026");let Q=W.presentationBodies(),le=await Wn({builder:W.builder,pieces:Q,terrain:D,onFailure:$});if(!le)throw new Error("The AVBD GPU world did not become ready");if(J()||le.stats().adapter.fallback===!0)throw await le.dispose(),new Error("The native host requires a hardware WebGPU adapter");try{s("\u6B63\u5728\u751F\u6210\u5EAD\u9662\u690D\u88AB\u548C\u5929\u6C14\u2026");let Se=Zn(a,c,D);h={terrain:D,rocks:W,physics:le,environment:Se},W.attachPhysics(le,Q);let be=Kn(a,l,n,D,W.batch,c);return{physics:le,atmosphere:be}}catch(Se){throw await le.dispose(),Se}})()),p}function me(D){let W=f.titleSubject?.();if(!W?.position)return;let{position:Q,heading:le=0,ground:Se=h.terrain.ground}=W;Z.matches||(M+=D);let be=Math.sin(le),he=Math.cos(le),pt=he,pi=-be,mt=l.aspect<1,It=(mt?4.65:4.7)+.35*Math.sin(M*.05),ot=(mt?1.22:2.25)+.45*Math.sin(M*.071+1),We=Q.x+be*It+pt*ot,Ve=Q.z+he*It+pi*ot;G.position.set(We,Math.max(Se(We,Ve)+.9,Q.y+1.89+.12*Math.sin(M*.09)),Ve);let ji=mt?.02:Math.min(3.1,l.aspect*.98),_s=Math.hypot(We-Q.x,Ve-Q.z);G.target.set(Q.x-(Ve-Q.z)*ji/_s,Q.y+(mt?.92:1.4),Q.z+(We-Q.x)*ji/_s),l.position.copy(G.position),l.lookAt(G.target)}function ht({position:D,heading:W,pitch:Q=.16,speed:le=0,stride:Se,landed:be=0,ground:he,follow:pt=8,distance:pi=6.8,side:mt=.8,lift:It=.7}){he??(he=h?.terrain.ground??(()=>0)),po.prototype.look.call({feet:D,yaw:W,pitch:Q,speed:le,stride:Se??P.time*le,landed:be},l),B!==U-1||!z||l.position.distanceToSquared(T)>25?T.copy(l.position):T.lerp(l.position,1-Math.exp(-z*pt)),B=U,l.position.copy(T),l.updateMatrixWorld(!0),l.position.addScaledVector(I.setFromMatrixColumn(l.matrixWorld,2),pi).addScaledVector(I.setFromMatrixColumn(l.matrixWorld,0),mt),l.position.y=Math.max(l.position.y+It,he(l.position.x,l.position.z)+.35),H.copy(l.position).sub(T);let ot=H.length();if(ot<.01)return;_.set(T,H.multiplyScalar(1/ot));let We=ot;for(let Ve of h?.rocks.pieces??[])Ve.state!=="standing"||Ve.size.y<.8||(Y.copy(Ve.size).multiplyScalar(.5).addScalar(.12),F.min.copy(Ve.pos).sub(Y),F.max.copy(Ve.pos).add(Y),_.intersectBox(F,K)&&(We=Math.min(We,Math.max(.18,T.distanceTo(K)-.28))));We<ot&&l.position.copy(T).addScaledVector(_.direction,We),l.position.y=Math.max(l.position.y,he(l.position.x,l.position.z)+.35)}function Re(D,W=!1){z=Math.max(0,Math.min(D,1/20)),U++;let Q=!!f.isTitle?.();return Q&&!N&&(M=0),N=Q,P.time+=z*P.pace,c.uniforms.uNow.value=P.time,f.frame(z,{titled:Q,time:P.time,pace:P.pace,warming:W})===!1||f.isGuest?.()||J()?(E++,!1):(Q&&me(z),l.updateMatrixWorld(!0),h.environment.update(l,f.subjects?.(),P.time),n.info.reset(),u.render(a,l,c.uniforms.uSun.value),W?A++:O++,!0)}function R(){x=performance.now();let D=b&&k&&!S&&!J();n.setAnimationLoop(D?()=>{try{X();let W=performance.now();Re((W-x)/1e3),x=W}catch(W){$(W)}}:null)}function V(){J()||(S=!0,R())}function ie(){J()||(S=!1,R())}try{s("\u6B63\u5728\u51C6\u5907 WebGL 2\u2026"),n=new ho({canvas:o,antialias:!1,powerPreference:"high-performance"}),n.autoClear=!1,n.info.autoReset=!1,n.shadowMap.enabled=!0,n.shadowMap.type=Fs;let D=n.getContext(),W=D.getExtension("WEBGL_debug_renderer_info"),Q=W?String(D.getParameter(W.UNMASKED_RENDERER_WEBGL)):"";if(/swiftshader|llvmpipe|softpipe|software|basic render/i.test(Q))throw new Error("WebGL hardware acceleration is unavailable");if(!D.getExtension("EXT_color_buffer_float"))throw new Error("WebGL HDR scene targets are unavailable");a=new $i,a.background=new ce("#c1d9de"),a.fog=new Zs("#b9d3ca",48,150),l=new uo(62,1,.12,220),c=Gr();let{sun:le,ambient:Se}=il(a);X(),u=ea(n);let be={signal:r.signal};if(window.addEventListener("resize",X,be),window.addEventListener("pagehide",he=>{he.persisted||ee().catch(console.error)},be),document.addEventListener("visibilitychange",()=>{k=!document.hidden,R()},be),o.addEventListener("webglcontextlost",he=>{he.preventDefault(),$(new Error("WebGL context lost"))},be),m=new ResizeObserver(X),m.observe(o),f=await e({scene:a,camera:l,renderer:n,sun:le,ambient:Se,air:c,post:u,clock:P,fail:$,prepareArena:Ee,chase:ht,pause:V,resume:ie}),J())return null;if(!h?.physics||typeof f?.frame!="function")throw new Error("Native mount must prepare the AVBD arena and provide its frame hook");s("\u6B63\u5728\u7F16\u8BD1\u98CE\u8349\u3001\u5929\u7A7A\u4E0E\u540E\u671F\u2026"),await ta(),f.isGuest?.()||await u.compile(a,l);for(let he=0;he<3&&!J();he++)Re(1/60,!0)&&await tl(n),await ta();return J()?null:(X(),b=!0,s("\u5F15\u64CE\u5DF2\u5C31\u7EEA"),R(),{pause:V,resume:ie,dispose:ee,stats:()=>({source:"Small Magic v2.2.1 5a8fc4b",time:P.time,frames:O,warmFrames:A,skips:E,paused:S,shown:k,failed:v,viewport:[w,g],drawCalls:n.info.render.calls,environment:h.environment.stats(),physics:h.physics.stats()})})}catch(D){return $(D),await y,null}}export{Tu as bootNativeApp};
