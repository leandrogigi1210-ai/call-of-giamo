// The jump: one WebGL2 canvas. First the canopy from below, then a fall onto the real Giamo Island.
// The island pictures are taken in the game, straight down, each one three times closer than the last.
const M = Math, klem = (v, a = 0, b = 1) => M.min(b, M.max(a, v)), vlak = (a, b, v) => { v = klem((v - a) / (b - a)); return v * v * (3 - 2 * v); };
export const HOOG = p => { const q = klem((p - .2) / .74); return 620 * M.pow(7 / 620, M.pow(q, 1.12)); }; // half the height of the view, in metres

const RUIS = `float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s;}`;

const ACHTER = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform vec2 res,wijs;uniform float t,p,H,rot,wit;uniform sampler2D k0,k1,k2,k3,k4;
${RUIS}
float seg(vec2 p,vec2 a,vec2 b,inout float s){vec2 e=b-a,w=p-a;vec2 d=w-e*clamp(dot(w,e)/dot(e,e),0.,1.);bvec3 c=bvec3(p.y>=a.y,p.y<b.y,e.x*w.y>e.y*w.x);if(all(c)||!any(c))s=-s;return dot(d,d);}
float kroon(vec2 q){float s=1.,d=1e9;vec2 P[7]=vec2[7](vec2(2,18),vec2(32,42),vec2(60,2),vec2(88,42),vec2(118,18),vec2(108,66),vec2(12,66));for(int i=0;i<7;i++)d=min(d,seg(q,P[i],P[(i+1)%7],s));d=s*sqrt(d);vec2 b=abs(q-vec2(60,77))-vec2(48,5.5);return min(d,length(max(b,0.))+min(max(b.x,b.y),0.));}
vec4 laag(sampler2D k,vec2 w,float h){vec2 u=w/h*.5+.5;u.y=1.-u.y;vec2 e=smoothstep(vec2(0),vec2(.07),u)*smoothstep(vec2(0),vec2(.07),1.-u);return vec4(texture(k,clamp(u,.002,.998)).rgb,e.x*e.y);}
vec3 lucht(vec2 q){float r=length(q-vec2(0,.12));float c=fbm(q*2.1+vec2(t*.02,-t*.013)+fbm(q*3.+t*.02)*.7);vec3 a=mix(vec3(1.,.93,.9),vec3(.9,.07,.12),smoothstep(.25,1.2,r+(.5-c)*.6));a=mix(a,vec3(.16,0.,.02),smoothstep(1.,2.1,r+(c-.5)*.8));return a;}
void main(){
 vec2 q=(gl_FragCoord.xy*2.-res)/res.y;vec3 c;
 if(wit<1.&&p<.2){c=lucht(q);}
 else{
  float s=sin(rot),k=cos(rot);vec2 w=mat2(k,-s,s,k)*q*H;
  vec4 a=laag(k0,w,405.);vec3 g=mix(vec3(.09,.51,.63),a.rgb,a.a);
  vec4 b=laag(k1,w,135.);g=mix(g,b.rgb,b.a*smoothstep(520.,240.,H));b=laag(k2,w,45.);g=mix(g,b.rgb,b.a*smoothstep(175.,80.,H));b=laag(k3,w,15.);g=mix(g,b.rgb,b.a*smoothstep(58.,27.,H));b=laag(k4,w,5.);g=mix(g,b.rgb,b.a*smoothstep(19.,9.,H));
  float L=dot(g,vec3(.3,.59,.11)),zee=smoothstep(.16,.34,g.b-g.r)*smoothstep(28.,60.,H),blad=smoothstep(.03,.16,g.g-max(g.r,g.b));
  vec3 land=vec3(pow(L,1.35)*1.5)*mix(vec3(1.,.95,.93),vec3(.42,.36,.36),blad);
  float golf=fbm(w*.021+vec2(t*.05,t*.03)),fijn=fbm(w*.11-t*.12);vec3 water=mix(vec3(.2,0.,.02),vec3(.66,.02,.075),smoothstep(.2,.85,golf*.75+fijn*.28));water+=vec3(1.,.5,.45)*pow(smoothstep(.66,.95,fijn+golf*.16),3.)*.4;
  float kust=smoothstep(.02,.5,zee)*(1.-smoothstep(.5,.98,zee));c=mix(land,water,zee)+kust*vec3(.5,.36,.34);
  float d=kroon(vec2(w.x,-w.y)*(116./136.)+vec2(60,46));float verf=1.-smoothstep(-.4,.5,d+(fbm(w*.9)-.5)*1.2);verf*=1.-smoothstep(.6,.8,fbm(w*.55+3.))*.35*smoothstep(8.,30.,H);
  c=mix(c,vec3(.83,.035,.115)*(.42+L*1.05),verf*(1.-zee));
  float h=H*2.4;for(int i=0;i<3;i++){float A=1080.-float(i)*330.,ver=h-A;if(ver<=0.)continue;vec2 u=w/H*(ver/520.)*1.5+float(i)*9.7+vec2(t*.006,0)+wijs*.02;float n=fbm(u*2.4+fbm(u*1.7)*.8);float al=smoothstep(.5,.78,n+.16*(1.-smoothstep(0.,260.,ver)))*smoothstep(0.,170.,ver);vec3 wk=mix(vec3(.42,.02,.05),vec3(1.,.94,.92),smoothstep(.5,.85,n+.08));c=mix(c,wk,al*.94);}
  c*=1.-.32*smoothstep(.7,1.9,length(q))*smoothstep(12.,60.,H);
  c=mix(c,vec3(.761,.039,.11),smoothstep(.93,.985,p));
 }
 float dek=wit>0.?smoothstep(1.-wit*1.25,1.25-wit*1.25,fbm(q*1.5+vec2(0,p*14.))*1.05):0.;c=mix(c,mix(vec3(.78,.06,.12),vec3(1.,.93,.91),fbm(q*2.3+vec2(3,p*20.))),clamp(dek,0.,1.));
 c+=(h2(gl_FragCoord.xy+t)-.5)*.018;o=vec4(c,1);
}`;

const STOF = `
vec3 plek(float a,float s){float g=fract(a*28.),b=sin(3.14159*g);float th=mix(.17,1.36,s);float w=sin(t*1.5+s*4.+a*6.283*2.)*.5+sin(t*2.7-s*7.+a*6.283*3.)*.3;float r=sin(th)*(1.+.055*b*smoothstep(.0,.9,s))*(1.+.02*w*s)*mix(.32,1.,open);float y=cos(th)*.44+.03*w*s+.028*b*s-(1.-open)*s*.5;float h=a*6.28318;return vec3(cos(h)*r,y,sin(h)*r);}`;
const DOEK_V = `#version 300 es
precision highp float;in vec2 a;out vec2 u;out vec3 n,w;uniform mat4 m;uniform float t,open;${STOF}
void main(){vec3 q=plek(a.x,a.y),da=plek(a.x+.0011,a.y)-q,ds=plek(a.x,a.y+.006)-q;n=normalize(cross(da,ds));u=a;w=q;gl_Position=m*vec4(q,1);}`;
const DOEK_F = `#version 300 es
precision highp float;in vec2 u;in vec3 n,w;out vec4 o;uniform vec3 zon;uniform float alfa;${RUIS}
void main(){
 float s=u.y,g=fract(u.x*28.),rij=0.;float R[6]=float[6](0.,.2,.4,.62,.83,1.);int b=0;for(int i=0;i<5;i++)if(s>=R[i])b=i;
 float in_=(s-R[b])/(R[b+1]-R[b]);if(b<4&&in_>.885+.03*sin(3.14159*g))discard;
 float id=floor(u.x*28.)+float(b)*31.,z=h2(vec2(id,3.));vec3 k=vec3(.86,.03,.1);if(b==1||(b==3&&mod(floor(u.x*28.),2.)<1.))k=vec3(.035,.0,.006);else if(b==3)k=vec3(.55,.01,.05);k*=.86+z*.28;
 vec3 N=normalize(n);float door=pow(max(dot(normalize(w-vec3(0,-.2,0)),zon),0.),2.2),vorm=abs(dot(N,zon)),scheer=pow(1.-abs(dot(N,normalize(w+vec3(0,1.6,0)))),2.);
 vec3 c=k*(.16+.5*vorm+.42*door)+k*vec3(1.,.4,.35)*door*.22+vec3(1.,.55,.5)*scheer*.07;
 vec2 e=vec2(u.x*28.*26.,s*105.);vec2 fw=fwidth(e);vec2 rip=smoothstep(fw*1.4,vec2(0),abs(fract(e)-.5)-.03)*(1.-smoothstep(.25,.7,fw));c*=1.-.13*max(rip.x,rip.y);
 float naad=min(g,1.-g),band=min(in_,.885-in_);c*=mix(.35,1.,smoothstep(.0,.035,naad));c*=mix(.5,1.,smoothstep(.0,.05,band));
 c*=.8+.2*smoothstep(0.,.5,naad*1.4);c*=.93+.14*n2(vec2(u.x*170.,s*21.));o=vec4(c,1)*alfa;
}`;
const LIJN_V = `#version 300 es
precision highp float;in vec3 a;uniform mat4 m;uniform float t,open;uniform vec2 res;${STOF}
void main(){vec3 A=plek(a.x,1.),B=vec3(sign(A.x)*.09,-1.7,.12);vec4 p0=m*vec4(A,1),p1=m*vec4(mix(A,B,.66),1),q=a.y<.5?p0:p1;vec2 d=normalize((p1.xy/p1.w-p0.xy/p0.w)*res+1e-4);q.xy+=vec2(-d.y,d.x)*a.z*(1.5+1./q.w)/res*q.w;gl_Position=q;}`;
const LIJN_F = `#version 300 es
precision highp float;out vec4 o;uniform float alfa;void main(){o=vec4(.05,0,.008,1)*alfa;}`;

function maal(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
const draai = (x, y, z) => { const [a, b, c, d, e, f] = [M.cos(x), M.sin(x), M.cos(y), M.sin(y), M.cos(z), M.sin(z)]; return maal(maal([1, 0, 0, 0, 0, a, b, 0, 0, -b, a, 0, 0, 0, 0, 1], [e, f, 0, 0, -f, e, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]), [c, 0, -d, 0, 0, 1, 0, 0, d, 0, c, 0, 0, 0, 0, 1]); };

export function sprong(doek, { rustig, naFrame }) {
  const g = doek.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!g) return null;
  const maak = (vs, fs) => { const P = g.createProgram(); for (const [s, k] of [[vs, g.VERTEX_SHADER], [fs, g.FRAGMENT_SHADER]]) { const x = g.createShader(k); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); g.attachShader(P, x); } g.bindAttribLocation(P, 0, 'a'); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P)); const U = {}; for (let i = 0, n = g.getProgramParameter(P, g.ACTIVE_UNIFORMS); i < n; i++) { const u = g.getActiveUniform(P, i).name; U[u] = g.getUniformLocation(P, u); } return { P, U }; };
  let A, D, L; try { A = maak(`#version 300 es\nin vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a,0,1);}`, ACHTER); D = maak(DOEK_V, DOEK_F); L = maak(LIJN_V, LIJN_F); } catch (e) { console.error(e); return null; }
  const vorm = (d, n, ix) => { const v = g.createVertexArray(); g.bindVertexArray(v); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(d), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, n, g.FLOAT, false, 0, 0); if (ix) { g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), g.STATIC_DRAW); } return { v, n: ix ? ix.length : d.length / n }; };
  const vol = vorm([-1, -1, 3, -1, -1, 3], 2), G = 28, X = G * 8, Y = 40, pt = [], ix = [], ln = [], li = [];
  for (let y = 0; y <= Y; y++) for (let x = 0; x <= X; x++) pt.push(x / X, y / Y);
  for (let y = 0; y < Y; y++) for (let x = 0; x < X; x++) { const i = y * (X + 1) + x; ix.push(i, i + 1, i + X + 1, i + 1, i + X + 2, i + X + 1); }
  for (let i = 0; i < G; i++) { const b = i * 4; ln.push(i / G, 0, -1, i / G, 0, 1, i / G, 1, -1, i / G, 1, 1); li.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
  const kap = vorm(pt, 2, ix), lijn = vorm(ln, 3, li);
  const beeld = i => { const x = g.createTexture(); g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array(i ? [120, 116, 112, 255] : [23, 130, 160, 255])); const im = new Image(); im.onload = () => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); for (const w of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, w, g.CLAMP_TO_EDGE); vorigP = -1; }; im.src = `val_${i}.webp`; };
  let vorigP = -1, dpr = M.min(devicePixelRatio || 1, 1.6), wx = 0, wy = 0, dx = 0, dy = 0, t0 = performance.now(), laatst = t0, traag = 0, p = 0, doel = 0; for (let i = 0; i < 5; i++) beeld(i);
  const maat = () => { const w = M.round(doek.clientWidth * dpr), h = M.round(doek.clientHeight * dpr); if (doek.width !== w || doek.height !== h) { doek.width = w; doek.height = h; vorigP = -1; } };
  addEventListener('pointermove', e => { dx = e.clientX / innerWidth * 2 - 1; dy = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  if (!rustig) addEventListener('deviceorientation', e => { if (e.gamma != null) { dx = klem(e.gamma / 30, -1, 1); dy = klem((e.beta - 45) / 30, -1, 1); } });
  const zon = [.18, .97, .16];
  function teken(nu) {
    requestAnimationFrame(teken); const bak = doek.parentElement.parentElement, ver = bak.offsetHeight - innerHeight; doel = klem((scrollY - bak.offsetTop) / ver); const dt = M.min(.1, (nu - laatst) / 1000); laatst = nu;
    if (scrollY > bak.offsetTop + bak.offsetHeight || document.hidden) return; p += (doel - p) * (rustig ? 1 : 1 - M.exp(-dt * 9)); if (M.abs(doel - p) < 1e-5) p = doel; if (rustig && p === vorigP) return; vorigP = p;
    traag = traag * .97 + dt * .03; if (traag > .03 && dpr > .75 && nu - t0 > 4000) { dpr *= .85; traag = .016; } maat(); // slower phones get fewer pixels instead of fewer frames
    const t = rustig ? 3 : (nu - t0) / 1000, z = M.exp(-dt * 4); if (!rustig) { wx = wx * z + dx * (1 - z); wy = wy * z + dy * (1 - z); }
    const u = rustig ? 1 : klem((t - .15) / 1.5), open = u >= 1 ? 1 : 1 - M.pow(1 - u, 3) * M.cos(u * 9), W = doek.width, Hh = doek.height, H = HOOG(p), los = klem(p / .17), asp = W / Hh;
    g.viewport(0, 0, W, Hh); g.disable(g.DEPTH_TEST); g.disable(g.BLEND); g.useProgram(A.P); g.bindVertexArray(vol.v);
    g.uniform2f(A.U.res, W, Hh); g.uniform2f(A.U.wijs, wx, wy); g.uniform1f(A.U.t, t); g.uniform1f(A.U.p, p); g.uniform1f(A.U.H, H); g.uniform1f(A.U.rot, (1 - vlak(.2, .86, p)) * -1.15 + wx * .05 * (1 - vlak(.7, .9, p))); g.uniform1f(A.U.wit, vlak(.12, .19, p) * (1 - vlak(.21, .29, p))); for (let i = 0; i < 5; i++) g.uniform1i(A.U['k' + i], i);
    g.drawArrays(g.TRIANGLES, 0, 3); let hart = null;
    if (los < 1) {
      const f = 1 / M.tan(.62), smal = M.max(1, 1.05 / asp * .82), weg = 1.36 * (1 + (smal - 1) * .35) + M.pow(los, 2.2) * 9, pr = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, -1.01, -1, 0, 0, -.1, 0]);
      const kijk = draai(M.PI / 2 - .13 - wy * .13, 0, 0), zij = draai(0, t * .035 + los * 1.6, wx * -.13), m = maal(pr, maal([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, wx * .06, .3 + los * .3, -weg, 1], maal(kijk, zij)));
      const alfa = 1 - vlak(.75, 1, los); g.enable(g.DEPTH_TEST); g.clear(g.DEPTH_BUFFER_BIT); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.useProgram(D.P); g.uniformMatrix4fv(D.U.m, false, m); g.uniform1f(D.U.t, t); g.uniform1f(D.U.open, open); g.uniform3fv(D.U.zon, zon); g.uniform1f(D.U.alfa, alfa); g.bindVertexArray(kap.v); g.drawElements(g.TRIANGLES, kap.n, g.UNSIGNED_SHORT, 0);
      g.useProgram(L.P); g.uniformMatrix4fv(L.U.m, false, m); g.uniform1f(L.U.t, t); g.uniform1f(L.U.open, open); g.uniform2f(L.U.res, W, Hh); g.uniform1f(L.U.alfa, alfa); g.bindVertexArray(lijn.v); g.drawElements(g.TRIANGLES, lijn.n, g.UNSIGNED_SHORT, 0);
      const y = .434, q = [m[4] * y + m[12], m[5] * y + m[13], m[7] * y + m[15]]; hart = { x: (q[0] / q[2] * .5 + .5) * doek.clientWidth, y: (.5 - q[1] / q[2] * .5) * doek.clientHeight, r: .185 * f / q[2] * doek.clientHeight * .5, alfa };
    }
    naFrame({ p, H, hart, open });
  }
  g.clearDepth(1); g.depthFunc(g.LEQUAL); requestAnimationFrame(teken); return true;
}
