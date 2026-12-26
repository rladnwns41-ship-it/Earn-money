"use strict";(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[453],{5453:(e,t,a)=>{a.r(t),a.d(t,{getGlassRuntime:()=>h});var i=a(5179);let r={light:{surface:"#dedfe2",track:"#c6c5c9",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#f9fafc",frostEdge:"#e2e4e9",text:"#1d1d1f",textMuted:"#6e6e75",well:"rgba(0, 0, 0, 0.055)"},dark:{surface:"#17181c",track:"#34353b",accent:"#3291FF",accentDeep:"#02458f",frostCenter:"#2a2c31",frostEdge:"#1c1d21",text:"#f5f5f7",textMuted:"#8d8d95",well:"rgba(255, 255, 255, 0.06)"}},s=new Float32Array([-1,1,0,1,-1,-1,0,0,1,1,1,1,-1,-1,0,0,1,-1,1,0,1,1,1,1]),n=`#version 300 es
in vec2 aPos;
in vec2 aUv;
out vec2 vUv;
void main() {
  vUv = aUv;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,l=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;

layout( std140 ) uniform Lens {
  vec2 uSize;
  float uUnit;
  vec2 uCenter;
  vec2 uStretch;
  vec2 uHalf;
  float uRadius;
  float uBevel;
  float uRefract;
  vec2 uShift;
  float uMag;
  float uDisp;
  float uBlurC;
  float uBlurE;
  float uBlurShift;
  vec3 uSurface;
  float uTopRefl;
  vec3 uFrostCenter;
  vec3 uFrostEdge;
  float uFrost;
  float uInner;
  vec2 uLightDir;
  float uLightMix;
  float uDevicePx;
  float uRim;
  float uCaustic;
  vec4 uLight;
  float uLensOn;
  float uFgHide;
  float uShSoft;
  float uShOff;
  float uShOp;
};
uniform sampler2D uBack;
uniform sampler2D uFront;

in vec2 vUv;
out vec4 outColor;

vec2 px;
vec2 p;
vec2 st;
vec2 stBack;
vec4 baseTexel;
vec4 base;
vec2 local;
vec2 q;
float dist;
vec2 qH;
float h;
vec2 qHx;
vec2 qHy;
vec3 normal;
float depth;
float edge;
vec2 qDx;
vec2 qDy;
vec2 sdfSlope;
vec2 sdfDir;
vec2 refr;
vec2 origin;
vec2 magnified;
vec2 atG;
vec2 uvG;
float disp;
vec2 atR;
vec2 uvR;
vec2 stR;
float lod;
vec4 texelR;
vec2 uvGreen;
vec2 stG;
vec4 texelG;
vec2 atB;
vec2 uvB;
vec2 stB;
vec4 texelB;
vec3 glass;
float nx;
float up;
float left;
float right;
float down;
float lightCos;
float facing;
vec3 rimCol;
float away;
float lean;
float rimW;
float aa;
float mask;
vec2 stFg;
vec2 stFront;
vec4 fgTexel;
vec4 fg;
vec2 qNear;
vec2 qFar;
float keep;
vec4 col;

void main() {
  px = ( vec2( vUv.x, ( 1.0 - vUv.y ) ) * uSize );
  p = ( px / vec2( uUnit ) );
  st = vec2( vUv.x, vUv.y );
  stBack = st;
  baseTexel = texture( uBack, stBack );
  base = baseTexel;

  // The lens: this pixel from its centre, and how far outside its edge (negative inside)
  local = ( ( p - uCenter ) / uStretch );
  q = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  dist = ( ( length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) ) - uRadius );

  // Surface normal from the bevel height field (0 at the rim, 1 across the flat middle)
  qH = ( ( abs( local ) - uHalf ) + vec2( uRadius ) );
  h = sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qH, 0.0 ) ) + min( max( qH.x, qH.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) );
  qHx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qHy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  normal = normalize( vec3( ( - ( ( vec2( ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHx, 0.0 ) ) + min( max( qHx.x, qHx.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ), ( sqrt( ( 1.0 - pow( ( 1.0 - pow( clamp( ( ( - ( ( length( max( qHy, 0.0 ) ) + min( max( qHy.x, qHy.y ), 0.0 ) ) - uRadius ) ) / uBevel ), 0.0, 1.0 ), 0.7142857142857143 ) ), 2.0 ) ) ) - h ) ) / vec2( 1.25 ) ) * vec2( 42.0 ) ) ), 1.0 ) );
  depth = clamp( ( 1.0 - h ), 0.0, 1.0 );
  edge = smoothstep( ( uBevel * 0.35 ), 0.0, ( - dist ) );
  qDx = ( ( abs( ( local + vec2( 1.25, 0.0 ) ) ) - uHalf ) + vec2( uRadius ) );
  qDy = ( ( abs( ( local + vec2( 0.0, 1.25 ) ) ) - uHalf ) + vec2( uRadius ) );
  // On the diagonal of a box's flat middle a step to either side leaves the distance as it was:
  // the slope is ( 0, 0 ), and normalize() of that is not a number, which some GPUs draw as a
  // stray pixel. There the glass is flat, so it faces nowhere. Every other pixel is as it was.
  sdfSlope = vec2( ( ( ( length( max( qDx, 0.0 ) ) + min( max( qDx.x, qDx.y ), 0.0 ) ) - uRadius ) - dist ), ( ( ( length( max( qDy, 0.0 ) ) + min( max( qDy.x, qDy.y ), 0.0 ) ) - uRadius ) - dist ) );
  sdfDir = ( dot( sdfSlope, sdfSlope ) > 0.0 ) ? normalize( sdfSlope ) : vec2( 0.0 );

  // Refraction with chromatic dispersion; the layers are read where nothing was drawn as the
  // surface the control sits on
  refr = ( - ( ( sdfDir * vec2( uRefract ) ) * vec2( pow( edge, 1.6 ) ) ) );
  origin = ( uCenter + uShift );
  magnified = ( local * vec2( ( 1.0 / ( ( uMag * h ) + 1.0 ) ) ) );
  atG = ( ( ( origin + magnified ) + refr ) * vec2( uUnit ) );
  uvG = clamp( vec2( ( atG.x / uSize.x ), ( 1.0 - ( atG.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  disp = ( uDisp * 0.35 );
  atR = ( ( ( origin + magnified ) + ( refr * vec2( ( disp + 1.0 ) ) ) ) * vec2( uUnit ) );
  uvR = clamp( vec2( ( atR.x / uSize.x ), ( 1.0 - ( atR.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stR = uvR;
  lod = max( ( mix( uBlurC, uBlurE, pow( edge, 1.3 ) ) + uBlurShift ), 0.0 );
  texelR = textureLod( uBack, stR, lod );
  uvGreen = uvG;
  stG = uvGreen;
  texelG = textureLod( uBack, stG, lod );
  atB = ( ( ( origin + magnified ) + ( refr * vec2( ( 1.0 - disp ) ) ) ) * vec2( uUnit ) );
  uvB = clamp( vec2( ( atB.x / uSize.x ), ( 1.0 - ( atB.y / uSize.y ) ) ), vec2( 0.0005, 0.0005 ), vec2( 0.9995, 0.9995 ) );
  stB = uvB;
  texelB = textureLod( uBack, stB, lod );
  glass = vec3( ( texelR.xyz + ( vec3( ( 1.0 - texelR.w ) ) * uSurface ) ).x, ( texelG.xyz + ( vec3( ( 1.0 - texelG.w ) ) * uSurface ) ).y, ( texelB.xyz + ( vec3( ( 1.0 - texelB.w ) ) * uSurface ) ).z );

  // Top reflection
  nx = ( local.x / uHalf.x );
  glass = ( glass * pow( clamp( ( vec3( 1.0 ) - ( vec3( 1.0, 1.0, 0.72 ) * vec3( ( ( ( ( smoothstep( 0.75, -0.05, ( local.y / uHalf.y ) ) * ( ( nx * -0.12 ) + 1.0 ) ) * uTopRefl ) * 0.6 ) + 0.02 ) ) ) ), vec3( 0.0 ), vec3( 1.0 ) ), vec3( 0.45454545454545453 ) ) );

  // Frosted resting state
  glass = mix( glass, mix( uFrostCenter, uFrostEdge, pow( depth, 1.6 ) ), uFrost );

  // Inner shading
  up = clamp( ( - sdfDir.y ), 0.0, 1.0 );
  left = clamp( ( - sdfDir.x ), 0.0, 1.0 );
  right = clamp( sdfDir.x, 0.0, 1.0 );
  down = clamp( sdfDir.y, 0.0, 1.0 );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.19 ), ( uBevel * -0.024 ), dist ) * ( ( ( up + ( left * 0.6 ) ) + ( right * 0.3 ) ) + ( down * 0.15 ) ) ) * uInner ) * 2.2 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( smoothstep( ( uBevel * -0.73 ), ( uBevel * -0.13 ), dist ) * left ) * uInner ) * 2.0 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );
  glass = ( glass * vec3( pow( clamp( ( 1.0 - ( ( ( exp( ( - pow( abs( ( ( dist + ( uBevel * 0.45 ) ) / ( uBevel * 0.26 ) ) ), 2.0 ) ) ) * ( ( ( ( right * 0.9 ) + ( up * 0.5 ) ) + ( left * 0.4 ) ) + ( down * 0.3 ) ) ) * uInner ) * 1.5 ) ), 0.0, 1.0 ), 0.45454545454545453 ) ) );

  // Rim light + fresnel. With a pointer on the page the rim faces the cursor instead: a bright
  // lit side and a faint cool bounce on the far side, so the highlight drifts a little as the
  // cursor moves. Only lean the fixed studio lighting toward the cursor (0.4): a full swing
  // reads as fake.
  lightCos = dot( sdfDir, uLightDir );
  facing = clamp( lightCos, 0.0, 1.0 );
  rimCol = mix( vec3( 1.0, 1.0, 1.0 ), mix( vec3( 0.82, 0.9, 1.08 ), vec3( 1.2, 0.95, 0.78 ), smoothstep( 0.1, -0.5, nx ) ), ( down * 0.6 ) );
  away = clamp( ( - lightCos ), 0.0, 1.0 );
  lean = ( uLightMix * 0.4 );
  rimCol = mix( rimCol, vec3( 0.12, 0.6, 1.2 ), ( mix( left, away, lean ) * 0.85 ) );
  rimW = max( ( uDevicePx * 1.1 ), 1.0 );
  glass = ( glass + ( rimCol * vec3( ( ( ( smoothstep( ( rimW * 1.6 ), 0.0, abs( ( dist + ( rimW * 1.8 ) ) ) ) * mix( ( ( ( ( pow( right, 2.0 ) * exp( ( - pow( abs( ( local.y / 30.0 ) ), 2.0 ) ) ) ) * 0.9 ) + ( pow( down, 2.0 ) * 0.2 ) ) + ( pow( left, 2.0 ) * 0.55 ) ), ( ( pow( facing, 2.0 ) * 0.9 ) + ( pow( away, 2.0 ) * 0.55 ) ), lean ) ) * uRim ) + ( ( pow( clamp( ( 1.0 - normal.z ), 0.0, 1.0 ), 6.0 ) * mix( right, facing, lean ) ) * 0.02 ) ) ) ) );

  // Caustic
  glass = ( glass + ( vec3( 1.0, 0.92, 0.86 ) * vec3( ( ( smoothstep( 0.72, 0.98, depth ) * down ) * uCaustic ) ) ) );

  // Pointer light (LIGHT in engine.ts): white laid over the glass, strongest under the
  // pointer and falling off evenly to nothing at its radius.
  glass = mix( glass, vec3( 1.0, 1.0, 1.0 ), ( uLight.w * max( ( 1.0 - ( length( ( ( p - uCenter ) - uLight.xy ) ) / max( uLight.z, 0.001 ) ) ), 0.0 ) ) );

  // The edge of the lens, one pixel soft
  aa = max( fwidth( dist ), 0.0001 );
  mask = ( smoothstep( aa, ( - aa ), dist ) * uLensOn );

  // Foreground layer on top (optionally hidden inside the clear lens)
  stFg = vec2( vUv.x, vUv.y );
  stFront = stFg;
  fgTexel = texture( uFront, stFront );
  fg = ( fgTexel * vec4( ( 1.0 - ( ( mask * ( 1.0 - uFrost ) ) * uFgHide ) ) ) );

  // Glass drop shadow (tight + ambient), kept close to the glass and faded at the canvas border
  qNear = ( ( abs( ( local - vec2( 0.0, uShOff ) ) ) - uHalf ) + vec2( uRadius ) );
  qFar = ( ( abs( ( local - vec2( 0.0, ( uShOff * 1.6 ) ) ) ) - uHalf ) + vec2( uRadius ) );
  keep = pow( clamp( ( 1.0 - ( ( clamp( ( ( ( ( ( 1.0 - smoothstep( -6.0, uShSoft, ( ( length( max( qNear, 0.0 ) ) + min( max( qNear.x, qNear.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) + ( ( 1.0 - smoothstep( -10.0, ( uShSoft * 1.5 ), ( ( length( max( qFar, 0.0 ) ) + min( max( qFar.x, qFar.y ), 0.0 ) ) - uRadius ) ) ) * uShOp ) ) * ( ( smoothstep( -0.1, 0.9, ( local.y / uHalf.y ) ) * 0.92 ) + 0.08 ) ) * smoothstep( -4.0, 14.0, dist ) ), 0.0, 0.85 ) * smoothstep( 0.0, 14.0, min( min( px.x, px.y ), min( ( uSize.x - px.x ), ( uSize.y - px.y ) ) ) ) ) * uLensOn ) ), 0.0, 1.0 ), 0.45454545454545453 );

  // Outside the lens the backdrop under its shadow, inside it the glass, and the foreground over both
  col = ( fg + ( mix( vec4( ( base.xyz * vec3( keep ) ), ( base.w + ( ( 1.0 - base.w ) * ( 1.0 - keep ) ) ) ), vec4( clamp( glass, vec3( 0.0 ), vec3( 1.0 ) ), 1.0 ), mask ) * vec4( ( 1.0 - fg.w ) ) ) );
  outColor = max( vec4( col.xyz, col.w ), 0.0 );
}
`,o=["uSize","uUnit","uCenter","uStretch","uHalf","uRadius","uBevel","uRefract","uShift","uMag","uDisp","uBlurC","uBlurE","uBlurShift","uSurface","uTopRefl","uFrostCenter","uFrostEdge","uFrost","uInner","uLightDir","uLightMix","uDevicePx","uRim","uCaustic","uLight","uLensOn","uFgHide","uShSoft","uShOff","uShOp"];function u(){let e=document.createElement("canvas");return e.width=2,e.height=2,e}function c(e){let t=e.closest("[data-theme]")?.getAttribute("data-theme");return t?"dark"===t?"dark":"light":document.documentElement.classList.contains("dark")?"dark":"light"}function d(e,t){let a,i,[r,s,n]=[((i=parseInt(3===(a=t.replace("#","")).length?a.replace(/./g,"$&$&"):a.slice(0,6),16))>>16&255)/255,(i>>8&255)/255,(255&i)/255];e[0]=r,e[1]=s,e[2]=n}let f=null;function h(){return f??=async function(){let e,t=document.createElement("canvas"),a=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!a)throw Error("WebGL2 is not available");let f=0,h=0,v=new Float32Array(0),m=!1;function g(){let t=(e,t)=>{let i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i},i=t(a.VERTEX_SHADER,n),r=t(a.FRAGMENT_SHADER,l),u=a.createProgram();if(a.attachShader(u,i),a.attachShader(u,r),a.bindAttribLocation(u,0,"aPos"),a.bindAttribLocation(u,1,"aUv"),a.linkProgram(u),!a.getProgramParameter(u,a.LINK_STATUS)){if(a.isContextLost())return!1;for(let e of[i,r])a.getShaderParameter(e,a.COMPILE_STATUS)||console.warn("[liquid-glass] control shader failed to compile",a.getShaderInfoLog(e));throw Error("The glass shader did not link")}a.useProgram(u),a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,s,a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,16,0),a.enableVertexAttribArray(1),a.vertexAttribPointer(1,2,a.FLOAT,!1,16,8);let c=a.getUniformBlockIndex(u,"Lens");a.uniformBlockBinding(u,c,0);let d=a.getActiveUniforms(u,a.getUniformIndices(u,[...o]),a.UNIFORM_OFFSET);return e=Object.fromEntries(o.map((e,t)=>[e,d[t]/4])),v=new Float32Array(a.getActiveUniformBlockParameter(u,c,a.UNIFORM_BLOCK_DATA_SIZE)/4),a.bindBufferBase(a.UNIFORM_BUFFER,0,a.createBuffer()),a.bufferData(a.UNIFORM_BUFFER,v.byteLength,a.DYNAMIC_DRAW),a.uniform1i(a.getUniformLocation(u,"uBack"),0),a.uniform1i(a.getUniformLocation(u,"uFront"),1),a.disable(a.BLEND),a.disable(a.DEPTH_TEST),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),!0}function x(e,t,i,r){return a.activeTexture(a.TEXTURE0+t),e?a.bindTexture(a.TEXTURE_2D,e):(e=a.createTexture(),a.bindTexture(a.TEXTURE_2D,e),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,r?a.LINEAR_MIPMAP_LINEAR:a.LINEAR)),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,i),r&&a.generateMipmap(a.TEXTURE_2D),e}m=g();let p=new Set,w=window.matchMedia("(prefers-reduced-motion: reduce)"),E=0,T=()=>{E||(E=requestAnimationFrame(H))};t.addEventListener("webglcontextlost",e=>{e.preventDefault(),m=!1}),t.addEventListener("webglcontextrestored",()=>{for(let e of p)e.bgTex=e.fgTex=null,e.dirty=!0;f=t.width,h=t.height,m=g(),T()});let b=new IntersectionObserver(e=>{for(let t of e)for(let e of p)e.canvas===t.target&&(e.visible=t.isIntersecting,e.visible&&(e.dirty=!0));T()}),y=()=>{p.forEach(e=>e.dirty=!0),T()};function R(e,t){let a=Math.min(window.devicePixelRatio||1,2),i=Math.max(2,Math.round(t.width*a)),r=Math.max(2,Math.round(t.height*a));if(i!==e.devW||r!==e.devH||a!==e.dpr)for(let t of(e.devW=i,e.devH=r,e.dpr=a,e.canvas.width=i,e.canvas.height=r,[e.bgCanvas,e.fgCanvas]))t.width=i,t.height=r}new MutationObserver(y).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),new MutationObserver(y).observe(document.documentElement,{attributes:!0,attributeFilter:["class"]});let S={x:0,y:0,active:!1,moved:!1,mix:0};for(let e of(window.addEventListener("pointermove",e=>{S.x=e.clientX,S.y=e.clientY,S.active=!0,S.moved=!0,T()},{passive:!0}),window.addEventListener("scroll",()=>{S.moved=!0,T()},{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",()=>{S.active=!1,S.moved=!0,T()}),["pointerdown","pointerup","pointercancel","pointerout"]))window.addEventListener(e,T,{passive:!0,capture:!0});let M={x:0,y:0,over:null,id:-1};window.addEventListener("pointermove",e=>{i.T.on&&e.pointerId===M.id&&(M.x=e.clientX,M.y=e.clientY,M.over=e.target)},{passive:!0,capture:!0}),window.addEventListener("pointerdown",e=>{!i.T.on||0!==e.button||i.BT.has(e)||(M.x=e.clientX,M.y=e.clientY,M.over=e.target,M.id=e.pointerId)},{passive:!0,capture:!0});let B=e=>{if(e.pointerId===M.id)for(let e of(M.id=-1,p))e.light.press=!1};window.addEventListener("pointerup",B,{passive:!0,capture:!0}),window.addEventListener("pointercancel",B,{passive:!0,capture:!0});let L=e=>{if(" "!==e.key&&"Enter"!==e.key)return;let t="keydown"===e.type;if(t&&(!i.T.on||e.repeat))return;let a=document.activeElement;for(let e of p){let i=e.canvas.parentElement,r=t&&!!a&&!!i&&(i.contains(a)||a.contains(i));!r||e.light.key||e.light.press||(e.light.x=e.light.y=0),e.light.key=r}T()};function C(e,t){let a=e.canvas.getBoundingClientRect(),i=S.x-(a.left+e.lensX*t.unit),r=S.y-(a.top+e.lensY*t.unit),s=Math.hypot(i,r)>.5?Math.round(360/Math.PI*Math.atan2(r,i)):e.aim,n=t.cursorLight?S.mix:0,l=n===e.u.lightMix&&(0===n||s===e.aim);return s!==e.aim&&(e.aim=s,e.u.lightDir[0]=Math.cos(s*Math.PI/360),e.u.lightDir[1]=Math.sin(s*Math.PI/360)),e.u.lightMix=n,!l}function F(i){if(!m||!i.bgTex||!i.fgTex)return;(f<i.devW||h<i.devH)&&(f=t.width=Math.max(f,i.devW),h=t.height=Math.max(h,i.devH)),a.viewport(0,h-i.devH,i.devW,i.devH),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,i.bgTex),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,i.fgTex);let r=i.u;v.set(r.size,e.uSize),v[e.uUnit]=r.unit,v[e.uDevicePx]=r.devicePx,v[e.uBlurShift]=r.blurShift,v.set(r.center,e.uCenter),v.set(r.half,e.uHalf),v[e.uRadius]=r.radius,v[e.uBevel]=r.bevel,v[e.uRefract]=r.refract,v[e.uMag]=r.mag,v[e.uDisp]=r.disp,v[e.uBlurC]=r.blurC,v[e.uBlurE]=r.blurE,v[e.uFrost]=r.frost,v[e.uRim]=r.rim,v[e.uCaustic]=r.caustic,v[e.uInner]=r.inner,v[e.uTopRefl]=r.topRefl,v[e.uShOp]=r.shOp,v[e.uShSoft]=r.shSoft,v[e.uShOff]=r.shOff,v.set(r.stretch,e.uStretch),v.set(r.shift,e.uShift),v.set(r.frostCenter,e.uFrostCenter),v.set(r.frostEdge,e.uFrostEdge),v.set(r.surface,e.uSurface),v[e.uLensOn]=r.lensOn,v.set(r.lightDir,e.uLightDir),v[e.uLightMix]=r.lightMix,v.set(r.light,e.uLight),v[e.uFgHide]=r.fgHide,a.bufferSubData(a.UNIFORM_BUFFER,0,v),a.drawArrays(a.TRIANGLES,0,6),i.ctx.clearRect(0,0,i.devW,i.devH),i.ctx.drawImage(t,0,0,i.devW,i.devH,0,0,i.devW,i.devH)}window.addEventListener("keydown",L,!0),window.addEventListener("keyup",L,!0),window.addEventListener("focusout",()=>{for(let e of p)e.light.key=!1;T()},!0);let D=0;function H(e){E=0;let t=D?Math.min((e-D)/1e3,1/30):1/60;D=e;let a=+!!S.active,s=S.mix;S.mix=w.matches?a:S.mix+(a-S.mix)*Math.min(1,6*t),.002>Math.abs(S.mix-a)&&(S.mix=a);let n=S.moved||S.mix!==s;S.moved=!1;let l=S.mix!==a;for(let e of p){let a=e.spec(),s=a.step?.(t,w.matches)??!1;if(s&&(l=!0),!e.visible)continue;let o=function(e,t,a,r){let s=e.light,n=e.u.light;if(!i.T.on&&0===s.glow.x&&0===n[3])return{changed:!1,moving:!1};if(i.T.on&&e.lensHx>0&&-1!==M.id&&!s.press){let a=e.canvas.getBoundingClientRect(),i=a.left+e.lensX*t.unit,r=a.top+e.lensY*t.unit,n=e.canvas.parentElement;Math.abs(M.x-i)<=e.lensHx*t.unit&&Math.abs(M.y-r)<=e.lensHy*t.unit&&n&&M.over instanceof Node&&n.contains(M.over)&&!n.matches(':disabled, [data-disabled], [aria-disabled="true"]')&&(s.press=!0,s.x=M.x-i,s.y=M.y-r)}let l=s.press||s.key,o=i.T.on&&l?i.T.press:0,u=!1;r?(s.glow.x=o,s.glow.v=0):u=(0,i.aZ)(s.glow,o,l?{omega:2*Math.PI/Math.max(i.T.rise,.01),zeta:Math.min(1,Math.max(.05,1-i.T.riseBounce))}:{omega:2*Math.PI/Math.max(i.T.fade,.01),zeta:1},a);let d=Math.min(1,Math.max(0,s.glow.x)),f="dark"===c(e.canvas)?i.T.strengthDark:i.T.strength,h=Math.min(Math.max(i.T.sizeMin,i.T.sizeMax),Math.max(i.T.sizeMin,2*i.T.size*Math.max(e.lensHx,e.lensHy)*t.unit)),v=d>0?[s.x/t.unit,s.y/t.unit,h/t.unit,d*Math.min(1,Math.max(0,f))]:[0,0,1,0],m=v[0]!==n[0]||v[1]!==n[1]||v[2]!==n[2]||v[3]!==n[3];if(m)for(let e=0;e<4;e++)n[e]=v[e];return{changed:m,moving:u}}(e,a,t,w.matches);if(o.moving&&(l=!0),s||e.dirty||a.alwaysRender){let t=e.dirty;e.dirty=!1,function(e,t){let a=performance.now(),i=e.spec();R(e,i);let s=c(e.canvas),n=r[s],l=e.bgCanvas.getContext("2d"),o=e.fgCanvas.getContext("2d");for(let t of[l,o])t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,e.devW,e.devH),t.setTransform(e.dpr,0,0,e.dpr,0,0);let u=i.draw(l,o,n,s);m&&(e.bgTex=x(e.bgTex,0,e.bgCanvas,!0),e.fgTex=x(e.fgTex,1,e.fgCanvas,!1));let f=e.u;f.size[0]=e.devW,f.size[1]=e.devH,f.unit=i.unit*e.dpr,f.devicePx=1/(i.unit*e.dpr),f.blurShift=Math.log2(Math.max(i.unit*e.dpr/2.27,.001)),f.center[0]=u.x,f.center[1]=u.y,f.half[0]=Math.max(u.hx,.5),f.half[1]=Math.max(u.hy,.5),f.radius=Math.max(0,Math.min(u.radius,Math.min(u.hx,u.hy)-.5)),f.bevel=Math.max(u.bevel,1),f.refract=u.refract,f.mag=u.mag,f.disp=u.disp,f.blurC=u.blurCenter,f.blurE=u.blurEdge,f.frost=u.frost,f.rim=u.rim,f.caustic=u.caustic,f.inner=u.inner,f.topRefl=u.topRefl,f.shOp=u.shadowOpacity,f.shSoft=u.shadowSoftness,f.shOff=u.shadowOffset,f.stretch[0]=u.stretchX,f.stretch[1]=u.stretchY,f.shift[0]=u.shiftX,f.shift[1]=0,d(f.frostCenter,u.frostCenter??n.frostCenter),d(f.frostEdge,u.frostEdge??n.frostEdge),(t||!e.surface)&&(e.surface=getComputedStyle(e.canvas).getPropertyValue("--glass-surface").trim()||n.surface),d(f.surface,e.surface.startsWith("#")?e.surface:n.surface),f.lensOn=+(!1!==u.visible),f.fgHide=i.fgUnderLens??0,e.lensX=u.x,e.lensY=u.y,e.lensHx=!1===u.visible?0:u.hx*u.stretchX,e.lensHy=!1===u.visible?0:u.hy*u.stretchY,C(e,i),F(e),e.renders++,e.renderMs+=performance.now()-a}(e,t),a.alwaysRender&&(l=!0)}else if(n&&e.devW>0){let t=e.spec();(t.cursorLight&&C(e,t)||o.changed)&&F(e)}else o.changed&&e.devW>0&&F(e)}l?E=requestAnimationFrame(H):D=0}return T(),{async createView(e,t){let i={canvas:e,ctx:e.getContext("2d",{willReadFrequently:!1}),spec:t,bgCanvas:u(),fgCanvas:u(),bgTex:null,fgTex:null,u:{size:[1,1],unit:1,devicePx:1,blurShift:0,center:[0,0],half:[1,1],radius:1,bevel:1,refract:0,mag:0,disp:0,blurC:.35,blurE:2.2,frost:0,rim:.55,caustic:.08,inner:.1,topRefl:.3,shOp:.12,shSoft:34,shOff:22,stretch:[1,1],shift:[0,0],frostCenter:[.98,.98,.99],frostEdge:[.89,.89,.91],surface:[.87,.87,.89],lensOn:1,lightDir:[0,-1],lightMix:0,light:[0,0,1,0],fgHide:0},devW:0,devH:0,dpr:0,dirty:!0,visible:!0,surface:"",lensX:0,lensY:0,aim:9999,lensHx:0,lensHy:0,light:{glow:{x:0,v:0},x:0,y:0,press:!1,key:!1},renders:0,renderMs:0};return p.add(i),b.observe(e),R(i,t()),T(),{invalidate:()=>{i.dirty=!0,T()},stats:()=>({renders:i.renders,ms:i.renderMs}),dispose:()=>{p.delete(i),b.unobserve(e),a.deleteTexture(i.bgTex),a.deleteTexture(i.fgTex)}}}}}()}}}]);