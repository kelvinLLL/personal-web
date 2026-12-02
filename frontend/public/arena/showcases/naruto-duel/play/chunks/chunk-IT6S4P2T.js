import{ba as k,ga as B,ka as b,la as P,ma as y}from"./chunk-AO4QRSUF.js";import{a as h}from"./chunk-XC2ZW2CN.js";var E=4096;function F(s){if(!s.surfaceTriangles?.length)return[];let r=new Map,a=s.surfaceTriangles;for(let e=0;e<a.length;e+=3)r.set(`${a[e]},${a[e+1]},${a[e+2]}`,[a[e],a[e+1],a[e+2]]);if(r.size>E)throw new Error(`meshVertexContacts supports at most ${E} unique surface vertices per field (got ${r.size}); decimate the source mesh`);return[...r.values()].sort((e,i)=>e[0]-i[0]||e[1]-i[1]||e[2]-i[2])}var V=()=>({optimizer:0,cacheSize:4,randomSamples:1,warmStart:!0,curvatureSampling:!0,skipConvexSamples:!0,epsilon:b(.1),alpha:b(.01),replacementThreshold:b(.01),tolerance:b(.01),maxIterations:50,stepSize:b(.1),margin:b(.02),allowedPenetration:b(.01)});var D=32,z=28,U=28,x=5,C=20,v=(s=x)=>8+s*U,Ae=v();function w(s){if(!Number.isInteger(s)||s<2||s>C)throw new Error(`SDF point capacity must be an integer 2\u2013${C}`);return s}var G=4294967295,I={box:0,sphere:1,capsule:2,cylinder:3,cone:4,torus:5,warp:6,"spike-plate":8,"spiky-wheel":9};function g(s,r){if(!s.every(Number.isFinite))throw new Error(`${r} exceeds finite float32 range`)}function ke(s,r=64*1024*1024,a=!1){if(!Number.isSafeInteger(r)||r<16)throw new Error("Invalid SDF atlas byte limit");let e=[...new Set(s)],i=new Map,t=0,u=new Map(e.map(o=>[o,a?F(o):[]]));for(let o of e){if(!(o instanceof y)&&!(o instanceof P&&Object.hasOwn(I,o.spec.kind)))throw new Error("Unsupported GPU SDF: bake custom fields to voxels first");if(i.set(o,t/4),t+=D+(o.seeds.length+u.get(o).length)*4+(o instanceof y?o.grid.length:0),!Number.isSafeInteger(t)||t*4>r||t>4294967295)throw new Error("SDF atlas exceeds byte/index limit")}let l=new Uint32Array(Math.max(4,t)),c=new Float32Array(l.buffer);for(let o of e){let d=i.get(o)*4,m=d+D,f=m+(o instanceof y?o.grid.length:0);if(l.set([o instanceof y?7:I[o.spec.kind],+o.convex,f/4,o.seeds.length],d),c.set([...o.bounds.min,o instanceof y?o.cell:0],d+8),c.set([...o.bounds.max,0],d+12),c.set([...o.centerOfMass,0],d+16),o instanceof y)l.set([m/4,...o.dimensions],d+4),c.set(o.origin,d+28),c.set(o.grid,m);else{let n=o.spec;if(n.kind==="box")c.set(n.halfExtents,d+20);else if(n.kind==="sphere")c[d+20]=n.radius;else if(n.kind==="capsule")c.set([n.radius,n.halfLength],d+20);else if(n.kind==="cone"||n.kind==="cylinder")c.set([n.radius,n.halfHeight],d+20);else if(n.kind==="torus")c.set([n.majorRadius,n.minorRadius],d+20);else if(n.kind==="spike-plate"){if(n.count>=2**24)throw new Error("GPU SDF spike count exceeds exact float32 range");c.set([...n.halfExtents,n.count],d+20),c.set([n.spikeRadius,n.minHeight,n.maxHeight,0],d+24)}else if(n.kind==="spiky-wheel"){if(n.spikes>=2**24)throw new Error("GPU SDF spike count exceeds exact float32 range");c.set([n.hubRadius,n.hubHalfWidth,n.spikeRadius,n.spikeHalfHeight],d+20),c[d+24]=n.spikes}else n.kind==="warp"&&(c.set([...n.halfExtents,n.k],d+20),l[d+24]=n.type)}o.seeds.forEach((n,S)=>c.set(n,f+4*S));let p=u.get(o);l[d+15]=p.length,p.forEach((n,S)=>c.set(n,f+4*(o.seeds.length+S))),g(c.subarray(d+8,d+24),"SDF header"),g(c.subarray(d+28,d+32),"SDF origin"),l[d]!==6&&g(c.subarray(d+24,d+28),"SDF secondary parameters"),g(c.subarray(m,f+(o.seeds.length+u.get(o).length)*4),"SDF grid/seeds")}return{data:l,offsets:i}}function Be(s,r){let a=new Uint32Array(Math.max(4,s.length*z)),e=new Float32Array(a.buffer);return s.forEach((i,t)=>{let u=t*z,l=r.offsets.get(i.field);if(l===void 0)throw new Error("Body field is absent from SDF atlas");let c=Math.fround(i.scale);if(!Number.isFinite(c)||c<=0||Math.abs(Math.hypot(...i.orientation)-1)>1e-4)throw new Error("Invalid GPU SDF body transform");let o=i.bounds;e.set([...i.position,i.scale,...i.orientation,...i.velocity,+i.isStatic,...i.angularVelocity,0,...o.min,0,...o.max,0,0,0,0,1],u),g(e.subarray(u,u+z),"SDF body"),a[u+15]=l}),a}function Ee(s,r,a){let e=new Uint32Array(Math.max(4,s.length*4)),i=new Set;return s.forEach((t,u)=>{if(![t.a,t.b].every(l=>Number.isSafeInteger(l)&&l>=0&&l<r)||t.a===t.b)throw new Error("Invalid SDF pair body IDs");if(!Number.isSafeInteger(t.key)||t.key<0||t.key>=G||i.has(t.key))throw new Error("SDF pair keys must be unique uint32 IDs");if(t.previous!==void 0&&(!Number.isInteger(t.previous)||t.previous<0||t.previous>=a))throw new Error("Invalid previous SDF pair slot");i.add(t.key),e.set([t.a,t.b,t.key,t.previous??G],u*4)}),e}function Fe(s,r,a,e=V(),i=x){if(!Number.isInteger(s)||s<0||s>4294967295||!Number.isInteger(r)||r<0||r>4294967295||!Number.isFinite(a)||a<0)throw new Error("Invalid SDF dispatch parameters");if(w(i),![0,1,2].includes(e.optimizer))throw new Error(`Unknown SDF optimizer ${e.optimizer}`);if(e.optimizer===2&&!(Math.fround(e.stepSize)>0&&Number.isFinite(Math.fround(e.stepSize))))throw new Error("SDF gradient descent needs a finite positive stepSize");if(!Number.isInteger(e.cacheSize)||e.cacheSize<0||e.cacheSize>i-1||!Number.isInteger(e.randomSamples)||e.randomSamples<0||e.cacheSize+e.randomSamples>i||!Number.isInteger(e.maxIterations)||e.maxIterations<1||e.maxIterations>512)throw new Error(`This GPU SDF pass supports at most ${i-1} cached/${i} total samples and 1\u2013512 iterations`);if(!(e.epsilon===0||Math.fround(e.epsilon)>0)||![e.tolerance].every(l=>Math.fround(l)>0&&Number.isFinite(Math.fround(l)))||![e.epsilon,e.alpha,e.margin,e.replacementThreshold].every(l=>l>=0&&Number.isFinite(Math.fround(l))))throw new Error("Invalid SDF collision distances");let t=new Uint32Array(20),u=new Float32Array(t.buffer);return t.set([s,r,e.cacheSize,e.randomSamples]),u.set([a,e.epsilon,e.alpha,e.tolerance],4),u.set([e.margin,e.replacementThreshold,+(e.signedSeparation??!1),+(e.meshVertexContacts??!1)],8),t.set([e.maxIterations,+e.warmStart,+e.curvatureSampling,+e.skipConvexSamples],12),t[16]=e.optimizer,u[17]=e.optimizer===2?e.stepSize:0,t[18]=+(e.optimizer===2&&(e.sgdGradientStopOnly??!1)),g(u.subarray(4,12),"SDF parameters"),t}function Ve(s,r,a=x){let e=v(w(a));if(!Number.isSafeInteger(r)||r<0||s.byteLength<r*e*4)throw new Error("SDF result buffer too short");let i=new Uint32Array(s),t=new Float32Array(s),u=[];for(let l=0;l<r;l++){let c=l*e,o=i[c+3];if(o>a)throw new Error("Invalid SDF result count");let d=[];for(let m=0;m<o;m++){let f=c+8+m*U;g(t.subarray(f,f+16),"SDF output"),d.push({x:Array.from(t.slice(f,f+3)),depth:t[f+3],normal:Array.from(t.slice(f+4,f+7)),separation:t[f+7],anchorA:Array.from(t.slice(f+8,f+11)),anchorB:Array.from(t.slice(f+12,f+15)),rank:t[f+15],active:!!i[f+16],cached:!!i[f+17],id:i[f+18]})}u.push({a:i[c],b:i[c+1],key:i[c+2],queries:i[c+4],iterations:i[c+5],points:d})}return u}var M=(s=x)=>`
${k}
struct SdfBody { position: vec4f, rotation: vec4f, velocity: vec4f, omega: vec4f, lo: vec4f, hi: vec4f, anchorRotation: vec4f }
struct Point { x: vec4f, normal: vec4f, anchorA: vec4f, anchorB: vec4f, flags: vec4u, ellipsoidA: vec4f, ellipsoidB: vec4f }
struct Result { identity: vec4u, stats: vec4u, points: array<Point,${s}> }
// counts: bodies, pair capacity, cell table size, cache table size.
// offsets: next links, large head, pair counter, cache table. The next two words
// after the pair counter hold tested pairs and large-body count.
struct BroadParams { counts: vec4u, offsets: vec4u, distances: vec4f }
@group(0) @binding(0) var<uniform> params: Params;
@group(0) @binding(1) var<uniform> broad: BroadParams;
@group(0) @binding(2) var<storage,read> bodies: array<SdfBody>;
@group(0) @binding(3) var<storage,read_write> grid: array<atomic<u32>>;
@group(0) @binding(4) var<storage,read_write> pairs: array<vec4u>;
@group(0) @binding(5) var<storage,read> previous: array<Result>;
@group(0) @binding(6) var<storage,read> statics: array<u32>;
@group(0) @binding(7) var<storage,read> joints: array<Joint>;
@group(0) @binding(8) var<storage,read> filters: array<vec2u>;
@group(0) @binding(9) var<storage,read_write> counters: array<atomic<u32>>;
const EMPTY=0xffffffffu;
${B}
fn mixHash(value: u32) -> u32 {
  var x=value; x=(x^(x>>16u))*0x7feb352du; x=(x^(x>>15u))*0x846ca68bu; return x^(x>>16u);
}
fn pairHash(a:u32,b:u32) -> u32 { return mixHash(a^mixHash(b)); }
fn cell(i:u32) -> vec3i {
  let p=(bodies[i].lo.xyz*0.5+bodies[i].hi.xyz*0.5)/broad.distances.x;
  // Saturation preserves correctness (aliases are AABB-tested), avoids int overflow
  // in neighbour offsets, but remote saturated regions can lose spatial efficiency.
  return vec3i(clamp(floor(p),vec3f(-1e9),vec3f(1e9)));
}
fn bucket(c:vec3i) -> u32 { return mixHash((bitcast<u32>(c.x)*0x8da6b343u)^(bitcast<u32>(c.y)*0xd8163841u)^(bitcast<u32>(c.z)*0xcb1ab31fu))&(broad.counts.z-1u); }
fn large(i:u32) -> bool { return any(bodies[i].hi.xyz-bodies[i].lo.xyz+vec3f(broad.distances.y)>vec3f(broad.distances.x)); }
@compute @workgroup_size(64) fn clearGrid(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x;
  if(i<arrayLength(&grid)) { atomicStore(&grid[i],EMPTY); }
  if(i<broad.counts.y) { pairs[i]=vec4u(EMPTY); }
  // These words are assigned only by their own invocation, never by a racing clear.
  if(i>=broad.offsets.z && i<=broad.offsets.z+2u) { atomicStore(&grid[i],0u); }
}
@compute @workgroup_size(64) fn buildGrid(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x; if(i>=broad.counts.x) { return; }
  var head=bucket(cell(i));
  if(large(i)) { head=broad.offsets.y; atomicAdd(&grid[broad.offsets.z+2u],1u); }
  let old=atomicExchange(&grid[head],i); atomicStore(&grid[broad.offsets.x+i],old);
}
@compute @workgroup_size(64) fn cachePairs(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x; if(i>=broad.counts.y) { return; }
  let p=previous[i].identity;
  if(p.x>=broad.counts.x || p.x<=p.y) { return; }
  var h=pairHash(p.x,p.y)&(broad.counts.w-1u);
  for(var probe=0u;probe<2u*broad.counts.w;probe++) {
    let result=atomicCompareExchangeWeak(&grid[broad.offsets.w+h],EMPTY,i);
    if(result.exchanged) { return; }
    if(result.old_value!=EMPTY) { h=(h+1u)&(broad.counts.w-1u); }
  }
  atomicOr(&counters[C_OVERFLOW],1u);
}
fn previousSlot(a:u32,b:u32) -> u32 {
  var h=pairHash(a,b)&(broad.counts.w-1u);
  for(var probe=0u;probe<broad.counts.w;probe++) {
    let i=atomicLoad(&grid[broad.offsets.w+h]); if(i==EMPTY) { return EMPTY; }
    if(all(previous[i].identity.xy==vec2u(a,b))) { return i; }
    h=(h+1u)&(broad.counts.w-1u);
  }
  return EMPTY;
}
fn candidate(i:u32,j:u32) {
  let a=max(i,j); let b=min(i,j); atomicAdd(&grid[broad.offsets.z+1u],1u);
  let ba=bodies[a]; let bb=bodies[b]; let fa=filters[a]; let fb=filters[b];
  if((ba.velocity.w!=0.0&&bb.velocity.w!=0.0) || (fa.x&fb.y)==0u || (fb.x&fa.y)==0u ||
    any(ba.lo.xyz>bb.hi.xyz+vec3f(broad.distances.y)) || any(bb.lo.xyz>ba.hi.xyz+vec3f(broad.distances.y)) || ignored(a,b)) { return; }
  let slot=atomicAdd(&grid[broad.offsets.z],1u);
  if(slot>=broad.counts.y) {
    atomicOr(&counters[C_OVERFLOW],1u); atomicAdd(&counters[C_PAIRS],1u); return;
  }
  // The hash is a sampling key; exact (a,b) is the identity, even on hash collision.
  pairs[slot]=vec4u(a,b,pairHash(a,b),previousSlot(a,b));
}
@compute @workgroup_size(64) fn findPairs(@builtin(global_invocation_id) id:vec3u) {
  let i=id.x; if(i>=broad.counts.x) { return; }
  let isLarge=large(i);
  if(!isLarge) {
    let c=cell(i);
    for(var z=-1;z<=1;z++) { for(var y=-1;y<=1;y++) { for(var x=-1;x<=1;x++) {
      let neighbor=c+vec3i(x,y,z); var j=atomicLoad(&grid[bucket(neighbor)]);
      while(j!=EMPTY) {
        if(i>j && all(cell(j)==neighbor)) { candidate(i,j); }
        j=atomicLoad(&grid[broad.offsets.x+j]);
      }
    } } }
  }
  var j=atomicLoad(&grid[broad.offsets.y]);
  while(j!=EMPTY) {
    if(!isLarge || i>j) { candidate(i,j); }
    j=atomicLoad(&grid[broad.offsets.x+j]);
  }
}
`,Ue=M();var A=s=>2**Math.ceil(Math.log2(Math.max(2,s)));function Oe(s,r,a){let e=r.length,i=Math.min(s.limits.maxBufferSize,s.limits.maxStorageBufferBindingSize),t=w(a.maxPointsPerPair??x),u=Math.min(Math.floor(i/(v(t)*4)),s.limits.maxComputeWorkgroupsPerDimension*64),l=a.maxPairs??Math.max(1,Math.min(e*(e-1)/2,Math.max(64,e*8),u)),c=r.map(p=>Math.hypot(...p.field.bounds.max.map((n,S)=>n-p.field.bounds.min[S]))*(p.scale??1)).sort((p,n)=>p-n),o=Math.fround(a.cellSize??c[Math.floor(e/2)]);if(!Number.isSafeInteger(l)||l<1||l>u)throw new Error("Invalid SDF broadphase pair capacity");if(!(o>0)||!Number.isFinite(o))throw new Error("Invalid SDF broadphase cell size");let d=A(e*2),m=A(l*2),f=d+e+4+m;if(f*4>i||Math.ceil(Math.max(f,l)/64)>s.limits.maxComputeWorkgroupsPerDimension)throw new Error("SDF spatial grid exceeds device limits");return{maxPairs:l,maxPoints:t,cellSize:o,tableSize:d,cacheSize:m,words:f}}var _=class s{constructor(r,a,e,i,t){h(this,"grid");h(this,"uniform");h(this,"layout");h(this,"pipelines");h(this,"device");h(this,"size");h(this,"bodyCount");h(this,"disposed",!1);this.device=r,this.bodyCount=a,this.size=e,this.layout=i,this.pipelines=t,this.grid=r.createBuffer({label:"sdf spatial grid/cache",size:e.words*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});try{this.uniform=r.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}catch(u){throw this.grid.destroy(),u}}static async create(r,a,e){let i=r.createShaderModule({label:"sdf spatial broadphase",code:M(e.maxPoints)}),t=await i.getCompilationInfo(),u=t.messages.filter(m=>m.type==="error");if(u.length)throw new Error(u.map(m=>m.message).join(`
`));let l=["uniform","uniform","read-only-storage","storage","storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage"],c=r.createBindGroupLayout({entries:l.map((m,f)=>({binding:f,visibility:GPUShaderStage.COMPUTE,buffer:{type:m}}))}),o=r.createPipelineLayout({bindGroupLayouts:[c]}),d=[];for(let m of["clearGrid","buildGrid","cachePairs","findPairs"])d.push(await r.createComputePipelineAsync({layout:o,compute:{module:i,entryPoint:m}}));return new s(r,a,e,c,d)}resized(r){let a=A(r*2),e=this.size.tableSize+this.bodyCount+4+a,i=Math.min(this.device.limits.maxBufferSize,this.device.limits.maxStorageBufferBindingSize);if(!Number.isSafeInteger(r)||r<this.size.maxPairs||r*v(this.size.maxPoints)*4>i||e*4>i||Math.ceil(Math.max(e,r)/64)>this.device.limits.maxComputeWorkgroupsPerDimension)throw new Error("SDF growth exceeds device limits");return new s(this.device,this.bodyCount,{...this.size,maxPairs:r,cacheSize:a,words:e},this.layout,this.pipelines)}encode(r,a,e,i){if(this.disposed)throw new Error("SDF spatial broadphase disposed");let t=this.size,u=this.bodyCount,l=new Uint32Array(12),c=new Float32Array(l.buffer);l.set([u,t.maxPairs,t.tableSize,t.cacheSize,t.tableSize,t.tableSize+u,t.tableSize+u+1,t.tableSize+u+4]),c.set([t.cellSize,i],8),this.device.queue.writeBuffer(this.uniform,0,l);let o=[a.params,this.uniform,e.storage.bodies,this.grid,e.storage.pairs,e.storage.current,a.statics,a.joints,a.filters,a.counters],d=this.device.createBindGroup({layout:this.layout,entries:o.map((m,f)=>({binding:f,resource:{buffer:m}}))});r.setBindGroup(0,d),[Math.max(t.words,t.maxPairs),u,t.maxPairs,u].forEach((m,f)=>{r.setPipeline(this.pipelines[f]),r.dispatchWorkgroups(Math.ceil(m/64))})}async readStats(){if(this.disposed)throw new Error("SDF spatial broadphase disposed");let r=this.device.createBuffer({size:12,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let a=this.device.createCommandEncoder();a.copyBufferToBuffer(this.grid,(this.size.tableSize+this.bodyCount+1)*4,r,0,12),this.device.queue.submit([a.finish()]),await r.mapAsync(GPUMapMode.READ);let e=new Uint32Array(r.getMappedRange());return{pairs:e[0],testedPairs:e[1],largeBodies:e[2],capacity:this.size.maxPairs,cellSize:this.size.cellSize}}finally{r.destroy()}}destroy(){this.disposed||(this.disposed=!0,this.grid.destroy(),this.uniform.destroy())}};export{V as a,z as b,x as c,v as d,w as e,ke as f,Be as g,Ee as h,Fe as i,Ve as j,Oe as k,_ as l};
