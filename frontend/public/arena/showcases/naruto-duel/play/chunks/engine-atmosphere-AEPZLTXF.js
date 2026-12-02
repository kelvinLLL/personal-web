import{b as le,d as Ge}from"./chunk-X27V22ZI.js";import{A as Se,B as j,C as Te,G as ke,H as Ae,N as Me,O as oe,P as ee,U as Pe,ba as Ne,c as he,da as De,e as de,g as me,h as pe,i as ne,ia as Fe,j as ge,l as ye,m as we,n as xe,o as be,p as ze,r as Ee,s as Ce,t as He,v as U,w as z,x as Re}from"./chunk-4EBUER3D.js";var te=new U;function B(f,t,l,i,o,r){let a=2*Math.PI*o/4,n=Math.max(r-2*o,0),d=Math.PI/4;te.copy(t),te[i]=0,te.normalize();let s=.5*a/(a+n),h=1-te.angleTo(f)/d;return Math.sign(te[l])===1?h*s:n/(a+n)+s+s*(1-h)}var re=class f extends Pe{constructor(t=1,l=1,i=1,o=2,r=.1){let a=o*2+1;if(r=Math.min(t/2,l/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:l,depth:i,segments:o,radius:r},a===1)return;let n=this.toNonIndexed();this.index=null,this.attributes.position=n.attributes.position,this.attributes.normal=n.attributes.normal,this.attributes.uv=n.attributes.uv;let d=new U,s=new U,h=new U(t,l,i).divideScalar(2).subScalar(r),k=this.attributes.position.array,M=this.attributes.normal.array,y=this.attributes.uv.array,u=k.length/6,m=new U,N=.5/a;for(let C=0,x=0;C<k.length;C+=3,x+=2)switch(d.fromArray(k,C),s.copy(d),s.x-=Math.sign(s.x)*N,s.y-=Math.sign(s.y)*N,s.z-=Math.sign(s.z)*N,s.normalize(),k[C+0]=h.x*Math.sign(d.x)+s.x*r,k[C+1]=h.y*Math.sign(d.y)+s.y*r,k[C+2]=h.z*Math.sign(d.z)+s.z*r,M[C+0]=s.x,M[C+1]=s.y,M[C+2]=s.z,Math.floor(C/u)){case 0:m.set(1,0,0),y[x+0]=B(m,s,"z","y",r,i),y[x+1]=1-B(m,s,"y","z",r,l);break;case 1:m.set(-1,0,0),y[x+0]=1-B(m,s,"z","y",r,i),y[x+1]=1-B(m,s,"y","z",r,l);break;case 2:m.set(0,1,0),y[x+0]=1-B(m,s,"x","z",r,t),y[x+1]=B(m,s,"z","x",r,i);break;case 3:m.set(0,-1,0),y[x+0]=1-B(m,s,"x","z",r,t),y[x+1]=1-B(m,s,"z","x",r,i);break;case 4:m.set(0,0,1),y[x+0]=1-B(m,s,"x","y",r,t),y[x+1]=1-B(m,s,"y","x",r,l);break;case 5:m.set(0,0,-1),y[x+0]=B(m,s,"x","y",r,t),y[x+1]=1-B(m,s,"y","x",r,l);break}}static fromJSON(t){return new f(t.width,t.height,t.depth,t.segments,t.radius)}};var Ie=`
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
`;var We=new U(-.5,.56,-.66).normalize(),ie={x0:-128,z0:-128,size:256},L=(f,t=1)=>new j(f).multiplyScalar(t);function Le(){let f={uNow:{value:0},uSun:{value:We.clone()},uSunCol:{value:L("#fff0d2",1.22)},uSkyCol:{value:L("#7c92ff",.72)},uHaze:{value:L("#8fbdf6")},uHazeSun:{value:L("#e9e2d2")},uAirK:{value:.0044},uWind:{value:new z(.86,.5,.55,0)},uPush:{value:[new z(0,0,1,0),new z(0,0,1,0),new z(0,0,1,0),new z(0,0,1,0)]},uRide:{value:Array.from({length:16},()=>new Re)},tHeight:{value:null},tKind:{value:null},tState:{value:null},tTrees:{value:null},tRunes:{value:null},uLamp:{value:[0,1,2,3].map(()=>new z(0,-999,0,1))},uLampCol:{value:[0,1,2,3].map(()=>new U)},uGust:{value:new z(0,0,1,0)},uGustDir:{value:new He(1,0)},uGustTail:{value:0},uLampOn:{value:0},uShock:{value:new z(0,0,0,0)},uHole:{value:new z(0,0,0,0)},uTwist:{value:new z(0,0,1,0)},uCut:{value:new z(0,1,0,-1e4)},uCutGlow:{value:new z(0,.07,0,0)},uCutO:{value:new z},uCutA:{value:new z(1,0,0,0)},uCutB:{value:new z(0,0,1,0)},uSeal:{value:new z(0,0,1,0)},uSealCol:{value:new U(1,1,1)},uSealSides:{value:3},uRing:{value:[0,1,2,3,4,5].map(()=>new z(0,0,1,0))},uRingCol:{value:[0,1,2,3,4,5].map(()=>new U(1,1,1))},uRingSides:{value:[3,3,3,3,3,3]},uMap:{value:new z(ie.x0,ie.z0,1/ie.size,ie.size)},uG1:{value:L("#56b23a")},uG2:{value:L("#8cc63a")},uG3:{value:L("#cfd058")},uG4:{value:L("#2a8c46")},uEarth:{value:L("#d4a468")},uSand:{value:L("#d9c896")},uAsh:{value:L("#2a2622")},uFrost:{value:L("#dff2ff")}},t=512,l=new Float32Array(t*3*4);for(let o=0;o<t;o++)l[(2*t+o)*4+3]=1;let i=new oe(l,t,3,ze,be);return i.magFilter=i.minFilter=ye,i.needsUpdate=!0,f.tParts={value:i},{uniforms:f,parts:{data:l,tex:i,W:t},share(o){for(let r of Object.keys(f))o.uniforms[r]=f[r]}}}var V=`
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
`,ce=`
uniform sampler2D tKind; uniform sampler2D tState;
uniform vec3 uG1; uniform vec3 uG2; uniform vec3 uG3; uniform vec3 uG4; uniform vec3 uEarth; uniform vec3 uSand; uniform vec3 uAsh; uniform vec3 uFrost;
vec2 mapUv(vec2 xz) { return (xz - uMap.xy) * uMap.z; }
// what has been done to the ground at a place (its edges are ragged: it is read a little to one side, differently everywhere)
vec4 stateAt(vec2 xz) { return texture2D(tState, mapUv(xz + vec2(sin(xz.y * 1.31 + sin(xz.x * 0.53) * 2.0), sin(xz.x * 1.17 + sin(xz.y * 0.61) * 2.0)) * 0.55 + vec2(sin(xz.y * 4.3), sin(xz.x * 3.9)) * 0.16)); }
// A seal: the circle a spell draws on the ground where it works. Rings, a three-cornered figure turning inside
// them, and runes round the rim, in light.
uniform vec4 uSeal; uniform vec3 uSealCol; uniform float uSealSides; uniform vec4 uRing[6]; uniform vec3 uRingCol[6]; uniform float uRingSides[6]; uniform sampler2D tRunes;
`+Ie+`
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
`;function Qe(f,{side:t=he,vertexPars:l="",vertex:i="",fragmentPars:o="",fragment:r="",key:a,vertexColors:n=!1,alphaToCoverage:d=!1}){let s=new De({side:t,vertexColors:!1,alphaToCoverage:d});return s.onBeforeCompile=h=>{f.share(h),h.vertexShader=V+ce+l+`
`+h.vertexShader.replace("#include <begin_vertex>",i),h.fragmentShader=V+ce+o+`
`+h.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
  normal = directionalLights[0].direction;`).replace("#include <opaque_fragment>",r)},s.customProgramCacheKey=()=>a,s}var Ue=`
vec3 fireCol(float hot) {
  vec3 c = mix(vec3(0.6, 0.03, 0.0), vec3(1.0, 0.24, 0.02), smoothstep(0.0, 0.32, hot));
  c = mix(c, vec3(1.0, 0.6, 0.1), smoothstep(0.28, 0.62, hot));
  c = mix(c, vec3(1.0, 0.92, 0.6), smoothstep(0.62, 0.98, hot));
  // (its heart is brighter than a screen can show: the page lets that glow)
  return c * (1.0 + 1.6 * hot * hot);
}
`;var je=V+`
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
  }`,Ve=V+Ue+`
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
  }`,qe=V+`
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
  }`,ae=class{constructor(t,l){this.cap=t,this.n=0,this.now=0,this.grave=[];let i=r=>new Float32Array(t*r);Object.assign(this,{p:i(3),v:i(3),life:i(1),max:i(1),size:i(2),col:i(4),kind:i(1),seed:i(1),rot:i(2),drag:i(1),grav:i(1),wind:i(1)});let o=new Fe;o.setAttribute("position",new Ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),this.iA=new ee(i(4),4),this.iB=new ee(i(4),4),this.iC=new ee(i(4),4),this.iD=new ee(i(3),3);for(let r of[this.iA,this.iB,this.iC,this.iD])r.setUsage(Ee);o.setAttribute("iA",this.iA),o.setAttribute("iB",this.iB),o.setAttribute("iC",this.iC),o.setAttribute("iD",this.iD),o.instanceCount=0,this.geometry=o,this.mesh=new Me(o,new Ne({vertexShader:je,fragmentShader:l?Ve:qe,transparent:!0,depthWrite:!1,side:de,blending:me,blendSrc:ne,blendDst:ge,blendSrcAlpha:pe,blendDstAlpha:ne})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=l?8:7}add(t){if(this.n>=this.cap)return;let l=this.n++;this.p.set([t.x,t.y,t.z],l*3),this.v.set([t.vx??0,t.vy??0,t.vz??0],l*3),this.life[l]=0,this.max[l]=t.life??1;let i=t.size??.3;this.size.set(Array.isArray(i)?i:[i,i],l*2);let o=t.colour??[1,1,1];this.col.set([o[0],o[1],o[2],t.alpha??1],l*4),this.kind[l]=t.kind??0,this.seed[l]=Math.random(),this.rot.set([t.rot??(Math.random()-.5)*.6,t.spin??0],l*2),this.drag[l]=t.drag??0,this.grav[l]=t.grav??0,this.wind[l]=t.wind??0}update(t,l,i,o){let{p:r,v:a,life:n,max:d,size:s,col:h,kind:k,seed:M,rot:y,drag:u,grav:m,wind:N}=this,C=this.iA.array,x=this.iB.array,q=this.iC.array,_=this.iD.array;if(this.now+=t,t<0)for(;this.grave.length&&this.grave[this.grave.length-1].t>this.now&&this.n<this.cap;){let e=this.grave.pop(),g=this.n++;r.set(e.p,g*3),a.set(e.v,g*3),s.set(e.size,g*2),h.set(e.col,g*4),y.set(e.rot,g*2),d[g]=e.max,n[g]=e.max-.001-t,k[g]=e.kind,M[g]=e.seed,u[g]=e.drag,m[g]=e.grav,N[g]=e.wind}for(let e=0;e<this.n;){if(n[e]+=t,n[e]>=d[e]||n[e]<0){if(t>0&&n[e]>=d[e]){this.grave.length>14e3&&this.grave.splice(0,4e3);let E=e*3;this.grave.push({t:this.now,p:[r[E],r[E+1],r[E+2]],v:[a[E],a[E+1],a[E+2]],size:[s[e*2],s[e*2+1]],col:[h[e*4],h[e*4+1],h[e*4+2],h[e*4+3]],rot:[y[e*2],y[e*2+1]],max:d[e],kind:k[e],seed:M[e],drag:u[e],grav:m[e],wind:N[e]})}let v=--this.n;e!==v&&(r.copyWithin(e*3,v*3,v*3+3),a.copyWithin(e*3,v*3,v*3+3),s.copyWithin(e*2,v*2,v*2+2),h.copyWithin(e*4,v*4,v*4+4),y.copyWithin(e*2,v*2,v*2+2),n[e]=n[v],d[e]=d[v],k[e]=k[v],M[e]=M[v],u[e]=u[v],m[e]=m[v],N[e]=N[v]);continue}let g=t<0?1:Math.exp(-u[e]*t),c=e*3;if(o&&o.vortex){let v=(r[c+1]-o.y)/o.H;if(v>-.05&&v<1){let E=Math.max(0,v),D=E**1.6,H=r[c]-o.x-o.lx*D,O=r[c+2]-o.z-o.lz*D,F=Math.hypot(H,O)||.001;if(F<o.range){let se=o.r0+(o.r1-o.r0)*E**1.8,J=1-F/o.range,$=Math.min(1,o.grip*t*(.25+J)),p=Math.max(-8,Math.min(8,(se*1.05-F)*1.6)),I=o.spin*(.45+.55*J);a[c]+=(-O/F*I+H/F*p-a[c])*$,a[c+1]+=(o.lift*(.35+J)-a[c+1])*$,a[c+2]+=(H/F*I+O/F*p-a[c+2])*$}}}else if(o){let v=o.x-r[c],E=o.y-r[c+1],D=o.z-r[c+2],H=Math.hypot(v,E,D);if(H<o.kill)n[e]=d[e];else if(H<o.range){let O=o.pull*t/(1+H*.12)/H,F=Math.exp(-.9*t);a[c]=a[c]*F+(v+D*o.swirl)*O,a[c+1]=a[c+1]*F+E*O,a[c+2]=a[c+2]*F+(D-v*o.swirl)*O}}a[c]=a[c]*g+l*N[e]*t,a[c+1]=a[c+1]*g+m[e]*t,a[c+2]=a[c+2]*g+i*N[e]*t,r[c]+=a[c]*t,r[c+1]+=a[c+1]*t,r[c+2]+=a[c+2]*t,y[e*2]+=y[e*2+1]*t;let Z=n[e]/d[e];C[e*4]=r[c],C[e*4+1]=r[c+1],C[e*4+2]=r[c+2],C[e*4+3]=s[e*2]+(s[e*2+1]-s[e*2])*Z,x[e*4]=Z,x[e*4+1]=M[e],x[e*4+2]=k[e],x[e*4+3]=y[e*2],q[e*4]=h[e*4],q[e*4+1]=h[e*4+1],q[e*4+2]=h[e*4+2],q[e*4+3]=h[e*4+3],_[c]=a[c],_[c+1]=a[c+1],_[c+2]=a[c+2],e++}this.geometry.instanceCount=this.n;for(let e of[this.iA,this.iB,this.iC,this.iD])e.clearUpdateRanges?.(),e.addUpdateRange?.(0,this.n*e.itemSize),e.needsUpdate=!0}};function Oe(f){let t=f.uniforms,l=new ae(9e3,!0),i=new ae(5e3,!1),o=new Se,r=new ae(7e3,!1);for(let n of[l,i,r])f.share(n.mesh.material),n.mesh.material.uniforms=Object.fromEntries(Object.keys(t).map(d=>[d,t[d]]));return o.add(i.mesh,r.mesh,l.mesh),{group:o,rnd:(n=1)=>(Math.random()-.5)*2*n,attract:null,get count(){return l.n+i.n+r.n},spawn(n){(n.quick?r:n.kind===2||n.kind===4?i:l).add(n)},update(n,d=n){let s=t.uWind.value;l.update(n,s.x*s.z*6,s.y*s.z*6,this.attract),i.update(n,s.x*s.z*6,s.y*s.z*6,this.attract),r.update(d,s.x*s.z*6,s.y*s.z*6,this.attract)}}}var ue=Ce.clamp,Y=2*Math.PI;function _e(f,t){let l=f.geometry,i=l.getAttribute("position"),o=new Float32Array(i.count);for(let a=0;a<i.count;a++)o[a]=i.getY(a);l.setAttribute("aQuarryHeight",new ke(o,1)),l.setAttribute("aQuarryTint",l.getAttribute("color"));let r=Qe(t,{key:"arena-quarry-air-v221",vertexPars:`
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
    `});r.name="Original quarry terrain \u2013 Small Magic air and terrain shading",r.fog=!1,f.material.dispose(),f.material=r}function Ke(f){let l=new Uint8Array(36864),i=le(3892);for(let r=0;r<96;r++)for(let a=0;a<96;a++){let n=a/96*Y,d=r/96*Y,s=Math.abs(Math.sin(d+.33*Math.sin(n*2)+.15*Math.cos(n*4+d))),h=Math.round(216+i()*34-36*Math.exp(-18*s));l.set([h,h,h,255],4*(r*96+a))}let o=new oe(l,96,96);o.generateMipmaps=!0,o.minFilter=xe,o.magFilter=we,o.needsUpdate=!0,f.geometry.dispose(),f.geometry=new re(1,1,1,1,.065),f.material.map=o,f.material.bumpMap=o,f.material.bumpScale=.055,f.material.needsUpdate=!0}function ut(f,t,l,i,o){o&&Ke(o);let r=Le(),a=Oe(r),n=r.uniforms,d=new j("#fff0d4").multiplyScalar(1.21),s=new j("#a1c4e4").multiplyScalar(.92),h=new j("#9bc5ce"),k=new j("#67839f"),M=f.children.find(p=>p.isDirectionalLight);M&&n.uSun.value.copy(M.position).sub(M.target.position).normalize(),n.uSunCol.value.copy(d),n.uSkyCol.value.copy(s),n.uHaze.value.copy(h),n.uHazeSun.value.set("#ead2b0"),n.uG1.value.set("#719758"),n.uG2.value.set("#9ca358"),n.uG3.value.set("#b7a36e"),n.uG4.value.set("#4d7753"),n.uEarth.value.set("#9c744f"),n.uSand.value.set("#cfb78d"),f.fog=new Te(h,.008);let y=Ge(f,r,V);i?.land?.geometry.hasAttribute("color")&&M&&_e(i.land,r),a.group.name="Small Magic v2.2.1 \u2013 GPU-batched spell particles",a.group.visible=!1,f.add(a.group);let u=le(91763),m=[[.43,.33,.24],[.6,.47,.34],[.5,.42,.33]],N=new j,C=new j("#8381aa"),x=[1,.72,.39],q=n.uLamp.value[0],_=n.uLampCol.value[0],e=(p,I)=>i?.ground(p,I)??0,g=p=>(u()*2-1)*p,c=0,Z=i?.scars?.length??0,v=0,E=0,D=0,H=null;function O(p,I=1,Q=4){if(!p)return;let{x:S,z:T}=p,W=p.y??e(S,T);if(H&&c-H.time<.18&&Math.hypot(H.x-S,H.z-T)<1.3)return;H={x:S,y:W,z:T,time:c};let G=ue(I,.35,1.8);D=Math.min(1,.7+G*.38);for(let R=0;R<Math.round(36+G*31);R++){let b=Y*u(),P=Math.cos(b),w=Math.sin(b),A=R%3===0,X=Q*(.15+u()*.57),K=S+P*X,ve=T+w*X,fe=(A?2:6)+u()*4*G;a.spawn({kind:2,x:K,y:Math.max(e(K,ve),W-Q*.4)+.2+u()*.37,z:ve,vx:P*fe,vy:(A?4.2:.55)+u()*2.4*G,vz:w*fe,life:1.12+u()*1.22,size:[.53+u()*.4,2+u()*1.15],alpha:A?.76:.63,colour:m[R%m.length],wind:.8,drag:1.25,grav:-.8,spin:g(.72)})}for(let R=0;R<Math.round(21*G);R++){let b=u()*Y,P=Q+u()*Q*1.6;a.spawn({kind:R%4===0?5:1,x:S+g(1),y:W+.5+u()*.8,z:T+g(1),vx:Math.cos(b)*P,vy:2+u()*6,vz:Math.sin(b)*P,life:.38+u()*.49,size:[.058+u()*.049,.016],colour:x,grav:-9,drag:.8,alpha:.87})}}function F(p,{color:I="#b9eaff",power:Q=1}={}){if(!p)return;let{x:S,z:T}=p,W=p.y??e(S,T),G=ue(Q,.25,2);N.set(I).lerp(C,.14);let R=N.toArray();for(let b=0;b<Math.round(14*G);b++){let P=u()*Y,w=1+u()*5;a.spawn({kind:b%4===0?3:1,x:S+g(.6),y:W+.45+u()*.9,z:T+g(.6),vx:Math.cos(P)*w,vy:g(3),vz:Math.sin(P)*w,life:.28+u()*.5,size:[.11+u()*.11,.026],colour:R,drag:1.45,grav:-1.75,alpha:.9})}}function se(p,I,Q,S,T){let W=u()*Y,G=(T+.5)*(Q==="fall"?.3:.78+u()*.79),R=Math.cos(W),b=Math.sin(W),P=p.x+R*G,w=p.z+b*G,X=Q==="fall"?I.y+u():e(P,w)+u()*(1+S*2.4),K=u()<.19?2:u()<.48?5:3;a.spawn({kind:K,x:P,y:X,z:w,vx:-R*.7-b*(.5+S*2),vy:1.2+u()*(3.6+S),vz:-b*.7+R*(.5+S*2),life:(K===2?1:.52)+u()*.44,size:K===2?[.27,1.19]:[.088+u()*.077,.029],colour:K===2?m[1]:[.66,.46,.95],alpha:K===2?.39:.94,drag:.65,wind:.23,spin:g(1.4)})}function J(p,{time:I,charge:Q=0,scarCount:S=i?.scars?.length??0,target:T,center:W,phase:G="gather",radius:R=2.5}={}){c+=p,n.uNow.value=I??c;let b=ue(Q,0,1);v+=(b-v)*(1-Math.exp(-p*5.5)),D=Math.max(0,D-p*2.3),n.uSunCol.value.copy(d).multiplyScalar(1-v*.47),n.uSkyCol.value.copy(s).multiplyScalar(1-v*.35),n.uHaze.value.copy(h).lerp(k,v*.68),n.uAirK.value=.0052+v*.00135,f.fog.color.copy(n.uHaze.value),f.fog.density=.008+v*.002,y(v);let P=i?.scars;for(let w=Z;P&&w<S;w++){let A=P[w];A&&O({x:A.x,y:e(A.x,A.z)+A.depth,z:A.z},A.r/4.8,A.r)}if(Z=S,a.attract=null,T&&b>.02){let w=W??{x:T.x,y:T.y+2.8+b*8.4,z:T.z};for(G!=="fall"&&(a.attract={x:w.x,y:w.y,z:w.z,kill:.5,range:12.5,pull:4+7*b,swirl:.75}),E+=p*(26+b*80);E>=1;E--)se(T,w,G,b,R);q.set(w.x,w.y,w.z,7+R*2.5),_.set(.55,.32,1.2).multiplyScalar(v*2.25)}else if(D>0&&H){let{x:w,y:A,z:X}=H;q.set(w,A+1.5,X,15),_.set(1.8,.87,.38).multiplyScalar(D)}else _.setScalar(0),E=0;n.uLampOn.value=+(_.lengthSq()>1e-4),a.count>0&&a.update(p),a.group.visible=a.count>0}function $(){c=v=E=D=0,Z=i?.scars?.length??0,H=null,a.attract=null,a.count>0&&a.update(10),a.group.visible=!1,J(0,{time:0,scarCount:Z})}return{update:J,reset:$,impact:O,burst:F,get particleCount(){return a.count}}}export{ut as installAtmosphere};
