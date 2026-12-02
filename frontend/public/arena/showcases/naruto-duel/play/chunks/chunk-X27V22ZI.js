import{$ as to,B as m,H as P,I as Q,M as L,N as V,Q as X,V as oo,X as eo,ba as no,d as K,da as ro,e as $,s as J,v as O,z as A}from"./chunk-4EBUER3D.js";var M=new Uint8Array(512);{let e=20261110,o=Array.from({length:256},(t,s)=>s);for(let t=255;t>0;t--){e=Math.imul(e,1664525)+1013904223>>>0;let s=e%(t+1);[o[t],o[s]]=[o[s],o[t]]}for(let t=0;t<512;t++)M[t]=o[t&255]}var so=e=>e*e*e*(e*(e*6-15)+10),B=(e,o,t)=>(e&1?-o:o)+(e&2?-t:t);function Eo(e,o){let t=Math.floor(e)&255,s=Math.floor(o)&255;e-=Math.floor(e),o-=Math.floor(o);let r=so(e),i=so(o),n=M[t]+s,p=M[t+1]+s,a=(c,l,u)=>c+(l-c)*u;return a(a(B(M[n],e,o),B(M[p],e-1,o),r),a(B(M[n+1],e,o-1),B(M[p+1],e-1,o-1),r),i)*1.4}function vo(e){let o=e>>>0;return()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296}var z=Math.PI*2,W={sky:"#78abc3",zenith:"#487c9d",haze:"#d3e4cb",sun:"#fff4d3"};function F(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0,e/4294967296)}function uo(e){let o=new O(-.83,.025,-.55).normalize(),t=new no({side:K,depthWrite:!1,fog:!1,toneMapped:!1,uniforms:{skyColor:{value:new m(W.sky)},zenithColor:{value:new m(W.zenith)},hazeColor:{value:new m(W.haze)},sunColor:{value:new m(W.sun)},sunDirection:{value:o}},vertexShader:`
      varying vec3 vDirection;
      void main() {
        vDirection = position;
        // A camera-centered dome stays beyond the terrain without a large far plane.
        vec4 clip = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position = clip.xyww;
      }
    `,fragmentShader:`
      varying vec3 vDirection;
      uniform vec3 skyColor, zenithColor, hazeColor, sunColor, sunDirection;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(41.37, 171.23))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 cell = floor(p), f = fract(p);
        vec2 weight = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(cell), hash(cell + vec2(1, 0)), weight.x),
          mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), weight.x), weight.y);
      }

      void main() {
        vec3 direction = normalize(vDirection);
        float height = direction.y;
        float sun = dot(direction, sunDirection);
        vec3 color = mix(hazeColor, skyColor, smoothstep(-0.12, 0.19, height));
        color = mix(color, zenithColor, smoothstep(0.21, 0.94, height));
        color = mix(color, sunColor, 0.23 * smoothstep(0.80, 1.0, sun));

        // Long, broken cloud streaks stay in the upper sky and feather into the haze.
        vec2 cloud = vec2(direction.x - 0.36 * direction.z, height + 0.06 * direction.x);
        float strata = noise(cloud * vec2(8.0, 36.0)) * 0.70;
        strata += noise(cloud * vec2(18.0, 94.0) + vec2(7, 12)) * 0.30;
        float wisps = smoothstep(0.48, 0.83, strata);
        wisps *= smoothstep(-0.025, 0.09, height) * (1.0 - smoothstep(0.31, 0.60, height));
        color = mix(color, mix(hazeColor, sunColor, 0.26), 0.64 * wisps);

        float halo = smoothstep(0.982, 1.0, sun);
        float disc = smoothstep(0.99957, 0.99966, sun);
        color = mix(color, sunColor, 0.33 * halo + 0.67 * disc);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `}),s=new V(new to(1,24,14),t);s.name="Horizon sky, cirrus and sun",s.frustumCulled=!1,s.renderOrder=-100,e.add(s)}function Y(e,o,t,s){let r=new Q;r.setAttribute("position",new P(t,3)),r.setAttribute("color",new P(s,3)),r.computeBoundingSphere();let i=new L({vertexColors:!0,side:$}),n=new V(r,i);n.name=o,e.add(n)}function T(e,o,t,s,r,i){e.push(...t,...s,...r);for(let n=0;n<3;n++)o.push(i.r,i.g,i.b)}function k(e,o,t){return[Math.cos(e)*o,t,Math.sin(e)*o]}function po(e){let o=[],t=[],s=[],i=F(3943),n=new m("#798e72"),p=new m("#799e99");for(let{radius:c,height:l}of[{radius:38,height:-.8},{radius:51,height:1.4},{radius:62,height:2},{radius:83,height:-1.3},{radius:112,height:-3},{radius:155,height:-5}]){let u=[];for(let E=0;E<112;E++){let f=E*z/112,g=.61*Math.sin(5*f+c*.06)+.37*Math.cos(11*f);u.push(k(f,c+Math.sin(6*f)*2,l+g))}s.push(u)}let a=new m;for(let c=0;c<s.length-1;c++)for(let l=0;l<112;l++){let u=(l+1)%112,E=.89+.14*i()+.075*Math.sin(l*.26);a.copy(n).lerp(p,c/(s.length-2)).multiplyScalar(E);let f=s[c],g=s[c+1];T(o,t,f[l],g[l],g[u],a),a.multiplyScalar(.95+.1*i()),T(o,t,f[l],g[u],f[u],a)}Y(e,"Horizon upland basin",o,t)}function fo(e){let o=[],t=[],r=F(9511),i=[{radius:120,height:22,relief:15,phase:4.8,passDepth:13,face:"#7296a6",lit:"#91b5bd"},{radius:94,height:15,relief:10,phase:1.5,passDepth:7,face:"#567e89",lit:"#7c9e9f"},{radius:72,height:9,relief:7,phase:2.7,passDepth:3,face:"#456c6f",lit:"#62877e"}];for(let n of i){let p=[],a=[],c=[],l=[],u=new m(n.face),E=new m(n.lit),f=new m;for(let g=0;g<144;g++){let h=g*z/144,v=.53*Math.sin(4*h+n.phase)+.33*Math.cos(7*h+n.phase*1.6)+.14*Math.sin(18*h-n.phase),d=n.radius+5.5*Math.sin(4*h+n.phase)+3.3*Math.cos(9*h),C=Math.exp(-Math.pow((h-3.56)/.29,2)),w=n.height+n.relief*v+2.4*r()-C*n.passDepth;p.push(k(h,d-18-4*r(),-4)),a.push(k(h+(r()-.5)*.045,d-7-3*r(),w*(.4+.16*r()))),c.push(k(h,d,w)),l.push(k(h,d+17,.5))}for(let[g,h,v]of[[p,a,.05],[a,c,.35],[c,l,.45]])for(let d=0;d<144;d++){let C=(d+1)%144,w=J.clamp((h[d][1]-h[C][1])/5,-.27,.27);f.copy(u).lerp(E,v+.27+w+.09*r()),T(o,t,g[d],h[d],h[C],f),f.lerp(u,.11+r()*.25),T(o,t,g[d],h[C],g[C],f)}}Y(e,"Horizon stone ridges",o,t)}function mo(e){let o=F(84482),t=new eo(1,0),s=new ro({flatShading:!0}),r=14,i=new X(t,s,r*6),n=new A,p=new m("#76857e"),a=new m("#a8ad98"),c=new m,l=0;for(let u=0;u<r;u++){let E=(u+.4+o()*.3)*z/r,f=41+o()*10,g=Math.cos(E)*f,h=Math.sin(E)*f;for(let v=0;v<6;v++){let d=.42+1.34*o();n.position.set(g+(o()-.5)*7.5,1.6+.85*d,h+(o()-.5)*7.5),n.scale.set(d*(.8+.7*o()),d*(.9+.9*o()),d),n.rotation.set(o()*.9-.45,o()*z,o()*.9-.45),n.updateMatrix(),i.setMatrixAt(l,n.matrix),i.setColorAt(l,c.copy(p).lerp(a,o()*.82)),l++}}i.name="Horizon weathered outcrops",i.computeBoundingSphere(),e.add(i)}function go(e){let o=F(21073),t=[],s=[],r=new m("#57574c"),i=new m("#2f534c"),n=new m("#6c8771"),p=new m,a=new X(new oo(.1,.2,1,5),new L({color:r}),120),c=new A,l=0;for(let u=0;u<15;u++){let E=(u+.28+.46*o())*z/15,f=35.5+u%3*6+3*o(),g=4+Math.floor(5*o());for(let h=0;h<g;h++){let v=E+(o()-.5)*.18,d=f+(o()-.5)*10,C=Math.cos(v)*d,w=Math.sin(v)*d,Z=1+o()*1.2,R=3.5+o()*4,D=(o()-.5)*1.2,_=(o()-.5)*1.2,q=new O(D,R,_);c.position.set(C+D/2,Z+R/2,w+_/2),c.scale.set(.65+.5*o(),q.length(),.7+.55*o()),c.quaternion.setFromUnitVectors(A.DEFAULT_UP,q.normalize()),c.updateMatrix(),a.setMatrixAt(l++,c.matrix);let ao=.86+o()*.61,io=.91+.2*o();for(let y=0;y<3;y++){let U=.55+y*.18,j=C+D*U+(o()-.5)*.55,N=w+_*U+(o()-.5)*.55,G=Z+R*U,I=ao*R*(.25-y*.05),co=o()*z,x=[];for(let H=0;H<7;H++){let b=co+H*z/7,S=I*(.76+.4*o());x.push([j+Math.cos(b)*S,G-(.15+.7*o())*I*.32,N+Math.sin(b)*S])}let lo=[j+D*.14,G+R*(.22+y*.027),N+_*.14],ho=[j,G-I*.27,N];for(let H=0;H<x.length;H++){let b=x[H],S=x[(H+1)%x.length];p.copy(i).lerp(n,.23+.48*o()).multiplyScalar(io),T(t,s,lo,b,S,p),T(t,s,ho,S,b,p.multiplyScalar(.64))}}}}a.count=l,a.name="Horizon pine trunks",a.computeBoundingSphere(),e.add(a),Y(e,"Horizon pine crowns",t,s)}function wo(e){uo(e),po(e),fo(e),mo(e),go(e)}function Mo(e,o,t){let s=o.uniforms,r=e.getObjectByName("Horizon sky, cirrus and sun")?.material,i={value:0};return r&&(r.uniforms.hazeColor=s.uHaze,r.uniforms.climateClock=s.uNow,r.uniforms.climateCharge=i,r.fragmentShader=`
      uniform float climateClock, climateCharge;
      ${r.fragmentShader}
    `.replace("float strata = noise(cloud",`cloud.x += 0.013 * climateClock;
        float strata = noise(cloud`).replace("gl_FragColor = vec4(color, 1.0);",`
        vec3 overcast = mix(hazeColor * 0.53, zenithColor * 0.61, smoothstep(0.03, 0.66, height));
        color = mix(color, overcast, climateCharge * 0.61);
        gl_FragColor = vec4(color, 1.0);
      `),r.needsUpdate=!0),e.traverse(n=>{let p=n.material;!n.isMesh||!n.name.startsWith("Horizon ")||p===r||(p.fog=!1,p.onBeforeCompile=a=>{o.share(a),a.vertexShader=`varying vec3 vHorizonWorld;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
        vec4 horizonWorld = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          horizonWorld = instanceMatrix * horizonWorld;
        #endif
        vHorizonWorld = (modelMatrix * horizonWorld).xyz;`),a.fragmentShader=t+`
varying vec3 vHorizonWorld;
`+a.fragmentShader.replace("#include <tonemapping_fragment>",`gl_FragColor.rgb = air(gl_FragColor.rgb, vHorizonWorld);
        #include <tonemapping_fragment>`)},p.customProgramCacheKey=()=>"arena-horizon-air-v221",p.needsUpdate=!0)}),n=>{i.value=n}}export{Eo as a,vo as b,wo as c,Mo as d};
