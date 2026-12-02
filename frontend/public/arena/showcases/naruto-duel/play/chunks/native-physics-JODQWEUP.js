import{a as At,b as ui,c as di,d as Vt,e as fi,f as Vr,g as Ur,h as Dr}from"./chunk-OFDAEZW3.js";import{b as ps}from"./chunk-52KZF527.js";import{$ as Wt,A as Ue,B as Pe,C as Dt,D as Me,E as st,F as It,G as Nt,H as qt,I as Jt,K as $i,L as Lt,M as hi,N as Kr,O as Xr,P as Qr,Q as Zr,R as Yi,S as pi,T as Ki,U as es,V as ts,W as is,X as rs,Y as ss,Z as ns,_ as os,a as Ir,aa as Xi,b as Nr,ba as Ht,c as Ut,ca as as,d as N,da as ls,e as we,ea as cs,f as xe,fa as us,g as qr,h as Jr,ha as ds,i as Bt,ia as fs,j as wt,ja as hs,k as Wr,l as Hr,la as nt,m as Se,ma as Qi,n as Ee,o as E,p as ke,q as Je,r as ce,s as Ce,t as $r,u as Yr,v as je,w as it,x as We,y as rt,z as Ve}from"./chunk-ZKMX23SB.js";import{a as u,u as Tr,y as jr}from"./chunk-4EBUER3D.js";var mi=class{constructor(){throw new Error("three-avbd was given a renderer: this build runs it on a device of its own")}};var A=(n=0,e=0,t=0)=>Float64Array.of(n,e,t),De=(n=0,e=0,t=0,i=1)=>Float64Array.of(n,e,t,i),H=()=>new Float64Array(9);var bs=n=>n<0?-1:n>0?1:0,Le=(n,e)=>n<e?n:e,wn=(n,e)=>n>e?n:e,de=(n,e,t)=>wn(e,Le(t,n)),Y=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],fe=n=>Y(n,n),kt=n=>Math.sqrt(fe(n));function ye(n,e,t,i){return n[0]=e,n[1]=t,n[2]=i,n}var bi=(n,e,t)=>ye(n,e[0]+t[0],e[1]+t[1],e[2]+t[2]),W=(n,e,t)=>ye(n,e[0]-t[0],e[1]-t[1],e[2]-t[2]),ae=(n,e,t)=>ye(n,e[0]*t,e[1]*t,e[2]*t),at=(n,e,t)=>ye(n,e[0]/t,e[1]/t,e[2]/t),te=(n,e)=>ye(n,-e[0],-e[1],-e[2]),Zi=(n,e)=>ye(n,Math.abs(e[0]),Math.abs(e[1]),Math.abs(e[2])),z=(n,e,t,i)=>ye(n,e[0]+t[0]*i,e[1]+t[1]*i,e[2]+t[2]*i),Ln=(n,e)=>at(n,e,kt(e)),He=(n,e,t)=>ye(n,e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]);function St(n,e,t,i,r){return n[0]=e,n[1]=t,n[2]=i,n[3]=r,n}function $t(n,e,t){let i=e[0],r=e[1],s=e[2],o=e[3],a=t[0],l=t[1],d=t[2],c=t[3];return St(n,o*a+i*c+r*d-s*l,o*l-i*d+r*c+s*a,o*d+i*l-r*a+s*c,o*c-i*a-r*l-s*d)}var er=(n,e)=>St(n,-e[0],-e[1],-e[2],e[3]),ys=n=>fe(n)+n[3]*n[3];function xn(n,e){let t=ys(e);return St(n,-e[0]/t,-e[1]/t,-e[2]/t,e[3]/t)}function tr(n,e){let t=Math.sqrt(ys(e));return St(n,e[0]/t,e[1]/t,e[2]/t,e[3]/t)}var xt=new Float64Array(4),ot=new Float64Array(4);function $e(n,e,t){return $t(xt,e,xn(xt,t)),ye(n,xt[0]*2,xt[1]*2,xt[2]*2)}function yi(n,e,t=0,i=0){if(n[t]===e[i]&&n[t+1]===e[i+1]&&n[t+2]===e[i+2]&&n[t+3]===e[i+3])return 0;let r=-n[t],s=-n[t+1],o=-n[t+2],a=n[t+3],l=e[i],d=e[i+1],c=e[i+2],f=e[i+3],h=a*l+r*f+s*c-o*d,m=a*d-r*c+s*f+o*l,y=a*c+r*d-s*l+o*f,b=a*f-r*l-s*d-o*c;return 2*Math.atan2(Math.sqrt(h*h+m*m+y*y),Math.abs(b))}function gi(n,e,t){return St(ot,t[0],t[1],t[2],0),$t(ot,ot,e),tr(n,St(n,e[0]+ot[0]*.5,e[1]+ot[1]*.5,e[2]+ot[2]*.5,e[3]+ot[3]*.5))}function ie(n,e,t){let i=e[0],r=e[1],s=e[2],o=e[3],a=(r*t[2]-s*t[1])*2,l=(s*t[0]-i*t[2])*2,d=(i*t[1]-r*t[0])*2;return ye(n,t[0]+a*o+(r*d-s*l),t[1]+l*o+(s*a-i*d),t[2]+d*o+(i*l-r*a))}var ms=new Float64Array(3);function Re(n,e,t,i){return ie(ms,t,i),bi(n,ms,e)}function Ct(n,e,t){return ie(n,er(xt,e),t)}function he(n,e,t,i){return n.fill(0),n[0]=e,n[4]=t,n[8]=i,n}function ir(n,e){return n[0]=0,n[1]=-e[2],n[2]=e[1],n[3]=e[2],n[4]=0,n[5]=-e[0],n[6]=-e[1],n[7]=e[0],n[8]=0,n}function lt(n,e){let t=e[1],i=e[2],r=e[5];return n[0]=e[0],n[1]=e[3],n[2]=e[6],n[3]=t,n[4]=e[4],n[5]=e[7],n[6]=i,n[7]=r,n[8]=e[8],n}function pe(n,e,t){let i=e[0],r=e[1],s=e[2],o=e[3],a=e[4],l=e[5],d=e[6],c=e[7],f=e[8],h=t[0],m=t[1],y=t[2],b=t[3],p=t[4],g=t[5],S=t[6],C=t[7],v=t[8];return n[0]=i*h+r*b+s*S,n[1]=i*m+r*p+s*C,n[2]=i*y+r*g+s*v,n[3]=o*h+a*b+l*S,n[4]=o*m+a*p+l*C,n[5]=o*y+a*g+l*v,n[6]=d*h+c*b+f*S,n[7]=d*m+c*p+f*C,n[8]=d*y+c*g+f*v,n}function X(n,e,t){let i=t[0],r=t[1],s=t[2];return ye(n,e[0]*i+e[1]*r+e[2]*s,e[3]*i+e[4]*r+e[5]*s,e[6]*i+e[7]*r+e[8]*s)}function ue(n,e){for(let t=0;t<9;t++)n[t]+=e[t];return n}function ct(n,e,t){for(let i=0;i<9;i++)n[i]=e[i]*t;return n}function gs(n,e){for(let t=0;t<9;t++)n[t]=-e[t];return n}function vi(n,e,t){for(let i=0;i<3;i++)for(let r=0;r<3;r++)n[i*3+r]=t[r]*e[i];return n}function vs(n,e){let t=Math.sqrt(e[0]*e[0]+e[3]*e[3]+e[6]*e[6]),i=Math.sqrt(e[1]*e[1]+e[4]*e[4]+e[7]*e[7]),r=Math.sqrt(e[2]*e[2]+e[5]*e[5]+e[8]*e[8]);return he(n,t,i,r)}function As(n,e){let t=Math.abs(e[0])>Math.abs(e[2])?A(-e[1],e[0],0):A(0,-e[2],e[1]);Ln(t,t);let i=He(A(),e,t);return n[0]=e[0],n[1]=e[1],n[2]=e[2],n.set(t,3),n.set(i,6),n}function Bs(n,e,t,i,r,s,o){let a=n[0],l=n[3],d=n[4],c=n[6],f=n[7],h=n[8],m=t[0],y=t[1],b=t[2],p=e[0],g=t[3],S=t[4],C=t[5],v=e[3],B=e[4],k=t[6],M=t[7],U=t[8],P=e[6],I=e[7],Ae=e[8],T=l/a,G=c/a,w=m/a,x=g/a,_=k/a,O=a,F=d-T*T*O,q=(f-T*G*O)/F,D=(y-T*w*O)/F,j=(S-T*x*O)/F,V=(M-T*_*O)/F,K=h-(G*G*O+q*q*F),Be=(b-G*w*O-q*D*F)/K,Ne=(C-G*x*O-q*j*F)/K,Fe=(U-G*_*O-q*V*F)/K,Te=p-(w*w*O+D*D*F+Be*Be*K),Ze=(v-w*x*O-D*j*F-Be*Ne*K)/Te,et=(P-w*_*O-D*V*F-Be*Fe*K)/Te,zt=B-(x*x*O+j*j*F+Ne*Ne*K+Ze*Ze*Te),tt=(I-x*_*O-j*V*F-Ne*Fe*K-Ze*et*Te)/zt,Hi=Ae-(_*_*O+V*V*F+Fe*Fe*K+et*et*Te+tt*tt*zt),qe=i[0],L=i[1]-T*qe,R=i[2]-G*qe-q*L,$=r[0]-w*qe-D*L-Be*R,J=r[1]-x*qe-j*L-Ne*R-Ze*$,oe=r[2]-_*qe-V*L-Fe*R-et*$-tt*J,vt=qe/O,li=L/F,Ft=R/K,Tt=$/Te,jt=J/zt,ci=oe/Hi;o[2]=ci,o[1]=jt-tt*o[2],o[0]=Tt-Ze*o[1]-et*o[2],s[2]=Ft-Be*o[0]-Ne*o[1]-Fe*o[2],s[1]=li-q*s[2]-D*o[0]-j*o[1]-V*o[2],s[0]=vt-T*s[1]-G*s[2]-w*o[0]-x*o[1]-_*o[2]}function Sn(n,e){let t=e*E;return yi(n,n,t+rt,t+We)}function rr(n,e,t){let i=e*E,r=t??{linear:0,angular:0,broken:!1,rest:[0,0,0,1],bend:0};r.linear=Math.hypot(n[i+ce],n[i+ce+1],n[i+ce+2]),r.angular=Math.hypot(n[i+Ce],n[i+Ce+1],n[i+Ce+2]),r.broken=n[i+ke+3]===0&&n[i+Je+3]===0;for(let s=0;s<4;s++)r.rest[s]=n[i+We+s];return r.bend=Sn(n,e),r}var kn=`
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
`,ut=class{constructor(e,t,i,r){u(this,"levels",[]);u(this,"buffers",[]);u(this,"scanPipeline");u(this,"addPipeline");let s=e.createShaderModule({label:"prefix scan",code:kn}),o=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),a=e.createPipelineLayout({bindGroupLayouts:[o]});this.scanPipeline=e.createComputePipeline({label:"scanBlocks",layout:a,compute:{module:s,entryPoint:"scanBlocks"}}),this.addPipeline=e.createComputePipeline({label:"addBlocks",layout:a,compute:{module:s,entryPoint:"addBlocks"}});let l=t,d=i,c=r;for(;;){let f=Math.max(1,Math.ceil(c/512)),h=e.createBuffer({label:`scan sums ${this.levels.length}`,size:Math.max(f,4)*4,usage:GPUBufferUsage.STORAGE}),m=e.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Uint32Array(m.getMappedRange()).set([d,c,0,0]),m.unmap(),this.buffers.push(h,m);let y=e.createBindGroup({layout:o,entries:[{binding:0,resource:{buffer:m}},{binding:1,resource:{buffer:l}},{binding:2,resource:{buffer:h}}]});if(this.levels.push({n:c,blocks:f,group:y}),f===1)break;l=h,d=0,c=f}}encode(e){e.setPipeline(this.scanPipeline);for(let t of this.levels)e.setBindGroup(0,t.group),e.dispatchWorkgroups(t.blocks);e.setPipeline(this.addPipeline);for(let t=this.levels.length-2;t>=0;t--)e.setBindGroup(0,this.levels[t].group),e.dispatchWorkgroups(this.levels[t].blocks)}destroy(){for(let e of this.buffers)e.destroy()}};var Cn=`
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
`,sr=(n,e,t="",i)=>`
${n}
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
`,wo=sr(Ir,Cn);var Kt=1,Ge=1e10,ws=.01,Ls=1e-5,Ie=class{constructor(e,t,i,r,s,o=[0,0,0]){u(this,"solver");u(this,"forces",[]);u(this,"positionLin");u(this,"positionAng",De());u(this,"initialLin",A());u(this,"initialAng",De());u(this,"inertialLin",A());u(this,"inertialAng",De());u(this,"velocityLin");u(this,"velocityAng",A());u(this,"prevVelocityLin");u(this,"size");u(this,"mass");u(this,"moment");u(this,"friction");u(this,"radius");this.solver=e,this.size=A(t[0],t[1],t[2]),this.friction=r,this.positionLin=A(s[0],s[1],s[2]),this.velocityLin=A(o[0],o[1],o[2]),this.prevVelocityLin=A(o[0],o[1],o[2]);let[a,l,d]=this.size;this.mass=a*l*d*i,this.moment=A((l*l+d*d)/12*this.mass,(a*a+d*d)/12*this.mass,(a*a+l*l)/12*this.mass),this.radius=kt([a*.5,l*.5,d*.5]),e.bodies.push(this)}constrainedTo(e){for(let t of this.forces)if(t.bodyA===this&&t.bodyB===e||t.bodyA===e&&t.bodyB===this)return!0;return!1}},xs=()=>({lhsLin:H(),lhsAng:H(),lhsCross:H(),rhsLin:A(),rhsAng:A()}),Ye=class{constructor(e,t,i){u(this,"solver");u(this,"bodyA");u(this,"bodyB");this.solver=e,this.bodyA=t,this.bodyB=i,e.forces.push(this),t?.forces.push(this),i.forces.push(this)}destroy(){let e=this.solver.forces,t=e.indexOf(this);t>=0&&e.splice(t,1),this.unlinkFromBodies()}unlinkFromBodies(){for(let e of[this.bodyA,this.bodyB]){if(!e)continue;let t=e.forces.indexOf(this);t>=0&&e.forces.splice(t,1)}}};var nr=De(),Xt=De(),_e=H(),Ai=H(),dt=H(),or=H(),Pt=H(),ar=H(),ge=H(),Bi=H(),Qt=H(),Q=A(),se=A(),Z=A(),Ke=A(),Mt=A();function lr(n,e,t){return he(n,-t[e],-t[e],-t[e]),n[e]+=t[0],n[3+e]+=t[1],n[6+e]+=t[2],n}var wi=(n,e,t)=>ye(n,Le(e[0],t),Le(e[1],t),Le(e[2],t)),ft=class extends Ye{constructor(t,i,r,s,o,a=1/0,l=0,d=1/0){super(t,i,r);u(this,"rA");u(this,"rB");u(this,"C0Lin",A());u(this,"C0Ang",A());u(this,"penaltyLin",A());u(this,"penaltyAng",A());u(this,"lambdaLin",A());u(this,"lambdaAng",A());u(this,"stiffnessLin");u(this,"stiffnessAng");u(this,"fracture");u(this,"torqueArm");u(this,"broken",!1);u(this,"fractureLinear",!1);u(this,"rest",null);u(this,"yield",1/0);u(this,"restStart",null);u(this,"breakBend",1/0);this.rA=A(s[0],s[1],s[2]),this.rB=A(o[0],o[1],o[2]),this.stiffnessLin=a,this.stiffnessAng=l,this.fracture=d;let c=i?i.size:[0,0,0];this.torqueArm=fe([c[0]+r.size[0],c[1]+r.size[1],c[2]+r.size[2]])}evaluateLin(t){let{bodyA:i,bodyB:r}=this;return i?Re(Ke,i.positionLin,i.positionAng,this.rA):Ke.set(this.rA),W(t,Ke,Re(Mt,r.positionLin,r.positionAng,this.rB))}evaluateAng(t){let i=this.bodyA?this.bodyA.positionAng:nr,r=this.bodyB.positionAng,s=this.rest?$t(Xt,i,this.rest):i;return $e(t,s,r),s[0]*r[0]+s[1]*r[1]+s[2]*r[2]+s[3]*r[3]<0&&te(t,t),ae(t,t,this.torqueArm)}holdCurrentRotation(){let t=this.bodyA?this.bodyA.positionAng:nr;tr(Xt,$t(Xt,er(Xt,t),this.bodyB.positionAng)),(this.rest??(this.rest=De())).set(Xt)}get bend(){return this.restStart?yi(this.restStart,this.rest??nr):0}initialize(){let{solver:t}=this;this.evaluateLin(this.C0Lin),this.evaluateAng(this.C0Ang);for(let i=0;i<3;i++)this.lambdaLin[i]=this.lambdaLin[i]*t.alpha*t.gamma,this.lambdaAng[i]=this.lambdaAng[i]*t.alpha*t.gamma,this.penaltyLin[i]=de(this.penaltyLin[i]*t.gamma,Kt,Ge),this.penaltyAng[i]=de(this.penaltyAng[i]*t.gamma,Kt,Ge);return wi(this.penaltyLin,this.penaltyLin,this.stiffnessLin),wi(this.penaltyAng,this.penaltyAng,this.stiffnessAng),!this.broken}updatePrimal(t,i,r){let s=t===this.bodyA;if(fe(this.penaltyLin)>0){he(_e,this.penaltyLin[0],this.penaltyLin[1],this.penaltyLin[2]),this.evaluateLin(Q),this.stiffnessLin===1/0&&z(Q,Q,this.C0Lin,-i),X(se,_e,Q),z(se,se,this.lambdaLin,1);let o=s?1:-1;he(Ai,o,o,o),s?ir(dt,te(Z,ie(Z,this.bodyA.positionAng,this.rA))):ir(dt,ie(Z,this.bodyB.positionAng,this.rB)),lt(or,Ai),lt(Pt,dt),pe(ar,Pt,_e),ue(r.lhsLin,pe(ge,pe(ge,or,_e),Ai)),ue(r.lhsAng,pe(ge,ar,dt)),ue(r.lhsCross,pe(ge,ar,Ai)),s?ie(Z,this.bodyA.positionAng,this.rA):te(Z,ie(Z,this.bodyB.positionAng,this.rB)),ct(Bi,lr(Qt,0,Z),se[0]),ue(Bi,ct(Qt,lr(Qt,1,Z),se[1])),ue(Bi,ct(Qt,lr(Qt,2,Z),se[2])),ue(r.lhsAng,vs(ge,Bi)),z(r.rhsLin,r.rhsLin,X(Z,or,se),1),z(r.rhsAng,r.rhsAng,X(Z,Pt,se),1)}if(fe(this.penaltyAng)>0){he(_e,this.penaltyAng[0],this.penaltyAng[1],this.penaltyAng[2]),this.evaluateAng(Q),this.stiffnessAng===1/0&&z(Q,Q,this.C0Ang,-i),X(se,_e,Q),z(se,se,this.lambdaAng,1);let o=(s?1:-1)*this.torqueArm;he(dt,o,o,o),lt(Pt,dt),ue(r.lhsAng,pe(ge,pe(ge,Pt,_e),dt)),z(r.rhsAng,r.rhsAng,X(Z,Pt,se),1)}}updateDual(t){let{solver:i}=this;fe(this.penaltyLin)>0&&(he(_e,this.penaltyLin[0],this.penaltyLin[1],this.penaltyLin[2]),this.evaluateLin(Q),this.stiffnessLin===1/0&&(z(Q,Q,this.C0Lin,-t),X(se,_e,Q),z(this.lambdaLin,se,this.lambdaLin,1)),z(this.penaltyLin,this.penaltyLin,Zi(Z,Q),i.betaLin),wi(this.penaltyLin,this.penaltyLin,Le(this.stiffnessLin,Ge)));let r=!1;if(fe(this.penaltyAng)>0){if(he(_e,this.penaltyAng[0],this.penaltyAng[1],this.penaltyAng[2]),this.evaluateAng(Q),this.stiffnessAng===1/0){z(Q,Q,this.C0Ang,-t),X(se,_e,Q),z(this.lambdaAng,se,this.lambdaAng,1);let s=fe(this.lambdaAng);s>this.yield*this.yield&&s<=this.fracture*this.fracture&&(this.restStart??(this.restStart=this.rest?Float64Array.from(this.rest):De()),this.holdCurrentRotation(),this.C0Ang.fill(0),ae(this.lambdaAng,this.lambdaAng,this.yield/Math.sqrt(s)),r=!0)}r||(z(this.penaltyAng,this.penaltyAng,Zi(Z,Q),i.betaAng),wi(this.penaltyAng,this.penaltyAng,Le(this.stiffnessAng,Ge)))}(fe(this.lambdaAng)>this.fracture*this.fracture||this.fractureLinear&&fe(this.lambdaLin)>this.fracture*this.fracture||r&&this.bend>this.breakBend)&&(this.penaltyLin.fill(0),this.penaltyAng.fill(0),this.lambdaLin.fill(0),this.lambdaAng.fill(0),this.broken=!0)}},Zt=class extends Ye{constructor(t,i,r,s,o,a,l=-1){super(t,i,r);u(this,"rA");u(this,"rB");u(this,"rest");u(this,"stiffness");this.rA=A(s[0],s[1],s[2]),this.rB=A(o[0],o[1],o[2]),this.stiffness=a,this.rest=l,this.rest<0&&(Re(Ke,i.positionLin,i.positionAng,this.rA),Re(Mt,r.positionLin,r.positionAng,this.rB),this.rest=kt(W(Q,Ke,Mt)))}initialize(){return!0}updatePrimal(t,i,r){let s=this.bodyA,o=this.bodyB;Re(Ke,s.positionLin,s.positionAng,this.rA),Re(Mt,o.positionLin,o.positionAng,this.rB);let a=W(Q,Ke,Mt),l=kt(a);if(l<=1e-6)return;let d=at(se,a,l),c=l-this.rest,f=this.stiffness*c,h=Ke,m=Mt;t===s?(ie(Z,s.positionAng,this.rA),h.set(d),He(m,Z,d)):(ie(Z,o.positionAng,this.rB),te(h,d),te(m,He(m,Z,d))),ue(r.lhsLin,ct(ge,vi(ge,h,h),this.stiffness)),ue(r.lhsAng,ct(ge,vi(ge,m,m),this.stiffness)),ue(r.lhsCross,ct(ge,vi(ge,m,h),this.stiffness)),z(r.rhsLin,r.rhsLin,ae(Z,h,f),1),z(r.rhsAng,r.rhsAng,ae(Z,m,f),1)}updateDual(){}},Li=class extends Ye{initialize(){return!0}updatePrimal(){}updateDual(){}};var Ms=8,Ss=16,pt=1e-6,ur=1e-5,Pn=1e-6,dr=34028234663852886e22,xi=0,_s=1,Si=2;function ks(n){let e=n.positionAng;return{center:n.positionLin,half:ae(A(),n.size,.5),axis:[ie(A(),e,[1,0,0]),ie(A(),e,[0,1,0]),ie(A(),e,[0,0,1])]}}var ht=(n,e)=>Math.abs(Y(n,e));function ki(n,e){let t=Y(e,n.axis[0])>=0?1:-1,i=Y(e,n.axis[1])>=0?1:-1,r=Y(e,n.axis[2])>=0?1:-1,s=z(A(),n.center,n.axis[0],n.half[0]*t);return z(s,s,n.axis[1],n.half[1]*i),z(s,s,n.axis[2],n.half[2]*r)}function Os(n,e){return e===0?{u:n.axis[1],v:n.axis[2],extentU:n.half[1],extentV:n.half[2]}:e===1?{u:n.axis[0],v:n.axis[2],extentU:n.half[0],extentV:n.half[2]}:{u:n.axis[0],v:n.axis[1],extentU:n.half[0],extentV:n.half[1]}}function Mn(n,e,t){let i=Y(t,n.axis[e])>=0?1:-1,r=ae(A(),n.axis[e],i),s=z(A(),n.center,r,n.half[e]);return{normal:r,center:s,...Os(n,e)}}function _n(n,e){let t=0,i=-dr;for(let r=0;r<3;r++){let s=ht(n.axis[r],e);s>i&&(i=s,t=r)}return t}function On(n,e,t){let i=Y(n.axis[e],t)>0?-1:1,r=ae(A(),n.axis[e],i),s=z(A(),n.center,r,n.half[e]),{u:o,v:a,extentU:l,extentV:d}=Os(n,e),c=(f,h)=>{let m=z(A(),s,o,f*l);return z(m,m,a,h*d)};return[c(1,1),c(-1,1),c(-1,-1),c(1,-1)]}function En(n,e,t){let i=[];if(n.length===0)return i;let r=n[n.length-1],s=Y(e,r)-t;for(let o of n){let a=Y(e,o)-t,l=s<=ur,d=a<=ur;if(l!==d){let c=0,f=s-a;Math.abs(f)>pt&&(c=de(s/f,0,1)),i.length<Ss&&i.push(z(A(),r,W(A(),o,r),c))}d&&i.length<Ss&&i.push(o),r=o,s=a}return i}var Ci=class{constructor(e,t){u(this,"contacts",[]);u(this,"midpoints",[]);u(this,"bodyA");u(this,"bodyB");this.bodyA=e,this.bodyB=t}add(e,t,i){let r=ae(A(),bi(A(),e,t),.5);for(let a of this.midpoints)if(fe(W(A(),r,a))<Pn)return;if(this.contacts.length>=Ms)return;let{bodyA:s,bodyB:o}=this;this.contacts.push({feature:i,rA:Ct(A(),s.positionAng,W(A(),e,s.positionLin)),rB:Ct(A(),o.positionAng,W(A(),t,o.positionLin))}),this.midpoints.push(r)}};function cr(n,e,t,i,r,s,o,a){let l=fe(i);if(l<pt)return!0;let d=1/Math.sqrt(l),c=ae(A(),i,d);Y(c,t)<0&&te(c,c);let f=Math.abs(Y(t,c)),h=n.half[0]*ht(c,n.axis[0])+n.half[1]*ht(c,n.axis[1])+n.half[2]*ht(c,n.axis[2]),m=e.half[0]*ht(c,e.axis[0])+e.half[1]*ht(c,e.axis[1])+e.half[2]*ht(c,e.axis[2]),y=f-(h+m);return y>0?!1:((!a.valid||y>a.separation)&&(a.valid=!0,a.type=r,a.indexA=s,a.indexB=o,a.separation=y,a.normalAB=c),!0)}function Cs(n,e,t){let i=(e+1)%3,r=(e+2)%3,s=Y(t,n.axis[i])>=0?1:-1,o=Y(t,n.axis[r])>=0?1:-1,a=z(A(),n.center,n.axis[i],n.half[i]*s);z(a,a,n.axis[r],n.half[r]*o);let l=ae(A(),n.axis[e],n.half[e]);return[W(A(),a,l),bi(A(),a,l)]}function Rn(n,e,t,i){let r=W(A(),e,n),s=W(A(),i,t),o=W(A(),n,t),a=Y(r,r),l=Y(s,s),d=Y(s,o),c=0,f=0;if(a<=pt&&l<=pt)return[n,t];if(a<=pt)f=de(d/l,0,1);else{let h=Y(r,o);if(l<=pt)c=de(-h/a,0,1);else{let m=Y(r,s),y=a*l-m*m;Math.abs(y)>pt&&(c=de((m*d-h*l)/y,0,1)),f=(m*c+d)/l,f<0?(f=0,c=de(-h/a,0,1)):f>1&&(f=1,c=de((m-h)/a,0,1))}}return[z(A(),n,r,c),z(A(),t,s,f)]}function Ps(n,e,t,i,r,s,o){let a=r?t:i,l=r?i:t,d=r?o:te(A(),o),c=Mn(a,s,d),f=_n(l,c.normal),h=On(l,f,c.normal),m=[[c.u,c.extentU],[te(A(),c.u),c.extentU],[c.v,c.extentV],[te(A(),c.v),c.extentV]];for(let[p,g]of m)if(h=En(h,p,Y(p,c.center)+g),!h.length)return[];let y=new Ci(n,e),b=(r?xi:_s)<<24|(s&255)<<16|(f&255)<<8;for(let p=0;p<h.length&&y.contacts.length<Ms;p++){let g=h[p],S=Y(W(A(),g,c.center),c.normal);if(S>ur)continue;let C=z(A(),g,c.normal,-S),v=r?C:g,B=r?g:C;y.add(v,B,b|p&255)}return y.contacts.length||y.add(ki(t,o),ki(i,te(A(),o)),b),y.contacts}function Gn(n,e,t,i,r,s,o){let[a,l]=Cs(t,r,o),[d,c]=Cs(i,s,te(A(),o)),[f,h]=Rn(a,l,d,c),m=new Ci(n,e),y=Si<<24|(r&255)<<8|s&255;return m.add(f,h,y),m.contacts.length||m.add(ki(t,o),ki(i,te(A(),o)),y),m.contacts}function Es(n,e,t){let i=ks(n),r=ks(e),s=W(A(),r.center,i.center),o={type:xi,indexA:0,indexB:0,separation:-dr,normalAB:A(),valid:!1},a={type:Si,indexA:0,indexB:0,separation:-dr,normalAB:A(),valid:!1};for(let c=0;c<3;c++)if(!cr(i,r,s,i.axis[c],xi,c,-1,o))return[];for(let c=0;c<3;c++)if(!cr(i,r,s,r.axis[c],_s,-1,c,o))return[];let l=A();for(let c=0;c<3;c++)for(let f=0;f<3;f++)if(He(l,i.axis[c],r.axis[f]),!cr(i,r,s,l,Si,c,f,a))return[];if(!o.valid)return[];let d=o;return a.valid&&.95*a.separation>o.separation+.01&&(d=a),As(t,te(A(),d.normalAB)),d.type===Si?Gn(n,e,i,r,d.indexA,d.indexB,d.normalAB):d.type===xi?Ps(n,e,i,r,!0,d.indexA,d.normalAB):Ps(n,e,i,r,!1,d.indexB,d.normalAB)}var Rs=A(),Gs=A(),zs=A(),Fs=A(),Ts=A(),js=A(),Pi=H(),fr=H(),hr=H(),Mi=H(),pr=H(),mr=H(),br=H(),_i=H(),ne=A(),le=A(),mt=A(),Xe=A(),Vs=A(),Us=A(),_t=0,ei=0;function Ds(n,e,t){for(let i=0;i<3;i++)Xe[0]=t[i*3],Xe[1]=t[i*3+1],Xe[2]=t[i*3+2],He(Xe,e,Xe),n[i*3]=Xe[0],n[i*3+1]=Xe[1],n[i*3+2]=Xe[2];return n}var Ot=class extends Ye{constructor(t,i,r){super(t,i,r);u(this,"contacts",[]);u(this,"basis",H());u(this,"friction",0)}get numContacts(){return this.contacts.length}initialize(){let t=this.bodyA,i=this.bodyB,{solver:r}=this;this.friction=Math.sqrt(t.friction*i.friction);let s=this.contacts;this.contacts=Es(t,i,this.basis).map(o=>{let a=s.find(l=>l.feature===o.feature);return a?{feature:o.feature,rA:a.stick?a.rA:o.rA,rB:a.stick?a.rB:o.rB,C0:A(),penalty:a.penalty.slice(),lambda:a.lambda.slice(),stick:a.stick}:{feature:o.feature,rA:o.rA,rB:o.rB,C0:A(),penalty:A(),lambda:A(),stick:!1}});for(let o of this.contacts){Re(Vs,t.positionLin,t.positionAng,o.rA),Re(Us,i.positionLin,i.positionAng,o.rB),X(o.C0,this.basis,W(mt,Vs,Us)),o.C0[0]+=ws;for(let a=0;a<3;a++)o.lambda[a]=o.lambda[a]*r.alpha*r.gamma,o.penalty[a]=de(o.penalty[a]*r.gamma,Kt,Ge)}return this.contacts.length>0}evaluate(t,i){let r=this.bodyA,s=this.bodyB,o=this.basis;ie(Ts,r.positionAng,t.rA),ie(js,s.positionAng,t.rB),gs(Pi,o),Ds(fr,Ts,o),Ds(hr,js,Pi),he(Mi,t.penalty[0],t.penalty[1],t.penalty[2]),ae(ne,t.C0,1-i),z(ne,ne,X(mt,o,Rs),1),z(ne,ne,X(mt,Pi,zs),1),z(ne,ne,X(mt,fr,Gs),1),z(ne,ne,X(mt,hr,Fs),1),X(le,Mi,ne),z(le,le,t.lambda,1),le[0]=Le(le[0],0),ei=Math.abs(le[0])*this.friction,_t=Math.sqrt(le[1]*le[1]+le[2]*le[2]),_t>ei&&_t>0&&(le[1]*=ei/_t,le[2]*=ei/_t)}computeDisplacements(){let t=this.bodyA,i=this.bodyB;W(Rs,t.positionLin,t.initialLin),$e(Gs,t.positionAng,t.initialAng),W(zs,i.positionLin,i.initialLin),$e(Fs,i.positionAng,i.initialAng)}updatePrimal(t,i,r){this.computeDisplacements();let s=t===this.bodyA;for(let o of this.contacts){this.evaluate(o,i);let a=s?this.basis:Pi,l=s?fr:hr;lt(pr,a),lt(mr,l),pe(br,mr,Mi),ue(r.lhsLin,pe(_i,pe(_i,pr,Mi),a)),ue(r.lhsAng,pe(_i,br,l)),ue(r.lhsCross,pe(_i,br,a)),z(r.rhsLin,r.rhsLin,X(mt,pr,le),1),z(r.rhsAng,r.rhsAng,X(mt,mr,le),1)}}updateDual(t){let{solver:i}=this;this.computeDisplacements();for(let r of this.contacts)this.evaluate(r,t),r.lambda.set(le),le[0]<0&&(r.penalty[0]=Le(r.penalty[0]+i.betaLin*Math.abs(ne[0]),Ge)),_t<=ei&&(r.penalty[1]=Le(r.penalty[1]+i.betaLin*Math.abs(ne[1]),Ge),r.penalty[2]=Le(r.penalty[2]+i.betaLin*Math.abs(ne[2]),Ge),r.stick=Math.sqrt(ne[1]*ne[1]+ne[2]*ne[2])<Ls)}};var yr=()=>({dt:1/60,gravity:-10,iterations:10,betaLin:1e4,betaAng:100,alpha:.99,gamma:.999}),ti=class{constructor(){u(this,"dt",1/60);u(this,"gravity",-10);u(this,"iterations",10);u(this,"alpha",.99);u(this,"betaLin",1e4);u(this,"betaAng",100);u(this,"gamma",.999);u(this,"bodies",[]);u(this,"forces",[]);u(this,"collisionDetection",null);u(this,"sys",xs());u(this,"dxLin",A());u(this,"dxAng",A());u(this,"dp",A());u(this,"accel",A());this.defaultParams()}defaultParams(){Object.assign(this,yr())}clear(){this.forces=[],this.bodies=[]}pick(e,t){let r=null,s=A(),o=A();for(let a=this.bodies.length-1;a>=0;a--){let l=this.bodies[a];if(l.mass<=0)continue;Ct(s,l.positionAng,W(s,e,l.positionLin)),Ct(o,l.positionAng,t);let d=0,c=1/0,f=!0;for(let m=0;m<3&&f;m++){let y=l.size[m]*.5;if(Math.abs(o[m])<1e-6){(s[m]<-y||s[m]>y)&&(f=!1);continue}let b=1/o[m],p=(-y-s[m])*b,g=(y-s[m])*b;p>g&&([p,g]=[g,p]),d=Math.max(d,p),c=Math.min(c,g),d>c&&(f=!1)}if(!f)continue;let h=d>=0?d:c;h<0||(!r||h<r.t)&&(r={body:l,local:z(A(),s,o,h),t:h})}return r}step(){let{dt:e,gravity:t,bodies:i,sys:r,dp:s}=this;if(this.collisionDetection)this.collisionDetection(this);else for(let a=i.length-1;a>=0;a--){let l=i[a];for(let d=a-1;d>=0;d--){let c=i[d];W(s,l.positionLin,c.positionLin);let f=l.radius+c.radius;Y(s,s)<=f*f&&!l.constrainedTo(c)&&new Ot(this,l,c)}}let o=[];for(let a of this.forces)a.initialize()?o.push(a):a.unlinkFromBodies();this.forces=o;for(let a=i.length-1;a>=0;a--){let l=i[a];z(l.inertialLin,l.positionLin,l.velocityLin,e),l.mass>0&&(l.inertialLin[2]+=t*(e*e)),gi(l.inertialAng,l.positionAng,Is(l.velocityAng,e)),at(this.accel,W(this.accel,l.velocityLin,l.prevVelocityLin),e);let d=this.accel[2]*bs(t),c=de(d/Math.abs(t),0,1);Number.isFinite(c)||(c=0),l.initialLin.set(l.positionLin),l.initialAng.set(l.positionAng),l.mass>0&&(z(l.positionLin,l.positionLin,l.velocityLin,e),l.positionLin[2]+=t*(c*e*e),gi(l.positionAng,l.positionAng,Is(l.velocityAng,e)))}for(let a=0;a<this.iterations;a++){for(let l=i.length-1;l>=0;l--){let d=i[l];if(d.mass<=0)continue;let c=d.mass,f=d.moment;he(r.lhsLin,c/(e*e),c/(e*e),c/(e*e)),he(r.lhsAng,f[0]/(e*e),f[1]/(e*e),f[2]/(e*e)),r.lhsCross.fill(0),X(r.rhsLin,r.lhsLin,W(s,d.positionLin,d.inertialLin)),X(r.rhsAng,r.lhsAng,$e(s,d.positionAng,d.inertialAng));let h=d.forces;for(let m=h.length-1;m>=0;m--)h[m].updatePrimal(d,this.alpha,r);Bs(r.lhsLin,r.lhsAng,r.lhsCross,te(r.rhsLin,r.rhsLin),te(r.rhsAng,r.rhsAng),this.dxLin,this.dxAng),z(d.positionLin,d.positionLin,this.dxLin,1),gi(d.positionAng,d.positionAng,this.dxAng)}for(let l of this.forces)l.updateDual(this.alpha)}for(let a of i)a.prevVelocityLin.set(a.velocityLin),a.mass>0&&(at(a.velocityLin,W(a.velocityLin,a.positionLin,a.initialLin),e),at(a.velocityAng,$e(a.velocityAng,a.positionAng,a.initialAng),e))}},zn=A(),Is=(n,e)=>ae(zn,n,e);var ee=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],Oe=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],bt=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],me=n=>Math.sqrt(Oe(n,n));function Oi(n){let e=Ns(n);return!e||e.vertices.length/3<=32?e:Ns(Fn(e,32))}function Fn(n,e){let[t,i,r,s]=n.rotation,o=f=>{let h=[2*(i*f[2]-r*f[1]),2*(r*f[0]-t*f[2]),2*(t*f[1]-i*f[0])];return[f[0]+s*h[0]+(i*h[2]-r*h[1])+n.center[0],f[1]+s*h[1]+(r*h[0]-t*h[2])+n.center[1],f[2]+s*h[2]+(t*h[1]-i*h[0])+n.center[2]]},a=[];for(let f=0;f<n.vertices.length;f+=3)a.push(o([n.vertices[f],n.vertices[f+1],n.vertices[f+2]]));let l=0;a.forEach((f,h)=>{me(ee(f,n.center))>me(ee(a[l],n.center))&&(l=h)});let d=[l],c=a.map(f=>me(ee(f,a[l])));for(;d.length<e;){let f=0;c.forEach((h,m)=>{h>c[f]&&(f=m)}),d.push(f),a.forEach((h,m)=>{c[m]=Math.min(c[m],me(ee(h,a[f])))})}return d.flatMap(f=>a[f])}function Ns(n){let e=0;for(let v=0;v<n.length;v++)e=Math.max(e,Math.abs(n[v]));let t=Math.max(e,1e-9)*1e-6,i=new Set,r=[];for(let v=0;v+2<n.length;v+=3){let B=[n[v],n[v+1],n[v+2]],k=B.map(M=>Math.round(M/t)).join(",");i.has(k)||(i.add(k),r.push(B))}if(r.length<4)return null;let s=Math.max(e,1e-9)*1e-10,o=0;for(let v=1;v<r.length;v++)r[v][0]<r[o][0]&&(o=v);let a=-1,l=0;for(let v=0;v<r.length;v++){let B=me(ee(r[v],r[o]));B>l&&(l=B,a=v)}if(a<0||l<s)return null;let d=-1;l=0;let c=ee(r[a],r[o]);for(let v=0;v<r.length;v++){let B=me(bt(c,ee(r[v],r[o])));B>l&&(l=B,d=v)}if(d<0||l<s*me(c))return null;let f=bt(c,ee(r[d],r[o])),h=-1;l=0;for(let v=0;v<r.length;v++){let B=Math.abs(Oe(f,ee(r[v],r[o])));B>l&&(l=B,h=v)}if(h<0||l<s*me(f))return null;let m=[],y=(v,B,k)=>{let M=bt(ee(r[B],r[v]),ee(r[k],r[v])),U=me(M)||1,P=[M[0]/U,M[1]/U,M[2]/U];return{v:[v,B,k],n:P,d:Oe(P,r[v])}},p=Oe(f,ee(r[h],r[o]))>0?[o,d,a]:[o,a,d];m.push(y(p[0],p[1],p[2])),m.push(y(p[0],h,p[1])),m.push(y(p[1],h,p[2])),m.push(y(p[2],h,p[0]));let g=new Set([o,a,d,h]),S=r.map((v,B)=>B).filter(v=>!g.has(v)),C=[o,a,d,h].reduce((v,B)=>[v[0]+r[B][0]/4,v[1]+r[B][1]/4,v[2]+r[B][2]/4],[0,0,0]);S.sort((v,B)=>me(ee(r[B],C))-me(ee(r[v],C)));for(let v of S){let B=m.filter(T=>Oe(T.n,r[v])-T.d>s);if(!B.length)continue;let k=new Map;for(let T of m)for(let G=0;G<3;G++)k.set(`${T.v[G]},${T.v[(G+1)%3]}`,T);let M=new Set(B),U=[...B];for(;U.length;){let T=U.pop();for(let G=0;G<3;G++){let w=k.get(`${T.v[(G+1)%3]},${T.v[G]}`);w&&!M.has(w)&&Oe(w.n,r[v])-w.d>-s&&(M.add(w),U.push(w))}}let P=[...M],I=new Set;for(let T of P)for(let G=0;G<3;G++)I.add(`${T.v[G]},${T.v[(G+1)%3]}`);let Ae=[];for(let T of P)for(let G=0;G<3;G++){let w=T.v[G],x=T.v[(G+1)%3];I.has(`${x},${w}`)||Ae.push([w,x])}for(let T of P)m.splice(m.indexOf(T),1);for(let[T,G]of Ae)m.push(y(T,G,v))}return Tn(r.flat(),m.flatMap(v=>v.v))}function Tn(n,e){let t=[];for(let w=0;w+2<n.length;w+=3)t.push([n[w],n[w+1],n[w+2]]);let i=0;for(let w of t)i=Math.max(i,Math.abs(w[0]),Math.abs(w[1]),Math.abs(w[2]));let r=Math.max(i,1e-9)*1e-5,s=[];for(let w=0;w+2<e.length;w+=3){let x=[e[w],e[w+1],e[w+2]],_=bt(ee(t[x[1]],t[x[0]]),ee(t[x[2]],t[x[0]])),O=me(_);if(!(O>0))continue;let F=[_[0]/O,_[1]/O,_[2]/O];s.push({v:x,n:F,d:Oe(F,t[x[0]])})}let o=new Map;s.forEach((w,x)=>{for(let _=0;_<3;_++)o.set(`${w.v[_]},${w.v[(_+1)%3]}`,x)});let a=new Array(s.length).fill(-1),l=[];s.forEach((w,x)=>{if(a[x]>=0)return;let _=[x];a[x]=l.length;for(let O=0;O<_.length;O++){let F=s[_[O]];for(let q=0;q<3;q++){let D=o.get(`${F.v[(q+1)%3]},${F.v[q]}`);if(D===void 0||a[D]>=0)continue;let j=s[D];Oe(w.n,j.n)>1-1e-5&&j.v.every(V=>Math.abs(Oe(w.n,t[V])-w.d)<=r)&&(a[D]=l.length,_.push(D))}}l.push(_)});let d=[];for(let w of l){let x=new Set;for(let j of w)for(let V=0;V<3;V++)x.add(`${s[j].v[V]},${s[j].v[(V+1)%3]}`);let _=new Map;for(let j of w)for(let V=0;V<3;V++){let K=s[j].v[V],Be=s[j].v[(V+1)%3];if(!x.has(`${Be},${K}`)){if(_.has(K))return null;_.set(K,Be)}}let O=[0,0,0];for(let j of w){let V=s[j],K=bt(ee(t[V.v[1]],t[V.v[0]]),ee(t[V.v[2]],t[V.v[0]]));O[0]+=K[0],O[1]+=K[1],O[2]+=K[2]}let F=me(O)||1,q=_.keys().next().value,D=[q];for(let j=_.get(q);j!==q&&D.length<=_.size;j=_.get(j))D.push(j);if(D.length!==_.size)return null;d.push({n:[O[0]/F,O[1]/F,O[2]/F],verts:D})}let c=new Map,f=[];for(let w of d)for(let x of w.verts)c.has(x)||(c.set(x,f.length),f.push(t[x]));for(let w of d)w.verts=w.verts.map(x=>c.get(x));let h=new Set,m=0;for(let w of d)w.verts.forEach((x,_)=>{h.add(`${x},${w.verts[(_+1)%w.verts.length]}`),m++});if(h.size!==m||![...h].every(w=>{let[x,_]=w.split(",");return h.has(`${_},${x}`)})||f.length-h.size/2+d.length!==2)return null;let y=0,b=[0,0,0],p=[0,0,0,0,0,0];for(let w of d){let x=f[w.verts[0]];for(let _=1;_+1<w.verts.length;_++){let O=f[w.verts[_]],F=f[w.verts[_+1]],q=Oe(x,bt(O,F));y+=q/6;for(let j=0;j<3;j++)b[j]+=q/24*(x[j]+O[j]+F[j]);let D=(j,V)=>q/120*(x[j]*x[V]+O[j]*O[V]+F[j]*F[V]+(x[j]+O[j]+F[j])*(x[V]+O[V]+F[V]));p[0]+=D(0,0),p[1]+=D(1,1),p[2]+=D(2,2),p[3]+=D(0,1),p[4]+=D(0,2),p[5]+=D(1,2)}}if(!(y>0))return null;for(let w=0;w<3;w++)b[w]/=y;p[0]-=y*b[0]*b[0],p[1]-=y*b[1]*b[1],p[2]-=y*b[2]*b[2],p[3]-=y*b[0]*b[1],p[4]-=y*b[0]*b[2],p[5]-=y*b[1]*b[2];let g=p[0]+p[1]+p[2],S=[[g-p[0],-p[3],-p[4]],[-p[3],g-p[1],-p[5]],[-p[4],-p[5],g-p[2]]],{values:C,vectors:v}=jn(S),B=v,k=w=>{let x=ee(w,b);return[B[0][0]*x[0]+B[1][0]*x[1]+B[2][0]*x[2],B[0][1]*x[0]+B[1][1]*x[1]+B[2][1]*x[2],B[0][2]*x[0]+B[1][2]*x[1]+B[2][2]*x[2]]},M=f.map(k),U=new Float32Array(M.flat()),P=d.map(w=>{let x=w.n,_=[B[0][0]*x[0]+B[1][0]*x[1]+B[2][0]*x[2],B[0][1]*x[0]+B[1][1]*x[1]+B[2][1]*x[2],B[0][2]*x[0]+B[1][2]*x[1]+B[2][2]*x[2]],O=-1/0;for(let F of w.verts)O=Math.max(O,Oe(_,M[F]));return{normal:_,d:O,verts:w.verts}}),I=new Map;P.forEach((w,x)=>w.verts.forEach((_,O)=>I.set(`${_},${w.verts[(O+1)%w.verts.length]}`,x)));let Ae=[];P.forEach((w,x)=>w.verts.forEach((_,O)=>{let F=w.verts[(O+1)%w.verts.length],q=I.get(`${F},${_}`);_<F&&q!==void 0&&Ae.push([_,F,x,q])}));let T=[0,0,0],G=0;for(let w of M){for(let x=0;x<3;x++)T[x]=Math.max(T[x],2*Math.abs(w[x]));G=Math.max(G,me(w))}return{vertices:U,faces:P,edges:Ae,volume:y,moments:[C[0],C[1],C[2]],size:T,radius:G,center:b,rotation:Vn(B)}}function jn(n){let e=n.map(a=>[...a]),t=[[1,0,0],[0,1,0],[0,0,1]];for(let a=0;a<50&&!(e[0][1]**2+e[0][2]**2+e[1][2]**2<1e-30*(e[0][0]**2+e[1][1]**2+e[2][2]**2+1e-300));a++)for(let d=0;d<3;d++)for(let c=d+1;c<3;c++){if(Math.abs(e[d][c])<1e-300)continue;let f=(e[c][c]-e[d][d])/(2*e[d][c]),h=Math.sign(f||1)/(Math.abs(f)+Math.sqrt(f*f+1)),m=1/Math.sqrt(h*h+1),y=h*m;for(let b=0;b<3;b++){let p=e[b][d],g=e[b][c];e[b][d]=m*p-y*g,e[b][c]=y*p+m*g}for(let b=0;b<3;b++){let p=e[d][b],g=e[c][b];e[d][b]=m*p-y*g,e[c][b]=y*p+m*g}for(let b=0;b<3;b++){let p=t[b][d],g=t[b][c];t[b][d]=m*p-y*g,t[b][c]=y*p+m*g}}let i=[t[0][0],t[1][0],t[2][0]],r=[t[0][1],t[1][1],t[2][1]],s=bt(i,r),o=[[i[0],r[0],s[0]],[i[1],r[1],s[1]],[i[2],r[2],s[2]]];return{values:[e[0][0],e[1][1],e[2][2]],vectors:o}}function Vn(n){let e=n[0][0]+n[1][1]+n[2][2],t,i,r,s;if(e>0){let a=.5/Math.sqrt(e+1);s=.25/a,t=(n[2][1]-n[1][2])*a,i=(n[0][2]-n[2][0])*a,r=(n[1][0]-n[0][1])*a}else if(n[0][0]>n[1][1]&&n[0][0]>n[2][2]){let a=2*Math.sqrt(1+n[0][0]-n[1][1]-n[2][2]);s=(n[2][1]-n[1][2])/a,t=.25*a,i=(n[0][1]+n[1][0])/a,r=(n[0][2]+n[2][0])/a}else if(n[1][1]>n[2][2]){let a=2*Math.sqrt(1+n[1][1]-n[0][0]-n[2][2]);s=(n[0][2]-n[2][0])/a,t=(n[0][1]+n[1][0])/a,i=.25*a,r=(n[1][2]+n[2][1])/a}else{let a=2*Math.sqrt(1+n[2][2]-n[0][0]-n[1][1]);s=(n[1][0]-n[0][1])/a,t=(n[0][2]+n[2][0])/a,i=(n[1][2]+n[2][1])/a,r=.25*a}let o=Math.hypot(t,i,r,s);return[t/o,i/o,r/o,s/o]}var qs=new WeakSet,ii=n=>qs.has(n),Dn=new WeakSet;var Js=n=>Dn.has(n);function gr(n,e,t,i,r,s=[0,0,0]){let o=new Ie(n,[2*e,2*e,2*e],t,i,r,s);o.mass=t>0?4/3*Math.PI*e*e*e*t:0;let a=.4*o.mass*e*e;return o.moment.set([a,a,a]),o.radius=e,qs.add(o),o}var Ws=new WeakMap,Hs=n=>Ws.get(n);function vr(n,e,t,i,r,s=[0,0,0,1],o=[0,0,0]){if(e.vertices.length/3>32||e.faces.length>255||e.edges.length>255)throw new Error(`hull: ${e.vertices.length/3} vertices, ${e.faces.length} faces, ${e.edges.length} edges (at most ${32} vertices, 255 faces and edges)`);let a=new Ie(n,e.size,t,i,r,o);return a.positionAng.set([s[0],s[1],s[2],s[3]]),a.mass=t>0?e.volume*t:0,a.moment.set(e.moments.map(l=>l*Math.max(t,0))),a.radius=e.radius,Ws.set(a,e),a}var $s=`
${Ht}
${ls}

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
`;function Ys(n,e){let t=0,i=n.length-1;for(;t<i;){let r=n[e],s=t,o=i;do{for(;n[s]<r;)s++;for(;r<n[o];)o--;if(s<=o){let a=n[s];n[s]=n[o],n[o]=a,s++,o--}}while(s<=o);o<e&&(t=s),e<s&&(i=o)}return n[e]}function Ri(n){let e=n.length,t=e>0?Ys(n,e>>1):1,i=0;for(let r=0;r<e;r++)n[r]<=2*t&&(i=Math.max(i,n[r]));return e>64&&(i=Math.max(i,Ys(n,e-64-1))),i}var ve=n=>n===1/0?3e38:n===-1/0?-3e38:n,be=n=>Math.ceil(n/64),Zs=n=>2**Math.ceil(Math.log2(Math.max(n,2))),Br=n=>Math.min(31,Math.max(0,Math.round(Math.log2(n))));function en(n){n[ce+3]=3e38,n[Ve]=3e38,n[Ue]=3e38,n[We+3]=1,n[rt+3]=1}function Ti(n,e){let t=n.length===4?Math.hypot(n[0],n[1],n[2],n[3]):NaN;if(!(t>0)||!Number.isFinite(t))throw new Error(`${e}: a rotation is four finite numbers (x, y, z, w), not all zero`);return[n[0]/t,n[1]/t,n[2]/t,n[3]/t]}function xr(n,e){if(n!==1/0&&!(n>=0&&n<=Math.PI))throw new Error(`${e}: breakBend is an angle from 0 to \u03C0 (rad), not ${n}`)}var Hn=n=>Math.max(n,1)*N*4,$n=8,zi=3,Yn=8,Kn=1.6,Xn=.8,Qn=2,on=[0,0,1],ji=()=>({...yr(),matchNearest:!0,faceBias:!0,reuseContacts:!0,startAtRest:!0,massPenalty:!0,windSpeed:0,windAngle:0,windGust:.4,windPressure:.72,up:[0,1,0]});function Zn(n,e){let t=n.vertices.length/3,i=n.faces.length,r=n.faces.reduce((y,b)=>y+b.verts.length,0),s=Math.ceil(r/4),o=n.edges.length,a=new Float32Array((2+t+2*i+s+o)*4),l=new Uint32Array(a.buffer),d=e+2,c=d+t,f=c+2*i,h=f+s;l.set([d,t,c,i,h,o,f,0],0);for(let y=0;y<t;y++)a.set(n.vertices.subarray(y*3,y*3+3),(2+y)*4);let m=0;return n.faces.forEach((y,b)=>{let p=(2+t+2*b)*4;a.set(y.normal,p),a[p+3]=y.d,l[p+4]=m,l[p+5]=y.verts.length;for(let g of y.verts)l[(2+t+2*i)*4+m++]=g}),n.edges.forEach((y,b)=>l.set(y,(2+t+2*i+s+b)*4)),a}var wr=.001;function eo(n,e){let t=n.length,i=n.map(p=>[0,1,2].map(g=>{let S=[0,0,0];return S[g]=1,ie(A(),p.positionAng,S)})),r=n.map((p,g)=>{if(ii(p))return[p.radius,p.radius,p.radius];let S=[0,0,0];for(let C=0;C<3;C++)for(let v=0;v<3;v++)S[v]+=p.size[C]*.5*Math.abs(i[g][C][v]);return S}),s=Ri(Float64Array.from(n,p=>p.radius)),o=Math.max(2*s,.001),a=(p,g)=>{let S=n[p],C=n[g];if(S.mass<=0&&C.mass<=0)return!1;let v=[0,1,2].map(k=>S.positionLin[k]-C.positionLin[k]),B=S.radius+C.radius;return v[0]*v[0]+v[1]*v[1]+v[2]*v[2]>B*B?!1:v.every((k,M)=>Math.abs(k)<=r[p][M]+r[g][M])},l=(p,g)=>p[0]*g[0]+p[1]*g[1]+p[2]*g[2],d=(p,g)=>{let S=n[p],C=n[g],v=[0,1,2].map(P=>C.positionLin[P]-S.positionLin[P]),[B,k]=[ii(S),ii(C)];if(B&&k)return Math.hypot(v[0],v[1],v[2])<=S.radius+C.radius+wr;if(B||k){let[P,I,Ae]=B?[g,S.radius,-1]:[p,C.radius,1],T=0;for(let G=0;G<3;G++){let w=Math.abs(Ae*l(v,i[P][G]))-n[P].size[G]*.5;w>0&&(T+=w*w)}return T<=(I+wr)**2}let M=(P,I)=>n[P].size[0]*.5*Math.abs(l(i[P][0],I))+n[P].size[1]*.5*Math.abs(l(i[P][1],I))+n[P].size[2]*.5*Math.abs(l(i[P][2],I)),U=P=>{let I=Math.hypot(P[0],P[1],P[2]);return I<1e-6?!1:Math.abs(l(v,P))-M(p,P)-M(g,P)>wr*I};for(let P=0;P<3;P++)if(U(i[p][P])||U(i[g][P]))return!1;for(let P of i[p])for(let I of i[g])if(U([P[1]*I[2]-P[2]*I[1],P[2]*I[0]-P[0]*I[2],P[0]*I[1]-P[1]*I[0]]))return!1;return!0},c=new Set,f=new Map,h=(p,g,S)=>(p*73856093^g*19349663^S*83492791)>>>0,m=p=>[0,1,2].map(g=>Math.floor(n[p].positionLin[g]/o));for(let p=0;p<t;p++){if(n[p].radius>s){c.add(p);continue}let[g,S,C]=m(p),v=h(g,S,C),B=f.get(v);B?B.push(p):f.set(v,[p])}let y=0,b=0;for(let p=0;p<t;p++){if(c.has(p))continue;let[g,S,C]=m(p);for(let v=-1;v<=1;v++)for(let B=-1;B<=1;B++)for(let k=-1;k<=1;k++)for(let M of f.get(h(g+k,S+B,C+v))??[])M<p&&a(p,M)&&(y++,d(p,M)&&(b++,e[p]++,e[M]++))}for(let p of c)for(let g=0;g<t;g++)g!==p&&(!c.has(g)||g<p)&&a(p,g)&&(y++,d(p,g)&&(b++,e[p]++,e[g]++));return{pairs:y,touching:b}}function to(n){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let s of n)for(let o=0;o<3;o++)e[o]=Math.min(e[o],s.positionLin[o]),t[o]=Math.max(t[o],s.positionLin[o]);let i=s=>{let o=s&1023;return o=(o|o<<16)&50331903,o=(o|o<<8)&50393103,o=(o|o<<4)&51130563,o=(o|o<<2)&153391689,o},r=n.map(s=>{let o=[0,1,2].map(a=>Math.min(1023,Math.floor((s.positionLin[a]-e[a])/Math.max(t[a]-e[a],1e-9)*1024)));return(i(o[0])|i(o[1])<<1|i(o[2])<<2)>>>0});return n.map((s,o)=>o).sort((s,o)=>r[s]-r[o]||s-o)}var re=()=>GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST,ri=class{constructor(e,t,i={}){u(this,"device");u(this,"collisionBackend",null);u(this,"params",ji());u(this,"bodyCount",0);u(this,"bodyCapacity");u(this,"bodies",[]);u(this,"hulls");u(this,"hullBuffer");u(this,"hullCapacity",4096);u(this,"hullTop",0);u(this,"hullSlots",new Map);u(this,"contactShaders");u(this,"hullShaders",!1);u(this,"hullFree",[]);u(this,"refToGpu");u(this,"jointCount",0);u(this,"jointCapacity",0);u(this,"info",new Int32Array(0));u(this,"pairCapacity",0);u(this,"manifoldCapacity",0);u(this,"contactCapacity",0);u(this,"colorCap",12);u(this,"fixedColors",null);u(this,"primalLanes",[2**31,2**15,2**12]);u(this,"splitPasses",!1);u(this,"fuseSparseColors",!1);u(this,"useSparseColors",!1);u(this,"tailBodies",1/0);u(this,"shrinkVotes",0);u(this,"colorRounds");u(this,"bodyBuffer");u(this,"ownsBodyBuffer");u(this,"jointBuffer");u(this,"infoBuffer");u(this,"contactBuffers");u(this,"manifoldBuffers");u(this,"pairBuffer");u(this,"tableBuffer");u(this,"gridBuffer");u(this,"staticBuffer",null);u(this,"filterBuffer");u(this,"counterBuffer");u(this,"argsBuffer");u(this,"adjBuffer",null);u(this,"colorBuffer");u(this,"paramsBuffer");u(this,"refBuffer");u(this,"stepCount",0);u(this,"manifoldsValid",!1);u(this,"passBuffer",null);u(this,"passEntries",0);u(this,"passAlpha",NaN);u(this,"paramData",new ArrayBuffer(Xi*4));u(this,"paramF32",new Float32Array(this.paramData));u(this,"paramU32",new Uint32Array(this.paramData));u(this,"passData",new ArrayBuffer(0));u(this,"passU32",new Uint32Array(0));u(this,"passF32",new Float32Array(0));u(this,"passOffset",new Uint32Array(1));u(this,"parity",0);u(this,"tableSize");u(this,"hashSize",0);u(this,"cellSize",1);u(this,"coarseDynamic",!1);u(this,"fineCellSize",1);u(this,"fineRadius",0);u(this,"maxSmallRadius",0);u(this,"largeCount",0);u(this,"noCollideCount",0);u(this,"radiiDirty",!0);u(this,"noCollideDirty",!0);u(this,"large",[]);u(this,"entries",[]);u(this,"pendingEntries",[]);u(this,"releasedSlots",new Set);u(this,"freeSlots",[]);u(this,"layouts");u(this,"pipes",{});u(this,"groups");u(this,"passGroup",null);u(this,"gridScan");u(this,"colorHistScan");u(this,"colorGroups");u(this,"adjScan",null);u(this,"timing");u(this,"timingCallback",null);u(this,"timingBusy",!1);u(this,"destroyed",!1);if(i.shaders?.solve!==void 0&&!/\bfn\s+primalChunks\s*\(/.test(i.shaders.solve))throw new Error("GpuSolver3D shaders.solve must retain primalChunks and serialize clashing colours in primal/primalSparse; derive the module from the current solveWGSL.");this.device=e;let{dt:r,gravity:s,iterations:o,alpha:a,betaLin:l,betaAng:d,gamma:c}=t;if(Object.assign(this.params,{dt:r,gravity:s,iterations:o,alpha:a,betaLin:l,betaAng:d,gamma:c,up:on}),this.bodyCount=t.bodies.length,this.colorRounds=i.colorRounds??16,this.ownsBodyBuffer=!i.bodyBuffer,this.bodyCapacity=i.bodyBuffer?Math.floor(i.bodyBuffer.size/(N*4)):Math.max(i.bodyCapacity??this.bodyCount+1024,this.bodyCount,1),this.bodyCapacity<this.bodyCount)throw new Error("body buffer too small");this.bodyBuffer=i.bodyBuffer??e.createBuffer({label:"bodies 3d",size:Hn(this.bodyCapacity),usage:re()}),this.filterBuffer=e.createBuffer({label:"collision filters",size:Math.max(this.bodyCapacity,1)*8,usage:re()}),e.queue.writeBuffer(this.filterBuffer,0,new Uint32Array(Math.max(this.bodyCapacity,1)*2).fill(4294967295));let f=this.bodyCapacity;this.tableSize=Zs(2*f),this.gridBuffer=e.createBuffer({label:"grid 3d",size:(2*this.tableSize+1+4*f)*4,usage:re()}),this.counterBuffer=e.createBuffer({label:"counters",size:64,usage:re()}),this.argsBuffer=e.createBuffer({label:"indirect args",size:828,usage:re()|GPUBufferUsage.INDIRECT}),this.colorGroups=Math.ceil(f/256),this.colorBuffer=e.createBuffer({label:"colours",size:(3*f+65+64*this.colorGroups+1)*4,usage:re()}),this.paramsBuffer=e.createBuffer({label:"params 3d",size:Xi*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.refBuffer=e.createBuffer({label:"reference poses",size:f*32,usage:re()}),this.hulls=(i.hulls??!0)&&e.limits.maxStorageBuffersPerShaderStage>=9,this.hullBuffer=e.createBuffer({label:"hulls",size:this.hullCapacity*16,usage:re()}),e.queue.writeBuffer(this.colorBuffer,0,new Uint32Array(f).fill(255));let h=2*Ut.length;this.timing=e.features.has("timestamp-query")?{querySet:e.createQuerySet({type:"timestamp",count:h}),resolve:e.createBuffer({size:h*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),read:e.createBuffer({size:h*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})}:null,this.layouts=this.createLayouts(),this.createPipelines(i.shaders??{}),this.gridScan=new ut(e,this.gridBuffer,0,this.tableSize+1),this.colorHistScan=new ut(e,this.colorBuffer,this.colorHistOffset,64*this.colorGroups+1);let m=i.spatialSort===!1?t.bodies.map((k,M)=>M):to(t.bodies);this.refToGpu=new Int32Array(m.length),m.forEach((k,M)=>this.refToGpu[k]=M);let y=new Map(t.bodies.map((k,M)=>[k,this.refToGpu[M]])),b=t.forces.filter(k=>k instanceof ft||k instanceof Zt);for(let k of t.forces){if(!(k instanceof Li))continue;let M=y.get(k.bodyA),U=y.get(k.bodyB);this.pendingEntries.push([Math.max(M,U),Math.min(M,U),4294967295])}this.allocateJoints(Math.max(b.length+256,i.capacity?.joints??0));for(let k of b)this.writeJoint(this.jointCount++,k,y);let p=new Int32Array(t.bodies.length),{pairs:g,touching:S}=eo(t.bodies,p),C=new Map(t.bodies.map((k,M)=>[k,M]));for(let k of b)k.bodyA&&p[C.get(k.bodyA)]++,p[C.get(k.bodyB)]++;let v=0;t.bodies.forEach((k,M)=>{k.mass>0&&(v=Math.max(v,p[M]))}),this.colorCap=Math.min(64,Math.max(Yn,v+1+zi,i.capacity?.colors??0));let B=i.capacity??{};this.allocateContacts(Math.max(8192,4*f,$n*S,B.contacts??0),Math.max(4096,4*f,2*g,B.pairs??0),Math.max(4096,f,Kn*S,B.manifolds??0)),this.writeBodies(0,m.map(k=>t.bodies[k]))}get hullStorage(){return this.hullBuffer}get colorHistOffset(){return 3*this.bodyCapacity+65}get filterStorage(){return this.filterBuffer}get contactStorage(){let e=1-this.parity;return{manifolds:this.manifoldBuffers[e],contacts:this.contactBuffers[e],counters:this.counterBuffer}}get isDestroyed(){return this.destroyed}gpuIndex(e){return e<this.refToGpu.length?this.refToGpu[e]:e}createLayouts(){let e=this.device,t=(o,a)=>e.createBindGroupLayout({label:o,entries:a.map((l,d)=>({binding:d,visibility:GPUShaderStage.COMPUTE,buffer:{type:l}}))}),i="read-only-storage",r="storage",s="uniform";return{broad:t("broadphase 3d",[s,i,r,r,r,i,i,i]),contacts:t("contacts 3d",[s,i,i,r,i,r,i,r,r,...this.hulls?[i]:[]]),topo:t("topology 3d",[s,i,i,i,i,r,r,r,i]),solve:t("solve 3d",[s,r,r,i,r,i,i,i,i]),pass:e.createBindGroupLayout({label:"pass",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform",hasDynamicOffset:!0,minBindingSize:16}}]}),args:t("args 3d",[s,i,i,r]),refs:t("refs 3d",[s,r,r])}}createPipelines(e){let t=this.device,i=(o,a,l)=>{let d=t.createShaderModule({code:o}),c=t.createPipelineLayout({bindGroupLayouts:a});for(let f of l)this.pipes[f]=t.createComputePipeline({label:f,layout:c,compute:{module:d,entryPoint:f}})},r=this.layouts;i(ds,[r.broad],["beginFrame","gridCount","gridScatter","findPairs","findFixedLarge"]),i(us,[r.refs],["updateRefs"]);let s=["hashInsert","narrowphase",...e.contacts?[]:["reuseManifolds"]];i(e.contacts??fs,[r.contacts],s),this.contactShaders={make:o=>i(o,[r.contacts],s),custom:!!e.contacts},i(sr(Ht,as,`atomicStore(&counters[${hi}u], atomicLoad(&color[params.colorHistOffset + MAX_COLORS * params.colorGroups]) - atomicLoad(&color[params.colorHistOffset + ${Wt}u * params.colorGroups]));`,Kr),[r.topo],["degreeJoints","degreeContacts","fillJoints","fillContacts","sortAdjacency","colorCompact","colorMark","colorRoundAB","colorRoundBA","colorCount","colorStarts","colorScatter"]),i(e.solve??$s,[r.solve,r.pass],["warmStartJoints","warmStartBodies","primal","dual","updateVelocities",...e.solve?[]:["primalSparse"]]),i(Nr(Ht,{...cs,colors:`
      let sparse = (params.flags & FLAG_SPARSE_COLORS) != 0u;
      let n = colorThreads(color[params.colorStartOffset + c + 1u] - color[params.colorStartOffset + c]);
      let clashing = (counters[C_CLASHING_COLORS + (c >> 5u)] & (1u << (c & 31u))) != 0u;
      setArgs(IA_COLOR + 3u * c, select(n, 64u, clashing));
      if (c == 0u) {
        let total = color[params.colorStartOffset + max(params.colorCap, SPARSE_COLOR_START)] - color[params.colorStartOffset + SPARSE_COLOR_START];
        setArgs(${204}u, select(0u, 64u, sparse && total > 0u));
      }
    `}),[r.args],["argsPrev","argsPairs","argsContacts","argsColors"])}allocateJoints(e){let t=this.device,i=t.createBuffer({label:"joints 3d",size:Math.max(e,1)*E*4,usage:re()}),r=t.createBuffer({label:"joint info",size:Math.max(e,1)*16,usage:re()});if(this.jointBuffer){let o=t.createCommandEncoder();o.copyBufferToBuffer(this.jointBuffer,0,i,0,this.jointCapacity*E*4),o.copyBufferToBuffer(this.infoBuffer,0,r,0,this.jointCapacity*16),t.queue.submit([o.finish()]),this.jointBuffer.destroy(),this.infoBuffer.destroy()}let s=new Int32Array(e*4);s.set(this.info.subarray(0,Math.min(this.info.length,s.length))),this.info=s,this.jointBuffer=i,this.infoBuffer=r,this.jointCapacity=e,this.contactBuffers&&this.rebuildBindings()}allocateContacts(e,t,i){this.manifoldsValid=!1;let r=this.device,s=r.limits.maxStorageBufferBindingSize,o=Math.min(Math.ceil(e),Math.floor(s/(Me*4))),a=Math.min(Math.ceil(t),Math.floor(s/8)),l=Math.min(Math.ceil(i),a,Math.floor(s/(Pe*4))),d={contacts:this.contactBuffers,manifolds:this.manifoldBuffers,contactCapacity:this.contactCapacity,manifoldCapacity:this.manifoldCapacity};for(let c of[this.pairBuffer,this.tableBuffer])c?.destroy();if(this.contactCapacity=o,this.pairCapacity=a,this.manifoldCapacity=l,this.hashSize=Zs(2*l),this.pairBuffer=r.createBuffer({label:"pairs",size:a*8,usage:re()}),this.tableBuffer=r.createBuffer({label:"manifold hash",size:this.hashSize*4,usage:re()}),this.contactBuffers=[0,1].map(c=>r.createBuffer({label:`contacts 3d ${c}`,size:o*Me*4,usage:re()})),this.manifoldBuffers=[0,1].map(c=>r.createBuffer({label:`manifolds 3d ${c}`,size:l*Pe*4,usage:re()})),d.contacts){let c=r.createCommandEncoder(),f=Math.min(d.contactCapacity,o)*Me*4,h=Math.min(d.manifoldCapacity,l)*Pe*4;d.contacts.forEach((m,y)=>c.copyBufferToBuffer(m,0,this.contactBuffers[y],0,f)),d.manifolds.forEach((m,y)=>c.copyBufferToBuffer(m,0,this.manifoldBuffers[y],0,h)),r.queue.submit([c.finish()]),[...d.contacts,...d.manifolds].forEach(m=>m.destroy())}this.rebuildBindings()}rebuildBindings(){let e=this.device,t=this.bodyCapacity;this.adjBuffer?.destroy(),this.adjBuffer=e.createBuffer({label:"adjacency",size:(2*t+1+2*(this.jointCapacity+this.manifoldCapacity))*4,usage:re()}),this.adjScan?.destroy(),this.adjScan=new ut(e,this.adjBuffer,0,this.bodyCount+1),this.staticBuffer??(this.staticBuffer=e.createBuffer({label:"statics",size:16,usage:re()}));let i=(h,m)=>e.createBindGroup({layout:h,entries:m.map((y,b)=>({binding:b,resource:{buffer:y}}))}),r=this.paramsBuffer,[s,o]=this.contactBuffers,[a,l]=this.manifoldBuffers,d=this.adjBuffer,c=this.tableBuffer,f=this.counterBuffer;this.groups={broad:i(this.layouts.broad,[r,this.bodyBuffer,this.gridBuffer,this.pairBuffer,f,this.staticBuffer,this.jointBuffer,this.filterBuffer]),contacts:[i(this.layouts.contacts,[r,this.bodyBuffer,this.pairBuffer,s,o,a,l,c,f,...this.hulls?[this.hullBuffer]:[]]),i(this.layouts.contacts,[r,this.bodyBuffer,this.pairBuffer,o,s,l,a,c,f,...this.hulls?[this.hullBuffer]:[]])],topo:[a,l].map((h,m)=>i(this.layouts.topo,[r,this.bodyBuffer,this.jointBuffer,this.infoBuffer,h,f,d,this.colorBuffer,[s,o][m]])),solve:[0,1].map(h=>i(this.layouts.solve,[r,this.bodyBuffer,this.jointBuffer,this.infoBuffer,[s,o][h],d,this.colorBuffer,f,[a,l][h]])),args:i(this.layouts.args,[r,this.counterBuffer,this.colorBuffer,this.argsBuffer]),refs:i(this.layouts.refs,[r,this.bodyBuffer,this.refBuffer])}}writeBodies(e,t){this.manifoldsValid=!1;let i=new Float32Array(Math.max(t.length,1)*N);t.forEach((r,s)=>{let o=this.pack(r,i,s*N,this.bodies[e+s]?.hull);(this.bodies[e+s]?.radius!==o.radius||this.bodies[e+s]?.dynamic!==o.dynamic)&&(this.radiiDirty=!0),this.bodies[e+s]=o}),this.device.queue.writeBuffer(this.bodyBuffer,e*N*4,i,0,t.length*N)}rewriteFixed(e,t,i,r,s){if(this.manifoldsValid=!1,!e.length)return;let o=new Float32Array(N),a={positionLin:[0,0,0],positionAng:[0,0,0,1],initialLin:[0,0,0],initialAng:[0,0,0,1],inertialLin:[0,0,0],inertialAng:[0,0,0,1],velocityLin:[0,0,0],prevVelocityLin:[0,0,0],velocityAng:[0,0,0],size:[i[0],i[1],i[2]],mass:0,moment:[0,0,0],friction:r,radius:Math.hypot(i[0]/2,i[1]/2,i[2]/2)},l=this.pack(a,o,0);for(let d=0;d<e.length;){let c=d+1;for(;c<e.length&&e[c]===e[c-1]+1;)c++;let f=new Float32Array((c-d)*N);for(let h=d;h<c;h++){let m=(h-d)*N;f.set(o,m);for(let b=0;b<3;b++)f[m+we+b]=t[3*h+b];if(s)for(let b=0;b<4;b++)f[m+xe+b]=s[4*h+b];let y=this.bodies[e[h]];(y?.radius!==l.radius||y?.dynamic!==l.dynamic)&&(this.radiiDirty=!0),y?.hull&&this.releaseHull(y.hull),this.bodies[e[h]]={...l,size:[...l.size]}}this.device.queue.writeBuffer(this.bodyBuffer,e[d]*N*4,f),this.device.queue.writeBuffer(this.colorBuffer,e[d]*4,new Uint32Array(c-d).fill(255)),d=c}}pack(e,t,i,r){{t.set(e.positionLin,i+we),t[i+we+3]=e.friction,t.set(e.positionAng,i+xe),t.set(e.size,i+Bt),t[i+Bt+3]=e.mass,t.set(e.moment,i+wt),t[i+wt+3]=e.radius,t.set(e.initialLin,i+qr),t.set(e.initialAng,i+Jr),t.set(e.inertialLin,i+Wr),t.set(e.inertialAng,i+Hr),t.set(e.velocityLin,i+Se);let s=this.params.up;t[i+Se+3]=e.prevVelocityLin[0]*s[0]+e.prevVelocityLin[1]*s[1]+e.prevVelocityLin[2]*s[2],t.set(e.velocityAng,i+Ee);let o=ii(e),a=this.hulls?Hs(e):void 0;r&&r!==a&&this.releaseHull(r);let l=a?r===a?this.hullSlots.get(a).offset:this.acquireHull(a):-1;return t[i+Ee+3]=o?Qr:l>=0?Yi+l:Js(e)?Zr:Xr,{radius:e.radius,dynamic:e.mass>0,sphere:o,size:[e.size[0],e.size[1],e.size[2]],hull:a}}}writeJoint(e,t,i){let r=new Float32Array(E),s=t.bodyA?i.get(t.bodyA):-1,o=i.get(t.bodyB);t instanceof ft?(r.set(t.penaltyLin,ke),r[ke+3]=ve(t.broken?0:t.stiffnessLin),r.set(t.penaltyAng,Je),r[Je+3]=ve(t.broken?0:t.stiffnessAng),r.set(t.lambdaLin,ce),r[ce+3]=t.fractureLinear?-ve(t.fracture):ve(t.fracture),r.set(t.lambdaAng,Ce),r[Ce+3]=t.torqueArm,r.set(t.C0Lin,$r),r.set(t.C0Ang,Yr),r[Ve]=ve(t.yield),r[Ue]=ve(t.breakBend),r.set(t.rest??[0,0,0,1],We),r.set(t.restStart??t.rest??[0,0,0,1],rt),r.set(t.rA,je),r.set(t.rB,it)):(r[ke+3]=t.stiffness,r.set(t.rA,je),r[je+3]=t.rest,r.set(t.rB,it)),this.info.set([t instanceof ft?pi:Ki,s,o,0],e*4),this.device.queue.writeBuffer(this.jointBuffer,e*E*4,r),this.device.queue.writeBuffer(this.infoBuffer,e*16,this.info,e*4,4),this.noCollide(s,o,e)}noCollide(e,t,i){this.manifoldsValid=!1,!(e<0)&&(this.pendingEntries.push([Math.max(e,t),Math.min(e,t),i]),this.noCollideDirty=!0)}uploadStatics(){if(this.radiiDirty){let r=this.bodyCount,s=new Float64Array(r);for(let h=0;h<r;h++)s[h]=this.bodies[h].radius;let o=Ri(s),a=1/0;for(let h=0;h<r;h++)s[h]>o&&(a=Math.min(a,s[h]));let l=a===1/0?o*1.5:(o+a)/2;this.maxSmallRadius=l,this.cellSize=Math.max(2*o*(1+1e-4),.001);let d=Float64Array.from(this.bodies.slice(0,r).filter(h=>h.dynamic),h=>h.radius),c=d.length?Math.min(o,2*Ri(d)):o,f=0;for(let h=0;h<r;h++)s[h]<=c&&(f=Math.max(f,s[h]));if(this.fineCellSize=this.cellSize,this.fineRadius=l,f>0&&f*2<o){let h=1/0;for(let m=0;m<r;m++)s[m]>f&&(h=Math.min(h,s[m]));this.fineCellSize=Math.max(2*f*(1+1e-4),.001),this.fineRadius=(f+h)/2}this.coarseDynamic=this.fineCellSize<this.cellSize&&this.bodies.slice(0,r).some(h=>h.dynamic&&h.radius>this.fineRadius&&h.radius<=l),this.large=[];for(let h=0;h<r;h++)this.bodies[h].radius>l&&this.large.push(h);this.radiiDirty=!1}if(this.noCollideDirty){let r=(l,d)=>l[0]-d[0]||l[1]-d[1],s=this.releasedSlots.size?this.entries.filter(l=>!this.releasedSlots.has(l[2])):this.entries;this.releasedSlots.clear();let o=this.pendingEntries.sort(r);this.pendingEntries=[];let a=[];for(let l=0,d=0;l<s.length||d<o.length;)d>=o.length||l<s.length&&r(s[l],o[d])<=0?a.push(s[l++]):a.push(o[d++]);this.entries=a,this.noCollideDirty=!1}let{large:e,entries:t}=this;this.largeCount=e.length,this.noCollideCount=t.length;let i=new Uint32Array(Math.max(e.length+3*t.length,4));i.set(e,0),t.forEach((r,s)=>i.set(r,e.length+3*s)),this.staticBuffer.size<i.byteLength&&(this.staticBuffer.destroy(),this.staticBuffer=this.device.createBuffer({label:"statics",size:i.byteLength,usage:re()}),this.rebuildBindings()),this.device.queue.writeBuffer(this.staticBuffer,0,i)}seedFrom(e){if(this.refToGpu.some((y,b)=>y!==b))throw new Error("seedFrom needs spatialSort: false");let t=new Map(e.bodies.map((y,b)=>[y,b]));this.writeBodies(0,e.bodies);let i=0;for(let y of e.forces)(y instanceof ft||y instanceof Zt)&&this.writeJoint(i++,y,t);if(i!==this.jointCount)throw new Error("seedFrom: joints differ from the reference");let r=e.forces.filter(y=>y instanceof Ot),s=r.reduce((y,b)=>y+b.contacts.length,0);if(s>this.contactCapacity||r.length>this.manifoldCapacity)throw new Error("seedFrom: too many contacts");let o=new ArrayBuffer(Math.max(s,1)*Me*4),a=new Uint32Array(o),l=new Float32Array(o),d=new ArrayBuffer(Math.max(r.length,1)*Pe*4),c=new Uint32Array(d),f=new Float32Array(d),h=0;r.forEach((y,b)=>{c.set([t.get(y.bodyA),t.get(y.bodyB),h,y.contacts.length],b*Pe),f.set([y.basis[0],y.basis[1],y.basis[2],y.friction],b*Pe+Dt);for(let p of y.contacts){let g=h++*Me;l.set(p.rA,g+st),a[g+st+3]=p.feature>>>0|(p.stick?Jt:0),l.set([...p.rB,p.C0[0]],g+It),l.set([...p.penalty,p.C0[1]],g+Nt),l.set([...p.lambda,p.C0[2]],g+qt)}}),this.device.queue.writeBuffer(this.contactBuffers[1-this.parity],0,o),this.device.queue.writeBuffer(this.manifoldBuffers[1-this.parity],0,d);let m=new Uint32Array(16);m[1]=s,m[Lt]=r.length,this.device.queue.writeBuffer(this.counterBuffer,0,m)}sequentialColors(){let e=new Uint32Array(this.bodyCount).fill(255),t=0;for(let i=this.bodyCount-1;i>=0;i--)this.bodies[i].dynamic&&(e[i]=t++);if(t>64)throw new Error(`sequentialColors: ${t} dynamic bodies, at most ${64}`);return e}acquireHull(e){!this.hullShaders&&!this.contactShaders.custom&&(this.contactShaders.make(hs),this.hullShaders=!0);let t=this.hullSlots.get(e);if(t)return t.refs++,t.offset;let i=2+e.vertices.length/3+2*e.faces.length+Math.ceil(e.faces.reduce((o,a)=>o+a.verts.length,0)/4)+e.edges.length,r=-1,s=this.hullFree.findIndex(o=>o.size>=i);if(s>=0){let o=this.hullFree[s];r=o.offset,o.size===i?this.hullFree.splice(s,1):Object.assign(o,{offset:o.offset+i,size:o.size-i})}else r=this.hullTop,this.hullTop+=i,this.hullTop>this.hullCapacity&&this.growHulls(this.hullTop);if(r+Yi>=2**24)throw new Error("hull buffer beyond 2^24 vec4s");return this.device.queue.writeBuffer(this.hullBuffer,r*16,Zn(e,r)),this.hullSlots.set(e,{offset:r,size:i,refs:1}),r}releaseHull(e){let t=this.hullSlots.get(e);if(!t||--t.refs>0)return;this.hullSlots.delete(e),this.hullFree.push({offset:t.offset,size:t.size}),this.hullFree.sort((r,s)=>r.offset-s.offset);let i=[];for(let r of this.hullFree){let s=i[i.length-1];s&&s.offset+s.size===r.offset?s.size+=r.size:i.push({...r})}this.hullFree=i}growHulls(e){let t=this.hullCapacity;for(;t<e;)t*=2;let i=this.device.createBuffer({label:"hulls",size:t*16,usage:re()}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(this.hullBuffer,0,i,0,this.hullCapacity*16),this.device.queue.submit([r.finish()]),this.hullBuffer.destroy(),this.hullBuffer=i,this.hullCapacity=t,this.contactBuffers&&this.rebuildBindings()}addBody(e){return this.addBodies([e])}addBodies(e){let t=Math.min(e.length,this.bodyCapacity-this.bodyCount);if(t<=0)return-1;let i=this.bodyCount;return this.bodyCount+=t,this.writeBodies(i,e.slice(0,t)),this.device.queue.writeBuffer(this.colorBuffer,i*4,new Uint32Array(t).fill(255)),this.adjScan.destroy(),this.adjScan=new ut(this.device,this.adjBuffer,0,this.bodyCount+1),i}appendJoint(e,t,i,r,s,o){let a=this.jointCount;a>=this.jointCapacity&&this.allocateJoints(this.jointCapacity*2),this.jointCount++;let l=new Float32Array(E);en(l),l[ke+3]=ve(s),l[Je+3]=ve(o),l.set([i[0],i[1],i[2]],je),l.set([r[0],r[1],r[2]],it);let d=e>=0?this.bodies[e].size:[0,0,0],c=this.bodies[t].size;return l[Ce+3]=(d[0]+c[0])**2+(d[1]+c[1])**2+(d[2]+c[2])**2,this.info.set([pi,e,t,0],a*4),this.device.queue.writeBuffer(this.jointBuffer,a*E*4,l),this.device.queue.writeBuffer(this.infoBuffer,a*16,this.info,a*4,4),this.noCollide(e,t,a),a}appendJoints(e,t=1/0,i=!1){let r=e.map(o=>o.rest?Ti(o.rest,"appendJoints: rest"):null),s=this.bodyCount;for(let[o,a]of e.entries()){for(let[d,c]of[["a",a.a],["b",a.b]])if(!(Number.isInteger(c)&&c>=0&&c<s))throw new Error(`appendJoints: spec ${o}: ${d} must be the index of a body in the solver (an integer below ${s}), not ${c}`);let l=a.fracture??t;if(!(l>=0))throw new Error(`appendJoints: fracture is a force of at least 0 (a pull is limited with linear), not ${l}`);if(a.rest&&a.angular===0)throw new Error("appendJoints: rest needs an angle lock to hold it: a ball joint (angular: 0) has none");if(a.breakBend!==void 0&&(xr(a.breakBend,"appendJoints"),a.breakBend<1/0&&!(a.yield!==void 0&&a.yield<1/0)))throw new Error("appendJoints: breakBend limits how far a plastic joint bends: it needs a yield");if(a.yield!==void 0){if(!(a.yield>=0))throw new Error(`appendJoints: yield is a force of at least 0, not ${a.yield}`);if(a.angular!==void 0)throw new Error("appendJoints: yield needs a rigid angle lock (leave angular out): a ball joint has none to bend")}}return this.appendConstraints(e.length,(o,a)=>{let l=e[o],{a:d,b:c,rA:f,rB:h,angular:m}=l;en(a),a[ke+3]=3e38,a[Je+3]=m===void 0?3e38:ve(m);let y=ve(l.fracture??t);a[ce+3]=l.linear??i?-y:y,l.yield!==void 0&&(a[Ve]=ve(l.yield)),l.breakBend!==void 0&&(a[Ue]=ve(l.breakBend));let b=r[o];b&&(a.set(b,We),a.set(b,rt)),a.set([f[0],f[1],f[2]],je),a.set([h[0],h[1],h[2]],it);let[p,g]=[this.bodies[d].size,this.bodies[c].size];return a[Ce+3]=(p[0]+g[0])**2+(p[1]+g[1])**2+(p[2]+g[2])**2,[pi,d,c]})}appendSprings(e){return this.appendConstraints(e.length,(t,i)=>{let{a:r,b:s,rA:o,rB:a,stiffness:l,rest:d}=e[t];return i[ke+3]=ve(l),i.set([o[0],o[1],o[2],d],je),i.set([a[0],a[1],a[2]],it),[Ki,r,s]})}appendConstraints(e,t){let i=[];if(this.freeSlots.length)for(this.freeSlots.sort((a,l)=>l-a);i.length<e&&this.freeSlots.length;)i.push(this.freeSlots.pop());let r=e-i.length,s=this.jointCapacity;for(;this.jointCount+r>s;)s*=2;s>this.jointCapacity&&this.allocateJoints(s);for(let a=0;a<r;a++)i.push(this.jointCount++);let o=new Float32Array(e*E);for(let a=0;a<e;a++){let[l,d,c]=t(a,o.subarray(a*E,(a+1)*E));this.info.set([l,d,c,0],i[a]*4),this.releasedSlots.delete(i[a]),this.noCollide(d,c,i[a])}for(let a=0;a<e;){let l=a+1;for(;l<e&&i[l]===i[l-1]+1;)l++;this.device.queue.writeBuffer(this.jointBuffer,i[a]*E*4,o,a*E,(l-a)*E),this.device.queue.writeBuffer(this.infoBuffer,i[a]*16,this.info,i[a]*4,(l-a)*4),a=l}return i}releaseJoints(e){this.manifoldsValid=!1;let t=[...new Set(Array.from(e))].filter(r=>r<this.jointCount&&this.info[r*4]!==0).sort((r,s)=>r-s);if(!t.length)return;for(let r of t)this.info.set([0,-1,-1,0],r*4),this.releasedSlots.add(r),this.freeSlots.push(r);let i=new Float32Array(0);for(let r=0;r<t.length;){let s=r+1;for(;s<t.length&&t[s]===t[s-1]+1;)s++;i.length<(s-r)*E&&(i=new Float32Array((s-r)*E)),this.device.queue.writeBuffer(this.jointBuffer,t[r]*E*4,i,0,(s-r)*E),this.device.queue.writeBuffer(this.infoBuffer,t[r]*16,this.info,t[r]*4,(s-r)*4),r=s}this.noCollideDirty=!0}rewriteBodies(e,t){for(let i=0;i<e.length;){let r=i+1;for(;r<e.length&&e[r]===e[r-1]+1;)r++;this.writeBodies(e[i],t.slice(i,r)),this.device.queue.writeBuffer(this.colorBuffer,e[i]*4,new Uint32Array(r-i).fill(255)),i=r}}setFilters(e,t,i){this.manifoldsValid=!1;for(let r=0;r<e.length;){let s=r+1;for(;s<e.length&&e[s]===e[s-1]+1;)s++;let o=new Uint32Array(2*(s-r));for(let a=r;a<s;a++)o.set([t[a]>>>0,i[a]>>>0],2*(a-r));this.device.queue.writeBuffer(this.filterBuffer,e[r]*8,o),r=s}}setWorldAnchor(e,t){this.device.queue.writeBuffer(this.jointBuffer,(e*E+je)*4,new Float32Array([t[0],t[1],t[2]]))}disableConstraint(e){this.manifoldsValid=!1,this.device.queue.writeBuffer(this.jointBuffer,(e*E+ke)*4,new Float32Array(8)),this.device.queue.writeBuffer(this.jointBuffer,(e*E+ce)*4,new Float32Array(3)),this.device.queue.writeBuffer(this.jointBuffer,(e*E+Ce)*4,new Float32Array(3))}profileNextStep(e){this.timing&&!this.timingBusy&&(this.timingCallback=e)}writeParams(e=!1){let t=this.params,i=this.bodyCapacity,r=this.paramF32,s=this.paramU32;r[0]=t.dt,r[1]=t.gravity,r[2]=t.betaLin,r[3]=t.betaAng,r[4]=t.gamma,r[5]=t.alpha,s[6]=(t.matchNearest?es:0)|(t.faceBias?ts:0)|(t.reuseContacts?is:0)|(t.startAtRest?rs:0)|(t.massPenalty?ss:0)|(e?ns:0)|(this.useSparseColors?os:0),s[7]=this.bodyCount,s[8]=this.jointCount,s[9]=this.colorCap,r[10]=this.cellSize,s[11]=this.tableSize-1,r[12]=this.maxSmallRadius,s[13]=this.largeCount,s[14]=this.noCollideCount,s[15]=this.pairCapacity,s[16]=this.contactCapacity,s[17]=this.hashSize-1,s[18]=i+1,s[19]=2*i+1,s[20]=this.tableSize+1,s[21]=2*this.tableSize+1,s[22]=2*this.tableSize+1+i,s[23]=i,s[24]=this.colorHistOffset,s[25]=2*i,s[26]=this.colorGroups,s[27]=2*i+65,s[28]=this.colorRounds,s[29]=this.manifoldCapacity,s[30]=this.stepCount,s[31]=Br(this.primalLanes[0])|Br(this.primalLanes[1])<<8|Br(this.primalLanes[2])<<16,r[32]=t.windSpeed*Math.cos(t.windAngle),r[33]=t.windSpeed*Math.sin(t.windAngle),r[34]=0,r[35]=t.windPressure,r[36]=t.windGust,r[40]=t.up[0],r[41]=t.up[1],r[42]=t.up[2],r[43]=0,r[44]=this.fineCellSize,r[45]=this.fineRadius,r[46]=Number(this.coarseDynamic),r[47]=0,this.device.queue.writeBuffer(this.paramsBuffer,0,this.paramData)}writePassConstants(e){let t=this.colorCap+1;if((t>this.passEntries||!this.passGroup)&&(this.passBuffer?.destroy(),this.passBuffer=this.device.createBuffer({label:"pass constants",size:t*256,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.passEntries=t,this.passAlpha=NaN,this.passGroup=this.device.createBindGroup({layout:this.layouts.pass,entries:[{binding:0,resource:{buffer:this.passBuffer,size:16}}]})),this.passAlpha===e)return;let i=this.passEntries*256;i>this.passData.byteLength&&(this.passData=new ArrayBuffer(i),this.passU32=new Uint32Array(this.passData),this.passF32=new Float32Array(this.passData));let r=this.passU32,s=this.passF32;for(let o=0;o<this.passEntries;o++){let a=o*256/4;r[a]=o,s[a+1]=e}this.device.queue.writeBuffer(this.passBuffer,0,this.passData,0,i),this.passAlpha=e}reserveCollisionCapacity(e){let t=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize);if(!Number.isSafeInteger(e)||e<1||e*Me*4>t)throw new Error("Invalid collision capacity");(e>this.contactCapacity||e>this.manifoldCapacity)&&this.allocateContacts(Math.max(e,this.contactCapacity),Math.max(e,this.pairCapacity),Math.max(e,this.manifoldCapacity))}setCollisionBackend(e){if(this.destroyed)throw new Error("Solver is destroyed");if(e===this.collisionBackend)return;e?.prepare(this),this.collisionBackend?.destroy(),this.collisionBackend=e,this.manifoldsValid=!1;let t=this.device.createCommandEncoder();t.clearBuffer(this.counterBuffer),this.device.queue.submit([t.finish()])}setPass(e,t){this.passOffset[0]=t*256,e.setBindGroup(1,this.passGroup,this.passOffset,0,1)}run(e,t,i,r){r<=0||(e.setPipeline(this.pipes[t]),e.setBindGroup(0,i),e.dispatchWorkgroups(r))}runIndirect(e,t,i,r){e.setPipeline(this.pipes[t]),e.setBindGroup(0,i),e.dispatchWorkgroupsIndirect(this.argsBuffer,r*4)}step(e={}){this.collisionBackend?.prepare(this);let t=!this.collisionBackend&&!!e.reuseManifolds&&this.manifoldsValid&&!!this.pipes.reuseManifolds;(this.radiiDirty||this.noCollideDirty)&&this.uploadStatics();let i=this.params;this.fixedColors&&(this.device.queue.writeBuffer(this.colorBuffer,0,this.fixedColors),this.colorCap=Math.max(1,...this.fixedColors.map(g=>g===255?0:g+1)));let r=0;if(this.useSparseColors=!1,this.fuseSparseColors&&this.pipes.primalSparse&&this.colorCap>Wt){for(let S=0;S<this.bodyCount&&r<=1024;S++)this.bodies[S].dynamic&&r++;let g=this.tailBodies;if(this.fixedColors){g=0;for(let S=0;S<this.bodyCount;S++)this.bodies[S].dynamic&&this.fixedColors[S]!==255&&this.fixedColors[S]>=Wt&&g++}this.useSparseColors=r<=128||r<=1024&&g<=128}this.stepCount++,this.writeParams(t),this.writePassConstants(i.alpha);let s=this.parity,o=this.bodyCapacity,a=this.bodyCount,l=this.jointCount,d=this.device.createCommandEncoder({label:"avbd3d step"});t||(d.clearBuffer(this.gridBuffer,0,(2*this.tableSize+1)*4),d.clearBuffer(this.tableBuffer)),d.clearBuffer(this.adjBuffer,0,(2*o+1)*4);let c=this.timingCallback!==null&&this.timing!==null,f,h=0,m=c||this.splitPasses,y=()=>{f&&!m||(f?.end(),f=d.beginComputePass({label:m?Ut[h]:"avbd3d step",timestampWrites:c?{querySet:this.timing.querySet,beginningOfPassWriteIndex:2*h,endOfPassWriteIndex:2*h+1}:void 0}),h++)},b=this.groups;if(y(),this.run(f,"beginFrame",b.broad,1),this.collisionBackend?this.collisionBackend.encode(f,{bodies:this.bodyBuffer,params:this.paramsBuffer,counters:this.counterBuffer,statics:this.staticBuffer,joints:this.jointBuffer,filters:this.filterBuffer,contacts:this.contactBuffers[s],previousContacts:this.contactBuffers[1-s],manifolds:this.manifoldBuffers[s]}):(i.reuseContacts&&this.run(f,"updateRefs",b.refs,be(a)),this.run(f,"argsPrev",b.args,1),t?this.runIndirect(f,"reuseManifolds",b.contacts[s],6):(this.runIndirect(f,"hashInsert",b.contacts[s],6),this.run(f,"gridCount",b.broad,be(a)),this.gridScan.encode(f),this.run(f,"gridScatter",b.broad,be(a)),this.run(f,"findPairs",b.broad,be(a)),(this.coarseDynamic||this.large.some(g=>this.bodies[g]?.dynamic))&&this.run(f,"findFixedLarge",b.broad,be(a)),this.run(f,"argsPairs",b.args,1),this.runIndirect(f,"narrowphase",b.contacts[s],0))),this.run(f,"argsContacts",b.args,1),y(),this.run(f,"degreeJoints",b.topo[s],be(l)),this.runIndirect(f,"degreeContacts",b.topo[s],3),this.adjScan.encode(f),this.run(f,"fillJoints",b.topo[s],be(l)),this.runIndirect(f,"fillContacts",b.topo[s],3),this.run(f,"sortAdjacency",b.topo[s],be(a)),y(),!this.fixedColors){this.run(f,"colorCompact",b.topo[s],be(a)),this.run(f,"colorMark",b.topo[s],be(a));for(let g=0;g<this.colorRounds;g++)this.run(f,g%2===0?"colorRoundAB":"colorRoundBA",b.topo[s],be(a))}this.run(f,"colorCount",b.topo[s],this.colorGroups),this.colorHistScan.encode(f),this.run(f,"colorStarts",b.topo[s],1),this.run(f,"colorScatter",b.topo[s],this.colorGroups),this.run(f,"argsColors",b.args,1),y(),f.setBindGroup(0,b.solve[s]),this.setPass(f,0),l>0&&(f.setPipeline(this.pipes.warmStartJoints),f.dispatchWorkgroups(be(l))),f.setPipeline(this.pipes.warmStartBodies),f.dispatchWorkgroups(be(a));for(let g=0;g<i.iterations;g++){f.setPipeline(this.pipes.primal);for(let S=0;S<(this.useSparseColors?Wt:this.colorCap);S++)this.setPass(f,S),f.dispatchWorkgroupsIndirect(this.argsBuffer,(12+3*S)*4);this.useSparseColors&&(f.setPipeline(this.pipes.primalSparse),f.dispatchWorkgroupsIndirect(this.argsBuffer,816)),this.setPass(f,this.colorCap),f.setPipeline(this.pipes.dual),f.dispatchWorkgroupsIndirect(this.argsBuffer,36)}f.setPipeline(this.pipes.updateVelocities),f.dispatchWorkgroups(be(a)),f.end();let p=2*Ut.length;if(c){let{querySet:g,resolve:S,read:C}=this.timing;d.resolveQuerySet(g,0,p,S,0),d.copyBufferToBuffer(S,0,C,0,p*8)}if(this.device.queue.submit([d.finish()]),this.parity=1-s,this.manifoldsValid=!0,c){let g=this.timingCallback;this.timingCallback=null,this.timingBusy=!0;let S=this.timing.read;S.mapAsync(GPUMapMode.READ).then(()=>{let C=new BigUint64Array(S.getMappedRange()).slice();if(S.unmap(),this.timingBusy=!1,this.destroyed)return this.releaseTiming();let v=(k,M)=>Number(C[M]-C[k])/1e6,B={total:v(0,p-1)};Ut.forEach((k,M)=>B[k]=v(2*M,2*M+1)),g(B)},()=>{this.timingBusy=!1,this.destroyed&&this.releaseTiming()})}}async readBodies(){return new Float32Array(await this.read(this.bodyBuffer,this.bodyCount*N*4))}async readJoints(){return new Float32Array(await this.read(this.jointBuffer,this.jointCount*E*4))}async readCounters(){let e=new Uint32Array(await this.read(this.counterBuffer,64));return{tailBodies:e[hi],pairs:e[0],contacts:e[1],manifolds:e[Lt],overflow:e[3],clashes:e[4],colors:e[5]}}async readContactList(){let e=await this.readCounters(),t=Math.min(e.manifolds,this.manifoldCapacity),i=Math.min(e.contacts,this.contactCapacity),r=1-this.parity,[s,o]=await Promise.all([this.read(this.manifoldBuffers[r],t*Pe*4),this.read(this.contactBuffers[r],i*Me*4)]),a=new Uint32Array(s),l=new Float32Array(s),d=new Uint32Array(o),c=new Float32Array(o),f=[];for(let h=0;h<t;h++){let m=h*Pe,y=[...l.subarray(m+Dt,m+Dt+3)];for(let b=a[m+2];b<a[m+2]+(a[m+3]&15);b++){let p=b*Me,g=d[p+st+3];f.push({a:a[m],b:a[m+1],feature:(g&~(Jt|$i))>>>0,stick:(g&Jt)!==0,rolling:(g&$i)!==0,rA:[...c.subarray(p+st,p+st+3)],rB:[...c.subarray(p+It,p+It+3)],pen:[...c.subarray(p+Nt,p+Nt+3)],lam:[...c.subarray(p+qt,p+qt+3)],normal:y})}}return f}async readPairs(){let{pairs:e}=await this.readCounters();return new Uint32Array(await this.read(this.pairBuffer,Math.min(e,this.pairCapacity)*8))}jointInfo(){return this.info.subarray(0,this.jointCount*4)}adapt(e){if(this.adaptColors(e),this.fixedColors)return;let t=(o,a,l)=>(e.overflow&l)!==0||o>Xn*a?Math.max(Qn*o,1.25*a):a,i=t(e.contacts,this.contactCapacity,2),r=t(e.pairs,this.pairCapacity,1),s=t(e.manifolds,this.manifoldCapacity,4);this.capacityCanGrow(i,r,s)&&this.allocateContacts(i,r,s)}adaptColors(e){if(this.tailBodies=e.tailBodies??1/0,this.fixedColors)return;let t=e.colors;e.clashes>0&&(this.colorRounds=Math.min(32,this.colorRounds*2)),e.clashes>0||this.colorCap-t<2?(this.colorCap=Math.min(64,Math.max(t+zi+2,this.colorCap+4)),this.shrinkVotes=0):t+zi+2<this.colorCap||this.colorRounds>4?++this.shrinkVotes>=3&&(this.colorCap=Math.min(64,t+zi),this.colorRounds=Math.max(4,this.colorRounds-4),this.shrinkVotes=0):this.shrinkVotes=0}capacityCanGrow(e,t,i){let r=this.device.limits.maxStorageBufferBindingSize;return Math.min(e,r/(Me*4))>this.contactCapacity||Math.min(t,r/8)>this.pairCapacity||Math.min(i,t,r/(Pe*4))>this.manifoldCapacity}async read(e,t){if(t===0)return new ArrayBuffer(0);let i=this.device.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=this.device.createCommandEncoder();r.copyBufferToBuffer(e,0,i,0,t),this.device.queue.submit([r.finish()]),await i.mapAsync(GPUMapMode.READ);let s=i.getMappedRange().slice(0);return i.unmap(),i.destroy(),s}releaseTiming(){this.timing?.resolve.destroy(),this.timing?.read.destroy(),this.timing?.querySet.destroy()}destroy(){this.collisionBackend?.destroy(),this.collisionBackend=null,this.ownsBodyBuffer&&this.bodyBuffer.destroy();let e=[this.jointBuffer,this.infoBuffer,...this.contactBuffers,...this.manifoldBuffers,this.pairBuffer,this.tableBuffer,this.gridBuffer,this.staticBuffer,this.counterBuffer,this.argsBuffer,this.adjBuffer,this.colorBuffer,this.paramsBuffer,this.refBuffer,this.hullBuffer,this.passBuffer,this.filterBuffer];for(let t of e)t?.destroy();this.destroyed=!0,this.timingBusy||this.releaseTiming(),this.gridScan.destroy(),this.colorHistScan.destroy(),this.adjScan?.destroy()}};var Sr=4,Et=3,Ui=1,io=2,ro=`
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

const STRIDE = ${N/4}u;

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
  return ${Sr}u + 2u * (base + h);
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
  events[${Et}u * e] = bitcast<vec4f>(vec4u(kind, a, b, params.step));
  events[${Et}u * e + 1u] = vec4f(point, impulse);
  events[${Et}u * e + 2u] = vec4f(normal, 0.0);
}

/** Per pair this step: into this step's set, and a begin if it wasn't in last step's. */
@compute @workgroup_size(64)
fn touching(@builtin(global_invocation_id) id: vec3u) {
  let m = id.x;
  if (m >= min(counters[${Lt}u], params.pairs)) { return; }
  let mf = manifolds[m];
  let count = mf.ids.w & 15u;
  let a = mf.ids.x;
  let b = mf.ids.y;
  if (count == 0u || (watch[a] | watch[b]) == 0u) { return; }
  insert(params.now, a, b);
  if (has(params.prev, a, b)) { return; }
  // Where (the points' average, on a) and how hard (the normal force over the step)
  let pA = bodies[a * STRIDE + ${we/4}u].xyz;
  let qA = bodies[a * STRIDE + ${xe/4}u];
  var point = vec3f(0.0);
  var force = 0.0;
  for (var i = 0u; i < count; i++) {
    let k = contacts[mf.ids.z + i];
    point += turn(qA, k.rA) + pA;
    force += k.lam.x;
  }
  emit(${Ui}u, a, b, point / f32(count), abs(force) * params.dt, mf.geo.xyz);
}

/** Per slot of last step's set: an end if the pair isn't in this step's. */
@compute @workgroup_size(64)
fn ended(@builtin(global_invocation_id) id: vec3u) {
  if (id.x > params.mask) { return; }
  let s = slotOf(params.prev, id.x);
  let k = atomicLoad(&table[s]);
  if (k == 0u) { return; }
  let b = atomicLoad(&table[s + 1u]);
  if (!has(params.now, k - 1u, b)) { emit(${io}u, k - 1u, b, vec3f(0.0), 0.0, vec3f(0.0)); }
}
`,Vi=class{constructor(e,t,i,r,s){u(this,"device");u(this,"pipelines");u(this,"layout");u(this,"watch");u(this,"table");u(this,"events");u(this,"params");u(this,"setSlots");u(this,"capacity");u(this,"group",null);u(this,"bound",[]);u(this,"flip",0);u(this,"bodies");this.device=e,this.bodies=t,this.capacity=s,this.setSlots=2**Math.ceil(Math.log2(Math.max(64,2*r)));let o=e.createShaderModule({label:"contact events",code:ro}),a=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","storage","uniform"];this.layout=e.createBindGroupLayout({label:"contact events",entries:a.map((f,h)=>({binding:h,visibility:GPUShaderStage.COMPUTE,buffer:{type:f}}))});let l=e.createPipelineLayout({bindGroupLayouts:[this.layout]}),d=f=>e.createComputePipeline({label:`contact events ${f}`,layout:l,compute:{module:o,entryPoint:f}});this.pipelines={touching:d("touching"),ended:d("ended")};let c=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;this.watch=e.createBuffer({label:"contact watch",size:Math.max(16,i*4),usage:c}),this.table=e.createBuffer({label:"contact sets",size:(Sr+4*this.setSlots)*4,usage:c}),this.events=e.createBuffer({label:"contact events",size:s*Et*16,usage:c}),this.params=e.createBuffer({label:"contact params",size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}setWatched(e,t){e.forEach((i,r)=>this.device.queue.writeBuffer(this.watch,i*4,new Uint32Array([t[r]?1:0])))}run(e,t,i,r){let s=this.device,o=[this.bodies,e.manifolds,e.contacts,e.counters,this.watch,this.table,this.events,this.params];(!this.group||o.some((h,m)=>h!==this.bound[m]))&&(this.bound=o,this.group=s.createBindGroup({layout:this.layout,entries:o.map((h,m)=>({binding:m,resource:{buffer:h}}))})),this.flip=1-this.flip;let[a,l]=this.flip?[0,this.setSlots]:[this.setSlots,0],d=new Uint32Array([a,l,this.setSlots-1,this.capacity,t,i,0,0]);new Float32Array(d.buffer)[6]=r,s.queue.writeBuffer(this.params,0,d);let c=s.createCommandEncoder({label:"contact events"});c.clearBuffer(this.table,(Sr+2*l)*4,2*this.setSlots*4);let f=c.beginComputePass({label:"contact events"});f.setBindGroup(0,this.group),f.setPipeline(this.pipelines.touching),f.dispatchWorkgroups(Math.max(1,Math.ceil(t/64))),f.setPipeline(this.pipelines.ended),f.dispatchWorkgroups(Math.ceil(this.setSlots/64)),f.end(),s.queue.submit([c.finish()])}async read(){let e=this.device,t=16+this.capacity*Et*16,i=e.createBuffer({size:t,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),r=e.createCommandEncoder({label:"read contact events"});r.copyBufferToBuffer(this.table,0,i,0,16),r.copyBufferToBuffer(this.events,0,i,16,t-16),r.clearBuffer(this.table,0,16),e.queue.submit([r.finish()]),await i.mapAsync(GPUMapMode.READ);let s=i.getMappedRange().slice(0);i.unmap(),i.destroy();let o=new Uint32Array(s),a=new Float32Array(s),l=Math.min(o[0],this.capacity),d=[];for(let c=0;c<l;c++){let f=4+c*Et*4;d.push({kind:o[f],a:o[f+1],b:o[f+2],step:o[f+3],point:[a[f+4],a[f+5],a[f+6]],impulse:a[f+7],normal:[a[f+8],a[f+9],a[f+10]]})}return d.sort((c,f)=>c.step-f.step),{events:d,dropped:o[0]-l,full:o[1]!==0}}destroy(){for(let e of[this.watch,this.table,this.events,this.params])e.destroy()}};var kr=12,so=`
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
  let b = bitcast<u32>(p.lin.w) * ${N/4}u;
  let mass = bodies[b + ${Bt/4}u].w;
  if (mass <= 0.0) { return; }
  let v = bodies[b + ${Se/4}u];
  bodies[b + ${Se/4}u] = vec4f(v.xyz + p.lin.xyz / mass, v.w);
  // The angular impulse about the centre of mass, where the GPU has it now
  let L = p.moment.xyz - cross(bodies[b + ${we/4}u].xyz, p.offLin.xyz);
  let q = bodies[b + ${xe/4}u];
  let local = turn(vec4f(-q.xyz, q.w), L) / max(bodies[b + ${wt/4}u].xyz, vec3f(1e-12));
  let w = bodies[b + ${Ee/4}u];
  bodies[b + ${Ee/4}u] = vec4f(w.xyz + turn(q, local), w.w);
}
`,Cr=()=>({lin:[0,0,0],offLin:[0,0,0],moment:[0,0,0]});function Pr(n,e,t){for(let i=0;i<3;i++)n.lin[i]+=e[i];if(t){for(let i=0;i<3;i++)n.offLin[i]+=e[i];n.moment[0]+=t[1]*e[2]-t[2]*e[1],n.moment[1]+=t[2]*e[0]-t[0]*e[2],n.moment[2]+=t[0]*e[1]-t[1]*e[0]}}var Di=class{constructor(e,t){u(this,"device");u(this,"bodies");u(this,"pipeline");u(this,"count");u(this,"buffer",null);u(this,"group",null);u(this,"capacity",0);this.device=e,this.bodies=t,this.pipeline=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({label:"pushes",code:so}),entryPoint:"main"}}),this.count=e.createBuffer({label:"push count",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}apply(e){let t=e.size;if(!t)return;t>this.capacity&&(this.buffer?.destroy(),this.capacity=Math.max(t,2*this.capacity,64),this.buffer=this.device.createBuffer({label:"pushes",size:this.capacity*kr*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.group=this.device.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.bodies}},{binding:1,resource:{buffer:this.buffer}},{binding:2,resource:{buffer:this.count}}]}));let i=new Float32Array(t*kr),r=new Uint32Array(i.buffer),s=0;for(let[l,d]of e){let c=s++*kr;i.set(d.lin,c),r[c+3]=l,i.set(d.offLin,c+4),i.set(d.moment,c+8)}this.device.queue.writeBuffer(this.buffer,0,i),this.device.queue.writeBuffer(this.count,0,new Uint32Array([t,0,0,0]));let o=this.device.createCommandEncoder({label:"pushes"}),a=o.beginComputePass({label:"pushes"});a.setPipeline(this.pipeline),a.setBindGroup(0,this.group),a.dispatchWorkgroups(Math.ceil(t/64)),a.end(),this.device.queue.submit([o.finish()])}destroy(){this.buffer?.destroy(),this.count.destroy()}};function an(n,e=!1){let t;if(n instanceof nt)t=new nt(structuredClone(n.spec));else if(n instanceof Qi)t=new Qi(n.dimensions,n.origin,n.cell,n.grid.slice(),n.bounds,e?n.surfaceTriangles?.slice():void 0);else throw new Error("Unsupported GPU SDF: bake custom fields to voxels first");return t.bounds.min=[...n.bounds.min],t.bounds.max=[...n.bounds.max],t.convex=n.convex,t.centerOfMass=[...n.centerOfMass],t.seeds=n.seeds.map(i=>[...i]),t}var no=10,Mr=1e5,ln={density:1,friction:.5};function Ii(n){let e=Math.hypot(n[0],n[1],n[2],n[3])||1;return[n[0]/e,n[1]/e,n[2]/e,n[3]/e]}function _r(n,e){return[n[3]*e[0]+n[0]*e[3]+n[1]*e[2]-n[2]*e[1],n[3]*e[1]-n[0]*e[2]+n[1]*e[3]+n[2]*e[0],n[3]*e[2]+n[0]*e[1]-n[1]*e[0]+n[2]*e[3],n[3]*e[3]-n[0]*e[0]-n[1]*e[1]-n[2]*e[2]]}function oo(n,e){return Ii(_r([-n[0],-n[1],-n[2],n[3]],e))}function cn(n,e){let[t,i,r,s]=[n[0],n[1],n[2],n[3]],o=[2*(i*e[2]-r*e[1]),2*(r*e[0]-t*e[2]),2*(t*e[1]-i*e[0])];return[e[0]+s*o[0]+(i*o[2]-r*o[1]),e[1]+s*o[1]+(r*o[0]-t*o[2]),e[2]+s*o[2]+(t*o[1]-i*o[0])]}var Or=class{constructor(e,t,i,r,s,o=null){u(this,"world");u(this,"index");u(this,"shape");u(this,"hull");u(this,"size");u(this,"density");u(this,"massProperties");u(this,"friction");u(this,"state");u(this,"written",0);u(this,"addedAt",0);u(this,"reports");u(this,"groups");u(this,"mask");u(this,"isFixed");u(this,"isAlive",!0);u(this,"target",null);if(s.massProperties){let{mass:a,moments:l}=s.massProperties;if(!Array.isArray(l)||l.length!==3||![a,...l].every(d=>Math.fround(d)>0&&Number.isFinite(Math.fround(d))))throw new Error("Mass and principal moments must be finite and positive");this.massProperties=Object.freeze({mass:a,moments:Object.freeze([...l])})}this.world=e,this.index=t,this.shape=i,this.hull=o,this.size=r,this.density=s.density??ln.density,this.friction=s.friction??ln.friction,this.isFixed=s.fixed??!1,this.groups=s.group??1,this.mask=s.collidesWith??4294967295,this.reports=s.reportContacts??!1,this.state={position:s.position??[0,0,0],rotation:s.rotation??[0,0,0,1],velocity:s.velocity??[0,0,0],angularVelocity:s.angularVelocity??[0,0,0]}}get fixed(){return this.isFixed}get group(){return this.groups}get collidesWith(){return this.mask}setCollisionGroups(e,t=this.mask){this.groups=e,this.mask=t,this.world.refilter(this)}get reportContacts(){return this.reports}set reportContacts(e){this.reports=e,this.world.rewatch(this)}get alive(){return this.isAlive}get position(){return this.world.stateOf(this,we,3)}get rotation(){return this.world.stateOf(this,xe,4)}get velocity(){return this.world.stateOf(this,Se,3)}get angularVelocity(){return this.world.stateOf(this,Ee,3)}set(e){this.state={position:e.position??this.position,rotation:e.rotation??this.rotation,velocity:e.velocity??this.velocity,angularVelocity:e.angularVelocity??this.angularVelocity},this.world.write(this)}moveTo(e,t){if(this.isAlive){if(!this.isFixed)return this.set({position:e,rotation:t});this.world.move(this,e,t??this.state.rotation)}}setFixed(e){e!==this.isFixed&&(this.state={position:this.position,rotation:this.rotation,velocity:[0,0,0],angularVelocity:[0,0,0]},this.isFixed=e,this.world.write(this))}applyImpulse(e,t){this.isAlive&&Pr(this.world.pushesOf(this,!1),e,t)}applyAngularImpulse(e){this.isAlive&&this.world.pushesOf(this,!1).moment.forEach((t,i,r)=>r[i]+=e[i])}applyForce(e,t){this.isAlive&&Pr(this.world.pushesOf(this,!0),e,t)}applyTorque(e){this.isAlive&&this.world.pushesOf(this,!0).moment.forEach((t,i,r)=>r[i]+=e[i])}clearForces(){this.world.clearForces(this)}remove(){this.isAlive&&(this.world.assertMutableTopology(),this.isAlive=!1,this.world.removeBody(this))}},Ni=class{constructor(e,t,i,r){u(this,"world");u(this,"a");u(this,"b");u(this,"type");u(this,"anchorA");u(this,"anchorB");u(this,"breakForce");u(this,"breakOnPull");u(this,"restRotation");u(this,"yieldForce");u(this,"breakBend");u(this,"stiffness");u(this,"rest");u(this,"slot",-1);u(this,"placed",0);u(this,"state","held");u(this,"pull",0);u(this,"torque",0);u(this,"bent",0);this.world=e,this.a=t,this.b=i,this.type=r.spring?"spring":r.type??"fixed",this.anchorA=r.anchorA??[0,0,0],this.anchorB=r.anchorB??[0,0,0],this.breakForce=r.spring?1/0:r.breakForce??1/0,this.breakOnPull=r.breakOnPull??!1,this.restRotation=r.restRotation??null,this.yieldForce=r.yieldForce??1/0,this.breakBend=r.breakBend??1/0,this.stiffness=r.stiffness??1/0,this.rest=r.restLength??0}get force(){return{linear:this.pull,angular:this.torque}}get bend(){return this.bent}get breakable(){return this.breakForce<1/0||this.breakBend<1/0}update(e){this.pull=e.linear,this.torque=e.angular,this.bent=e.bend}get broken(){return this.state==="broken"}get holding(){return this.state==="held"}remove(){this.state==="held"&&(this.state="removed",this.world.removeJoint(this))}markBroken(){this.state="broken"}};var si=class n{constructor(e,t,i,r){u(this,"solver");u(this,"device");u(this,"bodyAttribute");u(this,"maxBodies");u(this,"maxSubsteps",4);u(this,"readbackEvery",0);u(this,"slots",[]);u(this,"free",[]);u(this,"appends",[]);u(this,"rewrites",new Set);u(this,"pendingJoints",[]);u(this,"joints",new Set);u(this,"placements",0);u(this,"warned",new Set);u(this,"scratch",new ti);u(this,"breakListeners",new Set);u(this,"contactListeners",new Set);u(this,"contactWatch",null);u(this,"rewatches",new Set);u(this,"reporting",new Set);u(this,"contactsLive",!1);u(this,"droppedEvents",0);u(this,"gone",[]);u(this,"contactOptions");u(this,"refilters",new Set);u(this,"moves",new Set);u(this,"sliding",new Map);u(this,"stepsThisUpdate",1);u(this,"impulses",new Map);u(this,"forces",new Map);u(this,"pusher");u(this,"raycaster",null);u(this,"snapshot");u(this,"readAt");u(this,"tracked",null);u(this,"writes",0);u(this,"steps",0);u(this,"owed",0);u(this,"reading",null);u(this,"jointsWanted",!1);u(this,"adapting",!1);u(this,"liveVersion",0);u(this,"sdfBridge",null);u(this,"sdfBindings",new Map);u(this,"sdfBroadphase",{});u(this,"sdfDirty",!1);u(this,"sdfError",null);u(this,"sdfState","off");u(this,"destroyed",!1);this.device=e,this.maxBodies=t.maxBodies,this.bodyAttribute=i,this.solver=new ri(e,this.scratch,{bodyBuffer:r,bodyCapacity:t.maxBodies}),Object.assign(this.solver.params,ji(),{dt:t.dt??1/60,iterations:t.iterations??10}),this.gravity=t.gravity??[0,-9.81,0],this.pusher=new Di(e,this.solver.bodyBuffer),this.snapshot=new Float32Array(t.maxBodies*N),this.readAt=new Float64Array(t.maxBodies).fill(-1),this.contactOptions={pairs:t.maxContactPairs??8192,events:t.maxContactEvents??4096}}static async create(e){if(!(e.maxBodies>0))throw new Error("World.create: maxBodies must be positive");if(e.renderer){let t=e.renderer;await t.init();let i=t.backend;if(!i.device)throw new Error("World.create: the renderer has no WebGPU device (WebGPU unavailable, or the WebGL fallback in use)");let r=new mi(new Float32Array(e.maxBodies*N),4);i.createStorageAttribute(r);let s=i.get(r).buffer;if(!s)throw new Error("World.create: Three.js made no GPU buffer for the bodies");return new n(i.device,e,r,s)}if(!e.device)throw new Error("World.create: pass a renderer or a device");return new n(e.device,e,null,void 0)}get gravity(){let{up:e,gravity:t}=this.solver.params;return[e[0]*t,e[1]*t,e[2]*t]}set gravity(e){let t=Math.hypot(e[0],e[1],e[2]),i=this.solver.params;i.gravity=-t,t>0&&(i.up=[-e[0]/t,-e[1]/t,-e[2]/t])}get dt(){return this.solver.params.dt}set dt(e){this.solver.params.dt=e}get iterations(){return this.solver.params.iterations}set iterations(e){this.solver.params.iterations=e}async enableSdfCollisions(e=[],t={},i={}){if(this.destroyed||this.sdfState!=="off")throw new Error("SDF collisions already enabled/preparing, or World destroyed");await this.installSdfCollisions(e,t,i)}async updateSdfCollisions(e=[],t={}){if(this.destroyed||this.sdfState!=="on"||!this.sdfBridge)throw new Error("SDF collisions must be enabled and not preparing");await this.installSdfCollisions(e,{...this.sdfBridge.params},{...this.sdfBroadphase,...t})}async installSdfCollisions(e,t,i){let r=this.sdfBridge,s={...i},o={...t};this.sdfState="preparing";try{if(s.maxPairs!==void 0&&(!Number.isSafeInteger(s.maxPairs)||s.maxPairs<1))throw new Error("Invalid SDF broadphase pair capacity");let a=new Map([...this.sdfBindings].filter(([C])=>C.alive)),l=new Set,d=new Map;for(let C of e){if(C.body.world!==this||!C.body.alive||l.has(C.body))throw new Error("Invalid or duplicate SDF body binding");l.add(C.body);let v=d.get(C.field);v||(v=an(C.field,o.meshVertexContacts),d.set(C.field,v)),a.set(C.body,{field:v,scale:C.scale,rotation:C.rotation?Ii(C.rotation):void 0})}if(this.flush(),!this.solver.bodyCount)throw new Error("SDF collisions require at least one allocated body slot");let c=new nt({kind:"sphere",radius:.05}),f=[],h=[],m=Array.from({length:this.solver.bodyCount},(C,v)=>{let B=this.slots[v];if(f.push(!!B&&a.has(B)&&a.get(B)===this.sdfBindings.get(B)),!B)return h.push(v),{field:c};let k=a.get(B);if(!k){if(B.shape==="sphere")k={field:new nt({kind:"sphere",radius:B.size[0]/2})};else if(B.shape==="box")k={field:new nt({kind:"box",halfExtents:B.size.map(M=>M/2)})};else throw new Error("SDF mode requires an explicit field for each hull in its principal-axis frame");a.set(B,k)}return k}),{SdfCollisionBridge:y}=await import("./sdf-bridge-5YKP6TTI.js");if(this.destroyed)throw new Error("World destroyed during SDF setup");let{sdfBroadphaseOptions:b}=await import("./sdf-broadphase-FFRZN224.js"),p=b(this.device,m,s).maxPairs,g=r?{...s,maxPairs:Math.max(p,r.capacity)}:s;if(this.destroyed)throw new Error("World destroyed during SDF setup");let S=await y.createAutomatic(this.solver,m,o,g);try{if(this.destroyed)throw new Error("World destroyed during SDF setup");r&&S.inheritHistory(r,f),h.length&&this.solver.setFilters(h,h.map(()=>0),h.map(()=>0)),this.solver.setCollisionBackend(S),this.sdfBridge=S,this.sdfBindings=a,this.sdfBroadphase=s,this.sdfDirty=!1,this.sdfError=null}catch(C){throw S.destroy(),C}}finally{this.sdfState=this.sdfBridge?"on":"off"}}async readSdfResults(){if(this.assertSdfReady(),!this.sdfBridge)throw new Error("SDF collisions are not enabled");return this.sdfBridge.readResults()}get sdfCollisionsEnabled(){return this.sdfBridge!==null&&!this.destroyed}get sdfCollisionsNeedUpdate(){return this.sdfDirty}get sdfCollisionCapacity(){return this.sdfBridge?.capacity??0}get sdfCollisionError(){return this.sdfError}async adaptSdfCollisions(e){let t=this.sdfBridge;if(this.destroyed||!t||this.sdfState!=="on"||this.sdfDirty)return!1;let i=e??await this.solver.readCounters();if(this.destroyed||this.sdfBridge!==t||this.sdfState!=="on"||this.sdfDirty||i.pairs<=t.capacity)return!1;let r=t.grown(i.pairs);try{this.solver.setCollisionBackend(r),this.sdfBridge=r,this.sdfError=null}catch(s){throw r.destroy(),s}return!0}disableSdfCollisions(){if(this.sdfState==="preparing")throw new Error("Await SDF setup before disabling it");this.sdfBridge&&this.solver.setCollisionBackend(null),this.sdfBridge=null,this.sdfState="off",this.sdfBindings.clear(),this.sdfDirty=!1,this.sdfError=null}assertMutableTopology(){if(this.sdfState==="preparing")throw new Error("Await SDF setup before adding or removing bodies")}assertSdfReady(){if(this.sdfState==="preparing"||this.sdfDirty)throw new Error("Await updateSdfCollisions before stepping or querying changed SDF bodies")}addBox(e){return this.add("box",e.size,e)}addSphere(e){let t=2*e.radius;return this.add("sphere",[t,t,t],e)}addHull(e){let t=e.shape??(e.points?Oi(e.points):null);if(!t)throw new Error("addHull: no hull (pass a shape, or points that aren't flat or all in one place)");let i=e.rotation??[0,0,0,1],r=e.position??[0,0,0],s=cn(i,t.center),o=[r[0]+s[0],r[1]+s[1],r[2]+s[2]],a=_r(i,t.rotation);return this.add("hull",t.size,{...e,position:o,rotation:a},t)}get hullsEnabled(){return this.solver.hulls}add(e,t,i,r=null){this.assertMutableTopology();let s=this.free.length?this.free[this.free.length-1]:this.solver.bodyCount+this.appends.length;if(s>=this.maxBodies)return null;let o=new Or(this,s,e,[t[0],t[1],t[2]],i,r);this.free.length&&this.free.pop();for(let a of this.rewrites)a.index===s&&this.rewrites.delete(a);return this.slots[s]=o,o.written=++this.writes,o.addedAt=this.steps+1,o.reportContacts&&this.rewatches.add(o),s>=this.solver.bodyCount?this.appends[s-this.solver.bodyCount]=o:this.rewrites.add(o),this.refilters.add(o),this.sdfBridge&&(this.sdfDirty=!0),this.liveVersion++,o}get bodies(){return this.slots.filter(e=>e!=null)}get version(){return this.liveVersion}write(e){e.alive&&(e.written=++this.writes,this.appends.includes(e)||this.rewrites.add(e))}removeBody(e){this.assertMutableTopology();for(let t of[...this.joints,...this.pendingJoints])(t.a===e||t.b===e)&&t.remove();this.impulses.delete(e),this.forces.delete(e),this.slots[e.index]=null,this.gone[e.index]=e,this.free.push(e.index),e.reportContacts&&this.rewatches.add(e),e.state={position:[Mr+2*e.index,Mr,Mr],rotation:[0,0,0,1],velocity:[0,0,0],angularVelocity:[0,0,0]},e.written=++this.writes,this.rewrites.add(e),this.sdfBridge&&(this.sdfDirty=!0),this.liveVersion++}addJoint(e,t,i={}){this.checkPair(e,t,"addJoint");let{rest:r,yieldForce:s,breakBend:o,...a}=i;if(i.type==="ball"&&(r!==void 0||s!==void 0||o!==void 0))throw new Error("addJoint: a ball joint has no angle lock to hold a turn or to bend: 'rest', 'yieldForce' and 'breakBend' are for fixed joints");if(s!==void 0&&!(s>=0))throw new Error(`addJoint: yieldForce is a force of at least 0, not ${s}`);if(o!==void 0&&(xr(o,"addJoint"),o<1/0&&!(s!==void 0&&s<1/0)))throw new Error("addJoint: breakBend limits how far a plastic joint bends: it needs a yieldForce");let l=i.breakForce??1/0;if(!(l>=0))throw new Error(`addJoint: breakForce is a force of at least 0, not ${l}`);let d=r==null?void 0:r==="current"?Ti(oo(e.rotation,t.rotation),"addJoint: rest 'current' (from the bodies' rotations)"):Ti(r,"addJoint: rest");s!==void 0&&s<1/0&&l<1/0&&(s>=l?this.warnOnce("never yields",`addJoint: yieldForce (${s}) is not below breakForce (${l}), so the joint breaks before it can yield and never bends: lower yieldForce, or raise breakForce`):!i.breakOnPull&&!(o!==void 0&&o<1/0)&&this.warnOnce("sudden jumps only",`addJoint: breakForce (${l}) is above yieldForce (${s}), and a joint that yields is cut back to its yield every iteration: it breaks only on a sudden jump of its torque, never under a sustained overload. Add breakBend (the bend, in radians, past which it breaks) or breakOnPull (breakForce then limits its pull too, in newtons) to have a load tear it`));let c=new Ni(this,e,t,{...a,restRotation:d,yieldForce:s,breakBend:o});return this.pendingJoints.push(c),c}addSpring(e,t,i){this.checkPair(e,t,"addSpring");let r=i.anchorA??[0,0,0],s=i.anchorB??[0,0,0],o=(f,h)=>{let m=cn(f.rotation,h),y=f.position;return[y[0]+m[0],y[1]+m[1],y[2]+m[2]]},[a,l]=[o(e,r),o(t,s)],d=i.rest??Math.hypot(a[0]-l[0],a[1]-l[1],a[2]-l[2]),c=new Ni(this,e,t,{anchorA:r,anchorB:s,stiffness:i.stiffness,restLength:d,spring:!0});return this.pendingJoints.push(c),c}warnOnce(e,t){this.warned.has(e)||(this.warned.add(e),console.warn(`three-avbd: ${t}`))}checkPair(e,t,i){if(!e.alive||!t.alive)throw new Error(`${i}: both bodies must be in the world`);if(e.world!==this||t.world!==this)throw new Error(`${i}: bodies of another world`)}onBreak(e){return this.breakListeners.add(e),()=>this.breakListeners.delete(e)}onContact(e){return this.contactListeners.add(e),()=>this.contactListeners.delete(e)}get droppedContactEvents(){return this.droppedEvents}rewatch(e){e.alive&&this.rewatches.add(e)}removeJoint(e){if(e.slot<0){this.pendingJoints=this.pendingJoints.filter(t=>t!==e);return}this.joints.delete(e),this.solver.releaseJoints([e.slot])}get stepCount(){return this.steps}update(e){this.owed+=Math.max(0,e),this.stepsThisUpdate=Math.max(1,Math.min(this.maxSubsteps,Math.floor(this.owed/this.dt)));let t=0;for(;this.owed>=this.dt&&t<this.maxSubsteps;)this.step(),this.owed-=this.dt,t++;return this.stepsThisUpdate=1,this.owed=Math.min(this.owed,this.dt),t}step(e={}){this.assertSdfReady();let t=this.moves.size>0;if(this.flush(),this.push(),this.solver.step(t?{}:e),this.steps++,this.contactWatch&&(this.reporting.size||this.contactsLive)&&(this.contactWatch.run(this.sdfBridge?.contactEventStorage()??this.solver.contactStorage,this.solver.manifoldCapacity,this.steps,this.dt),this.contactsLive=this.reporting.size>0),this.steps%no===0&&!this.adapting){this.adapting=!0;let i=this.sdfBridge,r=i?this.solver.readCounters().then(o=>this.destroyed||this.sdfBridge!==i?!1:(this.solver.adaptColors(o),this.sdfBroadphase.autoGrow!==!1&&!this.sdfError?this.adaptSdfCollisions(o):!1)):this.solver.readCounters().then(o=>{!this.destroyed&&!this.sdfBridge&&this.sdfState==="off"&&this.solver.adapt(o)});(i?r.catch(o=>{this.sdfBridge===i&&(this.sdfError=o instanceof Error?o:new Error(String(o)))}):r).finally(()=>{this.adapting=!1})}this.readbackEvery>0&&this.steps%this.readbackEvery===0&&!this.reading&&this.read(this.tracked??void 0)}pushesOf(e,t){let i=t?this.forces:this.impulses,r=i.get(e);return r||i.set(e,r=Cr()),r}move(e,t,i){if(this.appends.includes(e)||this.rewrites.has(e)){e.state={...e.state,position:t,rotation:i},e.written=++this.writes;return}e.target={position:t,rotation:Ii(i)},this.moves.add(e)}refilter(e){e.alive&&this.refilters.add(e)}clearForces(e){this.forces.delete(e)}push(){if(!this.impulses.size&&!this.forces.size)return;let e=new Map;for(let[i,r]of this.impulses)e.set(i.index,r);let t=this.dt;for(let[i,r]of this.forces){let s=e.get(i.index)??Cr();for(let o=0;o<3;o++)s.lin[o]+=r.lin[o]*t,s.offLin[o]+=r.offLin[o]*t,s.moment[o]+=r.moment[o]*t;e.set(i.index,s)}this.pusher.apply(e),this.impulses.clear()}flush(){if(this.appends.length){if(this.solver.addBodies(this.appends.map(t=>this.rigid(t)))!==this.appends[0].index)throw new Error("three-avbd: body slots out of step with the solver");this.appends=[]}if(this.rewrites.size){let e=[...this.rewrites].sort((t,i)=>t.index-i.index);this.solver.rewriteBodies(e.map(t=>t.index),e.map(t=>this.rigid(t))),this.rewrites.clear()}if(this.slide(),this.rewatches.size){let e=[...this.rewatches];this.contactWatch??(this.contactWatch=new Vi(this.device,this.solver.bodyBuffer,this.maxBodies,this.contactOptions.pairs,this.contactOptions.events));let t=e.map(i=>i.alive&&i.reportContacts);this.contactWatch.setWatched(e.map(i=>i.index),t),e.forEach((i,r)=>t[r]?this.reporting.add(i):this.reporting.delete(i)),this.rewatches.clear()}if(this.refilters.size){let e=[...this.refilters].filter(t=>t.alive).sort((t,i)=>t.index-i.index);this.solver.setFilters(e.map(t=>t.index),e.map(t=>t.group),e.map(t=>t.collidesWith)),this.refilters.clear()}if(this.pendingJoints.length){let e=this.pendingJoints;this.pendingJoints=[];try{let t=e.filter(s=>s.type==="spring"),i=e.filter(s=>s.type!=="spring"),r=(s,o)=>s.forEach((a,l)=>{a.slot=o[l],a.placed=++this.placements,this.joints.add(a)});i.length&&r(i,this.solver.appendJoints(i.map(s=>({a:s.a.index,b:s.b.index,rA:s.anchorA,rB:s.anchorB,angular:s.type==="ball"?0:void 0,fracture:s.breakForce,linear:s.breakOnPull,rest:s.restRotation??void 0,yield:s.yieldForce<1/0?s.yieldForce:void 0,breakBend:s.breakBend<1/0?s.breakBend:void 0})))),t.length&&r(t,this.solver.appendSprings(t.map(s=>({a:s.a.index,b:s.b.index,rA:s.anchorA,rB:s.anchorB,stiffness:s.stiffness,rest:s.rest}))))}finally{for(let t of e)t.slot<0&&t.remove()}}}slide(){let e=this.solver.bodyBuffer,t=(i,r,s)=>{let o=i.index*N;this.device.queue.writeBuffer(e,(o+Se)*4,new Float32Array([r[0],r[1],r[2]])),this.device.queue.writeBuffer(e,(o+Ee)*4,new Float32Array([s[0],s[1],s[2]]))};for(let[i,r]of this.sliding)r>1?this.sliding.set(i,r-1):(this.sliding.delete(i),i.alive&&!this.moves.has(i)&&(t(i,[0,0,0],[0,0,0]),i.state={...i.state,velocity:[0,0,0],angularVelocity:[0,0,0]}));for(let i of this.moves){if(!i.alive||!i.target)continue;let r=this.stepsThisUpdate*this.dt,[s,o]=[i.state.position,i.state.rotation],{position:a,rotation:l}=i.target,d=[(a[0]-s[0])/r,(a[1]-s[1])/r,(a[2]-s[2])/r],c=_r(l,[-o[0],-o[1],-o[2],o[3]]);c[3]<0&&(c=[-c[0],-c[1],-c[2],-c[3]]);let f=[2*c[0]/r,2*c[1]/r,2*c[2]/r];t(i,d,f),i.state={position:a,rotation:l,velocity:d,angularVelocity:f},i.written=++this.writes,i.target=null,this.sliding.set(i,this.stepsThisUpdate)}this.moves.clear()}rigid(e){let t=!e.alive,i=e.fixed||t?0:e.density,{position:r,rotation:s,velocity:o,angularVelocity:a}=e.state,l=t?new Ie(this.scratch,[.1,.1,.1],0,0,r):e.shape==="sphere"?gr(this.scratch,e.size[0]/2,i,e.friction,r,o):e.hull?vr(this.scratch,e.hull,i,e.friction,r,s,o):new Ie(this.scratch,e.size,i,e.friction,r,o);return!t&&!e.fixed&&e.massProperties&&(l.mass=e.massProperties.mass,l.moment.set(e.massProperties.moments)),l.positionAng.set(Ii(s)),t||l.velocityAng.set(a),this.scratch.bodies.length=0,l}async raycast(e,t,i={}){return(await this.raycasts([{origin:e,direction:t,maxDistance:i.maxDistance}],i))[0]}async raycasts(e,t={}){this.assertSdfReady(),this.flush();let i=this.slots.slice(0,this.solver.bodyCount);return this.sdfBridge||(this.raycaster??(this.raycaster=new ps(this.device))),(await(this.sdfBridge?this.sdfBridge.raycasts(e,(t.ignore??[]).map(s=>s.index),t.collidesWith??4294967295):this.raycaster.cast(this.solver.bodyBuffer,this.solver.hullStorage,this.solver.filterStorage,this.solver.bodyCount,e,(t.ignore??[]).map(s=>s.index),t.collidesWith??4294967295))).map(s=>s?{body:i[s.index]??null,distance:s.distance,point:s.point,normal:s.normal}:null)}read(e){if(this.reading)return this.reading;this.flush();let t=this.writes,i=this.jointsWanted||[...this.joints].some(s=>s.breakable||s.yieldForce<1/0);this.jointsWanted=!1;let r=this.placements;return this.reading=(async()=>{let[,s,o]=await Promise.all([this.readBodies(e,t),i?this.solver.readJoints():Promise.resolve(null),this.contactWatch?.read()??Promise.resolve(null)]);if(s){let a=[],l={linear:0,angular:0,broken:!1,rest:[0,0,0,1],bend:0};for(let d of this.joints)d.type==="spring"||d.placed>r||(rr(s,d.slot,l),d.update(l),l.broken&&d.breakable&&a.push(d));if(a.length){for(let d of a)this.joints.delete(d),d.markBroken();this.solver.releaseJoints(a.map(d=>d.slot));for(let d of a)for(let c of this.breakListeners)c(d)}}if(o){this.droppedEvents+=o.dropped;let a=(l,d)=>{let c=this.slots[l];if(c&&c.addedAt<=d)return c;let f=this.gone[l];return f&&f.addedAt<=d?f:null};for(let l of o.events){let d=l.kind===Ui?l.step:l.step-1,[c,f]=[a(l.a,d),a(l.b,d)];if(!c||!f)continue;let h={type:l.kind===Ui?"begin":"end",a:c,b:f,point:l.point,normal:l.normal,impulse:l.impulse,step:l.step};for(let m of this.contactListeners)m(h)}}})().finally(()=>this.reading=null),this.reading}async readJoints(){for(;this.reading;)await this.reading;this.jointsWanted=!0,await this.read([])}track(e){this.tracked=e}async readBodies(e,t){if(!e){let l=await this.solver.readBodies();this.snapshot.set(l),this.readAt.fill(t,0,l.length/N);return}let i=[...new Set(e.filter(l=>l.alive&&l.index<this.solver.bodyCount).map(l=>l.index))].sort((l,d)=>l-d);if(!i.length)return;let r=N*4,s=this.device.createBuffer({size:i.length*r,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),o=this.device.createCommandEncoder({label:"read bodies"});for(let l=0;l<i.length;){let d=l+1;for(;d<i.length&&i[d]===i[d-1]+1;)d++;o.copyBufferToBuffer(this.solver.bodyBuffer,i[l]*r,s,l*r,(d-l)*r),l=d}this.device.queue.submit([o.finish()]),await s.mapAsync(GPUMapMode.READ);let a=new Float32Array(s.getMappedRange().slice(0));s.unmap(),s.destroy(),i.forEach((l,d)=>{this.snapshot.set(a.subarray(d*N,(d+1)*N),l*N),this.readAt[l]=t})}stateOf(e,t,i){if(this.readAt[e.index]>=e.written){let l=e.index*N+t;return Array.from(this.snapshot.subarray(l,l+i))}let{position:r,rotation:s,velocity:o,angularVelocity:a}=e.state;return[...t===we?r:t===xe?s:t===Se?o:a]}destroy(){this.destroyed=!0,this.pusher.destroy(),this.contactWatch?.destroy(),this.solver.destroy()}};var oi=9.81,Ji=1/60,un=12,Rt=4,ni=3e38,Er=90,ao=30,lo=[60,75,90];function Rr(n,e){let t=n[e.a],i=n[e.b];return{anchorA:Vt(fi(t.rot),di(e.at,t.pos)),anchorB:Vt(fi(i.rot),di(e.at,i.pos)),rest:Vr(fi(t.rot),i.rot)}}var qi=class n{constructor(e,t,i,r,s){u(this,"world");u(this,"pieces");u(this,"welds");u(this,"bodies");u(this,"joints");u(this,"springs",[]);u(this,"loadLin");u(this,"loadAng");u(this,"strength");u(this,"yieldAt");u(this,"mass");u(this,"weldsOf");u(this,"pieceAt",new Map);u(this,"weldOf",new Map);u(this,"broken",0);u(this,"order",[]);u(this,"mending",[]);u(this,"settled",0);u(this,"waiting",null);u(this,"armed",!1);u(this,"tuning");u(this,"kept",null);u(this,"first",null);this.world=e,this.pieces=t.pieces,this.welds=t.welds,this.bodies=i,this.joints=r,this.tuning=s,this.loadLin=new Float32Array(t.welds.length),this.loadAng=new Float32Array(t.welds.length),this.strength=new Float32Array(t.welds.length),this.yieldAt=new Float32Array(t.welds.length),this.mass=new Float32Array(t.pieces.map(o=>o.size[0]*o.size[1]*o.size[2]*(o.density??At[o.mat].density)*s.density)),this.weldsOf=t.pieces.map(()=>[]),t.welds.forEach((o,a)=>{this.weldsOf[o.a].push(a),this.weldsOf[o.b].push(a)}),i.forEach((o,a)=>o&&this.pieceAt.set(o.index,a)),r.forEach((o,a)=>this.weldOf.set(o,a))}static build(e,t,i){e.gravity=[0,0,0];let r=t.pieces.map(a=>{let l=At[a.mat];return e.addBox({size:a.size,position:a.pos,rotation:a.rot,density:(a.density??(l.density||1))*i.density,friction:Math.min(1.5,l.friction*i.friction),fixed:a.fixed,group:a.mat==="ground"?1|Rt:1})}),s=t.welds.map(a=>e.addJoint(r[a.a],r[a.b],Rr(t.pieces,a))),o=new n(e,t,r,s,i);for(let a of t.welds){let l=t.pieces[a.a],d=t.pieces[a.b];l.fixed||d.fixed||!l.manual&&!d.manual||Dr(l,d)>.006&&o.springs.push(e.addSpring(r[a.a],r[a.b],{stiffness:1e-6,rest:0}))}return o}get progress(){return this.armed?1:Math.min(.99,this.settled/Er)}get pendingSettlement(){return this.waiting}settle(e){if(this.armed)return!0;if(this.waiting)return!1;for(let t=0;t<e&&this.settled<Er;t++)if(this.settled++,this.world.gravity=[0,0,-oi*Math.min(1,this.settled/ao)],this.world.step(),lo.includes(this.settled))return this.waiting=this.world.readJoints().then(()=>{this.joints.forEach((i,r)=>{if(!i)return;let s=i.force;this.loadLin[r]=Math.max(this.loadLin[r],s.linear),this.loadAng[r]=Math.max(this.loadAng[r],s.angular)}),this.waiting=this.settled>=Er?this.arm().then(()=>void(this.armed=!0)):null}),!1;return!1}async arm(){let{strength:e,rules:t}=this.tuning,i=e,r=this.world.solver,s=await r.readJoints();this.welds.forEach((a,l)=>{let d=this.joints[l];if(!d)return;let c={...ui[a.kind],...t?.[a.kind]},f=c.pull,h=f?Math.max(this.loadLin[l],this.loadAng[l]):this.loadAng[l],m=[a.a,a.b].filter(P=>!this.pieces[P].fixed),y=oi*Math.min(...m.map(P=>this.mass[P])),b=Math.min(...m.map(P=>oi*this.mass[P]*Math.max(.1,Math.hypot(...di(a.at,this.pieces[P].pos))))),p=this.pieces[a.a].size,g=this.pieces[a.b].size,S=(p[0]+g[0])**2+(p[1]+g[1])**2+(p[2]+g[2])**2,C=b/S,v=c.floor*i*(f?Math.max(y,C):C),B=Math.max(v,c.margin*e*h);this.strength[l]=B;let k=c.yieldMargin!==void 0&&c.bend!==void 0,M=k?Math.min(B*.9,Math.max((c.yieldFloor??0)*i*C,c.yieldMargin*this.loadAng[l])):ni;this.yieldAt[l]=k?M:1/0;let U=d.slot*E;s[U+ce+3]=f?-B:B,s[U+Ve]=M,s[U+Ue]=k?c.bend:ni,Object.assign(d,{breakForce:B,breakOnPull:f,yieldForce:k?M:1/0,breakBend:k?c.bend:1/0})});let o=r.jointBuffer;this.world.device.queue.writeBuffer(o,0,s.buffer,s.byteOffset,s.byteLength)}remove(){let e=this.world.solver,t=e.releaseJoints,i=[];e.releaseJoints=r=>i.push(...Array.from(r));try{for(let r of this.joints)r?.remove();for(let r of this.springs)r.remove()}finally{e.releaseJoints=t}i.length&&t.call(e,i);for(let r of this.bodies)r?.remove();this.bodies.fill(null),this.joints.fill(null)}weldOfJoint(e){return this.weldOf.get(e)??-1}markBroken(e){let t=this.weldOf.get(e)??-1;return t>=0&&this.joints[t]&&(this.joints[t]=null,this.broken++,this.order.push(t),this.wake(this.welds[t].a),this.wake(this.welds[t].b)),t}reweld(e){let t=this.welds[e],i=this.bodies[t.a],r=this.bodies[t.b];if(this.joints[e]||!i||!r)return!1;let s=Rr(this.pieces,t),o=Vt(i.rotation,s.anchorA),a=Vt(r.rotation,s.anchorB);if(Math.hypot(i.position[0]+o[0]-r.position[0]-a[0],i.position[1]+o[1]-r.position[1]-a[1],i.position[2]+o[2]-r.position[2]-a[2])>.25)return!1;let l={...ui[t.kind],...this.tuning.rules?.[t.kind]},d=this.world.addJoint(i,r,Rr(this.pieces,t));return this.joints[e]=d,this.weldOf.set(d,e),this.broken=Math.max(0,this.broken-1),this.mending.push(e),!0}keep(e=null){let t=e?[...e]:null;return this.world.solver.readJoints().then(i=>{if(this.first||(this.first=new Float32Array(this.welds.length*E),this.joints.forEach((r,s)=>{r&&r.slot>=0&&(r.slot+1)*E<=i.length&&this.first.set(i.subarray(r.slot*E,(r.slot+1)*E),s*E)})),!this.kept||!t){this.kept=Float32Array.from(i);return}if(this.kept.length<i.length){let r=new Float32Array(i.length);r.set(this.kept),this.kept=r}for(let r of t){let s=this.joints[r];if(!s)continue;let o=s.slot*E;o+E<=i.length&&this.kept.set(i.subarray(o,o+E),o)}})}recall(e){if(!this.kept)return 0;let t=this.world.solver.jointBuffer,i=0;for(let r of e){let s=this.joints[r];if(!s)continue;let o=s.slot*E;o+E>this.kept.length||(this.world.device.queue.writeBuffer(t,o*4,this.kept,o,E),i++)}return i}remakeAll(){let e=0;return this.welds.forEach((t,i)=>{!this.joints[i]&&this.reweld(i)&&e++}),this.order.length=0,e}renew(){if(!this.first||!this.kept)return!1;let e=0;for(let i of this.joints)if(i){if(i.slot<0)return!1;e=Math.max(e,(i.slot+1)*E)}if(this.rearm(),this.kept.length<e){let i=new Float32Array(e);i.set(this.kept),this.kept=i}let t=this.world.solver.jointBuffer;return this.joints.forEach((i,r)=>{if(!i)return;let s=i.slot*E;this.kept.set(this.first.subarray(r*E,(r+1)*E),s),this.world.device.queue.writeBuffer(t,s*4,this.first,r*E,E)}),!0}remake(e){let t=this.joints[e];return t?(t.remove(),this.weldOf.delete(t),this.joints[e]=null,this.broken++,this.reweld(e)):!1}holdAbout(){if(!this.mending.length)return 0;let e=new Set;for(let o of this.mending)e.add(this.welds[o].a),e.add(this.welds[o].b);for(let o=0;o<2;o++)for(let a of[...e])for(let l of this.weldsOf[a])e.add(this.welds[l].a),e.add(this.welds[l].b);let t=new Set(this.mending),i=this.world.solver.jointBuffer,r=new Float32Array([ni]),s=0;for(let o of e)for(let a of this.weldsOf[o]){if(t.has(a))continue;t.add(a);let l=this.joints[a];if(!l||!(this.strength[a]>0))continue;let d=l.slot*E;for(let c of[d+ce+3,d+Ve,d+Ue])this.world.device.queue.writeBuffer(i,c*4,r);Object.assign(l,{breakForce:1/0,breakOnPull:!1,yieldForce:1/0,breakBend:1/0}),this.mending.push(a),s++}return s}rearm(e=1/0){let t=this.world.solver.jointBuffer,i=new Float32Array(1),r=(o,a)=>{i[0]=a,this.world.device.queue.writeBuffer(t,o*4,i)},s=0;for(let o of this.mending.splice(0,e)){let a=this.joints[o];if(!a||!(this.strength[o]>0))continue;let l=this.welds[o],d={...ui[l.kind],...this.tuning.rules?.[l.kind]},c=!!d.pull,f=d.yieldMargin!==void 0&&d.bend!==void 0&&this.yieldAt[o]<1/0,h=this.strength[o],m=a.slot*E;r(m+ce+3,c?-h:h),r(m+Ve,f?this.yieldAt[o]:ni),r(m+Ue,f?d.bend:ni),Object.assign(a,{breakForce:h,breakOnPull:c,yieldForce:f?this.yieldAt[o]:1/0,breakBend:f?d.bend:1/0}),s++}return this.mending.length}cut(e){let t=this.joints[e];return t?(t.remove(),this.joints[e]=null,this.broken++,this.order.push(e),this.wake(this.welds[e].a),this.wake(this.welds[e].b),!0):!1}wake(e){let t=this.bodies[e];!t||this.pieces[e].fixed||t.applyImpulse([0,0,-this.mass[e]*.15])}holding(e){return this.weldsOf[e].filter(t=>this.joints[t])}release(e){let t=0;for(let i of this.weldsOf[e])this.cut(i)&&t++;return t}addLoose(e,t){let i=this.pieces.length;this.pieces.push({...e,id:i}),this.bodies.push(t),this.weldsOf.push([]);let r=new Float32Array(this.mass.length+1);return r.set(this.mass),r[i]=e.size[0]*e.size[1]*e.size[2]*(e.density??At[e.mat].density)*this.tuning.density,this.mass=r,this.pieceAt.set(t.index,i),i}position(e){let t=this.bodies[e];return t?t.position:this.pieces[e].pos}};var ai=40,ze=4,Wi=1.1,co=768,zr=(ai*2/ze)**2+co;function Gr(n,e,t,i){let r=i/2,s=n(e,t),o=(n(e+r,t)-n(e-r,t))/i,a=(n(e,t+r)-n(e,t-r))/i,l=Math.hypot(o,a,1),d=-o/l,c=a/l,f=1/l,h=Math.hypot(d,c,1+f),m=i*Math.min(l,1.4);return{position:[e-d*Wi/2,-t-c*Wi/2,s-f*Wi/2-.015],rotation:[-c/h,d/h,0,(1+f)/h],size:[m,m,Wi],error:Math.max(...[-r,0,r].flatMap(y=>[-r,0,r].map(b=>Math.abs(n(e+y,t+b)-s-o*y-a*b))))}}function dn(n,e,t,i){let r=Gr(n,e,t,i);if(r.error<.14||i<=1)return[r];let s=i/4;return[-s,s].flatMap(o=>[-s,s].flatMap(a=>dn(n,e+o,t+a,i/2)))}function fn(n,e){let t=[],i=new Set,r=0,s=0;function o(c){return c.map(({position:f,rotation:h,size:m})=>{let y=n.addBox({position:f,rotation:h,size:m,fixed:!0,group:Rt,collidesWith:1,friction:At.ground.friction});if(!y)throw new Error("The WebGPU floor ran out of body slots");return r++,y})}function a(c,f){for(let h of c.bodies)h.remove();r-=c.bodies.length,c.bodies=o(f)}for(let c=-ai+ze/2;c<ai;c+=ze)for(let f=-ai+ze/2;f<ai;f+=ze){let h=Gr(e.ground,c,f,ze);t.push({x:c,z:f,initial:h,bodies:o([h])})}function l(){for(let c of i)a(c,[c.initial]);i.clear(),s=0}function d(){let c=e.scars??[];if(c.length===s)return!1;c.length<s&&l();let f=c.slice(s);s=c.length;for(let h of t){let{x:m,z:y}=h;if(!f.some(g=>{let S=Math.max(0,Math.abs(m-g.x)-ze/2),C=Math.max(0,Math.abs(y-g.z)-ze/2);return Math.hypot(S,C)<=g.r*2.4}))continue;let b=dn(e.ground,m,y,ze),p=zr-r+h.bodies.length;a(h,b.length<=p?b:[Gr(e.ground,m,y,ze)]),i.add(h)}return!0}return{sync:d,reset:l,count:()=>r}}var Gt=[0,0,0],hn=([n,e,t],i)=>i.set(n,t,-e),Fr=({x:n,y:e,z:t})=>[n,-t,e],uo=()=>new Promise(n=>setTimeout(n,0));function fo(n,e,t){if(n.pieces.length!==e.length||e.some((s,o)=>s.id!==o))throw new Error("The AVBD Builder and presentation pieces must share ordered IDs");let i=new Ur;i.pieces.push(...n.pieces),i.welds.push(...n.welds);let r=[];for(let s of e){let o=i.pieces[s.id];if(!s.floor||o.fixed)continue;let[a,l,d]=o.pos,c=d-o.size[2]/2,f=i.box("ground",[a,l,c-.2],[.4,.4,.4],{fixed:!0,role:"footing"}),h=i.welds.length;i.weld(s.id,f,[a,l,c],"footing"),r.push({anchor:f,weld:h,x:a,z:-l,ground:t.ground(a,-l)})}return{layout:i,foundations:r}}async function ho(n){for(;!n.settle(6);)await(n.pendingSettlement??uo());await n.keep()}async function ll({builder:n,pieces:e,terrain:t,onFailure:i}){let r,s,o="initializing",a,l;function d(c){o==="failed"||o==="disposed"||(a=c instanceof Error?c:new Error(c?.message||String(c)),o="failed",l?.(),i?.(a))}try{let D=function(L){v.set(L.rot.x,L.rot.y,L.rot.z),C.setFromEuler(v);let{x:R,y:$,z:J,w:oe}=C;return[R,-J,$,oe]},j=function(L){return!L||o!=="ready"||e[L.id]!==L||f.pieces[L.id].fixed?null:p[L.id]},V=function(){T=!0,w=0},K=function(L){let R=j(L);return!R||B.has(L.id)?!1:(b.release(L.id),R.setFixed(!0),R.setCollisionGroups(0,0),R.reportContacts=!1,B.add(L.id),k[L.id]++,L.state="bound",V(),Be(L))},Be=function(L){let R=j(L);return!R||!B.has(L.id)?!1:(R.set({position:Fr(L.pos),rotation:D(L),velocity:Gt,angularVelocity:Gt}),!0)},Ne=function(L){let R=j(L);if(!R)return!1;B.delete(L.id),b.release(L.id),R.setFixed(!1),R.setCollisionGroups(...g[L.id]),R.reportContacts=!0;let $=L.phase??0;R.set({position:Fr(L.pos),rotation:D(L),velocity:Gt,angularVelocity:[Math.sin($)*2.4,Math.cos($)*1.9,Math.sin($*.6)*2.1]});let J=b.mass[L.id];return R.applyImpulse(Fr(L.vel).map(oe=>oe*J)),k[L.id]++,M[L.id]=0,L.state="loose",L.owner=null,_++,V(),!0},Fe=function(L,R,$,J){hn(R,L.pos),hn(J,L.vel),C.set($[0],$[2],-$[1],$[3]),v.setFromQuaternion(C),L.rot.set(v.x,v.y,v.z)},Te=function(L,R){let $=!1;for(let J of e){let{id:oe}=J;if(B.has(oe)||k[oe]!==L[oe]||f.pieces[oe].fixed)continue;let vt=p[oe],li=vt.position,Ft=vt.rotation,Tt=vt.velocity,jt=Math.hypot(...vt.angularVelocity);if(![...li,...Ft,...Tt,jt].every(Number.isFinite))throw new Error(`WebGPU returned an invalid body pose for piece ${oe}`);let ci=Math.hypot(...Tt);$||($=ci>.13||jt>.24),Fe(J,li,Ft,Tt);let pn=J.pos.distanceToSquared(J.home),mn=f.pieces[oe].rot,bn=Ft.reduce((gn,vn,An)=>gn+vn*mn[An],0),yn=Math.abs(bn)<.994;J.state==="standing"&&(pn>.12**2||yn)&&(J.state="loose"),J.state!=="standing"&&(ci>.17||jt>.28?M[oe]=0:M[oe]+=R,J.state=M[oe]>.55?"settled":"loose")}$||B.size||R===0?w=0:w+=R,w>2.5&&(T=!1)},Ze=function(L){if(o!=="ready"||!Number.isFinite(L)||L<=0)return!1;try{if(S.sync()){for(let J of h)t.ground(J.x,J.z)<J.ground-.12&&b.cut(J.weld);V()}if(!T||(G=Math.min(2*Ji,G+L),U))return!1;let R=s.update(G)*Ji;if(G=0,!R)return!1;let $=k.slice();return U=s.read(p).then(()=>{o==="ready"&&(Te($,R),x++)}).catch(d).finally(()=>{U=null}),!0}catch(R){return d(R),!1}},et=function(){if(P)return P;if(o!=="ready")return Promise.resolve(!1);o="resetting",q++,G=0,B.clear(),M.fill(0);for(let L of e){let R=f.pieces[L.id];Fe(L,R.pos,R.rot,Gt),L.state="standing",L.owner=null}return P=(async()=>{if(await U,o!=="resetting")return!1;S.reset();for(let[L,R]of p.entries()){let $=f.pieces[L],J=s.pushesOf(R,!1);J.lin.fill(0),J.offLin.fill(0),J.moment.fill(0),R.setFixed($.fixed),R.reportContacts=!1,R.setCollisionGroups(...g[L]),R.set({position:$.pos,rotation:$.rot,velocity:Gt,angularVelocity:Gt})}if(b.remakeAll(),await s.read([]),o!=="resetting")return!1;if(!b.renew())throw new Error("The AVBD weld snapshot could not be restored");return await s.read(p),o!=="resetting"?!1:(O=0,F=null,_=0,T=!1,o="ready",!0)})().catch(L=>(d(L),!1)).finally(()=>{P=null}),P},tt=function(){return I??(I=(async()=>{await(P??U);try{await r.queue.onSubmittedWorkDone()}catch{}try{s.destroy()}finally{r.destroy(),Ae=!0}})()),I},Hi=function(){return o!=="failed"&&(o="disposed"),tt()},qe=function(){let L=c.info;return{status:o,backend:"three-avbd WebGPU",adapter:{vendor:L?.vendor,architecture:L?.architecture,fallback:L?.isFallbackAdapter??null},bodies:p.length,foundations:h.length,terrainTiles:S.count(),welds:b.joints.filter(Boolean).length,broken:b.broken,held:B.size,steps:s.stepCount,reads:x,launches:_,floorContacts:O,lastFloorHeight:F,generation:q,sleeping:!T,resourcesReleased:Ae,failure:a?.message}},c=await globalThis.navigator?.gpu?.requestAdapter({powerPreference:"high-performance"});if(!c)return d(new Error("WebGPU did not provide a compute adapter")),null;r=await c.requestDevice({requiredLimits:{maxStorageBufferBindingSize:Math.min(2**30,c.limits.maxStorageBufferBindingSize),maxBufferSize:Math.min(2**30,c.limits.maxBufferSize),maxStorageBuffersPerShaderStage:Math.min(10,c.limits.maxStorageBuffersPerShaderStage)}}),r.addEventListener("uncapturederror",({error:L})=>d(L)),r.lost.then(({reason:L,message:R})=>{d(new Error(`WebGPU device lost (${L})${R?`: ${R}`:""}`))});let{layout:f,foundations:h}=fo(n,e,t),m=Math.ceil((f.pieces.length+zr)/256)*256;s=await si.create({device:r,maxBodies:m,gravity:[0,0,-oi],iterations:un,dt:Ji}),s.maxSubsteps=2;let y=s.solver;y.allocateContacts(Math.max(y.contactCapacity,m*40),Math.max(y.pairCapacity,m*12),Math.max(y.manifoldCapacity,m*8));let b=qi.build(s,f,{strength:.6,density:1,friction:1}),p=b.bodies.slice(0,e.length),g=p.map(({group:L,collidesWith:R})=>[L,R]);for(let{anchor:L}of h)b.bodies[L].setCollisionGroups(0,0);let S=fn(s,t),C=new Tr,v=new jr,B=new Set,k=new Uint32Array(e.length),M=new Float32Array(e.length),U,P,I,Ae=!1,T=!1,G=0,w=0,x=0,_=0,O=0,F=null,q=0;s.onBreak(L=>b.markBroken(L)),s.onContact(L=>{o!=="ready"||L.type!=="begin"||!(L.a.group&Rt)&&!(L.b.group&Rt)||(O++,F=L.point[2])});async function zt(){return await(I??P??U),o==="ready"}r.pushErrorScope("validation");try{await ho(b),await s.read(p)}finally{let L=await r.popErrorScope();if(L)throw new Error(L.message)}if(o==="failed")throw a;return o="ready",Te(k,0),x++,l=()=>{tt().catch(console.error)},{step:Ze,capture:K,bind:Be,launch:Ne,reset:et,flush:zt,dispose:Hi,stats:qe}}catch(c){return d(c),s?.destroy(),r?.destroy(),null}}export{ll as createNativePhysics};
