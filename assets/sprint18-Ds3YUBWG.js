import{At as e,Bt as t,Mt as n,Q as r,Vt as i,W as a,_n as o,at as s,d as c,gn as l,i as u,it as d,mn as f,nt as p,t as m,ut as h}from"./entity-EBzWs898.js";import{C as g,F as _,I as v,N as y,P as b,_ as x,h as S,m as C,n as w,w as T}from"./acquisition-CNpnZ2ZB.js";import{a as E,c as D,n as O,r as k,s as A,t as j}from"./cone-geometry-D56DvqLD.js";import{i as M}from"./torus-geometry-BnoNlqj5.js";import{t as N}from"./plane-geometry-DsPOLxOo.js";import{a as P,d as F,i as I,o as L,t as R}from"./operation-BGsUFBTl.js";import{i as ee,r as z}from"./mode-select-UoHQYgRj.js";import{t as B}from"./mode-BWxmWskz.js";import{$ as V,B as H,C as U,D as te,E as W,F as G,G as K,H as q,I as J,J as ne,K as Y,L as re,M as ie,N as ae,O as oe,P as X,Q as se,R as ce,S as le,T as ue,V as de,W as fe,X as pe,Y as me,Z as he,_ as Z,a as ge,b as _e,c as ve,d as ye,et as be,f as xe,g as Se,h as Ce,k as we,l as Te,m as Ee,n as De,o as Oe,p as ke,q as Ae,r as je,s as Me,u as Ne,v as Pe,w as Fe,x as Ie,y as Le,z as Re}from"./operation-data-rEl_tLP-.js";import{c as ze,l as Be}from"./sprint3-4fb-F5mX.js";import{r as Ve,t as He}from"./profile-store-BXu8pPen.js";var Ue=class{static concentric(e,t){let n=[];n.push(0,0);let r=2*Math.PI/e/t;for(let t=1;t<=e;t++){let i=t/e,a=2*Math.PI*i,o=Math.max(1,Math.floor(a/r)),s=2*Math.PI/o;for(let e=0;e<o;e++){let t=e*s,r=i*Math.cos(t),a=i*Math.sin(t);n.push(r,a)}}return n}},We=class extends g{_shader=null;quadRender=null;cullMode=0;frontFace=0;blendState=_.NOBLEND;depthState=b.NODEPTH;stencilFront=null;stencilBack=null;viewport;scissor;set shader(e){this.quadRender?.destroy(),this.quadRender=null,this._shader=e,e&&(this.quadRender=new C(e))}get shader(){return this._shader}execute(){this.device.setDrawStates(this.blendState,this.depthState,this.cullMode,this.frontFace,this.stencilFront,this.stencilBack),this.quadRender?.render(this.viewport,this.scissor)}},Ge=`none`,Ke=`lighting`,qe=`combine`,Je=`
uniform sampler2D sourceTexture;
uniform vec2 sourceInvResolution;
varying vec2 uv0;
#ifdef PREMULTIPLY
	uniform sampler2D premultiplyTexture;
#endif
void main()
{
	vec3 e = texture2D (sourceTexture, uv0).rgb;
	#ifdef BOXFILTER
		vec3 value = e;
		#ifdef PREMULTIPLY
			float premultiply = texture2D(premultiplyTexture, uv0).{PREMULTIPLY_SRC_CHANNEL};
			value *= vec3(premultiply);
		#endif
	#else
		float x = sourceInvResolution.x;
		float y = sourceInvResolution.y;
		vec3 a = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y + 2.0 * y)).rgb;
		vec3 b = texture2D(sourceTexture, vec2 (uv0.x,		   uv0.y + 2.0 * y)).rgb;
		vec3 c = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y + 2.0 * y)).rgb;
		vec3 d = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y)).rgb;
		vec3 f = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y)).rgb;
		vec3 g = texture2D(sourceTexture, vec2 (uv0.x - 2.0 * x, uv0.y - 2.0 * y)).rgb;
		vec3 h = texture2D(sourceTexture, vec2 (uv0.x,		   uv0.y - 2.0 * y)).rgb;
		vec3 i = texture2D(sourceTexture, vec2 (uv0.x + 2.0 * x, uv0.y - 2.0 * y)).rgb;
		vec3 j = texture2D(sourceTexture, vec2 (uv0.x - x, uv0.y + y)).rgb;
		vec3 k = texture2D(sourceTexture, vec2 (uv0.x + x, uv0.y + y)).rgb;
		vec3 l = texture2D(sourceTexture, vec2 (uv0.x - x, uv0.y - y)).rgb;
		vec3 m = texture2D(sourceTexture, vec2 (uv0.x + x, uv0.y - y)).rgb;
		vec3 value = e * 0.125;
		value += (a + c + g + i) * 0.03125;
		value += (b + d + f + h) * 0.0625;
		value += (j + k + l + m) * 0.125;
	#endif
	#ifdef REMOVE_INVALID
		value = max(value, vec3(0.0));
	#endif
	gl_FragColor = vec4(value, 1.0);
}
`,Ye=`
var sourceTexture: texture_2d<f32>;
var sourceTextureSampler: sampler;
uniform sourceInvResolution: vec2f;
varying uv0: vec2f;
#ifdef PREMULTIPLY
	var premultiplyTexture: texture_2d<f32>;
	var premultiplyTextureSampler: sampler;
#endif
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let e: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, input.uv0).rgb);
	#ifdef BOXFILTER
		var value: half3 = e;
		#ifdef PREMULTIPLY
			let premultiply: half = half(textureSample(premultiplyTexture, premultiplyTextureSampler, input.uv0).{PREMULTIPLY_SRC_CHANNEL});
			value *= premultiply;
		#endif
	#else
		let x: f32 = uniform.sourceInvResolution.x;
		let y: f32 = uniform.sourceInvResolution.y;
		let a: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y + 2.0 * y)).rgb);
		let b: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,		   input.uv0.y + 2.0 * y)).rgb);
		let c: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y + 2.0 * y)).rgb);
		let d: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y)).rgb);
		let f: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y)).rgb);
		let g: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - 2.0 * x, input.uv0.y - 2.0 * y)).rgb);
		let h: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,		   input.uv0.y - 2.0 * y)).rgb);
		let i: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + 2.0 * x, input.uv0.y - 2.0 * y)).rgb);
		let j: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y + y)).rgb);
		let k: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y + y)).rgb);
		let l: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y - y)).rgb);
		let m: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y - y)).rgb);
		var value: half3 = e * half(0.125);
		value += (a + c + g + i) * half(0.03125);
		value += (b + d + f + h) * half(0.0625);
		value += (j + k + l + m) * half(0.125);
	#endif
	#ifdef REMOVE_INVALID
		value = max(value, half3(0.0));
	#endif
	output.color = vec4f(vec3f(value), 1.0);
	return output;
}
`,Xe=class extends We{constructor(n,r,a={}){super(n),this.sourceTexture=r,this.premultiplyTexture=a.premultiplyTexture,x.get(n,t).set(`downsamplePS`,Je),x.get(n,i).set(`downsamplePS`,Ye);let o=a.boxFilter??!1,s=`${o?`Box`:``}-${a.premultiplyTexture?`Premultiply`:``}-${a.premultiplySrcChannel??``}-${a.removeInvalid?`RemoveInvalid`:``}`,c=new Map;o&&c.set(`BOXFILTER`,``),a.premultiplyTexture&&c.set(`PREMULTIPLY`,``),a.removeInvalid&&c.set(`REMOVE_INVALID`,``),c.set(`{PREMULTIPLY_SRC_CHANNEL}`,a.premultiplySrcChannel??`x`),this.shader=S.createShader(n,{uniqueName:`DownSampleShader:${s}`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`downsamplePS`,fragmentDefines:c}),this.sourceTextureId=n.scope.resolve(`sourceTexture`),this.premultiplyTextureId=n.scope.resolve(`premultiplyTexture`),this.sourceInvResolutionId=n.scope.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2)}setSourceTexture(e){this._sourceTexture=e,this.options.resizeSource=e}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.premultiplyTexture&&this.premultiplyTextureId.setValue(this.premultiplyTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},Ze=`
	uniform sampler2D sourceTexture;
	uniform vec2 sourceInvResolution;
	varying vec2 uv0;
	void main()
	{
		float x = sourceInvResolution.x;
		float y = sourceInvResolution.y;
		vec3 a = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y + y)).rgb;
		vec3 b = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y + y)).rgb;
		vec3 c = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y + y)).rgb;
		vec3 d = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y)).rgb;
		vec3 e = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y)).rgb;
		vec3 f = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y)).rgb;
		vec3 g = texture2D (sourceTexture, vec2 (uv0.x - x, uv0.y - y)).rgb;
		vec3 h = texture2D (sourceTexture, vec2 (uv0.x,	 uv0.y - y)).rgb;
		vec3 i = texture2D (sourceTexture, vec2 (uv0.x + x, uv0.y - y)).rgb;
		vec3 value = e * 0.25;
		value += (b + d + f + h) * 0.125;
		value += (a + c + g + i) * 0.0625;
		gl_FragColor = vec4(value, 1.0);
	}
`,Qe=`
	var sourceTexture: texture_2d<f32>;
	var sourceTextureSampler: sampler;
	uniform sourceInvResolution: vec2f;
	varying uv0: vec2f;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let x: f32 = uniform.sourceInvResolution.x;
		let y: f32 = uniform.sourceInvResolution.y;
		let a: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y + y)).rgb);
		let b: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y + y)).rgb);
		let c: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y + y)).rgb);
		let d: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y)).rgb);
		let e: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y)).rgb);
		let f: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y)).rgb);
		let g: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x - x, input.uv0.y - y)).rgb);
		let h: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x,	 input.uv0.y - y)).rgb);
		let i: half3 = half3(textureSample(sourceTexture, sourceTextureSampler, vec2f(input.uv0.x + x, input.uv0.y - y)).rgb);
		var value: half3 = e * half(0.25);
		value += (b + d + f + h) * half(0.125);
		value += (a + c + g + i) * half(0.0625);
		output.color = vec4f(vec3f(value), 1.0);
		return output;
	}
`,$e=class extends We{constructor(n,r){super(n),this.sourceTexture=r,x.get(n,t).set(`upsamplePS`,Ze),x.get(n,i).set(`upsamplePS`,Qe),this.shader=S.createShader(n,{uniqueName:`UpSampleShader`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`upsamplePS`}),this.sourceTextureId=n.scope.resolve(`sourceTexture`),this.sourceInvResolutionId=n.scope.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2)}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},et=class extends T{bloomTexture;blurLevel=16;bloomRenderTarget;textureFormat;renderTargets=[];constructor(e,t,n){super(e),this._sourceTexture=t,this.textureFormat=n,this.bloomRenderTarget=this.createRenderTarget(0),this.bloomTexture=this.bloomRenderTarget.colorBuffer}destroy(){this.destroyRenderPasses(),this.destroyRenderTargets()}destroyRenderTargets(e=0){for(let t=e;t<this.renderTargets.length;t++){let e=this.renderTargets[t];e.destroyTextureBuffers(),e.destroy()}this.renderTargets.length=0}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0}createRenderTarget(e){return new y({depth:!1,colorBuffer:new h(this.device,{name:`BloomTexture${e}`,width:1,height:1,format:this.textureFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})})}createRenderTargets(e){for(let t=0;t<e;t++){let e=t===0?this.bloomRenderTarget:this.createRenderTarget(t);this.renderTargets.push(e)}}calcMipLevels(e,t,n){return Math.floor(Math.log2(Math.min(e,t))-Math.log2(n))}createRenderPasses(e){let t=this.device,n=this._sourceTexture;for(let r=0;r<e;r++){let e=new Xe(t,n),i=this.renderTargets[r];e.init(i,{resizeSource:n,scaleX:.5,scaleY:.5}),e.setClearColor(v.BLACK),this.beforePasses.push(e),n=i.colorBuffer}n=this.renderTargets[e-1].colorBuffer;for(let r=e-2;r>=0;r--){let e=new $e(t,n),i=this.renderTargets[r];e.init(i),e.blendState=_.ADDBLEND,this.beforePasses.push(e),n=i.colorBuffer}}onDisable(){this.renderTargets[0]?.resize(1,1),this.destroyRenderPasses(),this.destroyRenderTargets(1)}frameUpdate(){super.frameUpdate();let e=this.calcMipLevels(this._sourceTexture.width,this._sourceTexture.height,1),t=o.clamp(e,1,this.blurLevel);this.renderTargets.length!==t&&(this.destroyRenderPasses(),this.destroyRenderTargets(1),this.createRenderTargets(t),this.createRenderPasses(t))}},tt={composePS:`
	#include "tonemappingPS"
	#include "gammaPS"
	varying vec2 uv0;
	uniform sampler2D sceneTexture;
	uniform vec2 sceneTextureInvRes;
	#include "composeBloomPS"
	#include "composeDofPS"
	#include "composeSsaoPS"
	#include "composeGradingPS"
	#include "composeColorEnhancePS"
	#include "composeVignettePS"
	#include "composeFringingPS"
	#include "composeCasPS"
	#include "composeColorLutPS"
	#include "composeDeclarationsPS"
	void main() {
		#include "composeMainStartPS"
		vec2 uv = uv0;
		vec4 scene = texture2DLod(sceneTexture, uv, 0.0);
		vec3 result = scene.rgb;
		#ifdef CAS
			result = applyCas(result, uv, sharpness);
		#endif
		#ifdef DOF
			result = applyDof(result, uv0);
		#endif
		#ifdef SSAO_TEXTURE
			result = applySsao(result, uv0);
		#endif
		#ifdef FRINGING
			result = applyFringing(result, uv);
		#endif
		#ifdef BLOOM
			result = applyBloom(result, uv0);
		#endif
		#ifdef COLOR_ENHANCE
			result = applyColorEnhance(result);
		#endif
		#ifdef GRADING
			result = applyGrading(result);
		#endif
		result = toneMap(max(vec3(0.0), result));
		#ifdef COLOR_LUT
			result = applyColorLUT(result);
		#endif
		#ifdef VIGNETTE
			result = applyVignette(result, uv);
		#endif
		#include "composeMainEndPS"
		#ifdef DEBUG_COMPOSE
			#if DEBUG_COMPOSE == scene
				result = scene.rgb;
			#elif defined(BLOOM) && DEBUG_COMPOSE == bloom
				result = dBloom * bloomIntensity;
			#elif defined(DOF) && DEBUG_COMPOSE == dofcoc
				result = vec3(dCoc, 0.0);
			#elif defined(DOF) && DEBUG_COMPOSE == dofblur
				result = dBlur;
			#elif defined(SSAO_TEXTURE) && DEBUG_COMPOSE == ssao
				result = vec3(dSsao);
			#elif defined(VIGNETTE) && DEBUG_COMPOSE == vignette
				result = vec3(dVignette);
			#endif
		#endif
		result = gammaCorrectOutput(result);
		gl_FragColor = vec4(result, scene.a);
	}
`,composeBloomPS:`
	#ifdef BLOOM
		uniform sampler2D bloomTexture;
		uniform float bloomIntensity;
		
		vec3 dBloom;
		
		vec3 applyBloom(vec3 color, vec2 uv) {
			dBloom = texture2DLod(bloomTexture, uv, 0.0).rgb;
			return color + dBloom * bloomIntensity;
		}
	#endif
`,composeDofPS:`
	#ifdef DOF
		uniform sampler2D cocTexture;
		uniform sampler2D blurTexture;
		
		vec2 dCoc;
		vec3 dBlur;
		vec3 getDofBlur(vec2 uv) {
			dCoc = texture2DLod(cocTexture, uv, 0.0).rg;
			#if DOF_UPSCALE
				vec2 blurTexelSize = 1.0 / vec2(textureSize(blurTexture, 0));
				vec3 bilinearBlur = vec3(0.0);
				float totalWeight = 0.0;
				for (int i = -1; i <= 1; i++) {
					for (int j = -1; j <= 1; j++) {
						vec2 offset = vec2(i, j) * blurTexelSize;
						vec2 cocSample = texture2DLod(cocTexture, uv + offset, 0.0).rg;
						vec3 blurSample = texture2DLod(blurTexture, uv + offset, 0.0).rgb;
						float cocWeight = clamp(cocSample.r + cocSample.g, 0.0, 1.0);
						bilinearBlur += blurSample * cocWeight;
						totalWeight += cocWeight;
					}
				}
				if (totalWeight > 0.0) {
					bilinearBlur /= totalWeight;
				}
				dBlur = bilinearBlur;
				return bilinearBlur;
			#else
				dBlur = texture2DLod(blurTexture, uv, 0.0).rgb;
				return dBlur;
			#endif
		}
		vec3 applyDof(vec3 color, vec2 uv) {
			vec3 blur = getDofBlur(uv);
			return mix(color, blur, dCoc.r + dCoc.g);
		}
	#endif
`,composeSsaoPS:`
	#ifdef SSAO
		#define SSAO_TEXTURE
	#endif
	#if DEBUG_COMPOSE == ssao
		#define SSAO_TEXTURE
	#endif
	#ifdef SSAO_TEXTURE
		uniform sampler2D ssaoTexture;
		
		float dSsao;
		
		vec3 applySsao(vec3 color, vec2 uv) {
			dSsao = texture2DLod(ssaoTexture, uv, 0.0).r;
			
			#ifdef SSAO
				return color * dSsao;
			#else
				return color;
			#endif
		}
	#endif
`,composeGradingPS:`
	#ifdef GRADING
		uniform vec3 brightnessContrastSaturation;
		uniform vec3 tint;
		vec3 colorGradingHDR(vec3 color, float brt, float sat, float con) {
			color *= tint;
			color = color * brt;
			float grey = dot(color, vec3(0.3, 0.59, 0.11));
			grey = grey / max(1.0, max(color.r, max(color.g, color.b)));
			color = mix(vec3(grey), color, sat);
			return mix(vec3(0.5), color, con);
		}
		vec3 applyGrading(vec3 color) {
			return colorGradingHDR(color, 
				brightnessContrastSaturation.x, 
				brightnessContrastSaturation.z, 
				brightnessContrastSaturation.y);
		}
	#endif
`,composeColorEnhancePS:`
	#ifdef COLOR_ENHANCE
		uniform vec4 colorEnhanceParams;
		uniform float colorEnhanceMidtones;
		vec3 applyColorEnhance(vec3 color) {
			float maxChannel = max(color.r, max(color.g, color.b));
			float lum = dot(color, vec3(0.2126, 0.7152, 0.0722));
			if (colorEnhanceParams.x != 0.0 || colorEnhanceParams.y != 0.0) {
				float logLum = log2(max(lum, 0.001)) / 10.0 + 0.5;
				logLum = clamp(logLum, 0.0, 1.0);
				float shadowWeight = pow(1.0 - logLum, 2.0);
				float highlightWeight = pow(logLum, 2.0);
				color *= pow(2.0, colorEnhanceParams.x * shadowWeight);
				color *= pow(2.0, colorEnhanceParams.y * highlightWeight);
			}
			if (colorEnhanceMidtones != 0.0) {
				const float pivot = 0.18;
				const float widthStops = 1.25;
				const float maxStops = 2.0;
				float y = max(dot(color, vec3(0.2126, 0.7152, 0.0722)), 1e-6);
				float d = log2(y / pivot);
				float w = exp(-(d * d) / (2.0 * widthStops * widthStops));
				float stops = colorEnhanceMidtones * maxStops * w;
				color *= exp2(stops);
			}
			if (colorEnhanceParams.z != 0.0) {
				float minChannel = min(color.r, min(color.g, color.b));
				maxChannel = max(color.r, max(color.g, color.b));
				float sat = (maxChannel - minChannel) / max(maxChannel, 0.001);
				lum = dot(color, vec3(0.2126, 0.7152, 0.0722));
				float normalizedLum = lum / max(1.0, maxChannel);
				vec3 grey = vec3(normalizedLum) * maxChannel;
				float satBoost = colorEnhanceParams.z * (1.0 - sat);
				color = mix(grey, color, 1.0 + satBoost);
			}
			if (colorEnhanceParams.w != 0.0) {
				maxChannel = max(color.r, max(color.g, color.b));
				float scale = max(1.0, maxChannel);
				vec3 normalized = color / scale;
				float darkChannel = min(normalized.r, min(normalized.g, normalized.b));
				float atmosphericLight = 0.95;
				float t = 1.0 - colorEnhanceParams.w * darkChannel / atmosphericLight;
				t = max(t, 0.1);
				vec3 dehazed = (normalized - atmosphericLight) / t + atmosphericLight;
				color = dehazed * scale;
			}
			return max(vec3(0.0), color);
		}
	#endif
`,composeVignettePS:`
	#ifdef VIGNETTE
		uniform vec4 vignetterParams;
		uniform vec3 vignetteColor;
		
		float dVignette;
		
		float calcVignette(vec2 uv) {
			float inner = vignetterParams.x;
			float outer = vignetterParams.y;
			float curvature = vignetterParams.z;
			float intensity = vignetterParams.w;
			vec2 curve = pow(abs(uv * 2.0 -1.0), vec2(1.0 / curvature));
			float edge = pow(length(curve), curvature);
			dVignette = 1.0 - intensity * smoothstep(inner, outer, edge);
			return dVignette;
		}
		vec3 applyVignette(vec3 color, vec2 uv) {
			return mix(vignetteColor, color, calcVignette(uv));
		}
	#endif
`,composeFringingPS:`
	#ifdef FRINGING
		uniform float fringingIntensity;
		vec3 applyFringing(vec3 color, vec2 uv) {
			vec2 centerDistance = uv - 0.5;
			vec2 offset = fringingIntensity * centerDistance * centerDistance;
			color.r = texture2D(sceneTexture, uv - offset).r;
			color.b = texture2D(sceneTexture, uv + offset).b;
			return color;
		}
	#endif
`,composeCasPS:`
	#ifdef CAS
		uniform float sharpness;
		#ifdef CAS_HDR
			float maxComponent(float x, float y, float z) { return max(x, max(y, z)); }
			vec3 toSDR(vec3 c) { return c / (1.0 + maxComponent(c.r, c.g, c.b)); }
			vec3 toHDR(vec3 c) { return c / max(1.0 - maxComponent(c.r, c.g, c.b), 1e-4); }
		#else
			vec3 toSDR(vec3 c) { return c; }
			vec3 toHDR(vec3 c) { return c; }
		#endif
		vec3 applyCas(vec3 color, vec2 uv, float sharpness) {
			float x = sceneTextureInvRes.x;
			float y = sceneTextureInvRes.y;
			vec3 a = toSDR(texture2DLod(sceneTexture, uv + vec2(0.0, -y), 0.0).rgb);
			vec3 b = toSDR(texture2DLod(sceneTexture, uv + vec2(-x, 0.0), 0.0).rgb);
			vec3 c = toSDR(color.rgb);
			vec3 d = toSDR(texture2DLod(sceneTexture, uv + vec2(x, 0.0), 0.0).rgb);
			vec3 e = toSDR(texture2DLod(sceneTexture, uv + vec2(0.0, y), 0.0).rgb);
			float min_g = min(a.g, min(b.g, min(c.g, min(d.g, e.g))));
			float max_g = max(a.g, max(b.g, max(c.g, max(d.g, e.g))));
			float sharpening_amount = sqrt(min(1.0 - max_g, min_g) / max(max_g, 1e-4));
			float w = sharpening_amount * sharpness;
			vec3 res = (w * (a + b + d + e) + c) / (4.0 * w + 1.0);
			res = max(res, 0.0);
			return toHDR(res);
		}
	#endif
`,composeColorLutPS:`
	#ifdef COLOR_LUT
		const float COLOR_LUT_N = 16.0;
		const float COLOR_LUT_W = 256.0;
		const float COLOR_LUT_MAX = COLOR_LUT_N - 1.0;
		const float COLOR_LUT_HALF_PX_X = 0.5 / COLOR_LUT_W;
		const float COLOR_LUT_HALF_PX_Y = 0.5 / COLOR_LUT_N;
		const float COLOR_LUT_R_SCALE = COLOR_LUT_MAX / COLOR_LUT_W;
		const float COLOR_LUT_G_SCALE = COLOR_LUT_MAX / COLOR_LUT_N;
		const float COLOR_LUT_SLICE = 1.0 / COLOR_LUT_N;
		uniform vec3 colorLUTParams;
		uniform sampler2D colorLUT;
		#ifdef COLOR_LUT2
			uniform sampler2D colorLUT2;
		#endif
		vec3 sampleColorLUT(sampler2D lut, vec2 uv_l, vec2 uv_h, float t) {
			vec3 color_l = texture2DLod(lut, uv_l, 0.0).rgb;
			vec3 color_h = texture2DLod(lut, uv_h, 0.0).rgb;
			return mix(color_l, color_h, t);
		}
		vec3 applyColorLUT(vec3 color) {
			vec3 srgbCoord = pow(max(color, vec3(0.0)) + 0.0000001, vec3(1.0 / 2.2));
			vec3 c = clamp(srgbCoord, 0.0, 1.0);
			float cell = c.b * COLOR_LUT_MAX;
			float cell_l = floor(cell);
			float cell_h = ceil(cell);
			float t = fract(cell);
			float r_offset = COLOR_LUT_HALF_PX_X + c.r * COLOR_LUT_R_SCALE;
			float g_offset = COLOR_LUT_HALF_PX_Y + c.g * COLOR_LUT_G_SCALE;
			vec2 uv_l = vec2(cell_l * COLOR_LUT_SLICE + r_offset, g_offset);
			vec2 uv_h = vec2(cell_h * COLOR_LUT_SLICE + r_offset, g_offset);
			vec3 lut1 = sampleColorLUT(colorLUT, uv_l, uv_h, t);
			#ifdef COLOR_LUT2
				vec3 lut2 = sampleColorLUT(colorLUT2, uv_l, uv_h, t);
				float w1 = colorLUTParams.x * (1.0 - colorLUTParams.z);
				float w2 = colorLUTParams.y * colorLUTParams.z;
				return color + (lut1 - color) * w1 + (lut2 - color) * w2;
			#else
				return mix(color, lut1, colorLUTParams.x);
			#endif
		}
	#endif
`,composeDeclarationsPS:``,composeMainStartPS:``,composeMainEndPS:``},nt={composePS:`
	#include "tonemappingPS"
	#include "gammaPS"
	varying uv0: vec2f;
	var sceneTexture: texture_2d<f32>;
	var sceneTextureSampler: sampler;
	uniform sceneTextureInvRes: vec2f;
	#include "composeBloomPS"
	#include "composeDofPS"
	#include "composeSsaoPS"
	#include "composeGradingPS"
	#include "composeColorEnhancePS"
	#include "composeVignettePS"
	#include "composeFringingPS"
	#include "composeCasPS"
	#include "composeColorLutPS"
	#include "composeDeclarationsPS"
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		#include "composeMainStartPS"
		var output: FragmentOutput;
		var uv = uv0;
		let scene = textureSampleLevel(sceneTexture, sceneTextureSampler, uv, 0.0);
		var result = scene.rgb;
		#ifdef CAS
			result = applyCas(result, uv, uniform.sharpness);
		#endif
		#ifdef DOF
			result = applyDof(result, uv0);
		#endif
		#ifdef SSAO_TEXTURE
			result = applySsao(result, uv0);
		#endif
		#ifdef FRINGING
			result = applyFringing(result, uv);
		#endif
		#ifdef BLOOM
			result = applyBloom(result, uv0);
		#endif
		#ifdef COLOR_ENHANCE
			result = applyColorEnhance(result);
		#endif
		#ifdef GRADING
			result = applyGrading(result);
		#endif
		result = toneMap(max(vec3f(0.0), result));
		#ifdef COLOR_LUT
			result = applyColorLUT(result);
		#endif
		#ifdef VIGNETTE
			result = applyVignette(result, uv);
		#endif
		#include "composeMainEndPS"
		#ifdef DEBUG_COMPOSE
			#if DEBUG_COMPOSE == scene
				result = scene.rgb;
			#elif defined(BLOOM) && DEBUG_COMPOSE == bloom
				result = dBloom * uniform.bloomIntensity;
			#elif defined(DOF) && DEBUG_COMPOSE == dofcoc
				result = vec3f(dCoc, 0.0);
			#elif defined(DOF) && DEBUG_COMPOSE == dofblur
				result = dBlur;
			#elif defined(SSAO_TEXTURE) && DEBUG_COMPOSE == ssao
				result = vec3f(dSsao);
			#elif defined(VIGNETTE) && DEBUG_COMPOSE == vignette
				result = vec3f(dVignette);
			#endif
		#endif
		result = gammaCorrectOutput(result);
		output.color = vec4f(result, scene.a);
		return output;
	}
`,composeBloomPS:`
	#ifdef BLOOM
		var bloomTexture: texture_2d<f32>;
		var bloomTextureSampler: sampler;
		uniform bloomIntensity: f32;
		
		var<private> dBloom: vec3f;
		
		fn applyBloom(color: vec3f, uv: vec2f) -> vec3f {
			dBloom = textureSampleLevel(bloomTexture, bloomTextureSampler, uv, 0.0).rgb;
			return color + dBloom * uniform.bloomIntensity;
		}
	#endif
`,composeDofPS:`
	#ifdef DOF
		var cocTexture: texture_2d<f32>;
		var cocTextureSampler: sampler;
		var blurTexture: texture_2d<f32>;
		var blurTextureSampler: sampler;
		
		var<private> dCoc: vec2f;
		var<private> dBlur: vec3f;
		fn getDofBlur(uv: vec2f) -> vec3f {
			dCoc = textureSampleLevel(cocTexture, cocTextureSampler, uv, 0.0).rg;
			#if DOF_UPSCALE
				let blurTexelSize = 1.0 / vec2f(textureDimensions(blurTexture, 0));
				var bilinearBlur = vec3f(0.0);
				var totalWeight = 0.0;
				for (var i = -1; i <= 1; i++) {
					for (var j = -1; j <= 1; j++) {
						let offset = vec2f(f32(i), f32(j)) * blurTexelSize;
						let cocSample = textureSampleLevel(cocTexture, cocTextureSampler, uv + offset, 0.0).rg;
						let blurSample = textureSampleLevel(blurTexture, blurTextureSampler, uv + offset, 0.0).rgb;
						let cocWeight = clamp(cocSample.r + cocSample.g, 0.0, 1.0);
						bilinearBlur += blurSample * cocWeight;
						totalWeight += cocWeight;
					}
				}
				if (totalWeight > 0.0) {
					bilinearBlur /= totalWeight;
				}
				dBlur = bilinearBlur;
				return bilinearBlur;
			#else
				dBlur = textureSampleLevel(blurTexture, blurTextureSampler, uv, 0.0).rgb;
				return dBlur;
			#endif
		}
		fn applyDof(color: vec3f, uv: vec2f) -> vec3f {
			let blur = getDofBlur(uv);
			return mix(color, blur, dCoc.r + dCoc.g);
		}
	#endif
`,composeSsaoPS:`
	#ifdef SSAO
		#define SSAO_TEXTURE
	#endif
	#if DEBUG_COMPOSE == ssao
		#define SSAO_TEXTURE
	#endif
	#ifdef SSAO_TEXTURE
		var ssaoTexture: texture_2d<f32>;
		var ssaoTextureSampler: sampler;
		
		var<private> dSsao: f32;
		
		fn applySsao(color: vec3f, uv: vec2f) -> vec3f {
			dSsao = textureSampleLevel(ssaoTexture, ssaoTextureSampler, uv, 0.0).r;
			
			#ifdef SSAO
				return color * dSsao;
			#else
				return color;
			#endif
		}
	#endif
`,composeGradingPS:`
	#ifdef GRADING
		uniform brightnessContrastSaturation: vec3f;
		uniform tint: vec3f;
		fn colorGradingHDR(color: vec3f, brt: f32, sat: f32, con: f32) -> vec3f {
			var colorOut = color * uniform.tint;
			colorOut = colorOut * brt;
			let grey = dot(colorOut, vec3f(0.3, 0.59, 0.11));
			let normalizedGrey = grey / max(1.0, max(colorOut.r, max(colorOut.g, colorOut.b)));
			colorOut = mix(vec3f(normalizedGrey), colorOut, sat);
			return mix(vec3f(0.5), colorOut, con);
		}
		fn applyGrading(color: vec3f) -> vec3f {
			return colorGradingHDR(color, 
				uniform.brightnessContrastSaturation.x, 
				uniform.brightnessContrastSaturation.z, 
				uniform.brightnessContrastSaturation.y);
		}
	#endif
`,composeColorEnhancePS:`
	#ifdef COLOR_ENHANCE
		uniform colorEnhanceParams: vec4f;
		uniform colorEnhanceMidtones: f32;
		fn applyColorEnhance(color: vec3f) -> vec3f {
			var colorOut = color;
			var maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
			var lum = dot(colorOut, vec3f(0.2126, 0.7152, 0.0722));
			if (uniform.colorEnhanceParams.x != 0.0 || uniform.colorEnhanceParams.y != 0.0) {
				var logLum = log2(max(lum, 0.001)) / 10.0 + 0.5;
				logLum = clamp(logLum, 0.0, 1.0);
				let shadowWeight = pow(1.0 - logLum, 2.0);
				let highlightWeight = pow(logLum, 2.0);
				colorOut *= pow(2.0, uniform.colorEnhanceParams.x * shadowWeight);
				colorOut *= pow(2.0, uniform.colorEnhanceParams.y * highlightWeight);
			}
			if (uniform.colorEnhanceMidtones != 0.0) {
				let pivot = 0.18;
				let widthStops = 1.25;
				let maxStops = 2.0;
				let y = max(dot(colorOut, vec3f(0.2126, 0.7152, 0.0722)), 1e-6);
				let d = log2(y / pivot);
				let w = exp(-(d * d) / (2.0 * widthStops * widthStops));
				let stops = uniform.colorEnhanceMidtones * maxStops * w;
				colorOut *= exp2(stops);
			}
			if (uniform.colorEnhanceParams.z != 0.0) {
				let minChannel = min(colorOut.r, min(colorOut.g, colorOut.b));
				maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
				let sat = (maxChannel - minChannel) / max(maxChannel, 0.001);
				lum = dot(colorOut, vec3f(0.2126, 0.7152, 0.0722));
				let normalizedLum = lum / max(1.0, maxChannel);
				let grey = vec3f(normalizedLum) * maxChannel;
				let satBoost = uniform.colorEnhanceParams.z * (1.0 - sat);
				colorOut = mix(grey, colorOut, 1.0 + satBoost);
			}
			if (uniform.colorEnhanceParams.w != 0.0) {
				maxChannel = max(colorOut.r, max(colorOut.g, colorOut.b));
				let scale = max(1.0, maxChannel);
				let normalized = colorOut / scale;
				let darkChannel = min(normalized.r, min(normalized.g, normalized.b));
				let atmosphericLight = 0.95;
				var t = 1.0 - uniform.colorEnhanceParams.w * darkChannel / atmosphericLight;
				t = max(t, 0.1);
				let dehazed = (normalized - atmosphericLight) / t + atmosphericLight;
				colorOut = dehazed * scale;
			}
			return max(vec3f(0.0), colorOut);
		}
	#endif
`,composeVignettePS:`
	#ifdef VIGNETTE
		uniform vignetterParams: vec4f;
		uniform vignetteColor: vec3f;
		
		var<private> dVignette: f32;
		
		fn calcVignette(uv: vec2f) -> f32 {
			let inner = uniform.vignetterParams.x;
			let outer = uniform.vignetterParams.y;
			let curvature = uniform.vignetterParams.z;
			let intensity = uniform.vignetterParams.w;
			let curve = pow(abs(uv * 2.0 - 1.0), vec2f(1.0 / curvature));
			let edge = pow(length(curve), curvature);
			dVignette = 1.0 - intensity * smoothstep(inner, outer, edge);
			return dVignette;
		}
		fn applyVignette(color: vec3f, uv: vec2f) -> vec3f {
			return mix(uniform.vignetteColor, color, calcVignette(uv));
		}
	#endif
`,composeFringingPS:`
	#ifdef FRINGING
		uniform fringingIntensity: f32;
		fn applyFringing(color: vec3f, uv: vec2f) -> vec3f {
			let centerDistance = uv - 0.5;
			let offset = uniform.fringingIntensity * centerDistance * centerDistance;
			var colorOut = color;
			colorOut.r = textureSample(sceneTexture, sceneTextureSampler, uv - offset).r;
			colorOut.b = textureSample(sceneTexture, sceneTextureSampler, uv + offset).b;
			return colorOut;
		}
	#endif
`,composeCasPS:`
	#ifdef CAS
		uniform sharpness: f32;
		#ifdef CAS_HDR
			fn maxComponent(x: f32, y: f32, z: f32) -> f32 { return max(x, max(y, z)); }
			fn toSDR(c: vec3f) -> vec3f { return c / (1.0 + maxComponent(c.r, c.g, c.b)); }
			fn toHDR(c: vec3f) -> vec3f { return c / max(1.0 - maxComponent(c.r, c.g, c.b), 1e-4); }
		#else
			fn toSDR(c: vec3f) -> vec3f { return c; }
			fn toHDR(c: vec3f) -> vec3f { return c; }
		#endif
		fn applyCas(color: vec3f, uv: vec2f, sharpness: f32) -> vec3f {
			let x = uniform.sceneTextureInvRes.x;
			let y = uniform.sceneTextureInvRes.y;
			let a: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(0.0, -y), 0.0).rgb));
			let b: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(-x, 0.0), 0.0).rgb));
			let c: half3 = half3(toSDR(color.rgb));
			let d: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(x, 0.0), 0.0).rgb));
			let e: half3 = half3(toSDR(textureSampleLevel(sceneTexture, sceneTextureSampler, uv + vec2f(0.0, y), 0.0).rgb));
			let min_g = min(a.g, min(b.g, min(c.g, min(d.g, e.g))));
			let max_g = max(a.g, max(b.g, max(c.g, max(d.g, e.g))));
			let sharpening_amount = sqrt(min(half(1.0) - max_g, min_g) / max(max_g, half(1e-4)));
			let w = sharpening_amount * half(sharpness);
			var res = (w * (a + b + d + e) + c) / (half(4.0) * w + half(1.0));
			res = max(res, half3(0.0));
			return toHDR(vec3f(res));
		}
	#endif
`,composeColorLutPS:`
	#ifdef COLOR_LUT
		const COLOR_LUT_N: f32 = 16.0;
		const COLOR_LUT_W: f32 = 256.0;
		const COLOR_LUT_MAX: f32 = COLOR_LUT_N - 1.0;
		const COLOR_LUT_HALF_PX_X: f32 = 0.5 / COLOR_LUT_W;
		const COLOR_LUT_HALF_PX_Y: f32 = 0.5 / COLOR_LUT_N;
		const COLOR_LUT_R_SCALE: f32 = COLOR_LUT_MAX / COLOR_LUT_W;
		const COLOR_LUT_G_SCALE: f32 = COLOR_LUT_MAX / COLOR_LUT_N;
		const COLOR_LUT_SLICE: f32 = 1.0 / COLOR_LUT_N;
		uniform colorLUTParams: vec3f;
		var colorLUT: texture_2d<f32>;
		var colorLUTSampler: sampler;
		#ifdef COLOR_LUT2
			var colorLUT2: texture_2d<f32>;
			var colorLUT2Sampler: sampler;
		#endif
		fn sampleColorLUT(lut: texture_2d<f32>, lutSampler: sampler, uv_l: vec2f, uv_h: vec2f, t: f32) -> vec3f {
			let color_l: vec3f = textureSampleLevel(lut, lutSampler, uv_l, 0.0).rgb;
			let color_h: vec3f = textureSampleLevel(lut, lutSampler, uv_h, 0.0).rgb;
			return mix(color_l, color_h, vec3f(t));
		}
		fn applyColorLUT(color: vec3f) -> vec3f {
			let srgbCoord: vec3f = pow(max(color, vec3f(0.0)) + vec3f(0.0000001), vec3f(1.0 / 2.2));
			let c: vec3f = clamp(srgbCoord, vec3f(0.0), vec3f(1.0));
			let cell: f32 = c.b * COLOR_LUT_MAX;
			let cell_l: f32 = floor(cell);
			let cell_h: f32 = ceil(cell);
			let t: f32 = fract(cell);
			let r_offset: f32 = COLOR_LUT_HALF_PX_X + c.r * COLOR_LUT_R_SCALE;
			let g_offset: f32 = COLOR_LUT_HALF_PX_Y + c.g * COLOR_LUT_G_SCALE;
			let uv_l: vec2f = vec2f(cell_l * COLOR_LUT_SLICE + r_offset, g_offset);
			let uv_h: vec2f = vec2f(cell_h * COLOR_LUT_SLICE + r_offset, g_offset);
			let lut1: vec3f = sampleColorLUT(colorLUT, colorLUTSampler, uv_l, uv_h, t);
			#ifdef COLOR_LUT2
				let lut2: vec3f = sampleColorLUT(colorLUT2, colorLUT2Sampler, uv_l, uv_h, t);
				let w1: f32 = uniform.colorLUTParams.x * (1.0 - uniform.colorLUTParams.z);
				let w2: f32 = uniform.colorLUTParams.y * uniform.colorLUTParams.z;
				return color + (lut1 - color) * w1 + (lut2 - color) * w2;
			#else
				return mix(color, lut1, vec3f(uniform.colorLUTParams.x));
			#endif
		}
	#endif
`,composeDeclarationsPS:``,composeMainStartPS:``,composeMainEndPS:``},rt=class extends We{sceneTexture=null;bloomIntensity=.01;_bloomTexture=null;_cocTexture=null;blurTexture=null;blurTextureUpscale=!1;_ssaoTexture=null;_toneMapping=0;_gradingEnabled=!1;gradingSaturation=1;gradingContrast=1;gradingBrightness=1;gradingTint=new v(1,1,1,1);_shaderDirty=!0;_vignetteEnabled=!1;vignetteInner=.5;vignetteOuter=1;vignetteCurvature=.5;vignetteIntensity=.3;vignetteColor=new v(0,0,0);_fringingEnabled=!1;fringingIntensity=10;_colorEnhanceEnabled=!1;colorEnhanceShadows=0;colorEnhanceHighlights=0;colorEnhanceVibrance=0;colorEnhanceDehaze=0;colorEnhanceMidtones=0;_taaEnabled=!1;_hdrScene=!0;_sharpness=.5;_gammaCorrection=1;_colorLUT=null;_colorLUT2=null;colorLUTIntensity=1;colorLUT2Intensity=1;colorLUTBlend=0;_key=``;_debug=null;_customComposeChunks=new Map([[`composeDeclarationsPS`,``],[`composeMainStartPS`,``],[`composeMainEndPS`,``]]);constructor(e){super(e),x.get(e,t).add(tt,!1),x.get(e,i).add(nt,!1);let{scope:n}=e;this.sceneTextureId=n.resolve(`sceneTexture`),this.bloomTextureId=n.resolve(`bloomTexture`),this.cocTextureId=n.resolve(`cocTexture`),this.ssaoTextureId=n.resolve(`ssaoTexture`),this.blurTextureId=n.resolve(`blurTexture`),this.bloomIntensityId=n.resolve(`bloomIntensity`),this.bcsId=n.resolve(`brightnessContrastSaturation`),this.tintId=n.resolve(`tint`),this.vignetterParamsId=n.resolve(`vignetterParams`),this.vignetteColorId=n.resolve(`vignetteColor`),this.fringingIntensityId=n.resolve(`fringingIntensity`),this.sceneTextureInvResId=n.resolve(`sceneTextureInvRes`),this.sceneTextureInvResValue=new Float32Array(2),this.sharpnessId=n.resolve(`sharpness`),this.colorLUTId=n.resolve(`colorLUT`),this.colorLUT2Id=n.resolve(`colorLUT2`),this.colorLUTParams=new Float32Array(3),this.colorLUTParamsId=n.resolve(`colorLUTParams`),this.colorEnhanceParamsId=n.resolve(`colorEnhanceParams`),this.colorEnhanceMidtonesId=n.resolve(`colorEnhanceMidtones`)}set debug(e){this._debug!==e&&(this._debug=e,this._shaderDirty=!0)}get debug(){return this._debug}set colorLUT(e){this._colorLUT!==e&&(this._colorLUT=e,this._shaderDirty=!0,this._validateColorLUT(e,`colorLUT`))}get colorLUT(){return this._colorLUT}set colorLUT2(e){this._colorLUT2!==e&&(this._colorLUT2=e,this._shaderDirty=!0,this._validateColorLUT(e,`colorLUT2`))}get colorLUT2(){return this._colorLUT2}_validateColorLUT(e,t){}set bloomTexture(e){this._bloomTexture!==e&&(this._bloomTexture=e,this._shaderDirty=!0)}get bloomTexture(){return this._bloomTexture}set cocTexture(e){this._cocTexture!==e&&(this._cocTexture=e,this._shaderDirty=!0)}get cocTexture(){return this._cocTexture}set ssaoTexture(e){this._ssaoTexture!==e&&(this._ssaoTexture=e,this._shaderDirty=!0)}get ssaoTexture(){return this._ssaoTexture}set taaEnabled(e){this._taaEnabled!==e&&(this._taaEnabled=e,this._shaderDirty=!0)}get taaEnabled(){return this._taaEnabled}set gradingEnabled(e){this._gradingEnabled!==e&&(this._gradingEnabled=e,this._shaderDirty=!0)}get gradingEnabled(){return this._gradingEnabled}set vignetteEnabled(e){this._vignetteEnabled!==e&&(this._vignetteEnabled=e,this._shaderDirty=!0)}get vignetteEnabled(){return this._vignetteEnabled}set fringingEnabled(e){this._fringingEnabled!==e&&(this._fringingEnabled=e,this._shaderDirty=!0)}get fringingEnabled(){return this._fringingEnabled}set colorEnhanceEnabled(e){this._colorEnhanceEnabled!==e&&(this._colorEnhanceEnabled=e,this._shaderDirty=!0)}get colorEnhanceEnabled(){return this._colorEnhanceEnabled}set toneMapping(e){this._toneMapping!==e&&(this._toneMapping=e,this._shaderDirty=!0)}get toneMapping(){return this._toneMapping}set sharpness(e){this._sharpness!==e&&(this._sharpness=e,this._shaderDirty=!0)}get sharpness(){return this._sharpness}get isSharpnessEnabled(){return this._sharpness>0}set hdrScene(e){this._hdrScene!==e&&(this._hdrScene=e,this._shaderDirty=!0)}get hdrScene(){return this._hdrScene}postInit(){this.setClearColor(v.BLACK),this.setClearDepth(1),this.setClearStencil(0)}frameUpdate(){let n=+!(this.renderTarget??this.device.backBuffer).isColorBufferSrgb(0);this._gammaCorrection!==n&&(this._gammaCorrection=n,this._shaderDirty=!0);let o=x.get(this.device,this.device.isWebGPU?i:t);for(let[e,t]of this._customComposeChunks.entries()){let n=o.get(e);n!==t&&(this._customComposeChunks.set(e,n),this._shaderDirty=!0)}if(this._shaderDirty){this._shaderDirty=!1;let t=a[this._gammaCorrection],n=this._customComposeChunks,i=d(n.get(`composeDeclarationsPS`)??``),o=d(n.get(`composeMainStartPS`)??``),s=d(n.get(`composeMainEndPS`)??``),c=`${this.toneMapping}-${t}-${this.bloomTexture?`bloom`:`nobloom`}-${this.cocTexture?`dof`:`nodof`}-${this.blurTextureUpscale?`dofupscale`:``}-${this.ssaoTexture?`ssao`:`nossao`}-${this.gradingEnabled?`grading`:`nograding`}-${this.colorEnhanceEnabled?`colorenhance`:`nocolorenhance`}-${this.colorLUT?`colorlut`:`nocolorlut`}-${this.colorLUT2?`colorlut2`:`nocolorlut2`}-${this.vignetteEnabled?`vignette`:`novignette`}-${this.fringingEnabled?`fringing`:`nofringing`}-${this.taaEnabled?`taa`:`notaa`}-${this.isSharpnessEnabled?this._hdrScene?`cashdr`:`cas`:`nocas`}-${this._debug??``}-decl${i}-start${o}-end${s}`;if(this._key!==c){this._key=c;let n=new Map;n.set(`TONEMAP`,r[this.toneMapping]),n.set(`GAMMA`,t),this.bloomTexture&&n.set(`BLOOM`,!0),this.cocTexture&&n.set(`DOF`,!0),this.blurTextureUpscale&&n.set(`DOF_UPSCALE`,!0),this.ssaoTexture&&n.set(`SSAO`,!0),this.gradingEnabled&&n.set(`GRADING`,!0),this.colorEnhanceEnabled&&n.set(`COLOR_ENHANCE`,!0),this.colorLUT&&n.set(`COLOR_LUT`,!0),this.colorLUT&&this.colorLUT2&&n.set(`COLOR_LUT2`,!0),this.vignetteEnabled&&n.set(`VIGNETTE`,!0),this.fringingEnabled&&n.set(`FRINGING`,!0),this.taaEnabled&&n.set(`TAA`,!0),this.isSharpnessEnabled&&(n.set(`CAS`,!0),this._hdrScene&&n.set(`CAS_HDR`,!0)),this._debug&&n.set(`DEBUG_COMPOSE`,this._debug),this.shader=S.createShader(this.device,{uniqueName:`ComposeShader-${c}`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`composePS`,fragmentDefines:n})}}}execute(){let e=this.sceneTexture;this.sceneTextureId.setValue(e),this.sceneTextureInvResValue[0]=1/e.width,this.sceneTextureInvResValue[1]=1/e.height,this.sceneTextureInvResId.setValue(this.sceneTextureInvResValue),this._bloomTexture&&(this.bloomTextureId.setValue(this._bloomTexture),this.bloomIntensityId.setValue(this.bloomIntensity)),this._cocTexture&&(this.cocTextureId.setValue(this._cocTexture),this.blurTextureId.setValue(this.blurTexture)),this._ssaoTexture&&this.ssaoTextureId.setValue(this._ssaoTexture),this._gradingEnabled&&(this.bcsId.setValue([this.gradingBrightness,this.gradingContrast,this.gradingSaturation]),this.tintId.setValue([this.gradingTint.r,this.gradingTint.g,this.gradingTint.b])),this._colorEnhanceEnabled&&(this.colorEnhanceParamsId.setValue([this.colorEnhanceShadows,this.colorEnhanceHighlights,this.colorEnhanceVibrance,this.colorEnhanceDehaze]),this.colorEnhanceMidtonesId.setValue(this.colorEnhanceMidtones));let t=this._colorLUT;t&&(this.colorLUTParams[0]=this.colorLUTIntensity,this.colorLUTParams[1]=this.colorLUT2Intensity,this.colorLUTParams[2]=this.colorLUTBlend,this.colorLUTParamsId.setValue(this.colorLUTParams),this.colorLUTId.setValue(t),this._colorLUT2&&this.colorLUT2Id.setValue(this._colorLUT2)),this._vignetteEnabled&&(this.vignetterParamsId.setValue([this.vignetteInner,this.vignetteOuter,this.vignetteCurvature,this.vignetteIntensity]),this.vignetteColorId.setValue([this.vignetteColor.r,this.vignetteColor.g,this.vignetteColor.b])),this._fringingEnabled&&this.fringingIntensityId.setValue(this.fringingIntensity/1024),this.isSharpnessEnabled&&this.sharpnessId.setValue(o.lerp(-.125,-.2,this.sharpness)),super.execute()}},it=`
vec4 SampleTextureCatmullRom(TEXTURE_ACCEPT(tex), vec2 uv, vec2 texSize) {
	vec2 samplePos = uv * texSize;
	vec2 texPos1 = floor(samplePos - 0.5) + 0.5;
	vec2 f = samplePos - texPos1;
	vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
	vec2 w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
	vec2 w2 = f * (0.5 + f * (2.0 - 1.5 * f));
	vec2 w3 = f * f * (-0.5 + 0.5 * f);
	vec2 w12 = w1 + w2;
	vec2 offset12 = w2 / (w1 + w2);
	vec2 texPos0 = (texPos1 - 1.0) / texSize;
	vec2 texPos3 = (texPos1 + 2.0) / texSize;
	vec2 texPos12 = (texPos1 + offset12) / texSize;
	vec4 result = vec4(0.0);
	result += texture2DLod(tex, vec2(texPos0.x, texPos0.y), 0.0) * w0.x * w0.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos0.y), 0.0) * w12.x * w0.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos0.y), 0.0) * w3.x * w0.y;
	result += texture2DLod(tex, vec2(texPos0.x, texPos12.y), 0.0) * w0.x * w12.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos12.y), 0.0) * w12.x * w12.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos12.y), 0.0) * w3.x * w12.y;
	result += texture2DLod(tex, vec2(texPos0.x, texPos3.y), 0.0) * w0.x * w3.y;
	result += texture2DLod(tex, vec2(texPos12.x, texPos3.y), 0.0) * w12.x * w3.y;
	result += texture2DLod(tex, vec2(texPos3.x, texPos3.y), 0.0) * w3.x * w3.y;
	return result;
}
`,at=`
fn SampleTextureCatmullRom(tex: texture_2d<f32>, texSampler: sampler, uv: vec2f, texSize: vec2f) -> vec4f {
	let samplePos: vec2f = uv * texSize;
	let texPos1: vec2f = floor(samplePos - 0.5) + 0.5;
	let f: vec2f = samplePos - texPos1;
	let w0: vec2f = f * (-0.5 + f * (1.0 - 0.5 * f));
	let w1: vec2f = 1.0 + f * f * (-2.5 + 1.5 * f);
	let w2: vec2f = f * (0.5 + f * (2.0 - 1.5 * f));
	let w3: vec2f = f * f * (-0.5 + 0.5 * f);
	let w12: vec2f = w1 + w2;
	let offset12: vec2f = w2 / w12;
	let texPos0: vec2f = (texPos1 - 1.0) / texSize;
	let texPos3: vec2f = (texPos1 + 2.0) / texSize;
	let texPos12: vec2f = (texPos1 + offset12) / texSize;
	var result: vec4f = vec4f(0.0);
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos0.y), 0.0) * w0.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos0.y), 0.0) * w12.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos0.y), 0.0) * w3.x * w0.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos12.y), 0.0) * w0.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos12.y), 0.0) * w12.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos12.y), 0.0) * w3.x * w12.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos0.x, texPos3.y), 0.0) * w0.x * w3.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos12.x, texPos3.y), 0.0) * w12.x * w3.y;
	result = result + textureSampleLevel(tex, texSampler, vec2f(texPos3.x, texPos3.y), 0.0) * w3.x * w3.y;
	return result;
}
`,ot=`
	#include  "sampleCatmullRomPS"
	#include  "screenDepthPS"
	uniform sampler2D sourceTexture;
	uniform sampler2D historyTexture;
	uniform mat4 matrix_viewProjectionPrevious;
	uniform mat4 matrix_viewProjectionInverse;
	uniform vec4 jitters;
	uniform vec2 textureSize;
	varying vec2 uv0;
	vec2 reproject(vec2 uv, float depth) {
		depth = depth * 2.0 - 1.0;
		vec4 ndc = vec4(uv * 2.0 - 1.0, depth, 1.0);
		ndc.xy -= jitters.xy;
		vec4 worldPosition = matrix_viewProjectionInverse * ndc;
		worldPosition /= worldPosition.w;
		vec4 screenPrevious = matrix_viewProjectionPrevious * worldPosition;
		return (screenPrevious.xy / screenPrevious.w) * 0.5 + 0.5;
	}
	vec3 colorClampPremul(vec2 uv, vec3 historyPremul) {
		vec3 minPremul = vec3(9999.0);
		vec3 maxPremul = vec3(-9999.0);
		for(float x = -1.0; x <= 1.0; ++x) {
			for(float y = -1.0; y <= 1.0; ++y) {
				vec4 s = texture2D(sourceTexture, uv + vec2(x, y) / textureSize);
				vec3 premul = s.rgb * s.a;
				minPremul = min(minPremul, premul);
				maxPremul = max(maxPremul, premul);
			}
		}
		return clamp(historyPremul, minPremul, maxPremul);
	}
	void main()
	{
		vec4 srcColor = texture2D(sourceTexture, uv0);
		float linearDepth = getLinearScreenDepth(uv0);
		float depth = delinearizeDepth(linearDepth);
		vec2 historyUv = reproject(uv0, depth);
		#ifdef QUALITY_HIGH
			vec4 historySample = SampleTextureCatmullRom(TEXTURE_PASS(historyTexture), historyUv, textureSize);
		#else
			vec4 historySample = texture2D(historyTexture, historyUv);
		#endif
		vec3 historyPremul = historySample.rgb * historySample.a;
		vec3 srcPremul = srcColor.rgb * srcColor.a;
		vec3 historyPremulClamped = colorClampPremul(uv0, historyPremul);
		float mixFactor = (historyUv.x < 0.0 || historyUv.x > 1.0 || historyUv.y < 0.0 || historyUv.y > 1.0) ?
			1.0 : 0.05;
		vec3 mixedPremul = mix(historyPremulClamped, srcPremul, mixFactor);
		float a = srcColor.a;
		const float UNPREMUL_EPS = 1.0 / 255.0;
		vec3 rgbStraight = (a > UNPREMUL_EPS) ? (mixedPremul / a) : srcColor.rgb;
		gl_FragColor = vec4(rgbStraight, a);
	}
`,st=`
	#include "sampleCatmullRomPS"
	#include "screenDepthPS"
	var sourceTexture: texture_2d<f32>;
	var sourceTextureSampler: sampler;
	var historyTexture: texture_2d<f32>;
	var historyTextureSampler: sampler;
	uniform matrix_viewProjectionPrevious: mat4x4f;
	uniform matrix_viewProjectionInverse: mat4x4f;
	uniform jitters: vec4f;
	uniform textureSize: vec2f;
	varying uv0: vec2f;
	fn reproject(uv_in: vec2f, depth: f32) -> vec2f {
		var uv = vec2f(uv_in.x, 1.0 - uv_in.y);
		var ndc = vec4f(uv * 2.0 - 1.0, depth, 1.0);
		ndc = vec4f(ndc.xy - uniform.jitters.xy, ndc.zw);
		var worldPosition = uniform.matrix_viewProjectionInverse * ndc;
		worldPosition = worldPosition / worldPosition.w;
		let screenPrevious = uniform.matrix_viewProjectionPrevious * worldPosition;
		var result = (screenPrevious.xy / screenPrevious.w) * 0.5 + 0.5;
		result.y = 1.0 - result.y;
		return result;
	}
	fn colorClampPremul(uv: vec2f, historyPremul: vec3f) -> vec3f {
		var minPremul = vec3f(9999.0);
		var maxPremul = vec3f(-9999.0);
		for (var ix: i32 = -1; ix <= 1; ix = ix + 1) {
			for (var iy: i32 = -1; iy <= 1; iy = iy + 1) {
				let s = textureSample(sourceTexture, sourceTextureSampler, uv + vec2f(f32(ix), f32(iy)) / uniform.textureSize);
				let premul = s.rgb * s.a;
				minPremul = min(minPremul, premul);
				maxPremul = max(maxPremul, premul);
			}
		}
		return clamp(historyPremul, minPremul, maxPremul);
	}
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let srcColor = textureSample(sourceTexture, sourceTextureSampler, uv0);
		let linearDepth = getLinearScreenDepth(uv0);
		let depth = delinearizeDepth(linearDepth);
		let historyUv = reproject(uv0, depth);
		#ifdef QUALITY_HIGH
			var historySample: vec4f = SampleTextureCatmullRom(historyTexture, historyTextureSampler, historyUv, uniform.textureSize);
		#else
			var historySample: vec4f = textureSample(historyTexture, historyTextureSampler, historyUv);
		#endif
		let historyPremul = historySample.rgb * historySample.a;
		let srcPremul = srcColor.rgb * srcColor.a;
		let historyPremulClamped = colorClampPremul(uv0, historyPremul);
		let mixFactor_condition = historyUv.x < 0.0 || historyUv.x > 1.0 || historyUv.y < 0.0 || historyUv.y > 1.0;
		let mixFactor = select(0.05, 1.0, mixFactor_condition);
		let mixedPremul = mix(historyPremulClamped, srcPremul, mixFactor);
		let a = srcColor.a;
		let UNPREMUL_EPS = 1.0 / 255.0;
		let rgbStraight = select(srcColor.rgb, mixedPremul / a, a > UNPREMUL_EPS);
		output.color = vec4f(rgbStraight, a);
		return output;
	}
`,ct=class extends We{historyIndex=0;historyTexture=null;historyTextures=[];historyRenderTargets=[];constructor(n,r,a){super(n),this.sourceTexture=r,this.cameraComponent=a,x.get(n,t).set(`sampleCatmullRomPS`,it),x.get(n,i).set(`sampleCatmullRomPS`,at),x.get(n,t).set(`taaResolvePS`,ot),x.get(n,i).set(`taaResolvePS`,st);let o=new Map;o.set(`QUALITY_HIGH`,!0),S.addScreenDepthChunkDefines(n,a.shaderParams,o),this.shader=S.createShader(n,{uniqueName:`TaaResolveShader`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`taaResolvePS`,fragmentDefines:o});let{scope:s}=n;this.sourceTextureId=s.resolve(`sourceTexture`),this.textureSizeId=s.resolve(`textureSize`),this.textureSize=new Float32Array(2),this.historyTextureId=s.resolve(`historyTexture`),this.viewProjPrevId=s.resolve(`matrix_viewProjectionPrevious`),this.viewProjInvId=s.resolve(`matrix_viewProjectionInverse`),this.jittersId=s.resolve(`jitters`),this.cameraParams=new Float32Array(4),this.cameraParamsId=s.resolve(`camera_params`),this.setup()}destroy(){this.renderTarget&&=(this.renderTarget.destroyTextureBuffers(),this.renderTarget.destroy(),null)}setup(){for(let e=0;e<2;++e)this.historyTextures[e]=new h(this.device,{name:`TAA-History-${e}`,width:4,height:4,format:this.sourceTexture.format,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1}),this.historyRenderTargets[e]=new y({colorBuffer:this.historyTextures[e],depth:!1});this.historyTexture=this.historyTextures[0],this.init(this.historyRenderTargets[0],{resizeSource:this.sourceTexture})}before(){this.sourceTextureId.setValue(this.sourceTexture),this.historyTextureId.setValue(this.historyTextures[1-this.historyIndex]),this.textureSize[0]=this.sourceTexture.width,this.textureSize[1]=this.sourceTexture.height,this.textureSizeId.setValue(this.textureSize);let e=this.cameraComponent.camera;this.viewProjPrevId.setValue(e._viewProjPrevious.data),this.viewProjInvId.setValue(e._viewProjInverse.data),this.jittersId.setValue(e._jitters),this.cameraParamsId.setValue(e.fillShaderParams(this.cameraParams))}update(){return this.historyIndex=1-this.historyIndex,this.historyTexture=this.historyTextures[this.historyIndex],this.renderTarget=this.historyRenderTargets[this.historyIndex],this.historyTexture}},lt=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform vec3 params;
	void main()
	{
		float depth = getLinearScreenDepth(uv0);
		float focusDistance = params.x;
		float focusRange = params.y;
		float invRange = params.z;
		float farRange = focusDistance + focusRange * 0.5;
		
		float cocFar = min((depth - farRange) * invRange, 1.0);
		#ifdef NEAR_BLUR
			float nearRange = focusDistance - focusRange * 0.5;
			float cocNear = min((nearRange - depth) * invRange, 1.0);
		#else
			float cocNear = 0.0;
		#endif
		gl_FragColor = vec4(cocFar, cocNear, 0.0, 0.0);
	}
`,ut=`
#include "screenDepthPS"
varying uv0: vec2f;
uniform params: vec3f;
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let depth: f32 = getLinearScreenDepth(uv0);
	let focusDistance: f32 = uniform.params.x;
	let focusRange: f32 = uniform.params.y;
	let invRange: f32 = uniform.params.z;
	let farRange: f32 = focusDistance + focusRange * 0.5;
	let cocFar: f32 = min((depth - farRange) * invRange, 1.0);
	#ifdef NEAR_BLUR
		let nearRange: f32 = focusDistance - focusRange * 0.5;
		var cocNear: f32 = min((nearRange - depth) * invRange, 1.0);
	#else
		var cocNear: f32 = 0.0;
	#endif
	output.color = vec4f(cocFar, cocNear, 0.0, 0.0);
	return output;
}
`,dt=class extends We{focusDistance;focusRange;constructor(n,r,a){super(n),this.cameraComponent=r,x.get(n,t).set(`cocPS`,lt),x.get(n,i).set(`cocPS`,ut);let o=new Map;a&&o.set(`NEAR_BLUR`,``),S.addScreenDepthChunkDefines(n,r.shaderParams,o),this.shader=S.createShader(n,{uniqueName:`CocShader-${a}`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`cocPS`,fragmentDefines:o}),this.paramsId=n.scope.resolve(`params`),this.paramsValue=new Float32Array(3),this.cameraParams=new Float32Array(4),this.cameraParamsId=n.scope.resolve(`camera_params`)}execute(){let{paramsValue:e,focusRange:t}=this;e[0]=this.focusDistance+.001,e[1]=t,e[2]=1/t,this.paramsId.setValue(e);let n=this.cameraComponent.camera;this.cameraParamsId.setValue(n.fillShaderParams(this.cameraParams)),super.execute()}},ft=`
	#if defined(NEAR_BLUR)
		uniform sampler2D nearTexture;
	#endif
	uniform sampler2D farTexture;
	uniform sampler2D cocTexture;
	uniform vec2 kernel[{KERNEL_COUNT}];
	uniform float blurRadiusNear;
	uniform float blurRadiusFar;
	varying vec2 uv0;
	void main()
	{
		vec2 coc = texture2D(cocTexture, uv0).rg;
		float cocFar = coc.r;
		vec3 sum = vec3(0.0, 0.0, 0.0);
		#if defined(NEAR_BLUR)
			float cocNear = coc.g;
			if (cocNear > 0.0001) {
				ivec2 nearTextureSize = textureSize(nearTexture, 0);
				vec2 step = cocNear * blurRadiusNear / vec2(nearTextureSize);
				for (int i = 0; i < {KERNEL_COUNT}; i++) {
					vec2 uv = uv0 + step * kernel[i];
					vec3 tap = texture2DLod(nearTexture, uv, 0.0).rgb;
					sum += tap.rgb;
				}
				sum *= float({INV_KERNEL_COUNT});
			} else
		#endif
			
			if (cocFar > 0.0001) {
			ivec2 farTextureSize = textureSize(farTexture, 0);
			vec2 step = cocFar * blurRadiusFar / vec2(farTextureSize);
			float sumCoC = 0.0; 
			for (int i = 0; i < {KERNEL_COUNT}; i++) {
				vec2 uv = uv0 + step * kernel[i];
				vec3 tap = texture2DLod(farTexture, uv, 0.0).rgb;
				float cocThis = texture2DLod(cocTexture, uv, 0.0).r;
				tap *= cocThis;
				sumCoC += cocThis;
				sum += tap;
			}
			if (sumCoC > 0.0)
				sum /= sumCoC;
			sum /= cocFar;
		}
		pcFragColor0 = vec4(sum, 1.0);
	}
`,pt=`
#if defined(NEAR_BLUR)
	var nearTexture: texture_2d<f32>;
	var nearTextureSampler: sampler;
#endif
var farTexture: texture_2d<f32>;
var farTextureSampler: sampler;
var cocTexture: texture_2d<f32>;
var cocTextureSampler: sampler;
uniform kernel: array<vec2f, {KERNEL_COUNT}>;
uniform blurRadiusNear: f32;
uniform blurRadiusFar: f32;
varying uv0: vec2f;
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let coc: vec2f = textureSample(cocTexture, cocTextureSampler, input.uv0).rg;
	let cocFar: f32 = coc.r;
	var sum: vec3f = vec3f(0.0, 0.0, 0.0);
	#if defined(NEAR_BLUR)
		let cocNear: f32 = coc.g;
		if (cocNear > 0.0001) {
			let nearTextureSize: vec2f = vec2f(textureDimensions(nearTexture, 0));
			let step: vec2f = cocNear * uniform.blurRadiusNear / nearTextureSize;
			for (var i: i32 = 0; i < {KERNEL_COUNT}; i = i + 1) {
				let uv: vec2f = uv0 + step * uniform.kernel[i].element;
				let tap: vec3f = textureSampleLevel(nearTexture, nearTextureSampler, uv, 0.0).rgb;
				sum = sum + tap;
			}
			sum = sum * f32({INV_KERNEL_COUNT});
		} else
	#endif
		if (cocFar > 0.0001) {
			let farTextureSize: vec2f = vec2f(textureDimensions(farTexture, 0));
			let step: vec2f = cocFar * uniform.blurRadiusFar / farTextureSize;
			var sumCoC: f32 = 0.0;
			for (var i: i32 = 0; i < {KERNEL_COUNT}; i = i + 1) {
				let uv: vec2f = uv0 + step * uniform.kernel[i].element;
				var tap: vec3f = textureSampleLevel(farTexture, farTextureSampler, uv, 0.0).rgb;
				let cocThis: f32 = textureSampleLevel(cocTexture, cocTextureSampler, uv, 0.0).r;
				tap = tap * cocThis;
				sumCoC = sumCoC + cocThis;
				sum = sum + tap;
			}
			if (sumCoC > 0.0) {
				sum = sum / sumCoC;
			}
			sum = sum / cocFar;
		}
	output.color = vec4f(sum, 1.0);
	return output;
}
`,mt=class extends We{blurRadiusNear=1;blurRadiusFar=1;_blurRings=3;_blurRingPoints=3;constructor(e,n,r,a){super(e),this.nearTexture=n,this.farTexture=r,this.cocTexture=a,x.get(e,t).set(`dofBlurPS`,ft),x.get(e,i).set(`dofBlurPS`,pt);let{scope:o}=e;this.kernelId=o.resolve(`kernel[0]`),this.kernelCountId=o.resolve(`kernelCount`),this.blurRadiusNearId=o.resolve(`blurRadiusNear`),this.blurRadiusFarId=o.resolve(`blurRadiusFar`),this.nearTextureId=o.resolve(`nearTexture`),this.farTextureId=o.resolve(`farTexture`),this.cocTextureId=o.resolve(`cocTexture`)}set blurRings(e){this._blurRings!==e&&(this._blurRings=e,this.shader=null)}get blurRings(){return this._blurRings}set blurRingPoints(e){this._blurRingPoints!==e&&(this._blurRingPoints=e,this.shader=null)}get blurRingPoints(){return this._blurRingPoints}createShader(){this.kernel=new Float32Array(Ue.concentric(this.blurRings,this.blurRingPoints));let t=this.kernel.length>>1,n=this.nearTexture!==null,r=new Map;r.set(`{KERNEL_COUNT}`,t),r.set(`{INV_KERNEL_COUNT}`,1/t),n&&r.set(`NEAR_BLUR`,``),this.shader=S.createShader(this.device,{uniqueName:`DofBlurShader-${t}-${n?`nearBlur`:`noNearBlur`}`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`dofBlurPS`,fragmentDefines:r})}execute(){this.shader||this.createShader(),this.nearTextureId.setValue(this.nearTexture),this.farTextureId.setValue(this.farTexture),this.cocTextureId.setValue(this.cocTexture),this.kernelId.setValue(this.kernel),this.kernelCountId.setValue(this.kernel.length>>1),this.blurRadiusNearId.setValue(this.blurRadiusNear),this.blurRadiusFarId.setValue(this.blurRadiusFar),super.execute()}},ht=class extends T{focusDistance=100;focusRange=50;blurRadius=1;blurRings=3;blurRingPoints=3;highQuality=!0;cocTexture=null;blurTexture=null;cocPass=null;farPass=null;blurPass=null;constructor(e,t,n,r,i,a){super(e),this.highQuality=i,this.cocPass=this.setupCocPass(e,t,n,a),this.beforePasses.push(this.cocPass);let o=i?n:r;this.farPass=this.setupFarPass(e,o,.5),this.beforePasses.push(this.farPass),this.blurPass=this.setupBlurPass(e,r,a,i?2:.5),this.beforePasses.push(this.blurPass)}destroy(){this.destroyRenderPasses(),this.cocPass=null,this.farPass=null,this.blurPass=null,this.destroyRT(this.cocRT),this.destroyRT(this.farRt),this.destroyRT(this.blurRt),this.cocRT=null,this.farRt=null,this.blurRt=null}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0}destroyRT(e){e&&(e.destroyTextureBuffers(),e.destroy())}setupCocPass(e,t,n,r){let i=r?53:52;this.cocRT=this.createRenderTarget(`CoCTexture`,i),this.cocTexture=this.cocRT.colorBuffer;let a=new dt(e,t,r);return a.init(this.cocRT,{resizeSource:n}),a.setClearColor(v.BLACK),a}setupFarPass(e,t,n){this.farRt=this.createRenderTarget(`FarDofTexture`,t.format);let r=new Xe(e,t,{boxFilter:!0,premultiplyTexture:this.cocTexture,premultiplySrcChannel:`r`});return r.init(this.farRt,{resizeSource:t,scaleX:n,scaleY:n}),r.setClearColor(v.BLACK),r}setupBlurPass(e,t,n,r){let i=this.farRt?.colorBuffer;this.blurRt=this.createRenderTarget(`DofBlurTexture`,t.format),this.blurTexture=this.blurRt.colorBuffer;let a=new mt(e,n?t:null,i,this.cocTexture);return a.init(this.blurRt,{resizeSource:t,scaleX:r,scaleY:r}),a.setClearColor(v.BLACK),a}createTexture(e,t){return new h(this.device,{name:e,width:1,height:1,format:t,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})}createRenderTarget(e,t){return new y({colorBuffer:this.createTexture(e,t),depth:!1,stencil:!1})}frameUpdate(){super.frameUpdate(),this.cocPass.focusDistance=this.focusDistance,this.cocPass.focusRange=this.focusRange,this.blurPass.blurRadiusNear=this.blurRadius,this.blurPass.blurRadiusFar=this.blurRadius*(this.highQuality?1:.5),this.blurPass.blurRings=this.blurRings,this.blurPass.blurRingPoints=this.blurRingPoints}},gt=[],_t=`uSceneDepthMap`,vt=class extends g{viewBindGroups=[];linearDepthTexture;linearDepthClearValue=new v(0,0,0,0);constructor(e,t,n,r,i){super(e),this.scene=t,this.renderer=n,this.camera=r,this.setupRenderTarget(i)}destroy(){super.destroy(),this.camera.shaderParams.sceneDepthMapLinear=!1,this.renderTarget?.destroy(),this.renderTarget=null,this.linearDepthTexture?.destroy(),this.linearDepthTexture=null,this.viewBindGroups.forEach(e=>{e.defaultUniformBuffer.destroy(),e.destroy()}),this.viewBindGroups.length=0}setupRenderTarget(e){let{device:t}=this;this.linearDepthFormat=t.textureFloatRenderable?15:7,this.linearDepthTexture=h.createDataTexture2D(t,`SceneLinearDepthTexture`,1,1,this.linearDepthFormat);let n=new y({name:`PrepassRT`,colorBuffer:this.linearDepthTexture,depth:!0,samples:1});this.camera.shaderParams.sceneDepthMapLinear=!0,this.init(n,e)}after(){this.device.scope.resolve(_t).setValue(this.linearDepthTexture)}execute(){let{renderer:e,scene:t,renderTarget:n}=this,r=this.camera.camera,i=t.layers.layerList,a=t.layers.subLayerEnabled,o=t.layers.subLayerList;for(let t=0;t<i.length;t++){let s=i[t];if(s.id===1)break;if(s.enabled&&a[t]&&s.camerasSet.has(r)){let i=s.getCulledInstances(r),a=o[t]?i.transparent:i.opaque;for(let e=0;e<a.length;e++){let t=a[e];t.material?.depthWrite&&gt.push(t)}e.renderForwardLayer(r,n,null,void 0,1,this.viewBindGroups,{meshInstances:gt}),gt.length=0}}}frameUpdate(){super.frameUpdate();let{camera:e}=this;this.setClearDepth(e.clearDepthBuffer?1:void 0);let t;if(e.clearDepthBuffer){let n=e.farClip-Number.MIN_VALUE;t=this.linearDepthClearValue,this.linearDepthFormat===15?t.r=n:D.float2RGBA8(n,t)}this.setClearColor(t)}},yt=`
	#include "screenDepthPS"
	varying vec2 uv0;
	uniform sampler2D sourceTexture;
	uniform vec2 sourceInvResolution;
	uniform int filterSize;
	float random(const highp vec2 w) {
		const vec3 m = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	mediump float bilateralWeight(in mediump float depth, in mediump float sampleDepth) {
		mediump float diff = (sampleDepth - depth);
		return max(0.0, 1.0 - diff * diff);
	}
	void tap(inout float sum, inout float totalWeight, float weight, float depth, vec2 position) {
		mediump float color = texture2D(sourceTexture, position).r;
		mediump float textureDepth = -getLinearScreenDepth(position);
	
		mediump float bilateral = bilateralWeight(depth, textureDepth);
		bilateral *= weight;
		sum += color * bilateral;
		totalWeight += bilateral;
	}
	void main() {
		mediump float depth = -getLinearScreenDepth(uv0);
		mediump float totalWeight = 1.0;
		mediump float color = texture2D(sourceTexture, uv0 ).r;
		mediump float sum = color * totalWeight;
		for (mediump int i = -filterSize; i <= filterSize; i++) {
			mediump float weight = 1.0;
			#ifdef HORIZONTAL
				vec2 offset = vec2(i, 0) * sourceInvResolution;
			#else
				vec2 offset = vec2(0, i) * sourceInvResolution;
			#endif
			tap(sum, totalWeight, weight, depth, uv0 + offset);
		}
		mediump float ao = sum / totalWeight;
		gl_FragColor.r = ao;
	}
`,bt=`
#include "screenDepthPS"
varying uv0: vec2f;
var sourceTexture: texture_2d<f32>;
var sourceTextureSampler: sampler;
uniform sourceInvResolution: vec2f;
uniform filterSize: i32;
fn random(w: vec2f) -> f32 {
	const m: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
	return fract(m.z * fract(dot(w, m.xy)));
}
fn bilateralWeight(depth: f32, sampleDepth: f32) -> f32 {
	let diff: f32 = (sampleDepth - depth);
	return max(0.0, 1.0 - diff * diff);
}
fn tap(sum_ptr: ptr<function, f32>, totalWeight_ptr: ptr<function, f32>, weight: f32, depth: f32, position: vec2f) {
	let color: f32 = textureSample(sourceTexture, sourceTextureSampler, position).r;
	let textureDepth: f32 = -getLinearScreenDepth(position);
	let bilateral: f32 = bilateralWeight(depth, textureDepth) * weight;
	*sum_ptr = *sum_ptr + color * bilateral;
	*totalWeight_ptr = *totalWeight_ptr + bilateral;
}
@fragment
fn fragmentMain(input: FragmentInput) -> FragmentOutput {
	var output: FragmentOutput;
	let depth: f32 = -getLinearScreenDepth(input.uv0);
	var totalWeight: f32 = 1.0;
	let color: f32 = textureSample(sourceTexture, sourceTextureSampler, input.uv0 ).r;
	var sum: f32 = color * totalWeight;
	for (var i: i32 = -uniform.filterSize; i <= uniform.filterSize; i = i + 1) {
		let weight: f32 = 1.0;
		#ifdef HORIZONTAL
			var offset: vec2f = vec2f(f32(i), 0.0) * uniform.sourceInvResolution;
		#else
			var offset: vec2f = vec2f(0.0, f32(i)) * uniform.sourceInvResolution;
		#endif
		tap(&sum, &totalWeight, weight, depth, input.uv0 + offset);
	}
	let ao: f32 = sum / totalWeight;
	output.color = vec4f(ao, ao, ao, 1.0);
	return output;
}
`,xt=class extends We{constructor(n,r,a,o){super(n),this.sourceTexture=r,x.get(n,t).set(`depthAwareBlurPS`,yt),x.get(n,i).set(`depthAwareBlurPS`,bt);let s=new Map;o&&s.set(`HORIZONTAL`,``),S.addScreenDepthChunkDefines(n,a.shaderParams,s),this.shader=S.createShader(n,{uniqueName:`DepthAware${o?`Horizontal`:`Vertical`}BlurShader`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`depthAwareBlurPS`,fragmentDefines:s});let c=this.device.scope;this.sourceTextureId=c.resolve(`sourceTexture`),this.sourceInvResolutionId=c.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2),this.filterSizeId=c.resolve(`filterSize`)}execute(){this.filterSizeId.setValue(4),this.sourceTextureId.setValue(this.sourceTexture);let{width:e,height:t}=this.sourceTexture;this.sourceInvResolutionValue[0]=1/e,this.sourceInvResolutionValue[1]=1/t,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},St=`
	#include "screenDepthPS"
	
	varying vec2 uv0;
	uniform vec2 uInvResolution;
	uniform float uAspect;
	#define saturate(x) clamp(x,0.0,1.0)
	highp float getWFromProjectionMatrix(const mat4 p, const vec3 v) {
		return -v.z;
	}
	highp float getViewSpaceZFromW(const mat4 p, const float w) {
		return -w;
	}
	const float kLog2LodRate = 3.0;
	float random(const highp vec2 w) {
		const vec3 m = vec3(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	highp vec2 getFragCoord() {
		return gl_FragCoord.xy;
	}
	highp vec3 computeViewSpacePositionFromDepth(highp vec2 uv, highp float linearDepth) {
		return vec3((0.5 - uv) * vec2(uAspect, 1.0) * linearDepth, linearDepth);
	}
	highp vec3 faceNormal(highp vec3 dpdx, highp vec3 dpdy) {
		return normalize(cross(dpdx, dpdy));
	}
	highp vec3 computeViewSpaceNormal(const highp vec3 position) {
		return faceNormal(dFdx(position), dFdy(position));
	}
	highp vec3 computeViewSpaceNormal(const highp vec3 position, const highp vec2 uv) {
		highp vec2 uvdx = uv + vec2(uInvResolution.x, 0.0);
		highp vec2 uvdy = uv + vec2(0.0, uInvResolution.y);
		highp vec3 px = computeViewSpacePositionFromDepth(uvdx, -getLinearScreenDepth(uvdx));
		highp vec3 py = computeViewSpacePositionFromDepth(uvdy, -getLinearScreenDepth(uvdy));
		highp vec3 dpdx = px - position;
		highp vec3 dpdy = py - position;
		return faceNormal(dpdx, dpdy);
	}
	uniform vec2 uSampleCount;
	uniform float uSpiralTurns;
	#define PI (3.14159)
	mediump vec3 tapLocation(mediump float i, const mediump float noise) {
		mediump float offset = ((2.0 * PI) * 2.4) * noise;
		mediump float angle = ((i * uSampleCount.y) * uSpiralTurns) * (2.0 * PI) + offset;
		mediump float radius = (i + noise + 0.5) * uSampleCount.y;
		return vec3(cos(angle), sin(angle), radius * radius);
	}
	highp vec2 startPosition(const float noise) {
		float angle = ((2.0 * PI) * 2.4) * noise;
		return vec2(cos(angle), sin(angle));
	}
	uniform vec2 uAngleIncCosSin;
	highp mat2 tapAngleStep() {
		highp vec2 t = uAngleIncCosSin;
		return mat2(t.x, t.y, -t.y, t.x);
	}
	mediump vec3 tapLocationFast(mediump float i, mediump vec2 p, const mediump float noise) {
		mediump float radius = (i + noise + 0.5) * uSampleCount.y;
		return vec3(p, radius * radius);
	}
	uniform float uMaxLevel;
	uniform float uInvRadiusSquared;
	uniform float uMinHorizonAngleSineSquared;
	uniform float uBias;
	uniform float uPeak2;
	void computeAmbientOcclusionSAO(inout mediump float occlusion, mediump float i, mediump float ssDiskRadius,
			const highp vec2 uv, const highp vec3 origin, const mediump vec3 normal,
			const mediump vec2 tapPosition, const float noise) {
		mediump vec3 tap = tapLocationFast(i, tapPosition, noise);
		mediump float ssRadius = max(1.0, tap.z * ssDiskRadius);
		mediump vec2 uvSamplePos = uv + vec2(ssRadius * tap.xy) * uInvResolution;
		mediump float level = clamp(floor(log2(ssRadius)) - kLog2LodRate, 0.0, float(uMaxLevel));
		highp float occlusionDepth = -getLinearScreenDepth(uvSamplePos);
		highp vec3 p = computeViewSpacePositionFromDepth(uvSamplePos, occlusionDepth);
		vec3 v = p - origin;
		float vv = dot(v, v);
		float vn = dot(v, normal);
		mediump float w = max(0.0, 1.0 - vv * uInvRadiusSquared);
		w = w * w;
		w *= step(vv * uMinHorizonAngleSineSquared, vn * vn);
		occlusion += w * max(0.0, vn + origin.z * uBias) / (vv + uPeak2);
	}
	uniform float uProjectionScaleRadius;
	uniform float uIntensity;
	uniform float uRandomize;
	float scalableAmbientObscurance(highp vec2 uv, highp vec3 origin, vec3 normal) {
		float noise = random(getFragCoord()) + uRandomize;
		highp vec2 tapPosition = startPosition(noise);
		highp mat2 angleStep = tapAngleStep();
		float ssDiskRadius = -(uProjectionScaleRadius / origin.z);
		float occlusion = 0.0;
		for (float i = 0.0; i < uSampleCount.x; i += 1.0) {
			computeAmbientOcclusionSAO(occlusion, i, ssDiskRadius, uv, origin, normal, tapPosition, noise);
			tapPosition = angleStep * tapPosition;
		}
		return occlusion;
	}
	uniform float uPower;
	void main() {
		highp vec2 uv = uv0;
		highp float depth = -getLinearScreenDepth(uv0);
		highp vec3 origin = computeViewSpacePositionFromDepth(uv, depth);
		vec3 normal = computeViewSpaceNormal(origin, uv);
		float occlusion = 0.0;
		if (uIntensity > 0.0) {
			occlusion = scalableAmbientObscurance(uv, origin, normal);
		}
		float ao = max(0.0, 1.0 - occlusion * uIntensity);
		ao = pow(ao, uPower);
		gl_FragColor = vec4(ao, ao, ao, 1.0);
	}
`,Ct=`
	#include "screenDepthPS"
	varying uv0: vec2f;
	uniform uInvResolution: vec2f;
	uniform uAspect: f32;
	fn getWFromProjectionMatrix(p: mat4x4f, v: vec3f) -> f32 {
		return -v.z;
	}
	fn getViewSpaceZFromW(p: mat4x4f, w: f32) -> f32 {
		return -w;
	}
	const kLog2LodRate: f32 = 3.0;
	fn random(w: vec2f) -> f32 {
		const m: vec3f = vec3f(0.06711056, 0.00583715, 52.9829189);
		return fract(m.z * fract(dot(w, m.xy)));
	}
	fn getFragCoord() -> vec2f {
		return pcPosition.xy;
	}
	fn computeViewSpacePositionFromDepth(uv: vec2f, linearDepth: f32) -> vec3f {
		return vec3f((0.5 - uv) * vec2f(uniform.uAspect, 1.0) * linearDepth, linearDepth);
	}
	fn faceNormal(dpdx: vec3f, dpdy: vec3f) -> vec3f {
		return normalize(cross(dpdx, dpdy));
	}
	fn computeViewSpaceNormalDeriv(position: vec3f) -> vec3f {
		return faceNormal(dpdx(position), dpdy(position));
	}
	fn computeViewSpaceNormalDepth(position: vec3f, uv: vec2f) -> vec3f {
		let uvdx: vec2f = uv + vec2f(uniform.uInvResolution.x, 0.0);
		let uvdy: vec2f = uv + vec2f(0.0, uniform.uInvResolution.y);
		let px: vec3f = computeViewSpacePositionFromDepth(uvdx, -getLinearScreenDepth(uvdx));
		let py: vec3f = computeViewSpacePositionFromDepth(uvdy, -getLinearScreenDepth(uvdy));
		let dpdx: vec3f = px - position;
		let dpdy: vec3f = py - position;
		return faceNormal(dpdx, dpdy);
	}
	uniform uSampleCount: vec2f;
	uniform uSpiralTurns: f32;
	const PI: f32 = 3.14159;
	fn tapLocation(i: f32, noise: f32) -> vec3f {
		let offset: f32 = ((2.0 * PI) * 2.4) * noise;
		let angle: f32 = ((i * uniform.uSampleCount.y) * uniform.uSpiralTurns) * (2.0 * PI) + offset;
		let radius: f32 = (i + noise + 0.5) * uniform.uSampleCount.y;
		return vec3f(cos(angle), sin(angle), radius * radius);
	}
	fn startPosition(noise: f32) -> vec2f {
		let angle: f32 = ((2.0 * PI) * 2.4) * noise;
		return vec2f(cos(angle), sin(angle));
	}
	uniform uAngleIncCosSin: vec2f;
	fn tapAngleStep() -> mat2x2f {
		let t: vec2f = uniform.uAngleIncCosSin;
		return mat2x2f(vec2f(t.x, t.y), vec2f(-t.y, t.x));
	}
	fn tapLocationFast(i: f32, p: vec2f, noise_in: f32) -> vec3f {
		let radius: f32 = (i + noise_in + 0.5) * uniform.uSampleCount.y;
		return vec3f(p.x, p.y, radius * radius);
	}
	uniform uMaxLevel: f32;
	uniform uInvRadiusSquared: f32;
	uniform uMinHorizonAngleSineSquared: f32;
	uniform uBias: f32;
	uniform uPeak2: f32;
	fn computeAmbientOcclusionSAO(occlusion_ptr: ptr<function, f32>, i: f32, ssDiskRadius: f32,
			uv: vec2f, origin: vec3f, normal: vec3f,
			tapPosition: vec2f, noise: f32) {
		let tap: vec3f = tapLocationFast(i, tapPosition, noise);
		let ssRadius: f32 = max(1.0, tap.z * ssDiskRadius);
		let uvSamplePos: vec2f = uv + (ssRadius * tap.xy) * uniform.uInvResolution;
		let level: f32 = clamp(floor(log2(ssRadius)) - kLog2LodRate, 0.0, uniform.uMaxLevel);
		let occlusionDepth: f32 = -getLinearScreenDepth(uvSamplePos);
		let p: vec3f = computeViewSpacePositionFromDepth(uvSamplePos, occlusionDepth);
		let v: vec3f = p - origin;
		let vv: f32 = dot(v, v);
		let vn: f32 = dot(v, normal);
		var w_val: f32 = max(0.0, 1.0 - vv * uniform.uInvRadiusSquared);
		w_val = w_val * w_val;
		w_val = w_val * step(vv * uniform.uMinHorizonAngleSineSquared, vn * vn);
		*occlusion_ptr = *occlusion_ptr + w_val * max(0.0, vn + origin.z * uniform.uBias) / (vv + uniform.uPeak2);
	}
	uniform uProjectionScaleRadius: f32;
	uniform uIntensity: f32;
	uniform uRandomize: f32;
	fn scalableAmbientObscurance(uv: vec2f, origin: vec3f, normal: vec3f) -> f32 {
		let noise: f32 = random(getFragCoord()) + uniform.uRandomize;
		var tapPosition: vec2f = startPosition(noise);
		let angleStep: mat2x2f = tapAngleStep();
		let ssDiskRadius: f32 = -(uniform.uProjectionScaleRadius / origin.z);
		var occlusion: f32 = 0.0;
		for (var i: i32 = 0; i < i32(uniform.uSampleCount.x); i = i + 1) {
			computeAmbientOcclusionSAO(&occlusion, f32(i), ssDiskRadius, uv, origin, normal, tapPosition, noise);
			tapPosition = angleStep * tapPosition;
		}
		return occlusion;
	}
	uniform uPower: f32;
	@fragment
	fn fragmentMain(input: FragmentInput) -> FragmentOutput {
		var output: FragmentOutput;
		let uv: vec2f = input.uv0;
		let depth: f32 = -getLinearScreenDepth(input.uv0);
		let origin: vec3f = computeViewSpacePositionFromDepth(uv, depth);
		let normal: vec3f = computeViewSpaceNormalDepth(origin, uv);
		var occlusion: f32 = 0.0;
		if (uniform.uIntensity > 0.0) {
			occlusion = scalableAmbientObscurance(uv, origin, normal);
		}
		var ao: f32 = max(0.0, 1.0 - occlusion * uniform.uIntensity);
		ao = pow(ao, uniform.uPower);
		output.color = vec4f(ao, ao, ao, 1.0);
		return output;
	}
`,wt=class extends We{radius=5;intensity=1;power=1;sampleCount=10;minAngle=5;randomize=!1;ssaoTexture;_scale=1;_blueNoise=new E(19);constructor(n,r,a,o){super(n),this.sourceTexture=r,this.cameraComponent=a,x.get(n,t).set(`ssaoPS`,St),x.get(n,i).set(`ssaoPS`,Ct);let s=new Map;S.addScreenDepthChunkDefines(n,a.shaderParams,s),this.shader=S.createShader(n,{uniqueName:`SsaoShader`,attributes:{aPosition:e},vertexChunk:`quadVS`,fragmentChunk:`ssaoPS`,fragmentDefines:s});let c=this.createRenderTarget(`SsaoFinalTexture`);this.ssaoTexture=c.colorBuffer,this.init(c,{resizeSource:this.sourceTexture});let l=new v(0,0,0,0);if(this.setClearColor(l),o){let e=this.createRenderTarget(`SsaoTempTexture`),t=new xt(n,c.colorBuffer,a,!0);t.init(e,{resizeSource:c.colorBuffer}),t.setClearColor(l);let r=new xt(n,e.colorBuffer,a,!1);r.init(c,{resizeSource:c.colorBuffer}),r.setClearColor(l),this.afterPasses.push(t),this.afterPasses.push(r)}this.ssaoTextureId=n.scope.resolve(`ssaoTexture`),this.ssaoTextureSizeInvId=n.scope.resolve(`ssaoTextureSizeInv`)}destroy(){if(this.renderTarget?.destroyTextureBuffers(),this.renderTarget?.destroy(),this.renderTarget=null,this.afterPasses.length>0){let e=this.afterPasses[0].renderTarget;e?.destroyTextureBuffers(),e?.destroy()}this.afterPasses.forEach(e=>e.destroy()),this.afterPasses.length=0,super.destroy()}set scale(e){this._scale=e,this.scaleX=e,this.scaleY=e}get scale(){return this._scale}createRenderTarget(e){return new y({depth:!1,colorBuffer:h.createDataTexture2D(this.device,e,1,1,52)})}execute(){let{device:e,sourceTexture:t,sampleCount:n,minAngle:r,scale:i}=this,{width:a,height:s}=this.renderTarget.colorBuffer,c=e.scope;c.resolve(`uAspect`).setValue(a/s),c.resolve(`uInvResolution`).setValue([1/a,1/s]),c.resolve(`uSampleCount`).setValue([n,1/n]);let l=Math.sin(r*o.DEG_TO_RAD);c.resolve(`uMinHorizonAngleSineSquared`).setValue(l*l);let u=1/(n-.5)*10*2*3.141,d=this.radius/i,f=.1*d,p=2*(f*2*3.141)*this.intensity/n,m=.5*t.height;c.resolve(`uSpiralTurns`).setValue(10),c.resolve(`uAngleIncCosSin`).setValue([Math.cos(u),Math.sin(u)]),c.resolve(`uMaxLevel`).setValue(0),c.resolve(`uInvRadiusSquared`).setValue(1/(d*d)),c.resolve(`uBias`).setValue(.001),c.resolve(`uPeak2`).setValue(f*f),c.resolve(`uIntensity`).setValue(p),c.resolve(`uPower`).setValue(this.power),c.resolve(`uProjectionScaleRadius`).setValue(m*d),c.resolve(`uRandomize`).setValue(this.randomize?this._blueNoise.value():0),super.execute()}after(){this.ssaoTextureId.setValue(this.ssaoTexture);let e=this.sourceTexture;this.ssaoTextureSizeInvId.setValue([1/e.width,1/e.height])}},Tt=class{formats;stencil=!1;samples=1;sceneColorMap=!1;lastGrabLayerId=2;lastGrabLayerIsTransparent=!1;lastSceneLayerId=3;lastSceneLayerIsTransparent=!0;taaEnabled=!1;bloomEnabled=!1;ssaoType=Ge;ssaoBlurEnabled=!0;prepassEnabled=!1;dofEnabled=!1;dofNearBlur=!1;dofHighQuality=!0},Et=new Tt,Dt=class extends T{app;prePass;scenePass;composePass;bloomPass;ssaoPass;taaPass;scenePassHalf;dofPass;_renderTargetScale=1;layersDirty=!1;cameraFrame;rt=null;constructor(e,t,n,r={}){super(e.graphicsDevice),this.app=e,this.cameraComponent=n,this.cameraFrame=t,this.options=this.sanitizeOptions(r),this.setupRenderPasses(this.options)}destroy(){this.reset()}reset(){this.sceneTexture=null,this.sceneTextureHalf=null,this.rt&&=(this.rt.destroyTextureBuffers(),this.rt.destroy(),null),this.rtHalf&&=(this.rtHalf.destroyTextureBuffers(),this.rtHalf.destroy(),null),this.beforePasses.forEach(e=>e.destroy()),this.beforePasses.length=0,this.prePass=null,this.scenePass=null,this.scenePassTransparent=null,this.colorGrabPass=null,this.composePass=null,this.bloomPass=null,this.ssaoPass=null,this.taaPass=null,this.afterPass=null,this.scenePassHalf=null,this.dofPass=null}sanitizeOptions(e){return e=Object.assign({},Et,e),(e.taaEnabled||e.ssaoType!==`none`||e.dofEnabled)&&(e.prepassEnabled=!0),e}set renderTargetScale(e){this._renderTargetScale=e,this.scenePass&&(this.scenePass.scaleX=e,this.scenePass.scaleY=e)}get renderTargetScale(){return this._renderTargetScale}needsReset(e){let t=this.options;return e.ssaoType!==t.ssaoType||e.ssaoBlurEnabled!==t.ssaoBlurEnabled||e.taaEnabled!==t.taaEnabled||e.samples!==t.samples||e.stencil!==t.stencil||e.bloomEnabled!==t.bloomEnabled||e.prepassEnabled!==t.prepassEnabled||e.sceneColorMap!==t.sceneColorMap||e.dofEnabled!==t.dofEnabled||e.dofNearBlur!==t.dofNearBlur||e.dofHighQuality!==t.dofHighQuality||((e,t)=>e!==t&&(!(Array.isArray(e)&&Array.isArray(t))||e.length!==t.length||!e.every((e,n)=>e===t[n])))(e.formats,t.formats)}update(e){e=this.sanitizeOptions(e),(this.needsReset(e)||this.layersDirty)&&(this.layersDirty=!1,this.reset()),this.options=e,this.sceneTexture||this.setupRenderPasses(this.options)}createRenderTarget(e,t,n,r,i){let a=new h(this.device,{name:e,width:4,height:4,format:this.hdrFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1});return new y({colorBuffer:a,depth:t,stencil:n,samples:r,flipY:i})}setupRenderPasses(e){let{device:t}=this,n=this.cameraComponent,r=n.renderTarget;this.hdrFormat=t.getRenderableHdrFormat(e.formats,!0,e.samples)||7,this._bloomEnabled=e.bloomEnabled&&this.hdrFormat!==7,this._sceneHalfEnabled=this._bloomEnabled||e.dofEnabled,n.shaderParams.ssaoEnabled=e.ssaoType===Ke;let i=!!r?.flipY;this.rt=this.createRenderTarget(`SceneColor`,!0,e.stencil,e.samples,i),this.sceneTexture=this.rt.colorBuffer,this._sceneHalfEnabled&&(this.rtHalf=this.createRenderTarget(`SceneColorHalf`,!1,!1,1,i),this.sceneTextureHalf=this.rtHalf.colorBuffer),this.sceneOptions={resizeSource:r,scaleX:this.renderTargetScale,scaleY:this.renderTargetScale},this.createPasses(e);let a=this.collectPasses();this.beforePasses=a.filter(e=>e!=null),this.updateCameraUseFlags()}updateCameraUseFlags(){let e=new Map,t=new Map;for(let n=0;n<this.beforePasses.length;n++){let r=this.beforePasses[n];if(r instanceof k){let n=r.renderActions;for(let r=0;r<n.length;r++){let i=n[r],a=i.camera;a&&(e.has(a)||e.set(a,i),t.set(a,i))}}}e.forEach(e=>{e.firstCameraUse=!0}),t.forEach(e=>{e.lastCameraUse=!0})}collectPasses(){return[this.prePass,this.ssaoPass,this.scenePass,this.colorGrabPass,this.scenePassTransparent,this.taaPass,this.scenePassHalf,this.bloomPass,this.dofPass,this.composePass,this.afterPass]}createPasses(e){this.setupScenePrepass(e),this.setupSsaoPass(e);let t=this.setupScenePass(e),n=this.setupTaaPass(e);this.setupSceneHalfPass(e,n),this.setupBloomPass(e,this.sceneTextureHalf),this.setupDofPass(e,this.sceneTexture,this.sceneTextureHalf),this.setupComposePass(e),this.setupAfterPass(e,t)}setupScenePrepass(e){if(e.prepassEnabled){let{app:e,device:t,cameraComponent:n}=this,{scene:r,renderer:i}=e;this.prePass=new vt(t,r,i,n,this.sceneOptions)}}setupScenePassSettings(e){e.gammaCorrection=0,e.toneMapping=6}setupScenePass(e){let{app:t,device:n,cameraComponent:r}=this,{scene:i,renderer:a}=t,o=i.layers;this.scenePass=new k(n,o,i,a),this.setupScenePassSettings(this.scenePass),this.scenePass.init(this.rt,this.sceneOptions);let s=e.sceneColorMap?e.lastGrabLayerId:e.lastSceneLayerId,c=e.sceneColorMap?e.lastGrabLayerIsTransparent:e.lastSceneLayerIsTransparent,l={lastAddedIndex:0,clearRenderTarget:!0};return l.lastAddedIndex=this.scenePass.addLayers(o,r,l.lastAddedIndex,l.clearRenderTarget,s,c),l.clearRenderTarget=!1,e.sceneColorMap&&(this.colorGrabPass=new A(n),this.colorGrabPass.source=this.rt,this.scenePassTransparent=new k(n,o,i,a),this.setupScenePassSettings(this.scenePassTransparent),this.scenePassTransparent.init(this.rt),l.lastAddedIndex=this.scenePassTransparent.addLayers(o,r,l.lastAddedIndex,l.clearRenderTarget,e.lastSceneLayerId,e.lastSceneLayerIsTransparent),this.scenePassTransparent.rendersAnything||(this.scenePassTransparent.destroy(),this.scenePassTransparent=null),this.scenePassTransparent&&e.prepassEnabled&&(this.scenePassTransparent.depthStencilOps.storeDepth=!0)),l}setupSsaoPass(e){let{ssaoBlurEnabled:t,ssaoType:n}=e,{device:r,cameraComponent:i}=this;n!==`none`&&(this.ssaoPass=new wt(r,this.sceneTexture,i,t))}setupSceneHalfPass(e,t){this._sceneHalfEnabled&&(this.scenePassHalf=new Xe(this.device,this.sceneTexture,{boxFilter:!0,removeInvalid:!0}),this.scenePassHalf.name=`RenderPassSceneHalf`,this.scenePassHalf.init(this.rtHalf,{resizeSource:t,scaleX:.5,scaleY:.5}),this.scenePassHalf.setClearColor(v.BLACK))}setupBloomPass(e,t){this._bloomEnabled&&(this.bloomPass=new et(this.device,t,this.hdrFormat))}setupDofPass(e,t,n){e.dofEnabled&&(this.dofPass=new ht(this.device,this.cameraComponent,t,n,e.dofHighQuality,e.dofNearBlur))}setupTaaPass(e){let t=this.sceneTexture;return e.taaEnabled&&(this.taaPass=new ct(this.device,this.sceneTexture,this.cameraComponent),t=this.taaPass.historyTexture),t}setupComposePass(e){this.composePass=new rt(this.device),this.composePass.bloomTexture=this.bloomPass?.bloomTexture,this.composePass.hdrScene=this.hdrFormat!==7,this.composePass.taaEnabled=e.taaEnabled,this.composePass.cocTexture=this.dofPass?.cocTexture,this.composePass.blurTexture=this.dofPass?.blurTexture,this.composePass.blurTextureUpscale=!this.dofPass?.highQuality;let t=this.cameraComponent.renderTarget;this.composePass.init(t),this.composePass.ssaoTexture=e.ssaoType===`combine`?this.ssaoPass.ssaoTexture:null}setupAfterPass(e,t){let{app:n,cameraComponent:r}=this,{scene:i,renderer:a}=n,o=i.layers,s=r.renderTarget;this.afterPass=new k(this.device,o,i,a),this.afterPass.init(s),this.afterPass.addLayers(o,r,t.lastAddedIndex,t.clearRenderTarget)}frameUpdate(){this.layersDirty&&this.cameraFrame.update(),super.frameUpdate();let e=this.taaPass?.update()??this.rt.colorBuffer;this.composePass.sceneTexture=e,this.scenePassHalf?.setSourceTexture(e)}},Ot=class{_enabled=!0;rendering={renderFormats:[18,12,14],stencil:!1,renderTargetScale:1,samples:1,sceneColorMap:!1,sceneDepthMap:!1,toneMapping:0,sharpness:0};ssao={type:Ge,blurEnabled:!0,randomize:!1,intensity:.5,radius:30,samples:12,power:6,minAngle:10,scale:1};bloom={intensity:0,blurLevel:16};grading={enabled:!1,brightness:1,contrast:1,saturation:1,tint:new v(1,1,1,1)};colorLUT={texture:null,intensity:1,texture2:null,intensity2:1,blend:0};vignette={intensity:0,inner:.5,outer:1,curvature:.5,color:new v(0,0,0)};taa={enabled:!1,jitter:1};fringing={intensity:0};colorEnhance={enabled:!1,shadows:0,highlights:0,vibrance:0,midtones:0,dehaze:0};dof={enabled:!1,nearBlur:!1,focusDistance:100,focusRange:10,blurRadius:3,blurRings:4,blurRingPoints:5,highQuality:!0};debug=null;options=new Tt;renderPassCamera=null;constructor(e,t){this.app=e,this.cameraComponent=t,this.updateOptions(),this.enable(),this.cameraLayersChanged=t.on(`set:layers`,()=>{this.renderPassCamera&&(this.renderPassCamera.layersDirty=!0)})}destroy(){this.disable(),this.cameraLayersChanged.off()}enable(){this.renderPassCamera=this.createRenderPass(),this.cameraComponent.framePasses=[this.renderPassCamera]}disable(){let e=this.cameraComponent;e.framePasses?.forEach(e=>{e.destroy()}),e.framePasses=[],e.rendering=null,e.jitter=0,e.shaderParams.ssaoEnabled=!1,this.renderPassCamera=null}createRenderPass(){return new Dt(this.app,this,this.cameraComponent,this.options)}set enabled(e){this._enabled!==e&&(e?this.enable():this.disable(),this._enabled=e)}get enabled(){return this._enabled}updateOptions(){let{options:e,rendering:t,bloom:n,taa:r,ssao:i}=this;e.stencil=t.stencil,e.samples=t.samples,e.sceneColorMap=t.sceneColorMap,e.prepassEnabled=t.sceneDepthMap,e.bloomEnabled=n.intensity>0,e.taaEnabled=r.enabled,e.ssaoType=i.type,e.ssaoBlurEnabled=i.blurEnabled,e.formats=t.renderFormats.slice(),e.dofEnabled=this.dof.enabled,e.dofNearBlur=this.dof.nearBlur,e.dofHighQuality=this.dof.highQuality}update(){if(!this._enabled)return;let e=this.cameraComponent,{options:t,renderPassCamera:n,rendering:r,bloom:i,grading:a,colorEnhance:s,vignette:c,fringing:l,taa:u,ssao:d}=this;this.updateOptions(),n.update(t);let{composePass:f,bloomPass:p,ssaoPass:m,dofPass:h}=n;n.renderTargetScale=o.clamp(r.renderTargetScale,.1,1),f.toneMapping=r.toneMapping,f.sharpness=r.sharpness,t.bloomEnabled&&p&&(f.bloomIntensity=i.intensity,p.blurLevel=i.blurLevel),t.dofEnabled&&(h.focusDistance=this.dof.focusDistance,h.focusRange=this.dof.focusRange,h.blurRadius=this.dof.blurRadius,h.blurRings=this.dof.blurRings,h.blurRingPoints=this.dof.blurRingPoints),t.ssaoType!==`none`&&(m.intensity=d.intensity,m.power=d.power,m.radius=d.radius,m.sampleCount=d.samples,m.minAngle=d.minAngle,m.scale=d.scale,m.randomize=d.randomize),f.gradingEnabled=a.enabled,a.enabled&&(f.gradingSaturation=a.saturation,f.gradingBrightness=a.brightness,f.gradingContrast=a.contrast,f.gradingTint=a.tint),f.colorLUT=this.colorLUT.texture,f.colorLUTIntensity=this.colorLUT.intensity,f.colorLUT2=this.colorLUT.texture2,f.colorLUT2Intensity=this.colorLUT.intensity2,f.colorLUTBlend=this.colorLUT.blend,f.vignetteEnabled=c.intensity>0,f.vignetteEnabled&&(f.vignetteInner=c.inner,f.vignetteOuter=c.outer,f.vignetteCurvature=c.curvature,f.vignetteIntensity=c.intensity,f.vignetteColor.copy(c.color)),f.fringingEnabled=l.intensity>0,f.fringingEnabled&&(f.fringingIntensity=l.intensity),f.colorEnhanceEnabled=s.enabled,s.enabled&&(f.colorEnhanceShadows=s.shadows,f.colorEnhanceHighlights=s.highlights,f.colorEnhanceVibrance=s.vibrance,f.colorEnhanceMidtones=s.midtones,f.colorEnhanceDehaze=s.dehaze),e.jitter=u.enabled?u.jitter:0,f.debug=this.debug,f.debug===`ssao`&&t.ssaoType===`none`&&(f.debug=null),f.debug===`vignette`&&!f.vignetteEnabled&&(f.debug=null)}},kt={status:`PROVISIONAL`,districts:{outskirts:{name:`외곽 전초지`,sectors:[`outpost`,`front-east`,`front-west`,`front-north`,`front-south`,`locked-ne`,`locked-nw`,`locked-se`,`locked-sw`]},urban:{name:`시가지`,sectors:[`urban-w1`,`urban-w2`,`urban-w3`,`urban-sw`,`urban-s1`,`urban-s2`,`urban-s3`]},commercial:{name:`상업 지구`,sectors:[`commercial-nw`,`commercial-se`]},comms:{name:`통신 지구`,sectors:[`comms-north`,`comms-east`]},industrial:{name:`산업 지구`,sectors:[`industrial-north`,`industrial-east`]},military:{name:`군사 기지`,sectors:[`military-north`,`military-east`]},hq:{name:`적 사령부`,sectors:[`city-hq`]}},hq:`city-hq`,unlocks:{droneBay:`comms`,rocketDepot:`industrial`,rocketTurret:`military`,artillery:`hq`},garrison:{"urban-w1-01":`machineGunner`,"urban-w1-02":`assault`,"urban-w1-03":`sniper`,"urban-w1-04":`grenadier`,"urban-w1-05":`assault`,"urban-w2-01":`machineGunner`,"urban-w2-02":`assault`,"urban-w2-03":`sniper`,"urban-w2-04":`grenadier`,"urban-w2-05":`assault`,"urban-w3-01":`machineGunner`,"urban-w3-02":`assault`,"urban-w3-03":`sniper`,"urban-w3-04":`grenadier`,"urban-w3-05":`assault`,"urban-sw-01":`machineGunner`,"urban-sw-02":`assault`,"urban-sw-03":`sniper`,"urban-sw-04":`grenadier`,"urban-sw-05":`assault`,"urban-s1-01":`machineGunner`,"urban-s1-02":`assault`,"urban-s1-03":`sniper`,"urban-s1-04":`grenadier`,"urban-s1-05":`assault`,"urban-s2-01":`machineGunner`,"urban-s2-02":`assault`,"urban-s2-03":`sniper`,"urban-s2-04":`grenadier`,"urban-s2-05":`assault`,"urban-s3-01":`machineGunner`,"urban-s3-02":`assault`,"urban-s3-03":`sniper`,"urban-s3-04":`grenadier`,"urban-s3-05":`assault`,"commercial-nw-01":`machineGunner`,"commercial-nw-02":`rpg`,"commercial-nw-03":`assault`,"commercial-nw-04":`machineGunner`,"commercial-nw-05":`grenadier`,"commercial-se-01":`machineGunner`,"commercial-se-02":`rpg`,"commercial-se-03":`assault`,"commercial-se-04":`machineGunner`,"commercial-se-05":`grenadier`,"comms-north-01":`sniper`,"comms-north-02":`elite`,"comms-north-03":`sniper`,"comms-north-04":`machineGunner`,"comms-north-05":`assault`,"comms-east-01":`sniper`,"comms-east-02":`elite`,"comms-east-03":`sniper`,"comms-east-04":`machineGunner`,"comms-east-05":`assault`,"industrial-north-01":`heavyInfantry`,"industrial-north-02":`rpg`,"industrial-north-03":`machineGunner`,"industrial-north-04":`assault`,"industrial-north-05":`grenadier`,"industrial-east-01":`heavyInfantry`,"industrial-east-02":`rpg`,"industrial-east-03":`machineGunner`,"industrial-east-04":`assault`,"industrial-east-05":`grenadier`,"military-north-01":`heavyApc`,"military-north-02":`tank`,"military-north-03":`elite`,"military-north-04":`rpg`,"military-north-05":`heavyInfantry`,"military-east-01":`heavyApc`,"military-east-02":`tank`,"military-east-03":`elite`,"military-east-04":`rpg`,"military-east-05":`heavyInfantry`,"city-hq-01":`tank`,"city-hq-02":`heavyApc`,"city-hq-03":`armoredVehicle`,"city-hq-04":`elite`,"city-hq-05":`elite`,"city-hq-06":`sniper`,"city-hq-07":`rpg`,"city-hq-08":`machineGunner`,"se-03":`grenadier`},waveTiers:[0,3,6,10,14,19],waves:[[`machineGunner`],[`grenadier`,`heavyInfantry`],[`armoredVehicle`,`sniper`,`rpg`],[`apc`,`armoredVehicle`,`elite`,`grenadier`],[`tank`,`heavyApc`,`elite`,`grenadier`,`rpg`],[`tank`,`heavyApc`,`armoredVehicle`,`heavyInfantry`,`rpg`,`elite`]],statusSeconds:3,artillery:{interval:25,retry:1,reach:30,minCrowd:2,shells:6,spread:2,warning:1.5,scatter:2.5,radius:3,damage:60},outlines:{comms:`#5ad7ff`,industrial:`#ff9a3c`,military:`#ff5a7a`}};function At(e,t,n,r){if(typeof e!=`number`||!Number.isFinite(e)||e<n||e>r)throw Error(`Invalid s18_city data: artillery.${t}: expected a number in ${n}..${r}`);return e}function jt(e){if(typeof e!=`object`||!e||Array.isArray(e)||Object.keys(e).sort().join()!==[`interval`,`retry`,`reach`,`minCrowd`,`shells`,`spread`,`warning`,`scatter`,`radius`,`damage`].sort().join())throw Error(`Invalid s18_city data: artillery: unknown or missing key`);let t=e,n={interval:At(t.interval,`interval`,2,120),retry:At(t.retry,`retry`,.1,10),reach:At(t.reach,`reach`,4,60),minCrowd:At(t.minCrowd,`minCrowd`,1,20),shells:At(t.shells,`shells`,1,12),spread:At(t.spread,`spread`,0,10),warning:At(t.warning,`warning`,.2,5),scatter:At(t.scatter,`scatter`,0,8),radius:At(t.radius,`radius`,.5,6),damage:At(t.damage,`damage`,1,2e3)};if(!Number.isSafeInteger(n.shells))throw Error(`Invalid s18_city data: artillery.shells: expected an integer`);if(n.warning+n.spread>=n.interval)throw Error(`Invalid s18_city data: artillery: the barrage must end before the next call`);return n}var Mt=(e,t)=>Math.ceil(e/t-1e-9),Nt=class{data;tickSeconds;unlocked=!1;landAt;calledAt;x;z;calls=0;landed=0;hits=0;kills=0;searches=0;lastX=0;lastZ=0;next=0;intervalTicks;retryTicks;warningTicks;gapTicks;effectTicks;h={slot:-1,generation:0};constructor(e,t){if(this.data=e,this.tickSeconds=t,!(t>0))throw Error(`Invalid tick length`);this.landAt=new Int32Array(e.shells),this.calledAt=new Int32Array(e.shells),this.x=new Float64Array(e.shells),this.z=new Float64Array(e.shells),this.intervalTicks=Mt(e.interval,t),this.retryTicks=Mt(e.retry,t),this.warningTicks=Mt(e.warning,t),this.gapTicks=e.shells>1?Math.floor(Mt(e.spread,t)/e.shells):0,this.effectTicks=Mt(.1,t)}step(e){let t=e.tick,n=this.data;for(let n=0;n<this.landAt.length;n++)this.landAt[n]>0&&t>=this.landAt[n]&&this.land(e,n);if(!this.unlocked||!e.player.alive||t<this.next)return;let r=this.densest(e);if(r===null)this.next=t+this.retryTicks;else{this.calls++,this.lastX=r.x,this.lastZ=r.z,this.next=t+this.intervalTicks;for(let e=0;e<n.shells;e++){let i=e/n.shells*Math.PI*2,a=e===0?0:n.scatter;this.x[e]=r.x+Math.cos(i)*a,this.z[e]=r.z+Math.sin(i)*a,this.calledAt[e]=t,this.landAt[e]=t+this.warningTicks+e*this.gapTicks}}}land(e,t){this.landAt[t]=0,this.landed++;let n=this.x[t],r=this.z[t],i=this.data.radius**2,a=e.pool.slots,o=this.h;e.visuals&&e.impacts.emit(e.tick,this.effectTicks*3,n,r,n,r,!1,`hit`);for(let t=0;t<a.length;t++){let s=a[t];!s.active||s.hp<=0||(s.x-n)**2+(s.z-r)**2>i||(o.slot=s.slot,o.generation=s.generation,this.hits++,e.damageEnemy(o,this.data.damage,!0),e.pool.resolve(o)===null&&this.kills++)}}densest(e){this.searches++;let t=e.pool.slots,n=e.player,r=this.data.reach**2,i=this.data.radius**2,a=null,o=this.data.minCrowd-1;for(let e=0;e<t.length;e++){let s=t[e];if(!s.active||s.hp<=0||(s.x-n.x)**2+(s.z-n.z)**2>r)continue;let c=0;for(let e=0;e<t.length;e++){let n=t[e];n.active&&n.hp>0&&(n.x-s.x)**2+(n.z-s.z)**2<=i&&c++}c>o&&(a=s,o=c)}return a}},Pt=Object.freeze({bursts:24,debris:8,seconds:.8,ring:1.6,rise:4,spread:3.6,gravity:12,size:.28,flash:.9,flashSeconds:.18,infantry:[1,.85,.45],vehicle:[1,.5,.12],vehicleScale:2.6,vehicles:[`armoredVehicle`,`apc`,`heavyApc`,`tank`],hitSeconds:.35,lowHp:.3});function Ft(e,t){let n=e/t*Math.PI*2+.4;return{x:Math.cos(n),z:Math.sin(n),up:e%2==0?1:.65}}function It(e){return{install(t){let{context:n,tx:r}=t,{app:i,scene:a,sim:o}=n,s=i.graphicsDevice,l=Pt,d=e=>{let t=new w;return t.useLighting=!1,t.emissive.set(e[0],e[1],e[2]),t.diffuse.set(0,0,0),t.update(),t},f=d(l.infantry),p=d(l.vehicle),h=ne(1,me.presentation,!1),g=new c(s);g.setPositions(h.positions),g.setNormals(h.normals),g.setIndices(h.indices),g.update();let _=ie([[0,0,0,1,1,1,1,1,1]]),v=new c(s);v.setPositions(_.positions),v.setNormals(_.normals),v.setColors32(_.colors),v.setIndices(_.indices),v.update();let y=[f,p,g,v],b=Array.from({length:l.bursts},(e,t)=>{let n=new m(`burst-${t}`);n.enabled=!1,a.root.addChild(n),y.push(n);let r=new m(`burst-${t}-ring`),i=new u(g,f,r);r.addComponent(`render`,{type:`asset`,meshInstances:[i]}),n.addChild(r);let o=Array.from({length:l.debris},(e,r)=>{let i=new m(`burst-${t}-bit-${r}`),a=new u(v,f,i);return i.addComponent(`render`,{type:`asset`,meshInstances:[a]}),n.addChild(i),{e:i,mi:a}}),s=new m(`burst-${t}-flash`),c=new u(v,f,s);return s.addComponent(`render`,{type:`asset`,meshInstances:[c]}),n.addChild(s),{root:n,ringE:r,ringMi:i,bits:o,flashE:s,flashMi:c,age:-1,scale:1}});r.own(`polish-bursts`,()=>{for(let e=y.length-1;e>=0;e--)y[e].destroy()});let x=document.createElement(`div`);x.id=`hit-vignette`,document.body.appendChild(x),r.own(`polish-vignette`,()=>x.remove());let S=0,C=o.player.hp,T=0,E=!1;return{enemyDied:(t,n,r,i,a)=>{let o=b[S];for(let e=0;e<b.length;e++){let t=b[(S+e)%b.length];if(t.age<0){o=t,S=(S+e)%b.length;break}}o.age>=0&&e.reused++,S=(S+1)%b.length;let s=l.vehicles.includes(r),c=s?p:f;o.age=0,o.scale=s?l.vehicleScale:1,o.root.setLocalPosition(i,0,a),o.root.enabled=!0,o.ringMi.material!==c&&(o.ringMi.material=c),o.flashMi.material!==c&&(o.flashMi.material=c);for(let e of o.bits)e.mi.material!==c&&(e.mi.material=c);e.bursts++},tickEnded:()=>{},render:t=>{for(let e of b){if(e.age<0)continue;if(e.age+=t,e.age>=l.seconds){e.age=-1,e.root.enabled=!1;continue}let n=e.age/l.seconds,r=e.scale,i=l.ring*r*(.3+.7*n);e.ringE.setLocalPosition(0,.06,0),e.ringE.setLocalScale(i,1,i);let a=e.age<l.flashSeconds?l.flash*r*(1-e.age/l.flashSeconds):1e-4;e.flashE.setLocalPosition(0,.8*r,0),e.flashE.setLocalScale(a,a,a);for(let t=0;t<e.bits.length;t++){let i=Ft(t,e.bits.length),a=l.spread*r*e.age,o=.4+l.rise*r*i.up*e.age-.5*l.gravity*e.age*e.age,s=l.size*r*(1-.6*n);e.bits[t].e.setLocalPosition(i.x*a,Math.max(.05,o),i.z*a),e.bits[t].e.setLocalScale(s,s,s)}}let n=o.player;n.hp<C&&(T=l.hitSeconds,e.hits++,x.classList.remove(`hit`),x.offsetWidth,x.classList.add(`hit`)),C=n.hp,T>0&&(T-=t,T<=0&&x.classList.remove(`hit`));let r=n.hp>0&&n.hp<=o.weapon.hp*l.lowHp;r!==E&&(E=r,x.classList.toggle(`low`,E))},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{polish:{...e,active:b.filter(e=>e.age>=0).length,vignette:x.className}}})}}}}var Lt=`frontline-forge-quality`,Rt=Object.freeze({warmupSeconds:3,probeSeconds:4,minFps:52}),zt=null;function Bt(){try{let e=globalThis.localStorage?.getItem(Lt);if(e===`low`||e===`high`)return e}catch{}return zt??`high`}function Vt(e){zt=e;try{globalThis.localStorage?.setItem(Lt,e)}catch{}}function Ht(){try{let e=globalThis.localStorage?.getItem(Lt);return e===`low`||e===`high`}catch{return!1}}function Ut(e,t){return t>0&&e/t<Rt.minFps?`low`:`high`}var Wt=Object.freeze({ssao:{intensity:.45,radius:2.2,samples:10,power:5,minAngle:10,scale:.5},bloom:{intensity:.04,blurLevel:14},vignette:{intensity:.35,inner:.55,outer:1.25,curvature:.6},dof:{focusRange:16,blurRadius:3.2,blurRings:3,blurRingPoints:3},grading:{saturation:1.08,contrast:1.04,brightness:1},msaa:{high:4,low:2}});function Gt(e,t){return{install(n){let{app:r}=n.context,i=Wt,a=r.root.findByName(`portrait-camera`),o=null,s=0,c=n=>{o?.destroy(),o=null,t.quality=n,t.active=!1;let c=a?.camera??null;if(c===null)return;let l=new Ot(r,c);l.rendering.toneMapping=3,l.rendering.samples=n===`high`?Wt.msaa.high:Wt.msaa.low,l.ssao.type=n===`high`?qe:Ge,Object.assign(l.ssao,{intensity:i.ssao.intensity,radius:i.ssao.radius,samples:i.ssao.samples,power:i.ssao.power,minAngle:i.ssao.minAngle,scale:i.ssao.scale,blurEnabled:!0}),l.bloom.intensity=i.bloom.intensity,l.bloom.blurLevel=i.bloom.blurLevel,Object.assign(l.vignette,i.vignette),l.grading.enabled=!0,l.grading.saturation=i.grading.saturation,l.grading.contrast=i.grading.contrast,l.grading.brightness=i.grading.brightness,l.dof.enabled=n===`high`,l.dof.nearBlur=!0,l.dof.focusDistance=e(),s=l.dof.focusDistance,l.dof.focusRange=i.dof.focusRange,l.dof.blurRadius=i.dof.blurRadius,l.dof.blurRings=i.dof.blurRings,l.dof.blurRingPoints=i.dof.blurRingPoints,l.dof.highQuality=!1,l.update(),o=l,t.active=!0};c(Bt());let l=0,u=Ht()?-1:0,d=0,f=0;return n.tx.own(`post-fx`,()=>{o?.destroy(),o=null}),{enemyDied:()=>{},tickEnded:()=>{},render:n=>{if(u>=0&&(d+=n,d>Rt.warmupSeconds&&(u++,f+=n),f>=Rt.probeSeconds&&(Ht()||(zt=Ut(u,f)),u=-1,t.auto=zt)),++l%60==0){let e=Bt();e!==t.quality&&c(e)}let r=e();o!==null&&o.dof.enabled&&Math.abs(r-s)>.05&&(o.dof.focusDistance=r,s=r,o.update())},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{post:{...t}}})}}}}var Kt=[],qt=[];function Q(e,t,n,r,i=0,a=0,o=1){if(Kt.length>64)return;let s=qt.pop()??{kind:e,x:t,y:n,z:r,dx:i,dz:a,size:o};s.kind=e,s.x=t,s.y=n,s.z=r,s.dx=i,s.dz=a,s.size=o,Kt.push(s)}function Jt(e){for(let t=0;t<Kt.length;t++)e(Kt[t]),qt.push(Kt[t]);Kt.length=0}var Yt=[],Xt=[];function Zt(){return Xt.pop()??{flashOnly:!1,fx:0,fy:0,fz:0,tx:0,ty:0,tz:0,friendly:!0,weight:0,flash:!0,fire:!1}}function Qt(e,t,n,r,i,a,o,s,c,l=!1){if(Yt.length>32)return;let u=Zt();u.flashOnly=!1,u.fx=e,u.fy=t,u.fz=n,u.tx=r,u.ty=i,u.tz=a,u.friendly=o,u.weight=s,u.flash=c,u.fire=l,Yt.push(u)}function $t(e,t,n,r,i,a){if(Yt.length>32)return;let o=Zt();o.flashOnly=!0,o.fx=e,o.fy=t,o.fz=n,o.tx=r,o.tz=i,o.weight=a,o.flash=!0,Yt.push(o)}function en(e){for(let t=0;t<Yt.length;t++)e(Yt[t]),Xt.push(Yt[t]);Yt.length=0}var tn={fire:!1,weight:0},nn={left:0,total:0,fromX:0,fromZ:0},rn={hidden:!1,blinkLeft:0},an={amount:0};function on(e){an.amount=Math.min(.6,Math.max(an.amount,e))}var sn={flash:null,kickX:null,kickZ:null,player:-1},cn=[],ln={on:!1,x:0,z:0},un=Object.freeze({capacity:24,infantry:{fall:.32,tilt:84,slide:.35,lie:1.3,sink:.7,depth:.7},vehicle:{lie:2.6,sink:1,depth:2.3,blast:1.3,smokeEvery:.22,smokeUntil:2.4,shake:.2,shakeReach:14}}),dn={tilt:0,back:0,drop:0,done:!1};function fn(e,t){if(t){let t=un.vehicle,n=Math.min(1,Math.max(0,(e-t.lie)/t.sink));return dn.tilt=0,dn.back=0,dn.drop=t.depth*n*n,dn.done=e>=t.lie+t.sink,dn}let n=un.infantry,r=Math.min(1,e/n.fall),i=Math.min(1,Math.max(0,(e-n.fall-n.lie)/n.sink));return dn.tilt=n.tilt*r*r,dn.back=n.slide*r,dn.drop=n.depth*i,dn.done=e>=n.fall+n.lie+n.sink,dn}function pn(e,t,n,r,i,a,o){let s=a*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=o*Math.PI/180,d=Math.cos(u),f=Math.sin(u);e[t]=c,e[t+1]=0,e[t+2]=-l,e[t+3]=0,e[t+4]=f*l,e[t+5]=d,e[t+6]=f*c,e[t+7]=0,e[t+8]=d*l,e[t+9]=-f,e[t+10]=d*c,e[t+11]=0,e[t+12]=n,e[t+13]=r,e[t+14]=i,e[t+15]=1}var mn=Object.freeze({player:{color:[.3,.85,1],strength:.85,power:2.2},hostile:{color:[1,.42,.22],strength:.75,power:2.2}}),hn=e=>Number.isInteger(e)?`${e}.0`:String(e);function gn(e){let t=e.color;return`
uniform vec3 material_emissive;
uniform float material_emissiveIntensity;
void getEmission() {
  dEmission = material_emissive * material_emissiveIntensity;
  float rim = pow(1.0 - clamp(dot(dNormalW, dViewDirW), 0.0, 1.0), ${hn(e.power)});
  dEmission += vec3(${hn(t[0])}, ${hn(t[1])}, ${hn(t[2])}) * (rim * ${hn(e.strength)});
}
`}function _n(e,n){e.getShaderChunks(t).set(`emissivePS`,gn(n)),e.shaderChunksVersion=`2.8`,e.update()}var vn=Object.freeze({stride:1.7,still:.35,view:26,runFrames:6,turnRate:720,turrets:{tank:`tank-turret`,armoredVehicle:`armored-turret`},rolling:{tank:4/11,armoredVehicle:.42,apc:.4,heavyApc:3.9/10},turretRate:110,hullRate:150,recoil:.3,recoilReturn:.35,notUnits:[`bldg-`,`prop-`,`fac-`,`fac2-`,`tank-turret`,`armored-turret`,`item-`],vehicles:[`armoredVehicle`,`apc`,`heavyApc`,`tank`],hide:[`instanced-riflemen`,`enemy-accessory-`,`player-gear`]}),yn={data:null};function bn(e,t){return{install(n){let{context:r,tx:i}=n,{app:a,scene:o,sim:c}=r,l=a.graphicsDevice,d=vn,f=c.pool.slots.length+1,h=p.getDefaultInstancingFormat(l),g=un.capacity,_=[];i.own(`unit-view`,()=>{for(let e=_.length-1;e>=0;e--)_[e].destroy()});let v=H(),y=H();_.push(v,y),_n(v,mn.hostile),_n(y,mn.player);let b=new w;b.useLighting=!1,b.diffuse.set(0,0,0),b.emissive.set(1,1,1),b.emissiveIntensity=1.6,b.blendType=1,b.depthWrite=!1,b.update(),_.push(b);let x=[],S=[],C=[];for(let t of Object.keys(e.entries)){let n=e.entries[t];if(!(n.frames<1||d.notUnits.some(e=>t.startsWith(e))&&!Object.values(d.turrets).includes(t))){x.push(t),S.push(C.length);for(let r=0;r<n.frames;r++){let n=de(l,e,t,r),i=new s(l,h,f+g,{usage:1}),a=new m(`unit-${t}-${r}`),c=new u(n,t===`player`?y:v,a);c.setInstancing(i,!1),c.instancingCount=0,c.cull=!1;let d=new m(`unit-flash-${t}-${r}`),p=new s(l,h,f,{usage:1}),x=new u(n,b,d);x.setInstancing(p,!1),x.instancingCount=0,x.cull=!1,a.addComponent(`render`,{type:`asset`,meshInstances:[c],castShadows:!0}),o.root.addChild(a),d.addComponent(`render`,{type:`asset`,meshInstances:[x],castShadows:!1}),o.root.addChild(d),_.push(a,d,n,i,p),C.push({mi:c,vb:i,data:new Float32Array(i.lock()),count:0,fmi:x,fvb:p,fdata:new Float32Array(p.lock()),fcount:0})}}}let T=e=>x.indexOf(e),E=T(`player`),D=c.pool.slots,O=new Float32Array(f),k=new Float32Array(f),A=new Float32Array(f),j=new Uint8Array(f),M=new Int16Array(f).fill(-1),N=new Float32Array(f),P=new Float32Array(f),F=new Uint8Array(f);yn.data=N,i.own(`unit-body-yaw`,()=>{yn.data=null});let I=new Float32Array(f),L=new Float32Array(f),R=new Float64Array(f),ee=x.map(e=>d.turrets[e]===void 0?-1:x.indexOf(d.turrets[e])),z=x.map(e=>d.rolling[e]!==void 0),B=x.map(e=>d.rolling[e]??1),V=[],U=()=>{let e=t=>{for(let n of t.children)d.hide.some(e=>n.name.startsWith(e))&&n.enabled&&(n.enabled=!1,V.push(n)),e(n)};e(o.root);for(let e of o.player.children)e.enabled&&!e.name.startsWith(`unit-`)&&(e.enabled=!1,V.push(e));let n=o.root.findByName(`automatic-weapon-facing`);if(n)for(let e of n.children)e.enabled&&(e.enabled=!1,V.push(e));t.hidden=V.length};i.own(`unit-view-restore`,()=>{for(let e of V)e.parent!==null&&(e.enabled=!0)});let te=0,W=(e,t,n,r,i,a)=>{let o=i*Math.PI/180,s=Math.cos(o)*a,c=Math.sin(o)*a;e[t]=s,e[t+1]=0,e[t+2]=-c,e[t+3]=0,e[t+4]=0,e[t+5]=a,e[t+6]=0,e[t+7]=0,e[t+8]=c,e[t+9]=0,e[t+10]=s,e[t+11]=0,e[t+12]=n,e[t+13]=0,e[t+14]=r,e[t+15]=1},G=(e,t,n,r,i=-1)=>{i>=0&&(t+=q[i],n+=J[i]),W(e.data,e.count*16,t,n,r,1),e.count++,i>=0&&K[i]>0&&(W(e.fdata,e.fcount*16,t,n,r,1.04),e.fcount++)},K=new Float32Array(f),q=new Float32Array(f),J=new Float32Array(f);sn.flash=K,sn.kickX=q,sn.kickZ=J,sn.player=f-1,i.own(`unit-fx`,()=>{sn.flash=null,sn.kickX=null,sn.kickZ=null,sn.player=-1});let ne=(e,t,n,r,i=d.turnRate,a=!1,o=!1)=>{let s=o?t:F[e]===1?P[e]:a?N[e]:t;if(n)return N[e]=s,s;let c=((s-N[e])%360+540)%360-180,l=i*r;return N[e]=Math.abs(c)<=l?s:N[e]+Math.sign(c)*l,N[e]},Y=(t,n,r,i,a)=>{let o=e.entries[x[n]].frames;if(o===1)return 0;if(j[t]===0||M[t]!==n)return j[t]=1,M[t]=n,O[t]=r,k[t]=i,A[t]=t*.37%1,F[t]=0,z[n]?0:o-1;let s=r-O[t],c=i-k[t],l=Math.hypot(s,c);return O[t]=r,k[t]=i,a<=0||l/a<d.still?(F[t]=0,z[n]?Math.floor(A[t]*o)%o:o-1):(F[t]=1,P[t]=Math.atan2(-s,-c)*180/Math.PI,z[n]?(A[t]=(A[t]+l/B[n])%1,Math.floor(A[t]*o)%o):(A[t]=(A[t]+l/d.stride)%1,Math.min(d.runFrames-1,Math.floor(A[t]*d.runFrames))))},re=new Int16Array(g).fill(-1),ie=new Int16Array(g),ae=new Int16Array(g),oe=new Uint8Array(g),X=new Float32Array(g),se=new Float32Array(g),ce=new Float32Array(g),le=new Float32Array(g),ue=new Float32Array(g),fe=new Float32Array(g),pe=0,me=un,he=(t,n,r)=>{let i=T(t);if(i<0)return;let a=-1,o=9;for(let e=0;e<D.length;e++){if(j[e]===0||M[e]!==i)continue;let t=(O[e]-n)*(O[e]-n)+(k[e]-r)*(k[e]-r);t<o&&(o=t,a=e)}if(a<0)return;let s=pe;pe=(pe+1)%g;let l=z[i]||d.vehicles.includes(t);if(re[s]=i,ie[s]=ee[i],oe[s]=+!!l,ae[s]=l?0:e.entries[x[i]].frames-1,X[s]=O[a],se[s]=k[a],ce[s]=N[a],le[s]=I[a],ue[s]=0,fe[s]=0,l){Q(`explosion`,X[s],0,se[s],0,0,me.vehicle.blast);let e=c.player,t=Math.hypot(X[s]-e.x,se[s]-e.z);t<me.vehicle.shakeReach&&on(me.vehicle.shake*(1-t/me.vehicle.shakeReach))}},Z=e=>{let t=c.player,n=0;for(let r=0;r<g;r++){let i=re[r];if(i<0)continue;let a=ue[r];ue[r]+=e;let o=oe[r]===1,s=fn(ue[r],o);if(s.done){re[r]=-1;continue}if(o?ue[r]<me.vehicle.smokeUntil&&ue[r]>=fe[r]&&(Q(`smoke`,X[r],1.2,se[r],0,0,1.3),fe[r]+=me.vehicle.smokeEvery):a<me.infantry.fall&&ue[r]>=me.infantry.fall&&Q(`dust`,X[r],0,se[r],0,0,1),Math.abs(X[r]-t.x)>d.view||Math.abs(se[r]-t.z)>d.view)continue;let c=ce[r]*Math.PI/180,l=X[r]+Math.sin(c)*s.back,u=se[r]+Math.cos(c)*s.back,f=C[S[i]+ae[r]];pn(f.data,f.count*16,l,-s.drop,u,ce[r],s.tilt),f.count++,n++,ie[r]>=0&&(f=C[S[ie[r]]],pn(f.data,f.count*16,l,-s.drop,u,le[r],0),f.count++)}return n};return{enemyDied:(e,t,n,r,i)=>{he(n,r,i)},tickEnded:()=>{},render:e=>{t.frames++,te<30&&(U(),te++);for(let e=0;e<C.length;e++)C[e].count=0,C[e].fcount=0;let n=Math.exp(-e/.06);for(let t=0;t<f;t++)K[t]>0&&(K[t]=Math.max(0,K[t]-e)),q[t]*=n,J[t]*=n;let r=c.player,i=0,a=0;if(r.alive&&E>=0&&!rn.hidden&&!(rn.blinkLeft>0&&Math.floor(rn.blinkLeft*10)%2==1)){let t=f-1,n=j[t]===0||M[t]!==E,a=Y(t,E,r.x,r.z,e),o=c.target.slot>=0?c.pool.slots[c.target.slot]:null,s=o!==null&&o.active&&o.generation===c.target.generation,l=s?Math.atan2(r.x-o.x,r.z-o.z)*180/Math.PI:r.aim;G(C[S[E]+a],r.x,r.z,ne(t,l,n,e,d.turnRate,!1,s),t),i++}else j[f-1]=0;for(let t=0;t<D.length;t++){let n=D[t];if(!n.active){j[t]=0;continue}if(Math.abs(n.x-r.x)>d.view||Math.abs(n.z-r.z)>d.view){j[t]=0,a++;continue}let o=T(c.archetype[n.record]);if(o<0)continue;let s=j[t]===0||M[t]!==o,l=Y(t,o,n.x,n.z,e),u=ee[o];if(G(C[S[o]+l],n.x,n.z,ne(t,n.aim,s,e,z[o]?d.hullRate:d.turnRate,z[o]),t),i++,u>=0){s&&(I[t]=n.aim,L[t]=0,R[t]=n.windupUntil);let r=((n.aim-I[t])%360+540)%360-180,i=d.turretRate*e;I[t]=Math.abs(r)<=i?n.aim:I[t]+Math.sign(r)*i,R[t]>0&&n.windupUntil===0&&(L[t]=1),R[t]=n.windupUntil,L[t]=Math.max(0,L[t]-e/d.recoilReturn);let a=I[t]*Math.PI/180,o=d.recoil*L[t]*L[t];G(C[S[u]],n.x+Math.sin(a)*o,n.z+Math.cos(a)*o,I[t],t)}}let o=Z(e),s=0;for(let e=0;e<C.length;e++){let t=C[e];t.count>0&&(t.vb.unlock(),s++),t.mi.instancingCount=t.count,t.fcount>0&&t.fvb.unlock(),t.fmi.instancingCount=t.fcount}t.drawn=i,t.groups=s,t.culled=a,t.corpses=o},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{units:{...t}}})}}}}var xn=Object.freeze({fov:30,pitch:52,yaw:45,halfHeight:14.45,playerScreenY:.6,zoomMin:.8,zoomMax:1.2,follow:7,occlusion:{radius:1.9,minHeight:.3,keep:.3,targetHeight:1}}),Sn=`frontline-forge-zoom`,Cn=e=>Math.min(xn.zoomMax,Math.max(xn.zoomMin,e));function wn(e){let t=xn,n=t.halfHeight/Cn(e),r=t.pitch*Math.PI/180,i=n/Math.tan(t.fov*Math.PI/360),a=(t.playerScreenY-.5)*2*n/Math.sin(r);return{dist:i,ahead:a,focus:i-a*Math.cos(r)}}var Tn={value:1};function En(){try{let e=Number(globalThis.localStorage?.getItem(Sn));Tn.value=Number.isFinite(e)&&e>0?Cn(e):1}catch{Tn.value=1}return Tn.value}function Dn(){try{globalThis.localStorage?.setItem(Sn,String(Tn.value))}catch{}}function On(e){let t=0,n=1,r=e=>Math.hypot(e[0].clientX-e[1].clientX,e[0].clientY-e[1].clientY),i=e=>{e.touches.length===2&&(t=r(e.touches),n=Tn.value)},a=e=>{e.touches.length===2&&t>0&&(Tn.value=Cn(n*r(e.touches)/t))},o=e=>{e.touches.length<2&&t>0&&(t=0,Dn())},s=e=>{Tn.value=Cn(Tn.value*Math.exp(-e.deltaY*.001)),Dn()};return e.addEventListener(`touchstart`,i,{passive:!0}),e.addEventListener(`touchmove`,a,{passive:!0}),e.addEventListener(`touchend`,o,{passive:!0}),e.addEventListener(`touchcancel`,o,{passive:!0}),e.addEventListener(`wheel`,s,{passive:!0}),()=>{e.removeEventListener(`touchstart`,i),e.removeEventListener(`touchmove`,a),e.removeEventListener(`touchend`,o),e.removeEventListener(`touchcancel`,o),e.removeEventListener(`wheel`,s)}}var kn=`
uniform float alpha_ref;
uniform vec3 occ_cam;
uniform vec3 occ_target;
uniform vec3 occ_params; // radius, min height, kept fraction
const float occ_bayer[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);
void alphaTest(float a) {
  if (a < alpha_ref) discard;
#ifdef FORWARD_PASS
  vec3 d = occ_target - occ_cam;
  float l2 = dot(d, d);
  if (l2 > 0.0 && vPositionW.y > occ_params.y) {
    float t = dot(vPositionW - occ_cam, d) / l2;
    if (t > 0.0 && t < 0.97 && distance(vPositionW, occ_cam + d * t) < occ_params.x) {
      ivec2 p = ivec2(gl_FragCoord.xy) & 3;
      if ((occ_bayer[p.y * 4 + p.x] + 0.5) / 16.0 > occ_params.z) discard;
    }
  }
#endif
}
`;function An(e){let n=e.getShaderChunks(t),r=e.alphaTest;return n.set(`alphaTestPS`,kn),e.shaderChunksVersion=`2.8`,e.alphaTest<=0&&(e.alphaTest=1e-4),e.update(),()=>{n.delete(`alphaTestPS`),e.alphaTest=r,e.update()}}function jn(e){let t=xn.occlusion,n=new Float32Array(3),r=new Float32Array(3),i=new Float32Array([t.radius,t.minHeight,t.keep]),a=e.scope.resolve(`occ_cam`),o=e.scope.resolve(`occ_target`),s=e.scope.resolve(`occ_params`);return(e,c,l,u,d,f)=>{n[0]=e,n[1]=c,n[2]=l,r[0]=u,r[1]=d+t.targetHeight,r[2]=f,a.setValue(n),o.setValue(r),s.setValue(i)}}var Mn=Object.freeze({shadow:{opacity:.28,lowOpacity:.45,infantry:.95,vehicle:[2.7,4.3],tank:[3.1,4.6],y:.025},vehicles:[`armoredVehicle`,`apc`,`heavyApc`]}),Nn=Object.freeze({exposure:1,key:{color:[1,.88,.72],intensity:1.8,pitch:48,yaw:62},fills:[{color:[.62,.72,.95],intensity:.45,pitch:80,yaw:200},{color:[.55,.42,.3],intensity:.3,pitch:-80,yaw:20}],ambient:[.3,.31,.36],shadow:{resolution:2048,distance:85,bias:.25,normalOffsetBias:.06,intensity:.92},camera:{fov:xn.fov,near:1,far:160},clear:[.2,.21,.25]});function Pn(){return wn(Tn.value).focus}var Fn=/^(unit-|sector-.+-(concrete|asphalt|hazard|glow)$|ground-shadows|fx-particles|player)/;function In(e){return{install(t){let{context:n,tx:r}=t,{app:i,scene:a,sim:o}=n,l=i.graphicsDevice,d=Mn,f=[];r.own(`art`,()=>{for(let e=f.length-1;e>=0;e--)f[e].destroy()});let h=(e,t=!0)=>{let n=new c(l);return n.setPositions(e.positions),n.setNormals(e.normals),t&&n.setColors32(e.colors),n.setIndices(e.indices),n.update(),f.push(n),n},g=o.pool.slots.length+1,_=p.getDefaultInstancingFormat(l),y=new w;y.useLighting=!1,y.diffuse.set(0,0,0),y.emissive.set(0,0,0),y.opacity=d.shadow.opacity,y.blendType=2,y.depthWrite=!1,y.update(),f.push(y);let b=h(ce([re(`y`,[0,0,0],.5,.01,14,[0,0,0])]),!1),x=new s(l,_,g,{usage:1}),S=new Float32Array(x.lock());f.push(x);let C=new m(`ground-shadows`),T=new u(b,y,C);T.setInstancing(x,!1),T.instancingCount=0,T.cull=!1,C.addComponent(`render`,{type:`asset`,meshInstances:[T]}),a.root.addChild(C),f.push(C);let E=(e,t,n,r,i,a)=>{let o=e*16,s=r*Math.PI/180,c=Math.cos(s),l=Math.sin(s);S[o]=c*i,S[o+1]=0,S[o+2]=-l*i,S[o+3]=0,S[o+4]=0,S[o+5]=1,S[o+6]=0,S[o+7]=0,S[o+8]=l*a,S[o+9]=0,S[o+10]=c*a,S[o+11]=0,S[o+12]=t,S[o+13]=d.shadow.y,S[o+14]=n,S[o+15]=1};if(X()){let e=i.root.findByName(`S1-movement`),t=i.batcher.getGroupByName(`S1-static`),n=e===null?[]:e.children.filter(e=>e.enabled&&(e.name===`ground`||e.name===`tile-x`||e.name===`tile-z`));for(let e of n)e.enabled=!1;t!==null&&n.length>0&&i.batcher.markGroupDirty(t.id),r.own(`art-s1-ground`,()=>{for(let e of n)e.parent!==null&&(e.enabled=!0);t!==null&&n.length>0&&i.batcher.getGroupByName(`S1-static`)!==null&&i.batcher.markGroupDirty(t.id)})}let D=Nn,O=i.root.findByName(`portrait-camera`),k=a.root.findByName(`light`)??i.root.findByName(`light`),A=i.scene.ambientLight.clone(),j=i.scene.exposure,M=k?.light??null,N=M!==null&&k!==null?{color:M.color.clone(),intensity:M.intensity,euler:k.getLocalEulerAngles().clone(),cast:M.castShadows,type:M.shadowType,res:M.shadowResolution,dist:M.shadowDistance,bias:M.shadowBias,nob:M.normalOffsetBias,cascades:M.numCascades,strength:M.shadowIntensity}:null;M!==null&&k!==null&&(M.color=new v(D.key.color[0],D.key.color[1],D.key.color[2]),M.intensity=D.key.intensity,k.setLocalEulerAngles(D.key.pitch,D.key.yaw,0),M.castShadows=!0,M.shadowType=4,M.shadowResolution=D.shadow.resolution,M.shadowDistance=D.shadow.distance,M.shadowBias=D.shadow.bias,M.normalOffsetBias=D.shadow.normalOffsetBias,M.numCascades=1,M.shadowIntensity=D.shadow.intensity),D.fills.map((e,t)=>{let n=new m(`fill-light-${t}`);return n.addComponent(`light`,{type:`directional`,color:new v(e.color[0],e.color[1],e.color[2]),intensity:e.intensity,castShadows:!1}),n.setLocalEulerAngles(e.pitch,e.yaw,0),i.root.addChild(n),f.push(n),n}),i.scene.ambientLight=new v(D.ambient[0],D.ambient[1],D.ambient[2]),i.scene.exposure=D.exposure;let P=O?.camera??null,F=P===null?null:{projection:P.projection,fov:P.fov,near:P.nearClip,far:P.farClip,tone:P.toneMapping,gamma:P.gammaCorrection,clear:P.clearColor.clone()};P!==null&&(P.toneMapping=3,P.gammaCorrection=1,P.projection=0,P.fov=D.camera.fov,P.nearClip=D.camera.near,P.farClip=D.camera.far,P.clearColor=new v(D.clear[0],D.clear[1],D.clear[2]));let I=xn,L=I.pitch*Math.PI/180,R=I.yaw*Math.PI/180,ee=Math.cos(R),z=Math.sin(R);En();let B=On(i.graphicsDevice.canvas),V=jn(i.graphicsDevice),H=NaN,U=0,te=0,W=()=>{let e=te;if(O===null)return;let t=wn(Tn.value),n=o.player,r=n.x-ee*t.ahead,i=n.z-z*t.ahead;if(Number.isNaN(H))H=r,U=i;else if(nn.left>0){nn.left=Math.max(0,nn.left-e);let t=1-nn.left/nn.total,n=t*t*(3-2*t);H=nn.fromX+(r-nn.fromX)*n,U=nn.fromZ+(i-nn.fromZ)*n}else{let t=1-Math.exp(-I.follow*e);H+=(r-H)*t,U+=(i-U)*t}nn.left===0&&(nn.fromX=H,nn.fromZ=U);let a=H+ee*Math.cos(L)*t.dist,s=Math.sin(L)*t.dist,c=U+z*Math.cos(L)*t.dist,l=0,u=0;if(an.amount>.001){let t=an.amount;l=(Math.random()-.5)*2*t,u=(Math.random()-.5)*2*t,an.amount*=Math.exp(-e*9)}else an.amount=0;O.setPosition(a+l,s+u,c-l),G||=(O.lookAt(H,0,U),!0),V(a,s,c,n.x,0,n.z)},G=!1,K=e=>{for(let t of e.children){let e=t.render;if(e&&e.castShadows)for(let t of e.meshInstances){let n=t.material;if(n.blendType!==3||n.useLighting===!1){e.castShadows=!1;break}}if(e&&!Fn.test(t.name)&&t!==a.player)for(let t of e.meshInstances){let e=t.material;!q.has(e)&&e.blendType===3&&e.useLighting!==!1&&(q.add(e),J.push(An(e)))}K(t)}},q=new Set,J=[];r.own(`art-see-through`,()=>{for(let e of J)e()});let ne=0,Y=59;return i.on(`prerender`,W),r.own(`art-light`,()=>{i.off(`prerender`,W),B(),i.scene.ambientLight=A,i.scene.exposure=j,M!==null&&k!==null&&N!==null&&(M.color=N.color,M.intensity=N.intensity,k.setLocalEulerAngles(N.euler),M.castShadows=N.cast,M.shadowType=N.type,M.shadowResolution=N.res,M.shadowDistance=N.dist,M.shadowBias=N.bias,M.normalOffsetBias=N.nob,M.numCascades=N.cascades,M.shadowIntensity=N.strength),P!==null&&F!==null&&O!==null&&O.parent!==null&&(P.projection=F.projection,P.fov=F.fov,P.nearClip=F.near,P.farClip=F.far,P.toneMapping=F.tone,P.gammaCorrection=F.gamma,P.clearColor=F.clear)}),{enemyDied:()=>{},tickEnded:()=>{},render:t=>{if(te=t,ne<30&&(K(i.root),ne++),M!==null&&++Y%60==0){let e=Bt()===`high`,t=e?d.shadow.opacity:d.shadow.lowOpacity;M.castShadows!==e&&(M.castShadows=e),y.opacity!==t&&(y.opacity=t,y.update())}e.frames++;let n=0,r=o.pool.slots,a=o.player;a.alive&&E(n++,a.x,a.z,0,d.shadow.infantry,d.shadow.infantry);for(let e=0;e<r.length;e++){let t=r[e];if(!t.active)continue;let i=o.archetype[t.record],a=yn.data===null?t.aim:yn.data[e];i===`tank`?E(n++,t.x,t.z,a,d.shadow.tank[0],d.shadow.tank[1]):d.vehicles.includes(i)?E(n++,t.x,t.z,a,d.shadow.vehicle[0],d.shadow.vehicle[1]):E(n++,t.x,t.z,t.aim,d.shadow.infantry,d.shadow.infantry)}n>0&&x.unlock(),T.instancingCount=n,e.shadows=n},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{art:{...e}}})}}}}var Ln=Object.freeze({turnRate:240,recoil:.22,recoilReturn:.22}),Rn=(e,t)=>((t-e)%360+540)%360-180,zn=class e{muzzle;flash;casings;root;barrel;yaw=NaN;recoil=0;constructor(e,t,n,r,i,a,o=1,s=!0){if(this.muzzle=a,this.flash=o,this.casings=s,this.root=new m(`${t}-rig`),e.addChild(this.root),r!==null&&this.root.addComponent(`render`,{type:`asset`,meshInstances:[new u(r,n)]}),this.barrel=null,i!==null){let e=new m(`${t}-rig-barrel`);e.addComponent(`render`,{type:`asset`,meshInstances:[new u(i,n)]}),this.root.addChild(e),this.barrel=e}}static headingOf(e){let t=e.forward;return Math.atan2(-t.x,-t.z)*180/Math.PI}update(t){let n=this.root.parent;if(n===null)return;let r=e.headingOf(n);Number.isNaN(this.yaw)&&(this.yaw=r);let i=Rn(this.yaw,r),a=Ln.turnRate*t;this.yaw=Math.abs(i)<=a?r:this.yaw+Math.sign(i)*a,this.root.setLocalEulerAngles(0,Rn(r,this.yaw),0),this.recoil>0&&(this.recoil=Math.max(0,this.recoil-t/Ln.recoilReturn)),this.barrel!==null&&this.barrel.setLocalPosition(0,0,Ln.recoil*this.recoil*this.recoil)}fire(){this.recoil=1;let t=this.muzzleWorld(e.tmp);$t(t[0],t[1],t[2],t[3],t[4],this.weight)}static tmp=new Float32Array(5);muzzleWorld(e){let t=this.root.getWorldTransform().data,[n,r,i]=this.muzzle,a=this.barrel?.getLocalPosition().z??0;e[0]=t[0]*n+t[4]*r+t[8]*(i+a)+t[12],e[1]=t[1]*n+t[5]*r+t[9]*(i+a)+t[13],e[2]=t[2]*n+t[6]*r+t[10]*(i+a)+t[14];let o=Math.hypot(t[8],t[10])||1;return e[3]=-t[8]/o,e[4]=-t[10]/o,e}get weight(){return this.flash>=1.6?2:+(this.flash>1)}},Bn=[[/^mg-turret-base-\d+$/,`fac2-mg-base`],[/^gun-.+-base-[01]$/,`fac2-mg-base`],[/^gun-.+-base-2$/,`fac2-ac-base`],[/^at-.+-base$/,`fac2-at-base`],[/^mortar-.+-pit$/,`fac2-mortar-base`],[/^rt-.+-base$/,`fac-rt-base`],[/^rt-.+-head$/,`fac-rt-head`],[/^grenade-depot-idle$/,`fac-grenade-depot`],[/^grenade-depot-open$/,`fac-grenade-open`],[/^rocket-depot$/,`fac-rocket-depot`],[/^drone-bay$/,`fac-drone-bay`],[/^drone-body$/,`fac-drone`]],Vn=[[/^mg-turret-head-\d+$/,`fac2-mg-head`,`fac2-mg-barrel`,1,!0],[/^gun-.+-head-0$/,`fac2-mg-head`,`fac2-mg-barrel`,1,!0],[/^gun-.+-head-1$/,`fac2-hmg-head`,`fac2-hmg-barrel`,1.3,!0],[/^gun-.+-head-2$/,`fac2-ac-head`,`fac2-ac-barrel`,1.6,!0],[/^at-.+-head$/,`fac2-at-head`,`fac2-at-barrel`,2,!1],[/^mortar-.+-turn$/,null,`fac2-mortar-tube`,1.6,!1]],Hn=/^mortar-.+-tube$/,Un=/^(mg-turret-fx-\d+|at-.+-missile|mortar-.+-shell)$/;function Wn(e){for(let[t,n]of Bn)if(t.test(e))return e.replace(t,n);return null}var Gn=/^mg-turret-head-\d+$/;function Kn(e){for(let t of Vn)if(t[0].test(e))return t;return null}function qn(e,t){return{install(n){let{context:r,tx:i}=n,{app:a,scene:o,sim:s}=r,c=a.graphicsDevice,l=H(),u=new Map,d=[],f=new Set,p=[],m=[],h=[],g=[],_=[];cn.length=0,i.own(`facility-art`,()=>{for(let e of m)e.root.destroy();m.length=0,cn.length=0;for(let e of p)e.visible=!0;for(let e of d)e.mi.mesh=e.mesh,e.mi.material=e.material;for(let e of u.values())e.destroy();l.destroy()});let v=t=>{let n=u.get(t);return n===void 0&&(n=de(c,e,t,0),u.set(t,n)),n},y=t=>{let n=e.entries[t].bounds;return t.includes(`mortar`)?[0,n[4]-.1,n[2]+.15]:[0,(n[1]+n[4])/2,n[2]]},b=e=>{if(e.render)for(let t of e.render.meshInstances)t.visible&&(t.visible=!1,p.push(t))},x=n=>{for(let r of n.children){if(!f.has(r)){let n=Kn(r.name),i=r.render?Wn(r.name):null;if(n!==null&&e.entries[n[2]]!==void 0)f.add(r),b(r),m.push(new zn(r,r.name,l,n[1]===null?null:v(n[1]),v(n[2]),y(n[2]),n[3],n[4])),cn.push(m[m.length-1]),_.push(-1),h.push(Gn.test(r.name)),t.swapped++;else if(i!==null&&e.entries[i]!==void 0&&r.render){f.add(r);for(let e of r.render.meshInstances)d.push({mi:e,mesh:e.mesh,material:e.material}),e.mesh=v(i),e.material=l;t.swapped++}else Hn.test(r.name)?(f.add(r),b(r)):Un.test(r.name)&&(f.add(r),g.push({e:r,on:r.enabled}))}r.name.endsWith(`-rig`)||x(r)}},S=s.tracers.slots,C=new Float64Array(S.length),w=0,T=(e,t,n)=>{let r=-1,i=n*n;for(let n=0;n<m.length;n++){if(!m[n].root.enabled||!m[n].root.parent.enabled)continue;let a=m[n].root.getPosition(),o=(a.x-e)**2+(a.z-t)**2;o<i&&(i=o,r=n)}if(r>=0&&w-_[r]>.08&&(_[r]=w,m[r].fire(),h[r])){let e=m[r].muzzleWorld(E),t=-1,n=400;for(let r=0;r<s.pool.slots.length;r++){let i=s.pool.slots[r];if(!i.active)continue;let a=(i.x-e[0])**2+(i.z-e[2])**2;a<n&&(i.x-e[0])*e[3]+(i.z-e[2])*e[4]>0&&(n=a,t=r)}if(t>=0){let n=s.pool.slots[t];Qt(e[0],e[1],e[2],n.x,1,n.z,!0,0,!1)}}},E=new Float32Array(5),D=0;return{enemyDied:()=>{},tickEnded:()=>{},render:e=>{D<30&&(x(o.root),D++),w+=e;for(let e=0;e<S.length;e++){let t=S[e];t.until!==C[e]&&(C[e]=t.until,t.until>s.tick&&!t.hostile&&T(t.x,t.z,2.2))}for(let e=0;e<g.length;e++){let t=g[e],n=t.e.enabled&&t.e.parent?.enabled!==!1;if(n&&!t.on){let e=t.e.getPosition();T(e.x,e.z,3)}t.on=n}for(let t=0;t<m.length;t++)m[t].update(e)},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{facilityArt:{...t,rigs:m.length}}})}}}}var Jn=Object.freeze({glow:{extent:1.45,width:.13,peak:.6,fill:.08,boost:1,saturate:1.8,minLuma:.25,y:.02},pad:{rim:.9,inner:.8,rimColor:[.34,.36,.4],innerColor:[.3,.32,.36]},fx:{intensity:3,dimIntensity:1,spin:9,breathe:.22,breatheHz:.45,saturate:1.5},arrows:[`city-guide`,`assault-arrow`],arrowIntensity:2.2,ring:/^(zone-ring-\d+|.+-ring)$/,notRing:/^(burst-|drone-mark)/,padded:/^(zone-ring-\d+|(gun|at|rt|mortar)-.+-ring)$/});function Yn(e){let t=Jn.glow;return Math.min(1,t.peak*Math.exp(-(((e-1)/t.width)**2))+(e<1?t.fill*e:0))}function Xn(e){return{install(t){let{context:n,tx:r}=t,{app:i,scene:a}=n,o=i.graphicsDevice,s=Jn.glow,l=Jn.pad,d=[];r.own(`ring-art`,()=>{for(let e=d.length-1;e>=0;e--)d[e].destroy()});let p=document.createElement(`canvas`);p.width=128,p.height=128;let g=p.getContext(`2d`);if(g===null)throw Error(`2D canvas unavailable`);let _=g.createImageData(128,128);for(let e=0;e<128;e++)for(let t=0;t<128;t++){let n=Math.hypot(t+.5-64,e+.5-64)/64*s.extent,r=Math.round(Yn(n)*255),i=(e*128+t)*4;_.data[i]=r,_.data[i+1]=r,_.data[i+2]=r,_.data[i+3]=255}g.putImageData(_,0,0);let v=new h(o,{name:`ring-glow`,format:7,mipmaps:!0,minFilter:5,magFilter:1,addressU:1,addressV:1});v.setSource(p),d.push(v);let y=c.fromGeometry(o,new N({halfExtents:new f(s.extent,s.extent),widthSegments:1,lengthSegments:1}));d.push(y);let b=[],x=()=>{if(b.length===0)return;let e=[];for(let t=0;t<b.length;t+=3){let[n,r,i]=[b[t],b[t+1],b[t+2]];e.push(re(`y`,[n,.01,r],l.rim*i,.02,32,l.rimColor),re(`y`,[n,.02,r],l.inner*i,.02,32,l.innerColor))}let t=ce(e),n=new c(o);n.setPositions(t.positions),n.setNormals(t.normals),n.setColors32(t.colors),n.setIndices(t.indices),n.update(),d.push(n);let r=new m(`turret-pads`);r.addComponent(`render`,{type:`asset`,meshInstances:[new u(n,S,r)],castShadows:!1}),a.root.addChild(r),d.push(r)},S=new w;S.diffuseVertexColor=!0,S.vertexColorGamma=!0,S.update(),d.push(S);let C=new Map,T=e=>{let t=C.get(e);if(t!==void 0)return t;let n=e,r=n.useLighting===!1||n.emissive.r+n.emissive.g+n.emissive.b>0?n.emissive:n.diffuse;if(.3*r.r+.59*r.g+.11*r.b<s.minLuma)t=null;else{t=new w,t.useLighting=!1,t.diffuse.set(0,0,0);let e=(r.r+r.g+r.b)/3,n=t=>Math.max(0,Math.min(1,(e+(t-e)*s.saturate)*s.boost));t.emissive.set(n(r.r),n(r.g),n(r.b)),t.emissiveMap=v,t.blendType=1,t.depthWrite=!1,t.useFog=!1,t.update(),d.push(t)}return C.set(e,t),t},E=Jn.fx,D=new Map,O=[],k=e=>{let t=D.get(e);if(t!==void 0)return t;let n=e,r=n.useLighting===!1||n.emissive.r+n.emissive.g+n.emissive.b>0?n.emissive:n.diffuse,i=(r.r+r.g+r.b)/3,a=e=>Math.max(0,Math.min(1,i+(e-i)*E.saturate)),o=.3*r.r+.59*r.g+.11*r.b<s.minLuma;return t=new w,t.useLighting=!1,t.diffuse.set(0,0,0),t.emissive.set(a(r.r),a(r.g),a(r.b)),t.emissiveIntensity=o?E.dimIntensity:E.intensity,t.cull=n.cull,t.useFog=!1,t.update(),d.push(t),o||O.push(t),D.set(e,t),t},A=[],j=new Set,M=[];r.own(`ring-art-restore`,()=>{for(let e of M)e()});let P=new w;P.useLighting=!1,P.diffuse.set(0,0,0),P.emissive.set(1,1,1),P.emissiveVertexColor=!0,P.vertexColorGamma=!0,P.emissiveIntensity=Jn.arrowIntensity,P.update(),d.push(P);let F=t=>{for(let n of t.children){if(!j.has(n)&&n.render&&n.render.meshInstances.length>0&&Jn.ring.test(n.name)&&!Jn.notRing.test(n.name)){j.add(n);let t=n.render.meshInstances[0],r=Math.max(.1,t.mesh.aabb.halfExtents.x),i=new m(`${n.name}-glow`),a=new u(y,t.material,i);i.addComponent(`render`,{type:`asset`,meshInstances:[a],castShadows:!1}),i.setLocalPosition(0,s.y,0),i.setLocalScale(r,1,r),i.enabled=!1,n.addChild(i);let o=new m(`${n.name}-fx`),c=new u(t.mesh,k(t.material),o);if(o.addComponent(`render`,{type:`asset`,meshInstances:[c],castShadows:!1}),n.addChild(o),t.visible=!1,M.push(()=>{t.visible=!0}),d.push(i,o),A.push({ring:t,glow:a,glowE:i,shown:null,fx:c,fxE:o}),Jn.padded.test(n.name)){let e=n.getPosition();b.push(e.x,e.z,r)}e.rings++}if(!j.has(n)&&n.render&&Jn.arrows.includes(n.name)){j.add(n);for(let e of n.render.meshInstances){let t=e.material;e.material=P,M.push(()=>{e.material=t})}}F(n)}},I=0,L=0;return{enemyDied:()=>{},tickEnded:()=>{},render:e=>{I<30&&(F(a.root),I++,I===30&&x()),L+=e;let t=L*E.spin%360,n=1+E.breathe*Math.sin(L*E.breatheHz*Math.PI*2);for(let e=0;e<O.length;e++)O[e].emissiveIntensity=E.intensity*n,O[e].update();for(let e=0;e<A.length;e++){let n=A[e],r=n.ring.material;if(n.fx.mesh!==n.ring.mesh&&(n.fx.mesh=n.ring.mesh),n.fxE.setLocalEulerAngles(0,t,0),r===n.shown)continue;n.shown=r;let i=T(r);i!==null&&(n.glow.material=i),n.glowE.enabled=i!==null,n.fx.material=k(r)}},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{ringArt:{...e}}})}}}}var Zn=Object.freeze({capacity:256,view:26,dust:{color:[.78,.73,.64],opacity:.32,size:.55,grow:1.6,life:.55,every:.22,minSpeed:.6,y:.18},spark:{color:[1,.78,.35],intensity:3.2,size:.16,life:.22,speed:4.5,count:5,y:1},flash:{color:[1,.62,.22],intensity:4,size:.7,life:.07,ahead:.75,y:1.15},coin:{color:[1,.86,.3],intensity:3,size:.22,life:.6,count:7,radius:.7,rise:1.6,y:1},casing:{color:[.86,.66,.28],size:.09,life:.5,speed:2.2},smoke:{color:[.62,.62,.64],opacity:.38,size:.55,grow:2.4,life:.9,rise:.8},tankDust:{size:1.4,every:.12,behind:2.1},heal:{color:[.3,1,.5],intensity:3,size:.28,life:.8,rise:1.8},explosion:{flash:2.2,sparks:10,smoke:4}}),Qn=0,$n=1,er=2,tr=3,nr=4,rr=5,ir=6,ar=7,or=class{camera;holder;owned=[];vbs=[];datas=[];mis=[];counts=new Int32Array(ar);px;py;pz;vx;vy;vz;age;life;sz;kind;next=0;seed=12345;warm=0;live=0;emitted=0;handle=e=>this.request(e);constructor(e,t,n){this.camera=n;let r=e.graphicsDevice,i=Zn,a=i.capacity,o=document.createElement(`canvas`);o.width=64,o.height=64;let l=o.getContext(`2d`);if(l===null)throw Error(`2D canvas unavailable`);let d=l.createRadialGradient(32,32,0,32,32,32);d.addColorStop(0,`rgba(255,255,255,1)`),d.addColorStop(.35,`rgba(255,255,255,0.75)`),d.addColorStop(1,`rgba(255,255,255,0)`),l.fillStyle=d,l.fillRect(0,0,64,64);let g=new h(r,{name:`particle-dot`,format:7,mipmaps:!0,minFilter:1,magFilter:1});g.setSource(o),this.owned.push(g);let _=c.fromGeometry(r,new N({halfExtents:new f(.5,.5),widthSegments:1,lengthSegments:1}));this.owned.push(_);let v=(e,t,n,r=1)=>{let i=new w;return i.useLighting=!1,i.diffuse.set(0,0,0),i.emissive.set(e[0],e[1],e[2]),i.emissiveIntensity=n,i.opacityMap=g,i.opacityMapChannel=`a`,i.opacity=r,i.emissiveMap=t?g:null,i.blendType=t?1:2,i.cull=0,i.depthWrite=!1,i.useFog=!1,i.update(),this.owned.push(i),i},y=[v(i.dust.color,!1,1,i.dust.opacity),v(i.spark.color,!0,i.spark.intensity),v(i.flash.color,!0,i.flash.intensity),v(i.coin.color,!0,i.coin.intensity),v(i.casing.color,!1,1,1),v(i.smoke.color,!1,1,i.smoke.opacity),v(i.heal.color,!0,i.heal.intensity)],b=p.getDefaultInstancingFormat(r);this.holder=new m(`fx-particles`),t.addChild(this.holder),this.owned.push(this.holder);for(let e=0;e<ar;e++){let t=new s(r,b,a,{usage:1});this.owned.push(t),this.vbs.push(t),this.datas.push(new Float32Array(t.lock()));let n=new u(_,y[e],this.holder);n.setInstancing(t,!1),n.instancingCount=0,n.cull=!1,this.mis.push(n)}this.holder.addComponent(`render`,{type:`asset`,meshInstances:this.mis,castShadows:!1}),this.px=new Float32Array(a),this.py=new Float32Array(a),this.pz=new Float32Array(a),this.vx=new Float32Array(a),this.vy=new Float32Array(a),this.vz=new Float32Array(a),this.age=new Float32Array(a),this.life=new Float32Array(a),this.sz=new Float32Array(a),this.kind=new Uint8Array(a)}destroy(){for(let e=this.owned.length-1;e>=0;e--)this.owned[e].destroy()}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}emit(e,t,n,r,i,a,o,s,c){let l=this.next;this.next=(this.next+1)%this.life.length,this.px[l]=t,this.py[l]=n,this.pz[l]=r,this.vx[l]=i,this.vy[l]=a,this.vz[l]=o,this.sz[l]=s,this.life[l]=c,this.age[l]=0,this.kind[l]=e,this.emitted++}sparks(e,t,n,r,i=Zn.spark.speed){let a=Zn.spark;for(let o=0;o<r;o++){let r=this.rnd()*Math.PI*2,o=i*(.5+this.rnd());this.emit($n,e,t,n,Math.cos(r)*o,1.5+this.rnd()*2.5,Math.sin(r)*o,a.size,a.life*(.7+this.rnd()*.6))}}dust(e,t,n,r,i,a=Zn.dust.life){this.emit(Qn,e,Zn.dust.y,t,n,.4,r,i,a)}coinBurst(e,t){let n=Zn.coin;for(let r=0;r<n.count;r++){let i=r/n.count*Math.PI*2+this.rnd();this.emit(tr,e+Math.cos(i)*n.radius,n.y,t+Math.sin(i)*n.radius,Math.cos(i)*.4,n.rise*(.6+this.rnd()*.8),Math.sin(i)*.4,n.size,n.life)}}request(e){let t=Zn,n=Bt()===`low`;if(e.kind===`muzzle`){this.emit(er,e.x,e.y,e.z,0,0,0,t.flash.size*e.size,t.flash.life);for(let n=0;n<3;n++)this.emit($n,e.x,e.y,e.z,e.dx*t.spark.speed*(.6+this.rnd())+(this.rnd()-.5),1+this.rnd(),e.dz*t.spark.speed*(.6+this.rnd())+(this.rnd()-.5),t.spark.size,t.spark.life*.7)}else if(e.kind===`smoke`)n||this.emit(rr,e.x+e.dx*.2,e.y,e.z+e.dz*.2,e.dx*.6,t.smoke.rise,e.dz*.6,t.smoke.size*e.size,t.smoke.life);else if(e.kind===`casing`)n||this.emit(nr,e.x,e.y,e.z,e.dx*t.casing.speed+(this.rnd()-.5)*.6,2+this.rnd(),e.dz*t.casing.speed+(this.rnd()-.5)*.6,t.casing.size,t.casing.life);else if(e.kind===`heal`)this.emit(ir,e.x,e.y,e.z,e.dx,t.heal.rise,e.dz,t.heal.size,t.heal.life);else if(e.kind===`sparks`)this.sparks(e.x,e.y,e.z,Math.round(e.size));else if(e.kind===`explosion`){if(this.emit(er,e.x,e.y+.4,e.z,0,.5,0,t.flash.size*t.explosion.flash*e.size,.16),this.sparks(e.x,e.y+.3,e.z,t.explosion.sparks,t.spark.speed*1.4),!n)for(let n=0;n<t.explosion.smoke;n++)this.emit(rr,e.x+(this.rnd()-.5)*e.size,e.y+.3,e.z+(this.rnd()-.5)*e.size,this.rnd()-.5,t.smoke.rise*(.8+this.rnd()),this.rnd()-.5,t.smoke.size*1.6*e.size,t.smoke.life*1.4);this.dust(e.x,e.z,0,0,t.dust.size*2.5*e.size)}else this.dust(e.x,e.z,e.dx,e.dz,t.dust.size*e.size)}update(e){Jt(this.handle);let t=Zn,n=this.camera?.getWorldTransform().data,r=n?n[0]:1,i=n?n[1]:0,a=n?n[2]:0,o=n?n[4]:0,s=n?n[5]:1,c=n?n[6]:0,l=n?n[8]:0,u=n?n[9]:0,d=n?n[10]:1;this.counts.fill(0);let f=0;for(let n=0;n<this.life.length;n++){if(this.life[n]<=0)continue;if(this.age[n]+=e,this.age[n]>=this.life[n]){this.life[n]=0;continue}let p=this.age[n]/this.life[n],m=this.kind[n];this.px[n]+=this.vx[n]*e,this.py[n]+=this.vy[n]*e,this.pz[n]+=this.vz[n]*e,(m===$n||m===nr)&&(this.vy[n]-=9*e),m===nr&&this.py[n]<.05&&(this.py[n]=.05,this.vy[n]=0,this.vx[n]*=.8,this.vz[n]*=.8);let h=this.sz[n]*(m===Qn?1+(t.dust.grow-1)*p:m===rr?1+(t.smoke.grow-1)*p:m===er||m===nr?1:1-p*.8)*(m===Qn||m===rr?1-p*p:1),g=this.counts[m]*16,_=this.datas[m];_[g]=r*h,_[g+1]=i*h,_[g+2]=a*h,_[g+3]=0,_[g+4]=l,_[g+5]=u,_[g+6]=d,_[g+7]=0,_[g+8]=-o*h,_[g+9]=-s*h,_[g+10]=-c*h,_[g+11]=0,_[g+12]=this.px[n],_[g+13]=this.py[n],_[g+14]=this.pz[n],_[g+15]=1,this.counts[m]++,f++}if(this.warm<3){this.warm++;for(let e=0;e<ar;e++)this.counts[e]===0&&(this.datas[e].fill(0,0,16),this.datas[e][15]=1,this.counts[e]=1)}for(let e=0;e<ar;e++)this.counts[e]>0&&this.vbs[e].unlock(),this.mis[e].instancingCount=this.counts[e];this.live=f}};function sr(e){return{install(t){let{context:n,tx:r,economy:i}=t,{app:a,sim:o,scene:s}=n,c=Zn,l=new or(a,s.root,a.root.findByName(`portrait-camera`));r.own(`particles`,()=>l.destroy());let u=o.pool.slots.length+1,d=new Float32Array(u),f=new Float32Array(u),p=new Float32Array(u),m=new Uint8Array(u),h=i.wallet.balance,g=(e,t,n,r)=>{if(m[e]===0){m[e]=1,f[e]=t,p[e]=n;return}let i=Math.hypot(t-f[e],n-p[e]),a=f[e],s=p[e];if(f[e]=t,p[e]=n,r<=0||i/r<c.dust.minSpeed){d[e]=0;return}if(d[e]-=r,d[e]>0)return;let h=e<u-1&&o.archetype[o.pool.slots[e].record]===`tank`;if(d[e]=h?c.tankDust.every:c.dust.every,h){let e=(t-a)/i,r=(n-s)/i;for(let i of[-.9,.9])l.emit(Qn,t-e*c.tankDust.behind-r*i,c.dust.y,n-r*c.tankDust.behind+e*i,-e*.6,.45,-r*.6,c.tankDust.size,c.dust.life*1.4)}else l.emit(Qn,t+(l.rnd()-.5)*.3,c.dust.y,n+(l.rnd()-.5)*.3,(l.rnd()-.5)*.4,.35,(l.rnd()-.5)*.4,c.dust.size,c.dust.life)};return{enemyDied:()=>{},tickEnded:()=>{},render:t=>{let n=o.player,r=o.pool.slots;n.alive?g(u-1,n.x,n.z,t):m[u-1]=0;for(let e=0;e<r.length;e++){let i=r[e];!i.active||Math.abs(i.x-n.x)>c.view||Math.abs(i.z-n.z)>c.view?m[e]=0:g(e,i.x,i.z,t)}let a=i.wallet.balance;a>h&&n.alive&&l.coinBurst(n.x,n.z),h=a,l.update(t),e.live=l.live,e.emitted=l.emitted},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{particles:{...e}}})}}}}var cr=Object.freeze({tracer:{length:.5,width:[.05,.08,.13],flight:.08,spread:2,friendly:[1,.95,.55],hostile:[1,.38,.12],fire:[1,.45,.05],intensity:5},flash:{size:[.55,.8,1.25],life:.065,light:{range:4,intensity:3,color:[1,.7,.3]}},hit:{sparks:[5,6,8],blast:.8},hole:{size:.22,life:2.5},number:{rise:1.1,life:.75,big:30,height:2.3},shake:{blast:.35,reach:12,playerHit:.08},pools:{tracers:48,flashes:16,lights:3,holes:24,numbers:16}}),lr=class{camera;hitTest;owned=[];tracerVb=[];tracerData=[];tracerMi=[];flashVb;flashData;flashMi;holeVb;holeData;holeMi;t={sx:new Float32Array(48),sy:new Float32Array(48),sz:new Float32Array(48),ex:new Float32Array(48),ey:new Float32Array(48),ez:new Float32Array(48),age:new Float32Array(48),on:new Uint8Array(48),fr:new Uint8Array(48),w:new Uint8Array(48)};f={x:new Float32Array(16),y:new Float32Array(16),z:new Float32Array(16),age:new Float32Array(16),size:new Float32Array(16),on:new Uint8Array(16),spin:new Float32Array(16)};h={x:new Float32Array(24),z:new Float32Array(24),age:new Float32Array(24),on:new Uint8Array(24)};lights=[];numbers=[];nt=0;nf=0;nh=0;nl=0;nn=0;seed=777;tmp=new l;sp=new l;shots=0;hits=0;misses=0;numbersShown=0;handleShot=e=>{e.flashOnly?this.flash(e.fx,e.fy,e.fz,e.tx,e.tz,e.weight):this.shot(e.fx,e.fy,e.fz,e.tx,e.ty,e.tz,e.friendly,e.weight,e.flash,e.fire)};constructor(e,t,n,r){this.camera=n,this.hitTest=r;let i=e.graphicsDevice,a=cr,o=a.pools,l=p.getDefaultInstancingFormat(i),d=new m(`combat-fx`);t.addChild(d),this.owned.push(d);let h=c.fromGeometry(i,new M);this.owned.push(h);let g=c.fromGeometry(i,new N({halfExtents:new f(.5,.5),widthSegments:1,lengthSegments:1}));this.owned.push(g);let _=(e,t,n,r=null)=>{let i=new w;return i.useLighting=!1,i.diffuse.set(0,0,0),i.emissive.set(e[0],e[1],e[2]),i.emissiveIntensity=t,r&&(i.emissiveMap=n?r:null,i.opacityMap=r,i.opacityMapChannel=`a`),i.blendType=n?1:2,i.depthWrite=!1,i.cull=0,i.useFog=!1,i.update(),this.owned.push(i),i},y=(e,t,n)=>{let r=new s(i,l,n,{usage:1});this.owned.push(r);let a=new u(e,t,d);return a.setInstancing(r,!1),a.instancingCount=0,a.cull=!1,{vb:r,data:new Float32Array(r.lock()),mi:a}};for(let e of[a.tracer.friendly,a.tracer.hostile,a.tracer.fire]){let t=y(h,_(e,a.tracer.intensity,!0),o.tracers);this.tracerVb.push(t.vb),this.tracerData.push(t.data),this.tracerMi.push(t.mi)}let b=y(g,_([1,.75,.35],4.5,!0,this.texture(i,`muzzle-star`,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,230,1)`),n.addColorStop(.25,`rgba(255,220,120,0.9)`),n.addColorStop(1,`rgba(255,140,40,0)`),e.fillStyle=n,e.beginPath();for(let n=0;n<12;n++){let r=n/12*Math.PI*2,i=(n%2?.16:.5)*t;e.lineTo(t/2+Math.cos(r)*i,t/2+Math.sin(r)*i)}e.closePath(),e.fill()})),o.flashes);this.flashVb=b.vb,this.flashData=b.data,this.flashMi=b.mi;let x=this.texture(i,`bullet-hole`,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(15,15,15,0.95)`),n.addColorStop(.45,`rgba(30,28,25,0.7)`),n.addColorStop(1,`rgba(40,36,30,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),S=new w;S.useLighting=!1,S.diffuse.set(0,0,0),S.emissive.set(.1,.1,.1),S.opacityMap=x,S.opacityMapChannel=`a`,S.blendType=2,S.depthWrite=!1,S.update(),this.owned.push(S);let C=y(g,S,o.holes);this.holeVb=C.vb,this.holeData=C.data,this.holeMi=C.mi,d.addComponent(`render`,{type:`asset`,meshInstances:[...this.tracerMi,this.flashMi,this.holeMi],castShadows:!1});let T=a.flash.light;for(let e=0;e<o.lights;e++){let t=new m(`muzzle-light-${e}`);t.addComponent(`light`,{type:`omni`,color:new v(T.color[0],T.color[1],T.color[2]),intensity:T.intensity,range:T.range,castShadows:!1}),t.enabled=!1,d.addChild(t),this.lights.push({e:t,left:0})}for(let e=0;e<o.numbers;e++){let e=document.createElement(`div`);e.className=`damage-number`,e.hidden=!0,document.body.append(e),this.owned.push({destroy:()=>e.remove()}),this.numbers.push({el:e,x:0,y:0,z:0,age:0,on:!1,text:``})}}texture(e,t,n){let r=document.createElement(`canvas`);r.width=64,r.height=64;let i=r.getContext(`2d`);if(i===null)throw Error(`2D canvas unavailable`);n(i,64);let a=new h(e,{name:t,format:7,mipmaps:!0,minFilter:1,magFilter:1});return a.setSource(r),this.owned.push(a),a}destroy(){for(let e=this.owned.length-1;e>=0;e--)this.owned[e].destroy()}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}flash(e,t,n,r,i,a){let o=cr,s=this.nf;if(this.nf=(this.nf+1)%this.f.on.length,this.f.x[s]=e,this.f.y[s]=t,this.f.z[s]=n,this.f.age[s]=0,this.f.size[s]=o.flash.size[a],this.f.on[s]=1,this.f.spin[s]=this.rnd()*Math.PI,Bt()===`high`){let r=this.lights[this.nl];this.nl=(this.nl+1)%this.lights.length,r.left=o.flash.life,r.e.enabled=!0,r.e.setPosition(e,t,n)}a===0?Q(`casing`,e-r*.6,t-.1,n-i*.6,-i,r,1):Q(`smoke`,e,t,n,r,i,.8+a*.4)}shot(e,t,n,r,i,a,o,s,c=!0,l=!1){let u=cr.tracer,d=r-e,f=a-n,p=Math.hypot(d,f)||1;c&&this.flash(e,t,n,d/p,f/p,s);let m=(this.rnd()*2-1)*u.spread*Math.PI/180,h=Math.cos(m),g=Math.sin(m),_=this.nt;this.nt=(this.nt+1)%this.t.on.length,this.t.sx[_]=e,this.t.sy[_]=t,this.t.sz[_]=n,this.t.ex[_]=e+d*h-f*g,this.t.ey[_]=i,this.t.ez[_]=n+d*g+f*h,this.t.age[_]=0,this.t.on[_]=1,this.t.fr[_]=o?l?2:1:0,this.t.w[_]=s,this.shots++}land(e,t,n,r,i){let a=cr;if(this.hitTest(e,n,r)){this.hits++,Q(`sparks`,e,Math.max(.6,t),n,0,0,a.hit.sparks[i]),i===2&&this.blast(e,n,a.hit.blast,!1);return}this.misses++,Q(`dust`,e,0,n,0,0,.7+i*.3);let o=this.nh;this.nh=(this.nh+1)%this.h.on.length,this.h.x[o]=e,this.h.z[o]=n,this.h.age[o]=0,this.h.on[o]=1}blast(e,t,n,r,i=e,a=t){if(Q(`explosion`,e,0,t,0,0,n),r){let r=cr.shake,o=Math.hypot(e-i,t-a);o<r.reach&&on(r.blast*n*(1-o/r.reach))}}number(e,t,n){let r=cr.number,i=this.numbers[this.nn];this.nn=(this.nn+1)%this.numbers.length;let a=String(Math.round(n));i.x=e+(this.rnd()-.5)*.4,i.y=r.height,i.z=t,i.age=0,i.on=!0,i.text!==a&&(i.el.textContent=a,i.text=a),i.el.classList.toggle(`big`,n>=r.big),i.el.hidden=!1,this.numbersShown++}update(e){en(this.handleShot);let t=cr,n=this.camera?.getWorldTransform().data,r=n?n[0]:1,i=n?n[1]:0,a=n?n[2]:0,o=n?n[4]:0,s=n?n[5]:1,c=n?n[6]:0,l=n?n[8]:0,u=n?n[9]:0,d=n?n[10]:1,f=[0,0,0];for(let n=0;n<this.t.on.length;n++){if(this.t.on[n]===0)continue;this.t.age[n]+=e;let r=Math.min(1,this.t.age[n]/t.tracer.flight),i=this.t.ex[n]-this.t.sx[n],a=this.t.ey[n]-this.t.sy[n],o=this.t.ez[n]-this.t.sz[n],s=Math.hypot(i,a,o)||1;if(r>=1){this.t.on[n]=0,this.land(this.t.ex[n],this.t.ey[n],this.t.ez[n],this.t.fr[n]!==0,this.t.w[n]);continue}let c=this.t.fr[n]===1?0:this.t.fr[n]===2?2:1,l=this.tracerData[c],u=f[c]*16,d=t.tracer.width[this.t.w[n]],p=Math.min(t.tracer.length*(1+this.t.w[n]*.3),s),m=i/s,h=a/s,g=o/s,_=-g,v=m,y=Math.hypot(_,v)||1,b=this.t.sx[n]+i*r,x=this.t.sy[n]+a*r,S=this.t.sz[n]+o*r;l[u]=_/y*d,l[u+1]=0,l[u+2]=v/y*d,l[u+3]=0,l[u+4]=0,l[u+5]=d,l[u+6]=0,l[u+7]=0,l[u+8]=m*p,l[u+9]=h*p,l[u+10]=g*p,l[u+11]=0,l[u+12]=b,l[u+13]=x,l[u+14]=S,l[u+15]=1,f[c]++}for(let e=0;e<3;e++)f[e]>0&&this.tracerVb[e].unlock(),this.tracerMi[e].instancingCount=f[e];let p=0;for(let n=0;n<this.f.on.length;n++){if(this.f.on[n]===0)continue;if(this.f.age[n]+=e,this.f.age[n]>=t.flash.life){this.f.on[n]=0;continue}let f=this.f.size[n]*(1-this.f.age[n]/t.flash.life*.4),m=Math.cos(this.f.spin[n])*f,h=Math.sin(this.f.spin[n])*f,g=p*16,_=this.flashData;_[g]=r*m+o*h,_[g+1]=i*m+s*h,_[g+2]=a*m+c*h,_[g+3]=0,_[g+4]=l,_[g+5]=u,_[g+6]=d,_[g+7]=0,_[g+8]=r*h-o*m,_[g+9]=i*h-s*m,_[g+10]=a*h-c*m,_[g+11]=0,_[g+12]=this.f.x[n],_[g+13]=this.f.y[n],_[g+14]=this.f.z[n],_[g+15]=1,p++}p>0&&this.flashVb.unlock(),this.flashMi.instancingCount=p;for(let t of this.lights)t.left>0&&(t.left-=e,(t.left<=0||Bt()===`low`)&&(t.left=0,t.e.enabled=!1));let m=0;for(let n=0;n<this.h.on.length;n++){if(this.h.on[n]===0)continue;if(this.h.age[n]+=e,this.h.age[n]>=t.hole.life){this.h.on[n]=0;continue}let r=t.hole.size*Math.min(1,(t.hole.life-this.h.age[n])*2),i=m*16,a=this.holeData;a[i]=r,a[i+1]=0,a[i+2]=0,a[i+3]=0,a[i+4]=0,a[i+5]=1,a[i+6]=0,a[i+7]=0,a[i+8]=0,a[i+9]=0,a[i+10]=r,a[i+11]=0,a[i+12]=this.h.x[n],a[i+13]=.02,a[i+14]=this.h.z[n],a[i+15]=1,m++}m>0&&this.holeVb.unlock(),this.holeMi.instancingCount=m;let h=this.camera?.camera??null;for(let n of this.numbers){if(!n.on)continue;if(n.age+=e,n.age>=t.number.life||h===null){n.on=!1,n.el.hidden=!0;continue}let r=n.age/t.number.life,i=r<.15?r/.15:1;this.tmp.set(n.x,n.y+t.number.rise*Math.sqrt(r),n.z),h.worldToScreen(this.tmp,this.sp),n.el.style.transform=`translate(${this.sp.x.toFixed(1)}px, ${this.sp.y.toFixed(1)}px) translate(-50%, -50%) scale(${(.6+.4*i).toFixed(2)})`,n.el.style.opacity=(r<.7?1:1-(r-.7)/.3).toFixed(2)}}},ur=/^(instanced-combat-effects|mg-turret-fx-\d+)$/,dr=/^(mortar-.+-blast|artillery-blast-\d+|grenade-blast|rocket-blast|rt-.+-blast|at-.+-blast)$/,fr=[`armoredVehicle`,`apc`,`heavyApc`,`tank`];function pr(e){return{install(t){let{context:n,tx:r}=t,{app:i,sim:a,scene:o}=n,s=a.pool.slots,c=(e,t,n,r,i)=>(e-n)**2+(t-r)**2<=i*i,l=new lr(i,o.root,i.root.findByName(`portrait-camera`),(e,t,n)=>{if(!n)return a.player.alive&&c(e,t,a.player.x,a.player.z,1.1);for(let n=0;n<s.length;n++){let r=s[n];if(r.active&&c(e,t,r.x,r.z,fr.includes(a.archetype[r.record])?2:1.1))return!0}return!1}),u=[],d=[],f=new Set;r.own(`combat-fx`,()=>{for(let e of u)e.visible=!0;l.destroy()});let p=e=>{for(let t of e.children){if(!f.has(t)){if(ur.test(t.name)&&t.render){f.add(t);for(let e of t.render.meshInstances)e.visible=!1,u.push(e)}else dr.test(t.name)&&(f.add(t),d.push({e:t,on:t.enabled}))}p(t)}},m=a.tracers.slots,h=new Float64Array(m.length),g=new Float32Array(5),_=new Float32Array(s.length),v=new Float64Array(s.length),y=a.player.hp,b=0,x=(e,t,n,r)=>{sn.kickX!==null&&sn.kickZ!==null&&e>=0&&(sn.kickX[e]+=t*r,sn.kickZ[e]+=n*r)};return{enemyDied:()=>{},tickEnded:()=>{},render:t=>{b<30&&(p(o.root),b++);for(let e=0;e<m.length;e++){let t=m[e];if(t.until===h[e]||(h[e]=t.until,t.until<=a.tick))continue;let n=t.tx-t.x,r=t.tz-t.z,i=Math.hypot(n,r)||1,o=n/i,u=r/i,d=a.player;if(!t.hostile&&c(t.x,t.z,d.x,d.z,1)){l.shot(d.x+o*.9,1.15,d.z+u*.9,t.tx,1,t.tz,!0,tn.weight,!0,tn.fire),x(sn.player,-o,-u,.07);continue}if(!t.hostile){let e=-1,n=5.76;for(let r=0;r<cn.length;r++){let i=cn[r].root.getPosition(),a=(i.x-t.x)**2+(i.z-t.z)**2;a<n&&(n=a,e=r)}if(e>=0){let n=cn[e].muzzleWorld(g);l.shot(n[0],n[1],n[2],t.tx,1,t.tz,!0,cn[e].weight,!1)}else l.shot(t.x,2.4,t.z,t.tx,1,t.tz,!0,0);continue}let f=-1,p=1.6*1.6;for(let e=0;e<s.length;e++){let n=s[e];if(!n.active)continue;let r=(n.x-t.x)**2+(n.z-t.z)**2;r<p&&(p=r,f=e)}let _=f>=0&&fr.includes(a.archetype[s[f].record]);l.shot(t.x+o*(_?2.2:.8),_?1.7:1.15,t.z+u*(_?2.2:.8),t.tx,1,t.tz,!1,_?2:0),x(f,-o,-u,_?.12:.06)}for(let e=0;e<s.length;e++){let t=s[e];if(!t.active)_[e]=0;else if(v[e]!==t.generation)v[e]=t.generation,_[e]=t.hp;else{if(t.hp<_[e]){let n=_[e]-t.hp,r=t.x-a.player.x,i=t.z-a.player.z,o=Math.hypot(r,i)||1;l.number(t.x,t.z,n),sn.flash!==null&&(sn.flash[e]=.1),x(e,r/o,i/o,fr.includes(a.archetype[t.record])?.04:.14)}_[e]=t.hp}}a.player.alive&&a.player.hp<y&&(on(cr.shake.playerHit),sn.flash!==null&&sn.player>=0&&(sn.flash[sn.player]=.1)),y=a.player.hp;for(let e=0;e<d.length;e++){let t=d[e],n=t.e.enabled&&t.e.parent?.enabled!==!1;if(n&&!t.on){let e=t.e.getPosition();l.blast(e.x,e.z,1,!0,a.player.x,a.player.z)}t.on=n}l.update(t),e.shots=l.shots,e.hits=l.hits,e.misses=l.misses,e.numbers=l.numbersShown},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{combatFx:{...e}}})}}}}var mr=Object.freeze({y:.06,guideY:.04,depthBias:-2,zone:{fill:.15,rim:.035,stripeBand:.16,stripes:7,stripeSpin:.12,blink:.3,blinkHz:12,burst:.45,burstGrow:.8},guide:{chevrons:4,spacing:1.05,flow:1.3,reach:4.2,fadeNear:4,fadeFar:9,width:.7,markerSize:1.6,markerSpin:40,bob:.18,bobHz:1.2},pools:{zones:12,bursts:6}}),hr=`
attribute vec3 aPosition;
attribute vec2 aUv0;
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
varying vec2 vUv;
void main(void) { vUv = aUv0; gl_Position = matrix_viewProjection * matrix_model * vec4(aPosition, 1.0); }`,gr=`
uniform float uKind, uProgress, uTime, uInside, uBlink, uSector, uScale;
varying vec2 vUv;
void main(void) {
  vec2 p = vUv * 2.0 - 1.0;
  float edge, along, ang = atan(p.x, p.y);
  if (uKind < 0.5) { edge = length(p); along = edge; }
  else if (uKind < 1.5) { edge = max(abs(p.x), abs(p.y)); along = p.y * 0.5 + 0.5; }
  else { float r = length(p); float a = abs(ang) / max(uSector, 0.001); edge = max(r, a); along = r; }
  float aa = fwidth(edge) * 1.5;
  float inside = 1.0 - smoothstep(1.0 - aa, 1.0, edge);
  float rimW = ${mr.zone.rim.toFixed(3)} / max(uScale, 0.2) * 3.0;
  float rim = smoothstep(1.0 - rimW - aa, 1.0 - rimW, edge) * inside;
  float aaA = fwidth(along) * 1.5;
  float fill = 1.0 - smoothstep(uProgress - aaA, uProgress, along);
  float band = smoothstep(1.0 - ${mr.zone.stripeBand.toFixed(2)} - aa, 1.0 - ${mr.zone.stripeBand.toFixed(2)}, edge) * (1.0 - rim) * inside;
  float sCoord = (uKind < 0.5 || uKind > 1.5) ? ang * ${mr.zone.stripes.toFixed(1)} / 3.14159 + edge * 3.0 - uTime * ${mr.zone.stripeSpin.toFixed(2)} * 6.0 : (p.x + p.y) * uScale * 1.2 - uTime * 0.8;
  float sf = fract(sCoord), sw = fwidth(sCoord) * 1.2;
  float stripe = smoothstep(0.5 - sw, 0.5 + sw, sf) * (1.0 - smoothstep(1.0 - sw, 1.0, sf)) * band;
  float alpha = inside * (${mr.zone.fill.toFixed(2)} + fill * 0.32 + stripe * 0.35) + rim * (0.85 + uInside * 0.15);
  if (uBlink > 0.5) alpha *= 0.35 + 0.65 * step(0.5, fract(uTime * ${mr.zone.blinkHz.toFixed(1)}));
  vec3 red = vec3(1.0, 0.05, 0.03);
  vec3 col = mix(red * (0.9 + fill * 0.6), vec3(1.0, 0.22, 0.15), rim) * (1.0 + rim * (0.6 + uInside * 1.8));
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}`,_r=`
uniform float uT;
varying vec2 vUv;
void main(void) {
  vec2 p = vUv * 2.0 - 1.0; float r = length(p) * 1.8, aa = fwidth(r) * 1.5;
  float ringR = 1.0 + uT * ${mr.zone.burstGrow.toFixed(2)}, w = 0.06 + uT * 0.05;
  float ring = smoothstep(ringR - w - aa, ringR - w, r) * (1.0 - smoothstep(ringR - aa, ringR, r));
  float flash = (1.0 - smoothstep(1.0 - aa, 1.0, r)) * (1.0 - smoothstep(0.0, 0.3, uT));
  float a = ring * (1.0 - uT) + flash * 0.8;
  gl_FragColor = vec4(vec3(1.0, 0.95, 0.85) * (1.0 + flash * 2.0), clamp(a, 0.0, 1.0));
}`,vr=`
uniform float uLength, uTime, uFade;
varying vec2 vUv;
void main(void) {
  float across = vUv.x * 2.0 - 1.0, along = vUv.y * uLength;
  float c = along / ${mr.guide.spacing.toFixed(2)} - uTime * ${mr.guide.flow.toFixed(2)} + abs(across) * 0.55;
  float f = fract(c), aa = fwidth(c) * 1.5;
  float chev = smoothstep(0.0, aa, f) * (1.0 - smoothstep(0.32 - aa, 0.32, f)) * (1.0 - smoothstep(0.85, 1.0, abs(across)));
  float front = smoothstep(0.0, 0.25, vUv.y), rear = 0.35 + 0.65 * vUv.y, tail = 1.0 - smoothstep(0.85, 1.0, vUv.y);
  float a = chev * front * rear * tail * uFade;
  gl_FragColor = vec4(vec3(0.2, 1.0, 0.95) * 2.4 * a, a); // additive: colour carries the mask
}`,yr=`
uniform float uAngle;
varying vec2 vUv;
void main(void) {
  vec2 p = vUv * 2.0 - 1.0; float r = length(p), aa = fwidth(r) * 1.5;
  float ring = smoothstep(0.72 - aa, 0.72, r) * (1.0 - smoothstep(0.82, 0.82 + aa, r));
  float ang = atan(p.y, p.x) + uAngle, t = abs(fract(ang / 1.5708 + 0.5) - 0.5);
  float tick = (1.0 - smoothstep(0.06, 0.06 + fwidth(t) * 2.0, t)) * smoothstep(0.86 - aa, 0.86, r) * (1.0 - smoothstep(1.0 - aa, 1.0, r));
  float dot = 1.0 - smoothstep(0.14 - aa, 0.14, r);
  float a = clamp(ring * 0.9 + tick + dot * 0.7, 0.0, 1.0) * 0.9;
  gl_FragColor = vec4(vec3(0.2, 1.0, 0.95) * 2.2 * a, a); // additive: colour carries the mask
}`;function br(t,r,i){let a=new O({uniqueName:t,vertexGLSL:hr,fragmentGLSL:r,attributes:{aPosition:e,aUv0:n}});return a.blendType=i?1:2,a.depthWrite=!1,a.cull=0,a.depthBias=mr.depthBias,a.slopeDepthBias=mr.depthBias,a.update(),a}var xr=class{camera;owned=[];zones=[];bursts=[];chevron;marker;pin;edge;edgeText;edgeShown=``;danger;dangerOn=!1;time=0;tmp=new l;sp=new l;constructor(e,t,n){this.camera=n;let r=e.graphicsDevice,i=mr.pools,a=c.fromGeometry(r,new N({halfExtents:new f(1,1),widthSegments:1,lengthSegments:1}));this.owned.push(a);let o=br(`ff-danger-zone`,gr,!1),s=br(`ff-danger-burst`,_r,!1),l=br(`ff-guide-chevrons`,vr,!0),d=br(`ff-guide-marker`,yr,!0);this.owned.push(o,s,l,d);let p=(e,n,r)=>{let i=new m(e),o=new u(a,n,i);return o.calculateSortDistance=()=>r,i.addComponent(`render`,{type:`asset`,meshInstances:[o],castShadows:!1}),i.enabled=!1,t.addChild(i),this.owned.push(i),{e:i,mi:o}};for(let e=0;e<i.zones;e++){let t=p(`danger-zone-${e}`,o,0);this.zones.push({...t,on:!1})}for(let e=0;e<i.bursts;e++){let t=p(`danger-burst-${e}`,s,0);this.bursts.push({...t,t:1})}this.chevron=p(`guide-chevrons`,l,1e6),this.marker=p(`guide-marker`,d,1e6);let h=new w;h.useLighting=!1,h.diffuse.set(0,0,0),h.emissive.set(.2,1,.95),h.emissiveIntensity=2.2,h.update(),this.owned.push(h);let g=c.fromGeometry(r,new j({baseRadius:.22,peakRadius:0,height:.45,heightSegments:1,capSegments:12}));this.owned.push(g),this.pin=new m(`guide-pin`),this.pin.addComponent(`render`,{type:`asset`,meshInstances:[new u(g,h)],castShadows:!1}),this.pin.setLocalEulerAngles(180,0,0),this.pin.enabled=!1,t.addChild(this.pin),this.owned.push(this.pin),this.edge=document.createElement(`div`),this.edge.id=`guide-edge`,this.edge.hidden=!0;let _=document.createElement(`span`);_.className=`guide-edge-arrow`,_.textContent=`➤`;let v=document.createElement(`span`);v.className=`guide-edge-text`,this.edgeText=document.createTextNode(``),v.append(this.edgeText),this.edge.append(_,v),document.body.append(this.edge),this.owned.push({destroy:()=>this.edge.remove()}),this.danger=document.createElement(`div`),this.danger.id=`danger-edge`,document.body.append(this.danger),this.owned.push({destroy:()=>this.danger.remove()})}destroy(){for(let e=this.owned.length-1;e>=0;e--)this.owned[e].destroy()}claim(){for(let e=0;e<this.zones.length;e++)if(!this.zones[e].on)return this.zones[e].on=!0,this.zones[e].e.enabled=!0,e;return-1}release(e){e<0||(this.zones[e].on=!1,this.zones[e].e.enabled=!1)}zone(e,t,n,r,i,a,o,s,c,l,u){let d=this.zones[e],f=d.e,p=mr;if(t===1){let e=Math.cos(a),t=Math.sin(a);f.setLocalPosition(n+t*o/2,p.y,r+e*o/2),f.setLocalEulerAngles(0,a*180/Math.PI,0),f.setLocalScale(i,1,o/2)}else f.setLocalPosition(n,p.y,r),f.setLocalEulerAngles(0,a*180/Math.PI,0),f.setLocalScale(i,1,i);let m=d.mi;m.setParameter(`uKind`,t),m.setParameter(`uProgress`,Math.min(1,Math.max(0,c))),m.setParameter(`uTime`,this.time),m.setParameter(`uInside`,+!!u),m.setParameter(`uBlink`,+(l<=p.zone.blink)),m.setParameter(`uSector`,s),m.setParameter(`uScale`,t===1?o:i)}burst(e,t,n){let r=this.bursts[0];for(let e of this.bursts)if(e.t>=1){r=e;break}r.t=0,r.mi.setParameter(`uT`,0),r.e.enabled=!0,r.e.setLocalPosition(e,mr.y+.005,t),r.e.setLocalScale(n*1.8,1,n*1.8)}setDanger(e){e!==this.dangerOn&&(this.dangerOn=e,this.danger.classList.toggle(`on`,e))}guide(e,t,n,r,i){let a=mr.guide,o=r-t,s=i-n,c=Math.hypot(o,s),l=e&&c>1.2;if(this.chevron.e.enabled!==l&&(this.chevron.e.enabled=l,this.marker.e.enabled=l,this.pin.enabled=l),!l){this.edgeOff();return}let u=Math.atan2(o,s),d=Math.min(a.reach,Math.max(.5,c-1)),f=Math.min(1,Math.max(0,(c-a.fadeNear)/(a.fadeFar-a.fadeNear)));this.chevron.e.setLocalPosition(t+o/c*(.4+d/2),mr.guideY,n+s/c*(.4+d/2)),this.chevron.e.setLocalEulerAngles(0,u*180/Math.PI,0),this.chevron.e.setLocalScale(a.width/2,1,d/2),this.chevron.mi.setParameter(`uLength`,d),this.chevron.mi.setParameter(`uTime`,this.time),this.chevron.mi.setParameter(`uFade`,.25+.75*f),this.marker.e.setLocalPosition(r,mr.guideY,i),this.marker.e.setLocalScale(a.markerSize/2,1,a.markerSize/2),this.marker.mi.setParameter(`uAngle`,this.time*a.markerSpin*Math.PI/180),this.pin.setLocalPosition(r,1+a.bob*Math.sin(this.time*a.bobHz*Math.PI*2),i);let p=this.camera;if(p===null)return;this.tmp.set(r,0,i),p.worldToScreen(this.tmp,this.sp);let m=innerWidth,h=innerHeight;if(!(this.sp.z<0||this.sp.x<0||this.sp.x>m||this.sp.y<0||this.sp.y>h)){this.edgeOff();return}let g=m/2,_=h/2,v=this.sp.x-g,y=this.sp.y-_;this.sp.z<0&&(v=-v,y=-y);let b=Math.min((g-36)/Math.max(.001,Math.abs(v)),(_-36)/Math.max(.001,Math.abs(y))),x=g+v*b,S=_+y*b,C=Math.atan2(y,v);this.edge.hidden=!1,this.edge.style.transform=`translate(${x.toFixed(0)}px, ${S.toFixed(0)}px) translate(-50%, -50%)`,this.edge.firstChild.style.transform=`rotate(${C.toFixed(2)}rad)`;let w=`${Math.round(c)}m`;w!==this.edgeShown&&(this.edgeText.data=w,this.edgeShown=w)}edgeOff(){this.edge.hidden||(this.edge.hidden=!0)}update(e){this.time+=e;for(let t of this.bursts)t.t>=1||(t.t=Math.min(1,t.t+e/mr.zone.burst),t.mi.setParameter(`uT`,t.t),t.t>=1&&(t.e.enabled=!1))}},Sr=[{test:/^strike-circle-\d+$/,kind:0,seconds:`windup`,burst:!0},{test:/^mortar-.+-warn$/,kind:0,seconds:1.5,burst:!0},{test:/^artillery-warn-\d+$/,kind:0,seconds:1.5,burst:!0},{test:/^assault-danger$/,kind:0,seconds:15,burst:!1},{test:/^sniper-laser-\d+$/,kind:1,seconds:`windup`,burst:!1}];function Cr(e){for(let t=0;t<Sr.length;t++)if(Sr[t].test.test(e))return t;return-1}function wr(e){return{install(t){let{context:n,tx:r}=t,{app:i,sim:a,scene:o}=n,s=a.c.timing.step,c=i.root.findByName(`portrait-camera`)?.camera??null,l=new xr(i,o.root,c),u=[];r.own(`ground-fx`,()=>{for(let e of u)e.visible=!0;l.destroy(),l.setDanger(!1)});let d=Sr.map(e=>e.seconds===`windup`?1:e.seconds),f=[],p=new Set,m=!1,h=0,g=0,_=e=>{for(let t of e.children){if(!p.has(t)){let e=t.render?Cr(t.name):-1;if(e>=0){p.add(t);for(let e of t.render.meshInstances)e.visible=!1,u.push(e);f.push({e:t,src:e,on:!1,zone:-1,start:0,dur:1,x:0,z:0,r:1})}else if(t.name===`city-guide`&&t.render){p.add(t);for(let e of t.render.meshInstances)e.visible=!1,u.push(e);m=!0}}_(t)}},v=()=>{let e=1/0;for(let t of a.pool.slots)t.active&&t.windupUntil>a.tick&&(e=Math.min(e,(t.windupUntil-a.tick)*s));return e===1/0?1:e};return{enemyDied:()=>{},tickEnded:()=>{},render:t=>{g<30&&(_(o.root),g++),h+=t,l.update(t);let n=a.player,r=!1,i=0;for(let t of f){let a=t.e.enabled&&t.e.parent?.enabled!==!1;if(a&&!t.on&&(t.zone=l.claim(),t.start=h,t.dur=Sr[t.src].seconds===`windup`?v():d[t.src]),!a&&t.on&&(Sr[t.src].seconds!==`windup`&&(d[t.src]=Math.max(.3,h-t.start)),Sr[t.src].burst&&(l.burst(t.x,t.z,t.r),e.bursts++),l.release(t.zone),t.zone=-1),t.on=a,!a||t.zone<0)continue;i++;let o=t.e.getWorldTransform().data,s=t.e.render.meshInstances[0]?.mesh,c=s?s.aabb.halfExtents:null,u=(h-t.start)/t.dur,f=t.dur-(h-t.start);if(Sr[t.src].kind===1){let e=o[8],i=o[10],a=Math.hypot(e,o[9],i)*(c?c.z*2:1),s=Math.atan2(e,i),d=o[12],p=o[14],m=d-Math.sin(s)*a/2,h=p-Math.cos(s)*a/2,g=.45,_=(n.x-m)*Math.sin(s)+(n.z-h)*Math.cos(s),v=Math.abs((n.x-m)*Math.cos(s)-(n.z-h)*Math.sin(s)),y=_>=0&&_<=a&&v<=g;r||=y,l.zone(t.zone,1,m,h,g,s,a,0,u,f,y),t.x=d,t.z=p,t.r=g}else{let e=Math.max(.3,(c?c.x:1)*Math.hypot(o[0],o[1],o[2])),i=o[12],a=o[14],s=(n.x-i)**2+(n.z-a)**2<=e*e;r||=s,l.zone(t.zone,0,i,a,e,0,0,0,u,f,s),t.x=i,t.z=a,t.r=e}}l.setDanger(r&&n.alive);let s=ln,c=m&&s.on&&n.alive;l.guide(c,n.x,n.z,s.x,s.z),e.zones=i,e.guide=c},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{groundFx:{...e}}})}}}}var Tr={status:`PROVISIONAL`,moveMeters:4,doneSeconds:1.2,finishSeconds:6};function Er(e){if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`Invalid s24_tutorial data: expected object`);let t=e,n=[`status`,`moveMeters`,`doneSeconds`,`finishSeconds`];for(let e of Object.keys(t))if(!n.includes(e))throw Error(`Invalid s24_tutorial data ${e}: unknown field`);if(typeof t.status!=`string`||t.status===``)throw Error(`Invalid s24_tutorial data status`);let r=(e,n,r)=>{let i=t[e];if(typeof i!=`number`||!Number.isFinite(i)||i<n||i>r)throw Error(`Invalid s24_tutorial data ${e}: expected ${n}..${r}`)};return r(`moveMeters`,.5,50),r(`doneSeconds`,0,10),r(`finishSeconds`,1,30),e}var Dr=null;function Or(){return Dr??=Er(Tr)}var kr=Object.freeze([{id:`move`,title:`이동`,text:`화면 아래쪽을 누른 채 드래그하면 병사가 움직입니다.`},{id:`fight`,title:`전투`,text:`공격은 자동입니다. 바닥의 하늘색 화살표를 따라가 적에게 다가가세요.`},{id:`coin`,title:`코인 줍기`,text:`쓰러진 적이 떨어뜨린 노란 코인 위를 지나가면 주워집니다.`},{id:`build`,title:`건설`,text:`숫자가 적힌 파란 원 안에 서 있으면 코인이 들어가 방어 시설이 지어집니다.`},{id:`capture`,title:`구역 확보`,text:`빨간 깃발 구역의 적을 모두 처치하면 그 구역을 확보합니다.`}]),Ar=Object.freeze({skip:`건너뛰기`,done:`완료!`,finishTitle:`준비 완료`,finish:`화살표를 따라 구역을 넓히세요. 미니맵 색 테두리 지구를 확보하면 새 시설이 열립니다.`}),jr=class{done=new Uint8Array(kr.length);mark(e){this.done[kr.findIndex(t=>t.id===e)]=1}current(){for(let e=0;e<this.done.length;e++)if(this.done[e]===0)return e;return-1}},Mr=class{data;progress=new jr;shown=0;doneLeft=0;finishLeft=0;finished=!1;constructor(e){this.data=e}update(e){return this.shown===-2?!1:this.shown===-1?(this.finishLeft-=e,this.finishLeft<=0&&(this.shown=-2,this.finished=!0,!0)):this.doneLeft>0?(this.doneLeft-=e,this.doneLeft>0?!1:(this.doneLeft=0,this.next())):this.progress.done[this.shown]===1&&(this.doneLeft=this.data.doneSeconds,this.doneLeft>0||this.next())}next(){let e=this.progress.current();return e>=0?this.shown=e:(this.shown=-1,this.finishLeft=this.data.finishSeconds),!0}skip(){this.shown=-2,this.finished=!0}},Nr=`frontline-forge-tutorial-demo`;function Pr(){try{return globalThis.localStorage?.getItem(Nr)===`done`}catch{return!1}}function Fr(){try{globalThis.localStorage?.setItem(Nr,`done`)}catch{}}function Ir(){try{globalThis.localStorage?.removeItem(Nr)}catch{}}var Lr={replay:null};function Rr(e,t,n=Or()){return{install(r){let{economy:i,construction:a,tx:o}=r,s=new Mr(n),c=s.progress,l=!1,u=!Pr(),d=!1,f=0,p=0,m=0,h=0,g=0,_=document.createElement(`section`);_.id=`tutorial`,_.setAttribute(`role`,`status`),_.hidden=!0;let v=document.createElement(`div`);v.className=`tutorial-head`;let y=document.createElement(`span`);y.className=`tutorial-step`;let b=document.createElement(`strong`);b.className=`tutorial-title`;let x=document.createElement(`button`);x.type=`button`,x.className=`tutorial-skip`,x.textContent=Ar.skip;let S=document.createElement(`p`);S.className=`tutorial-text`;let C=document.createElement(`div`);C.className=`tutorial-dots`;let w=kr.map(()=>{let e=document.createElement(`i`);return C.append(e),e});v.append(y,b,x),_.append(v,S,C);let T=e=>{u&&(u=!1,Fr(),_.hidden=!0,t.finished=!0,t.skipped=e,t.shown=!1)};x.addEventListener(`click`,()=>{s.skip(),T(!0)});let E=()=>{if(s.shown===-2){T(!1);return}let e=s.shown===-1,n=e?-1:s.shown,r=e?null:kr[n];y.textContent=e?``:`${n+1}/${kr.length}`,b.textContent=e?Ar.finishTitle:r.title,S.textContent=e?Ar.finish:s.doneLeft>0?`${r.title} ${Ar.done}`:r.text,_.dataset.state=e?`finish`:s.doneLeft>0?`done`:`step`;for(let e=0;e<w.length;e++)w[e].className=c.done[e]===1?`on`:e===n?`now`:``;t.step=e?`finish`:r.id};return u&&document.body.append(_),Lr.replay=()=>{s=new Mr(n),c=s.progress,l=!0,u=!0,d=!1,_.hidden=!0,t.finished=!1,t.skipped=!1,_.isConnected||document.body.append(_)},o.own(`tutorial`,()=>{_.remove(),Lr.replay=null}),{enemyDied:()=>{u&&c.mark(`fight`)},tickEnded:(r,o)=>{if(!u)return;if(!d){if(d=!0,f=o.x,p=o.z,g=e(),m=i.pickupSequence,h=i.balance,!l&&(g>0||a.telemetry.completedOnRestore>0)){T(!1);return}_.hidden=!1,t.shown=!0,E()}c.done[0]===0&&(o.x-f)**2+(o.z-p)**2>=n.moveMeters**2&&c.mark(`move`),i.pickupSequence!==m&&c.mark(`coin`);let s=i.balance;s<h&&c.mark(`build`),h=s,e()>g&&c.mark(`capture`)},render:e=>{u&&d&&s.update(e)&&E()},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{tutorial:{...t,done:[...c.done]}}})}}}}var $=Object.freeze({shot:0,bounce:1,explode:2,napalm:3,burn:4,drone:5,orbitalWarn:6,orbitalBlast:7,crit:8,heal:9,power:10}),zr=class{fx;random;mods=V();ev={kind:new Uint8Array(128),x:new Float32Array(128),z:new Float32Array(128),tx:new Float32Array(128),tz:new Float32Array(128),value:new Float32Array(128)};eventSeq=0;burnUntil;burnGen;burnDps;poolX;poolZ;poolUntil;droneX=0;droneZ=0;droneAngle=0;droneNext=0;droneOn=!1;orbitalNext=0;orbitalAt=0;orbitalX=0;orbitalZ=0;supportNear=!1;shots=0;crits=0;kills=0;explosions=0;bounces=0;pierced=0;extraHits=0;healed=0;burnDamage=0;napalmDamage=0;droneShots=0;orbitalStrikes=0;bufShot=new Int32Array(64);bufBounce=new Int32Array(64);bufBlast=new Int32Array(64);bufTick=new Int32Array(64);hitSlots=new Int32Array(32);hitN=0;h={slot:-1,generation:0};exploding=!1;appliedMaxHp=-1;constructor(e,t,n){this.fx=e,this.random=n,this.burnUntil=new Int32Array(t),this.burnGen=new Float64Array(t),this.burnDps=new Float32Array(t);let r=e.napalmPools;this.poolX=new Float32Array(r),this.poolZ=new Float32Array(r),this.poolUntil=new Int32Array(r)}apply(e,t){let n=this.mods,r=e.weapon;r.damage=t.damage*n.damageMul,r.interval=t.interval*n.intervalMul*(this.supportNear?n.hasteMul:1),r.range=t.range*n.rangeMul;let i=t.hp+n.maxHpAdd;r.hp=i,this.appliedMaxHp>=0&&i>this.appliedMaxHp&&e.healPlayer(i-this.appliedMaxHp),e.player.hp>i&&(e.player.hp=i),this.appliedMaxHp=i,e.supportScale=n.supportMul,e.moveScale=n.speedMul}emit(e,t,n,r,i,a){let o=this.eventSeq%128,s=this.ev;s.kind[o]=e,s.x[o]=t,s.z[o]=n,s.tx[o]=r,s.tz[o]=i,s.value[o]=a,this.eventSeq++}wasHit(e){for(let t=0;t<this.hitN;t++)if(this.hitSlots[t]===e)return!0;return!1}hit(e,t,n){let r=e.pool.slots[t];if(!r.active||r.hp<=0)return!1;this.hitN<this.hitSlots.length&&(this.hitSlots[this.hitN++]=t);let i=r.x,a=r.z,o=r.generation;return this.h.slot=t,this.h.generation=o,e.damageEnemy(this.h,n),!r.active||r.generation!==o?(this.killed(e,i,a),!0):(this.mods.burnDps>0&&(this.burnUntil[t]=e.tick+e.ticks(this.fx.burnSeconds),this.burnGen[t]=o,this.burnDps[t]=this.mods.burnDps),!1)}killed(e,t,n){let r=this.mods;if(this.kills++,r.vampire>0){let i=e.healPlayer(r.vampire);i>0&&(this.healed+=i,this.emit($.heal,e.player.x,e.player.z,t,n,i))}if(r.explodeDamage>0&&!this.exploding){this.exploding=!0,this.explosions++,this.emit($.explode,t,n,t,n,this.fx.explodeRadius);let i=e.grid.within(t,n,this.fx.explodeRadius,this.bufBlast);for(let t=0;t<i;t++){let n=this.bufBlast[t],i=e.pool.slots[n];if(!i.active)continue;this.h.slot=n,this.h.generation=i.generation;let a=i.generation,o=i.x,s=i.z;e.damageEnemy(this.h,r.explodeDamage,!0),(!i.active||i.generation!==a)&&this.killed(e,o,s)}r.napalm&&this.spawnPool(e,t,n),this.exploding=!1}}spawnPool(e,t,n){let r=0;for(let e=1;e<this.poolUntil.length;e++)this.poolUntil[e]<this.poolUntil[r]&&(r=e);this.poolX[r]=t,this.poolZ[r]=n,this.poolUntil[r]=e.tick+e.ticks(this.fx.napalmSeconds),this.emit($.napalm,t,n,t,n,this.fx.napalmRadius)}shoot(e,t,n,r){let i=this.mods,a=e.player,o=this.fx;this.shots++,this.hitN=0;let s=e.weapon.damage;i.critChance>0&&this.random()<i.critChance&&(s*=i.critScale,this.crits++,this.emit($.crit,n,r,n,r,s)),i.fifthScale>0&&this.shots%5==0&&(s*=i.fifthScale,this.emit($.power,a.x,a.z,n,r,s));let c=n-a.x,l=r-a.z,u=Math.hypot(c,l)||1,d=c/u,f=l/u;if(this.hit(e,t.slot,s),i.pierce>0){let t=e.grid.within(n,r,o.pierceReach,this.bufShot),a=n,c=r;for(let o=0;o<i.pierce;o++){let i=-1,o=1/0;for(let a=0;a<t;a++){let t=this.bufShot[a],s=e.pool.slots[t];if(!s.active||this.wasHit(t))continue;let c=s.x-n,l=s.z-r,u=c*d+l*f,p=Math.abs(c*f-l*d);u>0&&p<=.9&&u<o&&(o=u,i=t)}if(i<0)break;let l=e.pool.slots[i];a=l.x,c=l.z,this.pierced++,this.hit(e,i,s)}(a!==n||c!==r)&&this.emit($.shot,n,r,a,c,1)}if(i.extraShots>0){let t=e.weapon.range,n=e.grid.within(a.x,a.z,t,this.bufShot),r=o.fanDegrees*Math.PI/360,c=Math.atan2(d,f);for(let l=1;l<=i.extraShots;l++){let i=c+(l+1>>1)*(l%2==1?1:-1)*(o.fanDegrees*Math.PI)/180,u=-1,d=1/0;for(let t=0;t<n;t++){let n=this.bufShot[t],o=e.pool.slots[n];if(!o.active||this.wasHit(n))continue;let s=Math.atan2(o.x-a.x,o.z-a.z)-i;s=Math.atan2(Math.sin(s),Math.cos(s));let c=(o.x-a.x)**2+(o.z-a.z)**2;Math.abs(s)<=r&&c<d&&(d=c,u=n)}if(u>=0){let t=e.pool.slots[u];this.emit($.shot,a.x,a.z,t.x,t.z,0),this.extraHits++,this.hit(e,u,s)}else this.emit($.shot,a.x,a.z,a.x+Math.sin(i)*t,a.z+Math.cos(i)*t,0)}}if(i.ricochet>0){let t=n,a=r,c=s;for(let n=0;n<i.ricochet;n++){let n=e.grid.within(t,a,o.ricochetRange,this.bufBounce),r=-1,i=1/0;for(let o=0;o<n;o++){let n=this.bufBounce[o],s=e.pool.slots[n];if(!s.active||this.wasHit(n))continue;let c=(s.x-t)**2+(s.z-a)**2;c<i&&(i=c,r=n)}if(r<0)break;let s=e.pool.slots[r];c*=o.ricochetDamage,this.emit($.bounce,t,a,s.x,s.z,c),t=s.x,a=s.z,this.bounces++,this.hit(e,r,c)}}}step(e){let t=this.mods,n=this.fx,r=e.player,i=e.tick;e.playerDamage=!0;let a=e.ticks(n.burnTick);if(i%a===0){let t=e.pool.slots;for(let n=0;n<this.burnUntil.length;n++){if(this.burnUntil[n]<i)continue;let r=t[n];if(!r.active||r.generation!==this.burnGen[n]){this.burnUntil[n]=0;continue}let o=r.x,s=r.z,c=r.generation,l=this.burnDps[n]*a*e.c.timing.step;this.h.slot=n,this.h.generation=c,this.burnDamage+=Math.min(r.hp,l),e.damageEnemy(this.h,l),this.emit($.burn,o,s,o,s,l),(!r.active||r.generation!==c)&&(this.burnUntil[n]=0,this.killed(e,o,s))}for(let r=0;r<this.poolUntil.length;r++){if(this.poolUntil[r]<i)continue;let o=e.grid.within(this.poolX[r],this.poolZ[r],n.napalmRadius,this.bufTick),s=n.napalmDps*a*e.c.timing.step;for(let n=0;n<o;n++){let r=this.bufTick[n],i=t[r];if(!i.active)continue;let a=i.x,o=i.z,c=i.generation;this.h.slot=r,this.h.generation=c,this.napalmDamage+=Math.min(i.hp,s),e.damageEnemy(this.h,s),(!i.active||i.generation!==c)&&this.killed(e,a,o)}}}if(this.droneOn=t.droneDamage>0&&r.alive,this.droneOn&&(this.droneAngle+=e.c.timing.step*1.4,this.droneX=r.x+Math.sin(this.droneAngle)*n.drone.orbit,this.droneZ=r.z+Math.cos(this.droneAngle)*n.drone.orbit,i>=this.droneNext)){let r=e.grid.nearest(this.droneX,this.droneZ,n.drone.range);if(r!==null){this.droneNext=i+e.ticks(n.drone.interval),this.droneShots++,this.emit($.drone,this.droneX,this.droneZ,r.x,r.z,t.droneDamage);let a=r.x,o=r.z,s=r.generation;this.h.slot=r.slot,this.h.generation=s,e.damageEnemy(this.h,t.droneDamage),(!r.active||r.generation!==s)&&this.killed(e,a,o)}}if(t.orbitalDamage>0){let a=n.orbital;if(this.orbitalAt===0&&i>=this.orbitalNext&&r.alive){let t=e.grid.within(r.x,r.z,a.range,this.bufTick),n=-1,o=-1;for(let r=0;r<t;r++){let i=e.pool.slots[this.bufTick[r]],s=0;for(let n=0;n<t;n++){let t=e.pool.slots[this.bufTick[n]];(i.x-t.x)**2+(i.z-t.z)**2<=a.radius*a.radius&&s++}s>o&&(o=s,n=this.bufTick[r])}if(n>=0){let t=e.pool.slots[n];this.orbitalX=t.x,this.orbitalZ=t.z,this.orbitalAt=i+e.ticks(a.warning),this.emit($.orbitalWarn,t.x,t.z,t.x,t.z,a.warning)}}else if(this.orbitalAt>0&&i>=this.orbitalAt){this.orbitalAt=0,this.orbitalNext=i+e.ticks(a.interval-a.warning),this.orbitalStrikes++,this.emit($.orbitalBlast,this.orbitalX,this.orbitalZ,this.orbitalX,this.orbitalZ,a.radius);let n=e.grid.within(this.orbitalX,this.orbitalZ,a.radius,this.bufTick);for(let r=0;r<n;r++){let n=this.bufTick[r],i=e.pool.slots[n];if(!i.active)continue;let a=i.x,o=i.z,s=i.generation;this.h.slot=n,this.h.generation=s,e.damageEnemy(this.h,t.orbitalDamage,!0),(!i.active||i.generation!==s)&&this.killed(e,a,o)}}}e.playerDamage=!1}},Br=Object.freeze({title:`무기 강화`,sector:`구역 확보 보상`,xp:`전투 경험 보상`,saved:`보상`,reroll:e=>`다시 뽑기 · ${e} 코인`,rerollUsed:`다시 뽑기 사용함`,rerollPoor:e=>`다시 뽑기 · ${e} 코인 (부족)`,pick:`한 장을 고르세요`,isNew:`NEW`,evolution:`진화`,xpLabel:`EXP`,levelUp:(e,t)=>`Lv${e} → Lv${t}`,max:`MAX`}),Vr=Object.freeze({colors:{common:`#a9b4c2`,rare:`#4aa3ff`,epic:`#b65cff`,legendary:`#ffc83a`,evolution:`#ff7a3a`},flipSeconds:.5,stagger:.12,flySeconds:.45,auraSeconds:.9,nextDelay:.35,sparks:12,napalm:[1,.42,.08],warning:[1,.22,.12],drone:[.25,.95,1]}),Hr=e=>[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255];function Ur(e,t,n,r,i=be(),a={sectorPicks:!0,xpScale:1}){return{install(o){let{context:s,tx:c,economy:u}=o,{app:d,sim:f,scene:p}=s,h=e.session,g=Vr,_=Br,v=new se(i,Math.random);h.loaded!==null&&v.restore(h.loaded.cards),h.bindCards({exportState:e=>v.exportState(e)});let y=new zr(i.effects,f.pool.slots.length,Math.random),b={...f.c.player},x=()=>{v.mods(y.mods),y.apply(f,b),tn.fire=y.mods.burnDps>0,tn.weight=+(v.level(`minigun`)>0),r.owned=[...v.levels.keys()]};x(),f.player.hp=f.weapon.hp;let S=f.participant,C={step:e=>{S?.step(e),y.step(e)}};c.acquire(`cards-combat`,()=>{f.participant=C,f.shotHook=y},()=>{f.participant=S,f.shotHook=null,f.supportScale=1,f.moveScale=1,Object.assign(f.weapon,b),tn.fire=!1,tn.weight=0});let T=t.arsenal(),E=t.antiArmor(),D=t.mortar(),O=t.turret(),k=[];T!==null&&T.data.sites.forEach((e,t)=>k.push({x:e.x,z:e.z,built:()=>T.tier[t]>0}));for(let e of[E,D,O])e!==null&&e.data.sites.forEach((t,n)=>k.push({x:t.x,z:t.z,built:()=>e.isBuilt(n)}));let A=[];for(let e=0;e<v.pending;e++)A.push(_.saved);let j=document.createElement(`section`);j.id=`card-hud`,j.setAttribute(`aria-label`,_.title);let M=document.createElement(`div`);M.className=`card-xp`;let N=document.createElement(`span`);N.textContent=_.xpLabel;let P=document.createElement(`i`),F=document.createElement(`b`);P.append(F),M.append(N,P);let I=document.createElement(`div`);I.className=`card-icons`,j.append(M,I);let L=document.createElement(`section`);L.id=`card-pick`,L.hidden=!0,L.setAttribute(`role`,`dialog`),L.setAttribute(`aria-label`,_.title);let R=document.createElement(`div`);R.className=`card-pick-head`;let ee=document.createElement(`strong`),z=document.createElement(`span`);R.append(ee,z);let B=document.createElement(`div`);B.className=`card-row`;let V=document.createElement(`button`);V.type=`button`,V.className=`card-reroll`,L.append(R,B,V),document.body.append(j,L),c.own(`cards-dom`,()=>{j.remove(),L.remove()});let H=()=>{I.textContent=``;let e=[...i.evolutions.filter(e=>v.level(e.id)>0).map(e=>({id:e.id,icon:e.icon,name:e.name,color:g.colors.evolution,level:0})),...i.cards.filter(e=>v.level(e.id)>0).map(e=>({id:e.id,icon:e.icon,name:e.name,color:g.colors[e.rarity],level:v.level(e.id)}))];for(let t of e){let e=document.createElement(`span`);if(e.className=`card-icon`,e.style.setProperty(`--rarity`,t.color),e.title=t.name,e.dataset.card=t.id,e.textContent=t.icon,t.level>0){let n=document.createElement(`small`);n.textContent=t.level>=i.maxLevel?_.max:String(t.level),e.append(n)}I.append(e)}},U=-1,te=``,W=()=>{let e=Math.max(0,Math.min(1,v.xp/v.xpNeeded()));e!==U&&(F.style.width=`${(e*100).toFixed(1)}%`,U=e);let t=``;for(let[e,n]of v.levels)t+=`${e}${n}`;t!==te&&(te=t,H())};W();let G=d.root.findByName(`portrait-camera`)?.camera??null,K=!1,q=0,J=0,ne=[],Y=v.revision,re=e=>{let t=new l(f.player.x,1,f.player.z),n=new l;G===null?(e.x=innerWidth/2,e.y=innerHeight/2):(G.worldToScreen(t,n),e.x=n.x,e.y=n.y)},ie=()=>{let e=i.reroll.cost,t=v.canReroll(),n=u.balance>=e;V.textContent=t?n?_.reroll(e):_.rerollPoor(e):_.rerollUsed,V.disabled=!t||!n,V.hidden=i.reroll.perRun===0},ae=()=>{B.textContent=``,ne.forEach((e,t)=>{let n=e.evolution,r=n?v.evolution(e.id):v.card(e.id),a=g.colors[e.rarity],o=document.createElement(`button`);o.type=`button`,o.className=`card rarity-${e.rarity}`,o.dataset.card=e.id,o.style.setProperty(`--rarity`,a),o.style.animationDelay=`${(t*g.stagger).toFixed(2)}s`;let s=document.createElement(`span`);s.className=`card-rarity`,s.textContent=n?_.evolution:i.rarities[e.rarity].name;let c=document.createElement(`span`);c.className=`card-art`,c.textContent=r.icon;let l=document.createElement(`strong`);l.className=`card-name`,l.textContent=r.name;let u=document.createElement(`span`);u.className=`card-level`,u.textContent=n?_.evolution:e.level===1?_.isNew:_.levelUp(e.level-1,e.level);let d=document.createElement(`p`);d.className=`card-text`,d.textContent=v.describe(e),o.append(s,c,l,u,d);let f=n?``:v.synergyText(e.id);if(f!==``){let e=document.createElement(`p`);e.className=`card-synergy`,e.textContent=f,o.append(e)}if(e.rarity===`legendary`||n)for(let e=0;e<g.sparks;e++){let e=document.createElement(`i`);e.className=`card-spark`,e.style.left=`${(Math.random()*100).toFixed(0)}%`,e.style.animationDelay=`${(Math.random()*1.6).toFixed(2)}s`,o.append(e)}o.addEventListener(`click`,()=>ce(t,o)),B.append(o)}),ie()},oe=()=>{ne=v.offer(n()),ne.length===0?(v.skip(),A.shift()):(K=!0,r.open=!0,r.offers++,f.hold(!0),ee.textContent=_.title,z.textContent=`${A[0]??_.saved} · ${_.pick}`,L.hidden=!1,L.classList.remove(`leaving`),ae())},X={left:0,color:[1,1,1]},ce=(e,t)=>{if(!K||q>0)return;let n=ne[e];if(!v.choose(n))return;A.shift(),r.picks++,x(),W();let i=t.getBoundingClientRect(),a={x:0,y:0};re(a),t.style.setProperty(`--fly-x`,`${(a.x-(i.left+i.width/2)).toFixed(0)}px`),t.style.setProperty(`--fly-y`,`${(a.y-(i.top+i.height/2)).toFixed(0)}px`),t.classList.add(`chosen`),L.classList.add(`leaving`),X.color=Hr(g.colors[n.rarity]),q=g.flySeconds};V.addEventListener(`click`,()=>{!K||q>0||!v.canReroll()||u.balance<i.reroll.cost||u.spend(i.reroll.cost)&&(v.reroll(),r.rerolls++,ne=v.offer(n()),ae())}),c.own(`cards-hold`,()=>{f.hold(!1)});let le=[];c.own(`cards-world`,()=>{for(let e=le.length-1;e>=0;e--)le[e].destroy()});let ue=(e,t)=>{let n=new w;return n.useLighting=!1,n.diffuse.set(0,0,0),n.emissive.set(e[0],e[1],e[2]),n.emissiveIntensity=1.8,n.opacity=t,n.blendType=1,n.depthWrite=!1,n.update(),le.push(n),n},de=(e,t)=>{let n=new m(e);return n.addComponent(`render`,{type:`cylinder`,material:t,castShadows:!1}),n.enabled=!1,p.root.addChild(n),le.push(n),n},fe=ue([1,1,1],.55),pe=de(`card-aura`,fe),me=Array.from({length:i.effects.napalmPools},(e,t)=>de(`card-napalm-${t}`,ue(g.napalm,.4))),he=de(`card-orbital-warning`,ue(g.warning,.45)),Z=new m(`card-drone`);Z.enabled=!1,p.root.addChild(Z),le.push(Z);let ge=new m(`card-drone-body`);ge.addComponent(`render`,{type:`box`,material:ue([.15,.2,.25],1),castShadows:!1}),ge.setLocalScale(.5,.16,.5),Z.addChild(ge);let _e=new m(`card-drone-light`);_e.addComponent(`render`,{type:`sphere`,material:ue(g.drone,.9),castShadows:!1}),_e.setLocalScale(.18,.18,.18),_e.setLocalPosition(0,-.1,0),Z.addChild(_e);let ve=y.eventSeq,ye=0,be=()=>{y.eventSeq-ve>128&&(ve=y.eventSeq-128);let e=y.ev,t=y.mods.burnDps>0;for(;ve<y.eventSeq;ve++){let n=ve%128,r=e.x[n],a=e.z[n],o=e.tx[n],s=e.tz[n];switch(e.kind[n]){case $.shot:e.value[n]===0?Qt(r+(o-r)*.05,1.15,a+(s-a)*.05,o,1,s,!0,tn.weight,!1,t):Qt(r,1.05,a,o,1,s,!0,0,!1,t);break;case $.bounce:Qt(r,1,a,o,1,s,!0,0,!1,t),Q(`sparks`,r,1,a,0,0,.6);break;case $.power:Qt(r,1.15,a,o,1,s,!0,2,!0,t);break;case $.crit:Q(`sparks`,r,1.2,a,0,0,1.6);break;case $.explode:Q(`explosion`,r,0,a,0,0,.9),on(.08);break;case $.burn:Q(`smoke`,r,1,a,0,0,.5),Q(`sparks`,r,.9,a,0,0,.4);break;case $.heal:Q(`heal`,r,1,a,0,0,.8);break;case $.drone:Qt(r,i.effects.drone.height,a,o,1,s,!0,0,!0);break;case $.orbitalBlast:Q(`explosion`,r,0,a,0,0,1.8),on(.25)}}};return{enemyDied:(e,t,n)=>{let r=v.addKill(n,a.xpScale);for(let e=0;e<r;e++)A.push(_.xp)},tickEnded:e=>{let t=a.sectorPicks?v.sectorsHeld(n()):0;for(let e=0;e<t;e++)A.push(_.sector);if(e%5==0){let e=!1;if(y.mods.hasteMul!==1){let t=f.player,n=i.effects.supportReach**2;for(let r of k)if((r.x-t.x)**2+(r.z-t.z)**2<=n&&r.built()){e=!0;break}}e!==y.supportNear&&(y.supportNear=e,r.supportNear=e,y.apply(f,b))}},render:e=>{if(ye+=e,v.revision!==Y&&(Y=v.revision,W(),h.markDirty(),r.pending=v.pending),q>0){if(q-=e,q<=0){q=0,K=!1,r.open=!1,L.hidden=!0,B.textContent=``,f.hold(!1),X.left=g.auraSeconds,fe.emissive.set(X.color[0],X.color[1],X.color[2]),fe.update();for(let e=0;e<10;e++){let t=e/10*Math.PI*2;Q(`sparks`,f.player.x+Math.cos(t)*.6,1,f.player.z+Math.sin(t)*.6,Math.cos(t),Math.sin(t),.6)}J=g.nextDelay}}else K||(J>0?J-=e:v.pending>0&&f.player.alive&&!f.paused&&oe());if(K&&q===0&&!V.disabled!==(v.canReroll()&&u.balance>=i.reroll.cost)&&ie(),X.left>0){X.left=Math.max(0,X.left-e);let t=1-X.left/g.auraSeconds,n=.8+t*2.6;pe.enabled=X.left>0,pe.setLocalPosition(f.player.x,.08+t*.6,f.player.z),pe.setLocalScale(n,.02,n),fe.opacity=.6*(1-t),fe.update()}else pe.enabled&&=!1;be();for(let t=0;t<me.length;t++){let n=y.poolUntil[t]>f.tick,r=me[t];if(r.enabled!==n&&(r.enabled=n),n){let n=i.effects.napalmRadius*2*(.92+.08*Math.sin(ye*9+t));r.setLocalPosition(y.poolX[t],.04,y.poolZ[t]),r.setLocalScale(n,.02,n),Math.random()<e*6&&Q(`smoke`,y.poolX[t]+(Math.random()-.5)*2,.3,y.poolZ[t]+(Math.random()-.5)*2,0,0,.5)}}let t=y.orbitalAt>f.tick;if(he.enabled!==t&&(he.enabled=t),t){let e=i.effects.orbital.radius*2,t=.85+.15*Math.sin(ye*16);he.setLocalPosition(y.orbitalX,.05,y.orbitalZ),he.setLocalScale(e*t,.02,e*t)}Z.enabled!==y.droneOn&&(Z.enabled=y.droneOn),y.droneOn&&(Z.setLocalPosition(y.droneX,i.effects.drone.height+.12*Math.sin(ye*3),y.droneZ),Z.setLocalEulerAngles(0,ye*220%360,0))},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{cards:{...r,levels:Object.fromEntries(v.levels),xp:v.xp,xpNeeded:v.xpNeeded(),xpLevel:v.xpLevel,rerollsUsed:v.rerolls,sectorPicks:v.sectorPicks,offer:K?ne.map(e=>e.id):[],weapon:{...f.weapon},moveScale:f.moveScale,supportScale:f.supportScale,held:f.held,effects:{shots:y.shots,crits:y.crits,kills:y.kills,explosions:y.explosions,bounces:y.bounces,pierced:y.pierced,extraHits:y.extraHits,healed:y.healed,burnDamage:Math.round(y.burnDamage),napalmDamage:Math.round(y.napalmDamage),droneShots:y.droneShots,orbitalStrikes:y.orbitalStrikes}}}})}}}}var Wr={status:`PROVISIONAL`,cooldown:30,cast:1,invulnerable:1.5,combatLock:3,edgeInset:3,pushRadius:4,pushDistance:1.6,pan:.4,maxBanners:4};function Gr(e){let t=e=>{throw Error(`Invalid s26_teleport data: ${e}`)};(typeof e!=`object`||!e||Array.isArray(e))&&t(`expected object`);let n=e,r=[`status`,`cooldown`,`cast`,`invulnerable`,`combatLock`,`edgeInset`,`pushRadius`,`pushDistance`,`pan`,`maxBanners`];for(let e of Object.keys(n))r.includes(e)||t(`${e}: unknown field`);for(let e of r)e in n||t(`${e}: missing`);(typeof n.status!=`string`||n.status===``)&&t(`status`);let i=(e,r,i)=>{let a=n[e];(typeof a!=`number`||!Number.isFinite(a)||a<r||a>i)&&t(`${e}: expected ${r}..${i}`)};return i(`cooldown`,1,600),i(`cast`,.1,10),i(`invulnerable`,0,10),i(`combatLock`,0,30),i(`edgeInset`,.5,20),i(`pushRadius`,0,20),i(`pushDistance`,0,10),i(`pan`,.05,3),i(`maxBanners`,1,8),Number.isInteger(n.maxBanners)||t(`maxBanners: integer`),e}function Kr(e,t,n,r,i=null){let a=e.size,o=e.data.sectors[t];if(o===void 0)return null;let s=o.col*a,c=o.row*a,l=null,u=-1/0;for(let o of e.neighbours[t]){if(e.states[o]!==`CONTROLLED`||o===t)continue;let d=e.data.sectors[o],f=d.col*a,p=d.row*a,m=f-s,h=p-c,g=Math.hypot(m,h)||1,_=(s+f)/2+m/g*n,v=(c+p)/2+h/g*n,y=i===null?-Math.hypot(_-r.x,v-r.z):Math.hypot(_-i.x,v-i.z);(y>u||y===u&&l!==null&&o<l.via)&&(u=y,l={x:_,z:v,via:o})}return l}var qr=class{data;cooldownScale=1;cooldownLeft=0;castLeft=0;sinceHit=1/0;target=-1;destX=0;destZ=0;casts=0;arrivals=0;cancels=0;constructor(e){this.data=e}cooldownTotal(){return this.data.cooldown*this.cooldownScale}block(e,t){return e?this.castLeft>0?`casting`:t?`boss`:this.sinceHit<this.data.combatLock?`combat`:this.cooldownLeft>0?`cooldown`:`ready`:`down`}start(e,t,n,r){return this.block(n,r)===`ready`&&(this.target=e,this.destX=t.x,this.destZ=t.z,this.castLeft=this.data.cast,this.casts++,!0)}step(e,t){return this.sinceHit=t?0:this.sinceHit+e,this.cooldownLeft>0&&(this.cooldownLeft=Math.max(0,this.cooldownLeft-e)),this.castLeft<=0?`none`:t?(this.castLeft=0,this.target=-1,this.cancels++,`cancelled`):(this.castLeft-=e,this.castLeft>1e-9?`none`:(this.castLeft=0,this.cooldownLeft=this.cooldownTotal(),this.arrivals++,`arrived`))}progress(){return this.castLeft>0?1-this.castLeft/this.data.cast:0}},Jr={status:`PROVISIONAL`,safeRatio:1.2,facilities:{sandbag:2,wall:4,reinforced:6,mg:8,heavyMg:14,autoCannon:20,antiArmor:8,mortar:10,rocketTurret:12},enemies:{assault:1,machineGunner:2,sniper:2,rpg:2.5,grenadier:2.5,heavyInfantry:3,elite:4,armoredVehicle:6,apc:9,heavyApc:15,tank:14}},Yr=Object.freeze([`sandbag`,`wall`,`reinforced`,`mg`,`heavyMg`,`autoCannon`,`antiArmor`,`mortar`,`rocketTurret`]);function Xr(e,t){let n=e=>{throw Error(`Invalid s27_raid data: ${e}`)};(typeof e!=`object`||!e||Array.isArray(e))&&n(`expected object`);let r=e;Object.keys(r).sort().join()!==`enemies,facilities,safeRatio,status`&&n(`unknown or missing key`),(typeof r.status!=`string`||r.status===``)&&n(`status`),(typeof r.safeRatio!=`number`||!(r.safeRatio>=.1&&r.safeRatio<=10))&&n(`safeRatio: expected 0.1..10`);let i=(e,t,r,i)=>{(typeof e!=`object`||!e||Array.isArray(e))&&n(`${t}: expected object`);let a=e;for(let e of r)e in a||n(`${t}.${e}: missing`);for(let[e,o]of Object.entries(a))i&&!r.includes(e)&&n(`${t}.${e}: unknown`),(typeof o!=`number`||!Number.isFinite(o)||o<0||o>1e3)&&n(`${t}.${e}: expected 0..1000`)};return i(r.facilities,`facilities`,Yr,!0),i(r.enemies,`enemies`,t,!1),e}function Zr(e,t,n,r){let i=0;for(let a=0;a<t;a++)i+=e.enemies[a<r.length?r[a]:n]??0;return i}function Qr(e,t,n){return t>=n*e.safeRatio}function $r(e,t,n,r,i){let a=e.length>1?e.filter(e=>e!==r):e;if(a.length===0)return-1;let o=n>0?n:1,s=1/0;for(let e of a)s=Math.min(s,t[e]/o);let c=a.filter(e=>t[e]/o<=s+1e-9);return c[Math.min(c.length-1,Math.floor(Math.max(0,i)*c.length))]}var ei=Object.freeze({button:`설정`,title:`설정`,quality:e=>`화질: ${e?`높음`:`낮음`}`,replay:`안내 다시 보기`,restart:`처음부터 하기`,confirm:`코인, 건물, 확보한 구역, 무기 카드가 모두 지워지고 처음부터 시작합니다. 되돌릴 수 없습니다.`,confirmYes:`처음부터 시작`,confirmNo:`취소`,close:`닫기`,failed:`이 브라우저에서는 저장을 지울 수 없습니다.`}),ti=[];function ni(e=document){let t=ei,n=(t,n,r=``)=>{let i=e.createElement(t);return n&&(i.className=n),r&&(i.textContent=r),i},r=n(`button`,``);r.id=`settings-toggle`,r.type=`button`,r.textContent=t.button,r.setAttribute(`aria-haspopup`,`true`),r.setAttribute(`aria-expanded`,`false`);let i=n(`section`,``);i.id=`settings-menu`,i.hidden=!0,i.setAttribute(`role`,`dialog`),i.setAttribute(`aria-label`,t.title);let a=n(`div`,`settings-main`),o=n(`div`,`settings-confirm`);o.hidden=!0;let s=n(`button`,`settings-item`),c=n(`button`,`settings-item`,t.replay),l=n(`button`,`settings-item danger`,t.restart),u=n(`button`,`settings-item quiet`,t.close),d=n(`p`,`settings-message`,t.confirm),f=n(`button`,`settings-item danger`,t.confirmYes),p=n(`button`,`settings-item`,t.confirmNo);for(let e of[s,c,l,u,f,p])e.type=`button`;let m=n(`div`,`settings-dev`);a.append(n(`strong`,`settings-title`,t.title),s,c,l,m,u),o.append(n(`strong`,`settings-title`,t.restart),d,f,p),i.append(a,o),e.body.append(r,i);let h=()=>{let e=t.quality(Bt()===`high`);s.textContent!==e&&(s.textContent=e)},g=e=>{i.hidden=!e,r.setAttribute(`aria-expanded`,String(e)),e&&(h(),a.hidden=!1,o.hidden=!0,d.textContent=t.confirm,f.disabled=!1,c.hidden=Lr.replay===null,m.replaceChildren(...ti.map(e=>{let t=n(`button`,`settings-item quiet`,e.label);return t.type=`button`,t.addEventListener(`click`,()=>{e.run(),g(!1)}),t})),m.hidden=ti.length===0)};r.addEventListener(`click`,()=>g(i.hidden)),u.addEventListener(`click`,()=>g(!1)),s.addEventListener(`click`,()=>{Vt(Bt()===`high`?`low`:`high`),h()}),c.addEventListener(`click`,()=>{Lr.replay?.(),g(!1)}),l.addEventListener(`click`,()=>{a.hidden=!0,o.hidden=!1}),p.addEventListener(`click`,()=>g(!1)),f.addEventListener(`click`,()=>{Be(ze())?(Ir(),location.reload()):(d.textContent=t.failed,f.disabled=!0)});let _=e=>{!i.hidden&&!i.contains(e.target)&&!r.contains(e.target)&&g(!1)};return e.addEventListener(`pointerdown`,_,!0),()=>{e.removeEventListener(`pointerdown`,_,!0),r.remove(),i.remove()}}var ri=Object.freeze({weak:`방어 취약`,safe:(e,t=!1)=>`🛡 ${t?`대규모 · `:``}${e} 방어 가능`,help:(e,t=!1)=>`⚠ ${t?`대규모 · `:``}${e} 지원 필요`,debug:`개발: 방어 수치`}),ii=Object.freeze({color:[1,.45,.1],radius:2.6,label:`rgb(255,140,50)`}),ai={active:!1,target:-1,safe:!1,defense:0,threat:0,heavy:!1};function oi(e,t=Jr){return Xr(t,[...new Set([e.waveBase,...e.waves.flat()])])}function si(e,t,n,r,i=oi(n)){return{install(a){let{context:o,tx:s}=a,{app:l,sim:u,scene:d}=o,p=e.territory(),m=le();if(m===null)throw Error(`The raid addon requires the assault addon installed first`);let h=Le(n),g=e=>p.data.sectors.findIndex(t=>t.id===e),_=t.arsenal(),v=t.antiArmor(),y=t.mortar(),b=t.turret(),x=e.walls(),S=[],C=i.facilities;_!==null&&_.data.sites.forEach((e,t)=>S.push({sector:g(e.sector),weight:()=>_.tier[t]>0?C[_.data.tiers[_.tier[t]-1].id]??0:0})),x!==null&&x.data.sites.forEach((e,t)=>S.push({sector:g(e.sector),weight:()=>x.intact(t)?C[x.data.tiers[x.tier[t]-1].id]??0:0}));for(let[e,t]of[[v,C.antiArmor],[y,C.mortar],[b,C.rocketTurret]])e!==null&&e.data.sites.forEach((n,r)=>S.push({sector:g(n.sector),weight:()=>e.isBuilt(r)?t:0}));let T=new Float64Array(p.data.sectors.length),E=[],D=()=>p.stateRevision+m.started+(_?.revision??0)+(x?.revision??0)+(v?.revision??0)+(y?.revision??0)+(b?.revision??0),O=e=>Zr(i,m.waveSize(e),h.base,e&&h.heavy!==void 0?[...h.heavy(),...h.specials(m.started)]:h.specials(m.started)),k=()=>O(m.phase===W.Warning?m.heavy:m.nextHeavy()),A=-1,j=0,M=-1,P=0,F=0,I=()=>{T.fill(0);for(let e of S)e.sector>=0&&(T[e.sector]+=e.weight());E.length=0;for(let e of m.data.approaches)p.states[e.sector]===`CONTROLLED`&&E.push(e.sector);j=k(),A=$r(E,T,j,m.lastTarget,Math.random()),r.replans++,r.planned=A<0?null:p.data.sectors[A].id},L=()=>{let e=D();e!==M&&(M=e,I())};L(),s.acquire(`raid-chooser`,()=>{m.chooser=()=>(L(),A<0?-1:m.approachOf(A))},()=>{m.chooser=null}),s.acquire(`raid-advice`,()=>{ai.active=!0},()=>{Object.assign(ai,{active:!1,target:-1,safe:!1,defense:0,threat:0,heavy:!1})});let R=new Map;m.goals.forEach((e,t)=>{e!==null&&R.set(t,e)});let ee=l.graphicsDevice,z=ne(ii.radius,me.presentation,!0),B=new c(ee);B.setPositions(z.positions),B.setNormals(z.normals),B.setIndices(z.indices),B.update();let V=new w;V.useLighting=!1,V.diffuse.set(0,0,0),V.emissive.set(ii.color[0],ii.color[1],ii.color[2]),V.update();let H=c.fromGeometry(ee,new N({halfExtents:new f(.5,.5),widthSegments:1,lengthSegments:1})),U=te(l,d.root,`raid-weak`,0,0,B,V,H),G=U.canvas.getContext(`2d`);G.clearRect(0,0,U.canvas.width,U.canvas.height),G.textAlign=`center`,G.textBaseline=`middle`,G.lineJoin=`round`,G.font=`800 46px system-ui, sans-serif`,G.lineWidth=9,G.strokeStyle=`rgb(12,17,20)`,G.fillStyle=ii.label,G.strokeText(ri.weak,U.canvas.width/2,U.canvas.height/2),G.fillText(ri.weak,U.canvas.width/2,U.canvas.height/2),U.texture.upload(),s.own(`raid-marker`,()=>{U.ring.destroy(),U.texture.destroy(),U.labelMaterial.destroy(),B.destroy(),V.destroy(),H.destroy()});let K=-2;return{enemyDied:()=>{},tickEnded:()=>{L();let e=m.phase===W.Warning||m.phase===W.Active;if(m.phase===W.Idle&&(F=0),m.phase===W.Warning&&F!==m.started+1&&(F=m.started+1,P=k()),e&&m.target>=0){let e=T[m.target];ai.target=m.target,ai.defense=e,ai.threat=P,ai.safe=Qr(i,e,P),ai.heavy=m.heavy}else ai.target!==-1&&(ai.target=-1,ai.safe=!1,ai.heavy=!1)},render:e=>{let t=m.phase===W.Warning?m.target:m.phase===W.Idle?A:-1;if(t!==K){K=t;let e=t>=0?R.get(t):void 0;U.ring.enabled=e!==void 0,e!==void 0&&(U.ring.setLocalPosition(e.x,.04,e.z),r.markerDraws++)}},replacesMarker:!1,labelWindow:()=>!1,status:()=>``,snapshot:()=>({defense:{},turret:{},extra:{raid:{plan:r.planned,threat:j,warnThreat:P,marker:U.ring.enabled,markerAt:K<0?null:p.data.sectors[K].id,advice:{...ai,target:ai.target<0?null:p.data.sectors[ai.target].id},lastTarget:m.lastTarget<0?null:p.data.sectors[m.lastTarget].id,fronts:E.map(e=>({id:p.data.sectors[e].id,defense:T[e]})),stats:{...r}}}})}}}}var ci=null;function li(){return ci??=Gr(Wr)}var ui=Object.freeze({alert:e=>`⚠ ${e} 적 출현`,go:`이동`,block:{casting:`이동 중`,combat:`교전 중`,boss:`보스전`,down:`대기`,none:`불가`},cancelled:`피격 · 텔레포트 취소`,cooling:e=>`텔레포트 대기 ${e}초`,noLanding:`도착할 확보 구역이 없습니다`,combatLocked:`교전 중에는 텔레포트할 수 없습니다`,bossLocked:`보스전 중에는 텔레포트할 수 없습니다`}),di=Object.freeze({cyan:[.3,1,.95],pillarHeight:12,pillarRadius:.7,departSeconds:.5,fallSeconds:.25,ringSeconds:.45,shake:.3,castRadius:1.1,edgeMargin:28,messageSeconds:1.6});function fi(e,t,n,r=li()){let i=null;return{teleporter:()=>i,install(a){let{context:o,tx:s}=a,{app:d,sim:f,scene:p}=o,h=e.territory(),g=ui,_=di,v=new qr(r);i=v;let y=le(),b=h.size,x=h.data.sectors.findIndex(e=>e.id===t.hq),S=h.data.sectors.map(e=>t.districts.find(t=>t.sectors.includes(e.id))?.name??e.id),C=f.c.timing.step,T=f.damageToPlayer,E=``,D=0,O=e=>{E=e,D=_.messageSeconds},k=[],A=Array.from({length:r.maxBanners},()=>({sector:-1,threatX:0,threatZ:0,d2:0})),j=()=>{if(k.length=0,y!==null&&(y.phase===W.Warning||y.phase===W.Active)&&y.target>=0){let e=y.data.approaches[y.approach],t=h.data.sectors[y.target],n=A[0];n.sector=y.target,n.threatX=e?.x??t.col*b,n.threatZ=e?.z??t.row*b,k.push(n)}let e=f.player;for(let t of k){let n=h.data.sectors[t.sector];t.d2=(n.col*b-e.x)**2+(n.row*b-e.z)**2}k.sort((e,t)=>e.d2-t.d2),k.length>r.maxBanners&&(k.length=r.maxBanners)},M=()=>x>=0&&h.states[x]!==`CONTROLLED`&&h.sectorAt(f.player.x,f.player.z)===x,N=e=>{let t=k.find(t=>t.sector===e);return Kr(h,e,r.edgeInset,f.player,t===void 0?null:{x:t.threatX,z:t.threatZ})},P=e=>{if(f.held||!f.player.alive)return!1;let t=v.block(f.player.alive,M());if(t===`combat`)return O(g.combatLocked),!1;if(t===`boss`)return O(g.bossLocked),!1;if(t===`cooldown`)return O(g.cooling(Math.ceil(v.cooldownLeft))),!1;if(t!==`ready`)return!1;let r=N(e);return r===null?(O(g.noLanding),!1):v.start(e,r,f.player.alive,M())?(n.casts++,!0):!1},F=ke();F!==null&&(F.sectorTap=e=>e<0||!(k.some(t=>t.sector===e)||(h.states[e]===`HOSTILE`||h.states[e]===`CONTESTED`)&&h.neighbours[e].some(e=>h.states[e]===`CONTROLLED`))?!1:(n.minimapTaps++,P(e),!0),s.own(`teleport-minimap`,()=>{F.sectorTap=null}));let I=document.createElement(`section`);I.id=`alert-stack`,I.setAttribute(`aria-live`,`polite`);let L=Array.from({length:r.maxBanners},()=>{let e=document.createElement(`div`);e.className=`alert-banner`,e.hidden=!0;let t=document.createElement(`span`);t.className=`alert-text`;let n=document.createElement(`button`);n.type=`button`,n.className=`alert-go`;let r=document.createElement(`i`);r.className=`alert-ring`;let i=document.createElement(`span`);i.className=`alert-label`,n.append(r,i),e.append(t,n),I.append(e);let a={el:e,text:t,go:n,label:i,sector:-1,shown:``,state:``,p:-1,safe:!1};return n.addEventListener(`click`,e=>{e.stopPropagation(),a.sector>=0&&P(a.sector)}),n.addEventListener(`pointerdown`,e=>e.stopPropagation()),a}),R=Array.from({length:r.maxBanners},()=>{let e=document.createElement(`div`);return e.className=`threat-edge`,e.hidden=!0,e.textContent=`▲`,document.body.append(e),e});document.body.append(I),s.own(`teleport-dom`,()=>{I.remove();for(let e of R)e.remove();rn.hidden=!1,rn.blinkLeft=0,nn.left=0});let ee=[];s.own(`teleport-world`,()=>{for(let e=ee.length-1;e>=0;e--)ee[e].destroy()});let z=e=>{let t=new w;return t.useLighting=!1,t.diffuse.set(0,0,0),t.emissive.set(_.cyan[0],_.cyan[1],_.cyan[2]),t.emissiveIntensity=2,t.opacity=e,t.blendType=1,t.depthWrite=!1,t.update(),ee.push(t),t},B=(e,t,n)=>{let r=new m(e);return r.addComponent(`render`,{type:t,material:n,castShadows:!1}),r.enabled=!1,p.root.addChild(r),ee.push(r),r},V=z(.8),H=z(.18),U=z(.7),te=z(.7),G=z(.6),K=ne(1,me.presentation,!1),q=new c(d.graphicsDevice);q.setPositions(K.positions),q.setNormals(K.normals),q.setIndices(K.indices),q.update(),ee.push(q);let J=(e,t)=>{let n=new m(e);return n.addComponent(`render`,{type:`asset`,meshInstances:[new u(q,t,n)],castShadows:!1}),n.enabled=!1,p.root.addChild(n),ee.push(n),n},Y=J(`teleport-cast-ring`,V),re=B(`teleport-cast-fill`,`cylinder`,H),ie=B(`teleport-depart`,`cylinder`,U),ae=B(`teleport-fall`,`cylinder`,te),oe=J(`teleport-shock`,G),X=0,se=0,ce=0,ue=0,de=0,fe=0,pe=0,he=0,Z=d.root.findByName(`portrait-camera`)?.camera??null,ge=new l,_e=new l,ve=new Float64Array(r.maxBanners),ye=new Float64Array(r.maxBanners),be=0,xe=-1,Se=new Uint8Array(r.maxBanners),Ce=()=>{for(let e=0;e<k.length;e++){let t=0,n=0,r=0;for(let i of f.pool.slots)i.active&&h.sectorAt(i.x,i.z)===k[e].sector&&(n+=i.x,r+=i.z,t++);ve[e]=t>0?n/t:k[e].threatX,ye[e]=t>0?r/t:k[e].threatZ,Se[e]=N(k[e].sector)===null?0:1}};return{enemyDied:()=>{},tickEnded:()=>{let e=f.damageToPlayer>T;T=f.damageToPlayer;let t=v.step(C,e);if(t===`cancelled`)n.cancels++,O(g.cancelled);else if(t===`arrived`){let e=f.player;se=e.x,ce=e.z,X=_.departSeconds,e.x=v.destX,e.z=v.destZ,f.target.slot=-1,f.shieldUntil=f.tick+f.ticks(r.pan+r.invulnerable),fe=e.x,pe=e.z,ue=r.pan,nn.total=r.pan,nn.left=r.pan,rn.hidden=!0,n.arrivals++;for(let e=0;e<8;e++){let t=e/8*Math.PI*2;Q(`sparks`,se+Math.cos(t)*.5,.8,ce+Math.sin(t)*.5,Math.cos(t),Math.sin(t),.6)}}},render:e=>{he+=e,D>0&&(D=Math.max(0,D-e)),j(),k.length>0&&n.alerts===0&&(n.alerts=1),be-=e,(be<=0||k.length!==xe)&&(be=.5,xe=k.length,Ce());let t=v.block(f.player.alive,M()),i=f.held;I.hidden!==i&&(I.hidden=i);for(let e=0;e<L.length;e++){let n=L[e],r=e<k.length?k[e]:null,i=r!==null;if(n.el.hidden===i&&(n.el.hidden=!i),r===null){n.sector=-1;continue}n.sector=r.sector;let a=ai.active&&ai.target===r.sector&&ai.safe,o=ai.active&&ai.target===r.sector&&ai.heavy,s=ai.active?a?ri.safe(S[r.sector],o):ri.help(S[r.sector],o):g.alert(S[r.sector]);n.shown!==s&&(n.text.textContent=s,n.shown=s),n.safe!==a&&(n.safe=a,n.el.classList.toggle(`safe`,a),n.go.hidden=a);let c=Se[e]===1,l=t===`cooldown`,u=c?t===`ready`?g.go:l?String(Math.ceil(v.cooldownLeft)):g.block[t]:g.block.none,d=c?t:`none`;n.label.textContent!==u&&(n.label.textContent=u),n.state!==d&&(n.state=d,n.go.dataset.state=d,n.go.disabled=d!==`ready`&&d!==`cooldown`);let f=l?Math.round((1-v.cooldownLeft/v.cooldownTotal())*100)/100:1;n.p!==f&&(n.go.style.setProperty(`--p`,String(f)),n.p=f)}let a=0;for(let e=0;e<R.length;e++){let t=R[e],n=!1;if(e<k.length&&Z!==null&&!i){ge.set(ve[e],1,ye[e]),Z.worldToScreen(ge,_e);let r=innerWidth,i=innerHeight,o=_.edgeMargin,s=_e.z<=0;if(s||_e.x<o||_e.x>r-o||_e.y<o||_e.y>i-o){let e=_e.x-r/2,c=_e.y-i/2;s&&(e=-e,c=-c);let l=Math.min((r/2-o)/(Math.abs(e)||1e-6),(i/2-o)/(Math.abs(c)||1e-6));t.style.transform=`translate(${(r/2+e*l).toFixed(0)}px, ${(i/2+c*l).toFixed(0)}px) translate(-50%, -50%) rotate(${(Math.atan2(e,-c)*180/Math.PI).toFixed(0)}deg)`,n=!0,a++}}t.hidden===n&&(t.hidden=!n)}n.edgeArrows=a;let o=v.castLeft>0,s=f.player;if(Y.enabled!==o&&(Y.enabled=o,re.enabled=o),o){let t=v.progress(),n=_.castRadius*2;Y.setLocalPosition(s.x,.06,s.z),Y.setLocalScale(_.castRadius,1,_.castRadius),re.setLocalPosition(s.x,.05,s.z),re.setLocalScale(n*t,.02,n*t),Math.random()<e*20&&Q(`heal`,s.x+(Math.random()-.5)*1.6,.2,s.z+(Math.random()-.5)*1.6,0,0,.5)}if(X>0){X=Math.max(0,X-e);let t=1-X/_.departSeconds,n=_.pillarHeight*(.3+t),r=_.pillarRadius*2*(1-.6*t);ie.enabled=X>0,ie.setLocalPosition(se,n/2+t*4,ce),ie.setLocalScale(r,n,r),U.opacity=.7*(1-t),U.update()}else ie.enabled&&=!1;if(ue>0){ue=Math.max(0,ue-e);let t=ue<=_.fallSeconds;if(ae.enabled!==t&&(ae.enabled=t),t){let e=1-ue/_.fallSeconds,t=_.pillarHeight;ae.setLocalPosition(fe,t/2+(1-e)*t,pe),ae.setLocalScale(_.pillarRadius*2,t,_.pillarRadius*2),te.opacity=.75,te.update()}if(ue===0){ae.enabled=!1,rn.hidden=!1,rn.blinkLeft=r.invulnerable,de=_.ringSeconds,on(_.shake),n.pushed+=f.pushEnemies(fe,pe,r.pushRadius,r.pushDistance),Q(`dust`,fe,0,pe,0,0,1.6);for(let e=0;e<10;e++){let t=e/10*Math.PI*2;Q(`sparks`,fe+Math.cos(t)*.8,.4,pe+Math.sin(t)*.8,Math.cos(t)*2,Math.sin(t)*2,.7)}}}if(de>0){de=Math.max(0,de-e);let t=1-de/_.ringSeconds,n=.4+t*r.pushRadius;oe.enabled=de>0,oe.setLocalPosition(fe,.08,pe),oe.setLocalScale(n,1,n),G.opacity=.7*(1-t),G.update()}else oe.enabled&&=!1;rn.blinkLeft>0&&(rn.blinkLeft=Math.max(0,rn.blinkLeft-e))},replacesMarker:!1,labelWindow:()=>!1,status:()=>D>0?E:``,snapshot:()=>({defense:{},turret:{},extra:{teleport:{...n,alertsNow:k.map(e=>h.data.sectors[e.sector].id),banners:L.filter(e=>!e.el.hidden).map(e=>({text:e.shown,safe:e.safe,go:!e.go.hidden})),block:v.block(f.player.alive,M()),cooldownLeft:v.cooldownLeft,castLeft:v.castLeft,cooldownScale:v.cooldownScale,player:{x:f.player.x,z:f.player.z},shieldUntil:f.shieldUntil,tick:f.tick,message:D>0?E:``}}})}}}}var pi=Object.freeze({start:e=>`작전 시작 · ${e}`,next:(e,t)=>`${e}웨이브 · ${t}`,wave:(e,t,n)=>`${e}/${t} 웨이브 · 남은 적 ${n}`,won:`작전 성공`,lost:`작전 실패`,abandoned:`작전 중단`,abandonedNote:`화면을 벗어나 이번 판은 기록하지 않았습니다.`,survived:`생존 웨이브`,time:`시간`,kills:`처치`,built:`지은 시설`,cards:`선택 카드`,evolutions:`진화`,coins:`남은 코인`,none:`없음`,improved:`최고 기록 갱신!`,best:(e,t)=>`최고 기록 ${e}/${t}`,saving:`기록 저장 중…`,notSaved:`기록을 저장하지 못했습니다`,copy:`기록 복사`,copied:`복사됨`,again:`다시 하기`,campaign:`캠페인으로`,briefing:`작전 브리핑`,close:`닫기`,minutes:e=>`${Math.floor(e/60)}분 ${Math.round(e%60)}초`,facility:{mg:`기관총`,heavyMg:`중기관총`,autoCannon:`기관포`,grenade:`수류탄`,sandbag:`모래주머니`,wall:`벽`,reinforced:`강화벽`,antiArmor:`대전차`,mortar:`박격포`,turret:`로켓 포탑`,mgTurret:`기관총 포탑`}});function mi(e,t,n,r,i,a,o=je()){return{install(s){let{context:c,tx:l,economy:u,construction:d}=s,{sim:f}=c,p=le();if(p===null)throw Error(`The operation addon requires the assault addon installed first`);let m=I(o,n.district),h=o.districts.find(e=>e.id===n.district).name,g=new R(o,m),_=pi,v=e.territory();g.scatter=Fe(),g.rectOf=(e,t)=>{let n=v.sectorAt(e,t);if(n<0)return null;let r=v.data.sectors[n];return F(r.col,r.row,v.data.sectorSize,g.scatter.margin)},l.acquire(`op-assault-paused`,()=>{p.paused=!0,p.capture.gatesClosed=!0},()=>{p.paused=!1,p.capture.gatesClosed=!1});let y=[];f.records.forEach((e,t)=>{e.id.startsWith(`assault-wave-`)?y.push(t):e.id.startsWith(`apc-passenger-`)||f.retire(t)});let b=new Set(m.rings),x=t.arsenal(),S=e.walls(),C=t.antiArmor(),w=t.mortar(),T=t.turret(),E=t.bay(),D=t.launcher();for(let e of[E,D])e!==null&&(e.hidden=!0,e.blocked=!0);let O=()=>{if(x!==null)for(let e=0;e<=x.depot;e++)x.open[e]=+!!b.has(x.idOf(e));S!==null&&S.data.sites.forEach((e,t)=>{S.open[t]=+!!b.has(e.id)});for(let e of[C,w,T])e!==null&&e.data.sites.forEach((t,n)=>{e.open[n]=+!!b.has(t.id)})};O();let k=_.facility,A=new Map,j=a.built,M=()=>{let e=[];if(x!==null)for(let t=0;t<=x.depot;t++)e.push([x.idOf(t),x.tier[t],t===x.depot?k.grenade:[k.mg,k.heavyMg,k.autoCannon][Math.max(0,x.tier[t]-1)]]);S!==null&&S.data.sites.forEach((t,n)=>e.push([t.id,S.tier[n],[k.sandbag,k.wall,k.reinforced][Math.max(0,S.tier[n]-1)]]));for(let[t,n]of[[C,k.antiArmor],[w,k.mortar],[T,k.turret]])t!==null&&t.data.sites.forEach((r,i)=>e.push([r.id,+!!t.isBuilt(i),n]));for(let t of d.zones)e.push([t.id,+!!t.complete,k.mgTurret]);return e};for(let[e,t]of M())A.set(e,t);let N=()=>{for(let[e,t,n]of M())t>(A.get(e)??0)&&(A.set(e,t),j.push(n))},z=(e,t,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r},B=z(`section`,``);B.id=`op-result`,B.hidden=!0,B.setAttribute(`role`,`dialog`),document.body.append(B),l.own(`op-result`,()=>B.remove());let V=null,H=(e,t)=>{let n=()=>{t.textContent=_.copied},r=()=>{let t=z(`textarea`,``);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.append(t),t.select();try{document.execCommand(`copy`),n()}catch{}t.remove()};navigator.clipboard!==void 0&&window.isSecureContext?navigator.clipboard.writeText(e).then(n,r):r()},U=e=>{let t=g.total,i=g.time,o=be().evolutions.filter(e=>r.owned.includes(e.id)).map(e=>e.name),s=[[_.survived,`${g.survived()}/${t}`],[_.time,_.minutes(i)],[_.kills,String(g.kills)],[_.built,j.length===0?_.none:j.join(` → `)],[_.cards,`${r.picks}장`],[_.evolutions,o.length===0?_.none:o.join(`, `)],[_.coins,String(u.wallet.balance)]],c=z(`dl`,`op-rows`);for(let[e,t]of s)c.append(z(`dt`,``,e),z(`dd`,``,t));let l=z(`p`,`op-note`,e===`abandoned`?_.abandonedNote:_.saving),d=z(`button`,`op-button`,_.copy),f=z(`button`,`op-button primary`,_.again),p=z(`button`,`op-button quiet`,_.campaign);for(let e of[d,f,p])e.type=`button`;d.disabled=!0,f.addEventListener(`click`,()=>ee({kind:`operation`,district:n.district})),p.addEventListener(`click`,()=>ee({kind:`campaign`}));let m=z(`div`,`op-card`);if(m.append(z(`strong`,`op-title ${e}`,e===`won`?_.won:e===`lost`?_.lost:_.abandoned),z(`span`,`op-district`,h),c,l,z(`div`,`op-buttons`)),m.lastChild.append(d,f,p),B.replaceChildren(m),B.hidden=!1,e===`abandoned`){a.saved=!1;return}let v=``;Ve(e=>{let{next:a,improved:s}=L(e.operations[n.district],g.survived(),i);return v=P({run:a.runs,survived:g.survived(),seconds:i,built:j,cards:r.picks,evolutions:o,hardest:g.hardestWave(),coins:u.wallet.balance}),l.textContent=s?_.improved:_.best(a.bestWave,t),s&&l.classList.add(`improved`),{...e,operations:{...e.operations,[n.district]:a}}}).then(e=>{a.saved=e!==null,e===null&&(l.textContent=_.notSaved,v||=P({run:0,survived:g.survived(),seconds:i,built:j,cards:r.picks,evolutions:o,hardest:g.hardestWave(),coins:u.wallet.balance})),a.record=v,d.disabled=!1,d.addEventListener(`click`,()=>H(v,d))})},te=e=>{V===null&&(V=e,a.ended=e,f.hold(!0),U(e))},W=()=>{document.hidden&&V===null&&te(`abandoned`)};l.acquire(`op-visibility`,()=>document.addEventListener(`visibilitychange`,W),()=>document.removeEventListener(`visibilitychange`,W)),l.own(`op-hold`,()=>{V!==null&&f.hold(!1)});let G=f.c.timing.step,K=0;return{enemyDied:()=>{V===null&&g.kills++},tickEnded:()=>{if(V!==null)f.held||f.hold(!0);else{O(),N(),K=0;for(let e of y)f.recordSlots[e]>=0&&K++;if(g.step(G,K,f.player.alive,f.player.hp/Math.max(1,f.weapon.hp))){let e=m.goal;g.launches.forEach((t,n)=>{n<y.length&&f.launch(y[n],t.x,t.z,e.x+t.ox,e.z+t.oz,t.archetype)&&a.launched++}),K=g.launches.length}i.value=g.wave*o.cardProgressPerWave,a.phase=g.phase,a.wave=g.wave,(g.phase===`won`||g.phase===`lost`)&&te(g.phase)}},render:()=>{},replacesMarker:!1,labelWindow:()=>!1,status:()=>V===null?g.phase===`delay`?_.start(Math.ceil(g.left)):g.phase===`intermission`?_.next(g.wave+1,Math.ceil(g.left)):_.wave(g.wave,g.total,K):``,snapshot:()=>({defense:{},turret:{},extra:{operation:{district:n.district,rewardScale:n.rewardScale,xpScale:n.xpScale,...a,built:[...j],time:g.time,kills:g.kills,alive:K,wallet:u.wallet.balance}}})}}}}function hi(e,t=je()){return{install(n){let{context:r,tx:i}=n,{app:a,sim:o,scene:s}=r,l=a.graphicsDevice,u=t.briefing,d=ne(u.radius,me.presentation,!0),p=new c(l);p.setPositions(d.positions),p.setNormals(d.normals),p.setIndices(d.indices),p.update();let m=new w;m.useLighting=!1,m.diffuse.set(0,0,0),m.emissive.set(.55,.8,1),m.update();let h=c.fromGeometry(l,new N({halfExtents:new f(.5,.5),widthSegments:1,lengthSegments:1})),g=te(a,s.root,`op-briefing`,u.x,u.z,p,m,h);oe(g.canvas.getContext(`2d`),pi.briefing,null),g.texture.upload(),g.ring.enabled=!0,i.own(`op-briefing-ring`,()=>{g.ring.destroy(),g.texture.destroy(),g.labelMaterial.destroy(),p.destroy(),m.destroy(),h.destroy()});let _=document.createElement(`section`);_.id=`op-brief`,_.hidden=!0,_.setAttribute(`role`,`dialog`);let v=document.createElement(`div`);v.className=`mode-card`;let y=document.createElement(`div`);y.className=`mode-items`;let b=document.createElement(`button`);b.type=`button`,b.className=`mode-item quiet`,b.textContent=pi.close,v.append(y,b),_.append(v),document.body.append(_),i.own(`op-briefing-panel`,()=>_.remove());let x=!1,S=!1,C=()=>{S&&(S=!1,_.hidden=!0,o.hold(!1))};return b.addEventListener(`click`,C),i.own(`op-briefing-hold`,C),{enemyDied:()=>{},tickEnded:(n,r)=>{let i=r.alive&&(r.x-u.x)**2+(r.z-u.z)**2<=u.radius*u.radius;i&&!x&&!S&&!o.held&&(S=!0,o.hold(!0),_.hidden=!1,y.replaceChildren(),He().then(n=>{S&&z(y,t,{profile:n,unlocked:n=>De(n,e,t)},e=>ee({kind:`operation`,district:e}))})),x=i},render:()=>{},replacesMarker:!1,labelWindow:()=>!1,status:()=>``,snapshot:()=>({defense:{},turret:{},extra:{briefing:{open:S,inside:x,ring:g.ring.enabled}}})}}}}var gi=Object.freeze({red:[.74,.2,.15],white:[.88,.87,.84],steel:[.42,.45,.5],dark:[.2,.21,.23],concrete:[.56,.55,.52],hazard:[.95,.74,.18],base:1,top:.3,bands:5,leg:.14,brace:.06,plinth:.8,platformAt:.72});function _i(e,t,n,r){return Re([e[0],e[1],e[2]],[n,n],[n,n],t[1]-e[1],r,[t[0]-e[0],t[2]-e[2]])}function vi(e){let t=gi,n=t.plinth,r=t.bands,i=[],a=r=>t.base+(t.top-t.base)*(r-n)/(e-n);i.push(J([0,n/2,0],[2.4,n,2.4],t.concrete),J([0,n+.03,0],[2.5,.06,2.5],t.hazard),J([0,n+.06,0],[2.2,.06,2.2],t.dark)),i.push(J([1.05,n+.55,.65],[.5,1.1,.7],t.steel),J([1.31,n+.75,.65],[.02,.12,.3],t.hazard));for(let o=0;o<r;o++){let s=n+(e-n)*o/r,c=n+(e-n)*(o+1)/r,l=a(s),u=a(c),d=o%2==0?t.red:t.white;for(let e of[-1,1])for(let n of[-1,1])i.push(_i([e*l,s,n*l],[e*u,c,n*u],t.leg,d));i.push(J([0,c,u],[2*u,t.brace,t.brace],d),J([0,c,-u],[2*u,t.brace,t.brace],d),J([u,c,0],[t.brace,t.brace,2*u],d),J([-u,c,0],[t.brace,t.brace,2*u],d));for(let e of[-1,1])i.push(_i([-l,s,e*l],[u,c,e*u],t.brace,d),_i([l,s,e*l],[-u,c,e*u],t.brace,d)),i.push(_i([e*l,s,-l],[e*u,c,u],t.brace,d),_i([e*l,s,l],[e*u,c,-u],t.brace,d))}let o=n+(e-n)*t.platformAt,s=a(o)+.45;i.push(J([0,o,0],[2*s,.1,2*s],t.dark));for(let e of[-1,1])i.push(J([0,o+.4,e*s],[2*s,.05,.05],t.hazard),J([e*s,o+.4,0],[.05,.05,2*s],t.hazard));i.push(re(`x`,[s+.1,o+.75,0],.18,.3,12,t.white,.7),re(`x`,[s-.15,o+.75,0],.05,.4,6,t.steel));let c=n+(e-n)*.45,l=a(c);i.push(re(`z`,[0,c,-l-.25],.55,.25,12,t.white,.16),re(`z`,[0,c,-l-.05],.05,.3,6,t.steel));let u=e-.7,d=a(u)+.12;for(let e of[-1,1])i.push(J([0,u,e*d],[.32,1.1,.08],t.white),J([e*d,u,0],[.08,1.1,.32],t.white));return i.push(re(`y`,[0,e+1,0],.07,2,6,t.steel),J([0,e+.05,0],[2*t.top+.1,.1,2*t.top+.1],t.dark)),i}function yi(e){let t=gi,n=t.plinth,r=[];r.push(J([0,n/2,0],[2.4,n,2.4],t.concrete),J([0,n+.03,0],[2.5,.06,2.5],t.dark));let i=[[.25,.1],[.35,-.05],[.15,.2],[.4,.05]],a=0;for(let e of[-1,1])for(let o of[-1,1]){let s=1.1+.35*a,c=i[a++];r.push(_i([e*t.base,n,o*t.base],[e*t.base*.86+c[0],n+s,o*t.base*.86+c[1]],t.leg,t.red))}let o=Math.min(6,e*.6),s=1.6;for(let e of[-1,1])r.push(J([s+o/2,.08,e*.55],[o,.14,.14],t.white));for(let e=0;e<=6;e++)r.push(J([s+o*e/6,.08,0],[.08,.08,1.1],e%2==0?t.red:t.white));return r.push(re(`y`,[s+o+.6,.12,.8],.6,.18,12,t.white,.2),J([-1.4,.15,-1.3],[.5,.3,.4],t.steel),J([.6,.1,-1.6],[.7,.2,.3],t.dark)),r}var bi=Object.freeze({hint:`통신탑을 부숴라`,destroyed:`통신탑 파괴 · 남은 적을 처치하라`,held:`통신 지구 확보 · 습격 경고 30초 · 미니맵에 습격 방향`,lost:`통신탑 구역 상실 · 습격 경고 보상 해제`}),xi=Object.freeze({light:[1,.2,.15],beacon:5,height:9,ring:2.4,blinkHz:1.2,label:`rgb(255,120,100)`,blast:2,shake:.3});function Si(e,t,n=K()){return{install(r){let{context:i,tx:a}=r,{app:o,sim:s,scene:l}=i,d=e.territory(),p=le(),h=o.graphicsDevice,g=d.data.sectors.findIndex(e=>e.id===n.sector),_=s.records.findIndex(e=>e.id===n.record.id);if(g<0||_<0||s.archetype[_]!==`commsTower`)throw Error(`The communications tower record is missing from the world`);let v=[];s.records.forEach((e,t)=>{e.id.startsWith(`tower-reinf-`)&&(v.push(t),s.retire(t))});let y=n.reinforcement,b=n.record.x,x=n.record.z,S=s.c.timing.step,C=[];a.own(`tower-visuals`,()=>{for(let e=C.length-1;e>=0;e--)C[e].destroy()});let T=(e,t=!1)=>{let n=new w;return t?(n.useLighting=!1,n.diffuse.set(0,0,0),n.emissive.set(e[0],e[1],e[2])):n.diffuse.set(e[0],e[1],e[2]),n.update(),C.push(n),n},E=xi,D=T(E.light,!0),O=T(E.light,!0);O.emissiveIntensity=E.beacon,O.update();let k=new w;k.diffuseVertexColor=!0,k.diffuseVertexColorChannel=`rgb`,k.vertexColorGamma=!0,k.gloss=.3,k.update(),C.push(k);let A=(e,t)=>{let n=ce(t),r=new c(h);r.setPositions(n.positions),r.setNormals(n.normals),r.setColors32(n.colors),r.setIndices(n.indices),r.update(),C.push(r);let i=new m(e);return i.addComponent(`render`,{type:`asset`,meshInstances:[new u(r,k)],castShadows:!0}),i},j=new m(`comms-tower`);j.setLocalPosition(b,0,x),l.root.addChild(j),C.push(j);let M=A(`comms-tower-standing`,vi(E.height));j.addChild(M);let P=new m(`comms-tower-beacon`);P.addComponent(`render`,{type:`sphere`,material:O,castShadows:!1}),P.setLocalPosition(0,E.height+2.1,0),P.setLocalScale(.4,.4,.4),M.addChild(P);let F=A(`comms-tower-ruin`,yi(E.height));j.addChild(F),F.enabled=!1;let I=s.recordSlots[_]>=0,L=ne(E.ring,me.presentation,!0),R=new c(h);R.setPositions(L.positions),R.setNormals(L.normals),R.setIndices(L.indices),R.update(),C.push(R);let ee=c.fromGeometry(h,new N({halfExtents:new f(.5,.5),widthSegments:1,lengthSegments:1}));C.push(ee);let z=te(o,l.root,`comms-tower-hint`,b,x,R,D,ee);C.push(z.ring,z.texture,z.labelMaterial);let B=z.canvas.getContext(`2d`);B.clearRect(0,0,z.canvas.width,z.canvas.height),B.textAlign=`center`,B.textBaseline=`middle`,B.lineJoin=`round`,B.font=`800 40px system-ui, sans-serif`,B.lineWidth=9,B.strokeStyle=`rgb(12,17,20)`,B.fillStyle=E.label,B.strokeText(bi.hint,z.canvas.width/2,z.canvas.height/2),B.fillText(bi.hint,z.canvas.width/2,z.canvas.height/2),z.texture.upload(),z.label.setLocalPosition(0,E.height+1.5,0);let V=ke();a.acquire(`tower-reward`,()=>{},()=>{p!==null&&(p.warningFloor=0),V!==null&&(V.threat.on=!1)});let H=y.interval,U=``,G=0,K=d.states[g]===`CONTROLLED`,q=0;t.held=K;let J=e=>{U=e,G=n.statusSeconds};return{enemyDied:(e,n,r)=>{r===`commsTower`&&(t.destroyed++,J(bi.destroyed))},tickEnded:()=>{let e=s.recordSlots[_]>=0,r=d.states[g]===`CONTESTED`;if(e&&r){if(H-=S,H<=0){H=y.interval;let e=0;for(let n of v){if(e>=y.perWave)break;if(s.recordSlots[n]>=0||s.due[n]>=0)continue;let r=t.launches*2.39996%(Math.PI*2);s.launch(n,b+Math.cos(r)*y.radius,x+Math.sin(r)*y.radius,b,x,y.archetype)&&(e++,t.launches++)}e>0&&t.reinforcements++}}else H=y.interval;let i=d.states[g]===`CONTROLLED`;if(i!==K&&(K=i,t.held=i,J(i?bi.held:bi.lost)),p!==null&&(p.warningFloor=i?n.heldWarningSeconds:0),V!==null){let e=i&&p!==null&&(p.phase===W.Warning||p.phase===W.Active)&&p.approach>=0&&p.goals[p.target]!==null;if(V.threat.on=e,e){let e=p.data.approaches[p.approach],t=p.goals[p.target];V.threat.fromX=e.x,V.threat.fromZ=e.z,V.threat.toX=t.x,V.threat.toZ=t.z}}},render:e=>{q+=e,G>0&&(G=Math.max(0,G-e));let t=d.loaded[g]===1,n=d.states[g]===`CONTROLLED`,r=s.recordSlots[_]>=0;if(j.enabled!==t&&(j.enabled=t),I&&!r&&t){Q(`explosion`,b,0,x,0,0,E.blast);let e=Math.hypot(s.player.x-b,s.player.z-x);e<20&&on(E.shake*(1-e/20))}I=r,M.enabled!==r&&(M.enabled=r),F.enabled===r&&(F.enabled=!r),r&&(P.enabled=Math.sin(q*Math.PI*2*E.blinkHz)>-.2);let i=t&&!n&&d.current===g&&s.player.alive;z.ring.enabled!==i&&(z.ring.enabled=i)},replacesMarker:!1,labelWindow:()=>!1,status:()=>G>0?U:``,snapshot:()=>({defense:{},turret:{},extra:{tower:{...t,sector:d.states[g],alive:s.recordSlots[_]>=0,warningFloor:p?.warningFloor??0,threat:V?.threat.on??!1,hint:z.ring.enabled}}})}}}}var Ci=Object.freeze({margin:8,panels:[`minimap`,`minimap-legend`,`combat-hp`,`coin-counter`,`combat-status`,`diagnostics`,`settings-toggle`,`settings-menu`,`tutorial`,`card-hud`,`alert-stack`],layoutEvery:30,label:/^(zone-label-\d+|.+-label)$/});function wi(e,t,n,r){let i=0,a=0;e.l<t.l?i=t.l-e.l:e.r>t.r&&(i=t.r-e.r),e.t<t.t?a=t.t-e.t:e.b>t.b&&(a=t.b-e.b);for(let r of n){let n=e.l+i,o=e.r+i,s=e.t+a,c=e.b+a;if(o<=r.l||n>=r.r||c<=r.t||s>=r.b)continue;let l=r.r-n,u=r.b-s,d=r.l-o,f=0,p=0,m=1/0;o+l<=t.r&&l<m&&(m=l,f=l,p=0),c+u<=t.b&&u<m&&(m=u,f=0,p=u),n+d>=t.l&&-d<m&&(m=-d,f=d,p=0),m!==1/0&&(i+=f,a+=p)}r.dx=i,r.dy=a}function Ti(){return{install(e){let{context:t,tx:n}=e,{app:r,sim:i,scene:a}=t,o=Ci;document.body.classList.add(`city-ui`);let s=ni();n.own(`ui-art`,()=>{s(),document.body.classList.remove(`city-ui`),document.getElementById(`combat-hp`)?.style.removeProperty(`--hp`)});let c=r.root.findByName(`portrait-camera`),u=c?.camera??null,d=[],f=new Set,p=e=>{for(let t of e.children)!f.has(t)&&t.render&&o.label.test(t.name)&&(f.add(t),d.push({e:t,base:t.getLocalPosition().clone(),wrote:new l,moved:!1})),p(t)};n.own(`ui-art-labels`,()=>{for(let e of d)e.moved&&e.e.parent!==null&&e.e.setLocalPosition(e.base)});let m=[],h={l:0,t:0,r:0,b:0},g=()=>{m.length=0;for(let e of o.panels){let t=document.getElementById(e);if(t===null||t.hidden)continue;let n=t.getBoundingClientRect();n.width>0&&n.height>0&&m.push({l:n.left-o.margin,t:n.top-o.margin,r:n.right+o.margin,b:n.bottom+o.margin})}h.l=o.margin,h.t=o.margin,h.r=innerWidth-o.margin,h.b=innerHeight-o.margin},_=document.getElementById(`combat-hp`),v=0,y=-1,b=new l,x=new l,S=new l,C=new l,w={dx:0,dy:0},T={l:0,t:0,r:0,b:0};return{enemyDied:()=>{},tickEnded:()=>{},render:()=>{v<30&&p(a.root),v%o.layoutEvery===0&&g(),v++;let e=Math.max(0,Math.round(i.player.hp/i.weapon.hp*100));if(e!==y&&_!==null&&(_.style.setProperty(`--hp`,`${e}%`),y=e),u===null||c===null)return;let t=r.graphicsDevice.canvas.clientHeight||innerHeight;S.copy(c.right),C.copy(c.up);for(let e=0;e<d.length;e++){let n=d[e],r=n.e;if(!r.enabled||r.parent===null)continue;let i=r.getLocalPosition();if(n.moved&&!i.equals(n.wrote)&&(n.base.copy(i),n.moved=!1),r.setLocalPosition(n.base),b.copy(r.getPosition()),u.worldToScreen(b,x),x.z<=0||x.x<0||x.x>h.r+o.margin||x.y<0||x.y>h.b+o.margin){n.moved=!1;continue}let a=r.getScale(),s=a.x*.5,c=a.z*.5,l=t/(2*Math.tan(u.fov*Math.PI/360)*x.z);T.l=x.x-s*l,T.r=x.x+s*l,T.t=x.y-c*l,T.b=x.y+c*l,wi(T,h,m,w),w.dx===0&&w.dy===0?n.moved=!1:(b.x+=(S.x*w.dx-C.x*w.dy)/l,b.y+=(S.y*w.dx-C.y*w.dy)/l,b.z+=(S.z*w.dx-C.z*w.dy)/l,r.setPosition(b),n.wrote.copy(r.getLocalPosition()),n.moved=!0)}},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{uiArt:{labels:d.length}}})}}}}var Ei={status:`PROVISIONAL`,heal:30,lifetimeSeconds:25,pickupRadius:1.4,maxActive:6,defaultChance:.07,dropChance:{rifleman:.07,assault:.08,machineGunner:.15,sniper:.15,rpg:.15,grenadier:.15,heavyInfantry:.25,elite:.35,armoredVehicle:.6,apc:.45,heavyApc:.6,tank:1}};function Di(e){if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`Invalid s23_health data: expected object`);let t=e,n=[`status`,`heal`,`lifetimeSeconds`,`pickupRadius`,`maxActive`,`defaultChance`,`dropChance`];for(let e of Object.keys(t))if(!n.includes(e))throw Error(`Invalid s23_health data ${e}: unknown field`);let r=(e,n,r)=>{let i=t[e];if(typeof i!=`number`||!Number.isFinite(i)||i<n||i>r)throw Error(`Invalid s23_health data ${e}: expected ${n}..${r}`)};if(typeof t.status!=`string`||t.status===``)throw Error(`Invalid s23_health data status`);if(r(`heal`,1,1e3),r(`lifetimeSeconds`,1,600),r(`pickupRadius`,.2,10),r(`defaultChance`,0,1),!Number.isSafeInteger(t.maxActive)||t.maxActive<1||t.maxActive>64)throw Error(`Invalid s23_health data maxActive: expected integer 1..64`);let i=t.dropChance;if(typeof i!=`object`||!i||Array.isArray(i))throw Error(`Invalid s23_health data dropChance`);for(let[e,t]of Object.entries(i))if(typeof t!=`number`||!(t>=0&&t<=1))throw Error(`Invalid s23_health data dropChance.${e}: expected 0..1`);return e}function Oi(e){let t=(e^2654435769)>>>0;return t=Math.imul(t^t>>>16,2246822507)>>>0,t=Math.imul(t^t>>>13,3266489909)>>>0,t=(t^t>>>16)>>>0,t/4294967296}var ki=class{data;x;z;until;active;dropped=0;picked=0;expired=0;healed=0;skippedFull=0;lifeTicks;constructor(e,t){this.data=e;let n=e.maxActive;this.x=new Float64Array(n),this.z=new Float64Array(n),this.until=new Float64Array(n),this.active=new Uint8Array(n),this.lifeTicks=Math.max(1,Math.round(e.lifetimeSeconds/t))}chance(e){return this.data.dropChance[e]??this.data.defaultChance}enemyDied(e,t,n,r,i){if(Oi(e)>=this.chance(n))return!1;for(let e=0;e<this.active.length;e++)if(this.active[e]===0)return this.active[e]=1,this.x[e]=r,this.z[e]=i,this.until[e]=t+this.lifeTicks,this.dropped++,!0;return this.skippedFull++,!1}tickEnded(e,t,n,r,i,a){let o=this.data.pickupRadius*this.data.pickupRadius,s=0;for(let c=0;c<this.active.length;c++)this.active[c]!==0&&(e>=this.until[c]?(this.active[c]=0,this.expired++):s===0&&r&&i<a&&(this.x[c]-t)**2+(this.z[c]-n)**2<=o&&(this.active[c]=0,this.picked++,s=Math.min(this.data.heal,a-i),this.healed+=s));return s}},Ai=null;function ji(){return Ai??=Di(Ei)}var Mi=Object.freeze({bob:.12,bobHz:.9,spin:90,lift:.25,glow:[.25,.95,.45],glowSize:1.3,textSeconds:2,text:e=>`+${e} HP`});function Ni(e,t,n=ji()){return{install(r){let{context:i,tx:a}=r,{app:o,sim:s,scene:c}=i,l=Mi,d=o.graphicsDevice,f=new ki(n,s.c.timing.step),p=[];a.own(`health`,()=>{for(let e=p.length-1;e>=0;e--)p[e].destroy()});let h=H();p.push(h);let g=new w;g.useLighting=!1,g.diffuse.set(0,0,0),g.emissive.set(l.glow[0],l.glow[1],l.glow[2]),g.emissiveIntensity=1.6,g.opacity=.35,g.blendType=1,g.depthWrite=!1,g.update(),p.push(g);let _=e!==null&&e.entries[`item-medkit`]!==void 0?de(d,e,`item-medkit`,0):null;_&&p.push(_);let v=Array.from({length:n.maxActive},(e,t)=>{let n=new m(`health-${t}`);n.enabled=!1,c.root.addChild(n),p.push(n);let r=new m(`health-${t}-case`);_?r.addComponent(`render`,{type:`asset`,meshInstances:[new u(_,h)]}):(r.addComponent(`render`,{type:`box`,material:h}),r.setLocalScale(.6,.36,.42)),n.addChild(r);let i=new m(`health-${t}-glow`);return i.addComponent(`render`,{type:`cylinder`,material:g,castShadows:!1}),i.setLocalScale(l.glowSize,.02,l.glowSize),i.setLocalPosition(0,.03,0),n.addChild(i),{root:n,body:r}}),y=0,b=0,x=``;return{enemyDied:(e,t,n,r,i)=>{f.enemyDied(e,t,n,r,i)},tickEnded:(e,t)=>{let n=f.tickEnded(e,t.x,t.z,t.alive,s.player.hp,s.weapon.hp);if(n>0){let e=s.healPlayer(n);x=l.text(e),b=l.textSeconds;for(let e=0;e<6;e++){let n=e/6*Math.PI*2;Q(`heal`,t.x+Math.cos(n)*.5,.9,t.z+Math.sin(n)*.5,Math.cos(n)*.3,Math.sin(n)*.3)}}},render:e=>{y+=e,b>0&&(b=Math.max(0,b-e));let n=0;for(let e=0;e<v.length;e++){let t=v[e],r=f.active[e]===1;t.root.enabled!==r&&(t.root.enabled=r),r&&(n++,t.root.setLocalPosition(f.x[e],0,f.z[e]),t.body.setLocalPosition(0,l.lift+l.bob*Math.sin((y*l.bobHz+e*.3)*Math.PI*2),0),t.body.setLocalEulerAngles(0,(y*l.spin+e*50)%360,0))}t.dropped=f.dropped,t.picked=f.picked,t.healed=f.healed,t.active=n},replacesMarker:!1,labelWindow:()=>!1,snapshot:()=>({defense:{},turret:{},extra:{health:{...t}}}),status:()=>b>0?x:``}}}}var Pi=Object.freeze({hint:`: 미니맵 색 테두리 · 옆 구역부터 확보`,need:``,liberated:`CITY 01 해방 · 포병 지원 해금`,barrage:`포병 지원 포격`,unlocked:` 확보 · 시설 해금`}),Fi=Object.freeze([`droneBay`,`rocketDepot`,`rocketTurret`,`artillery`]);function Ii(e=kt,t=pe){let n=e=>{throw Error(`Invalid s18_city data: ${e}`)},r=e;(typeof r!=`object`||!r||Object.keys(r).sort().join()!==`artillery,districts,garrison,hq,outlines,status,statusSeconds,unlocks,waveTiers,waves`)&&n(`unknown or missing key`),(typeof r.status!=`string`||r.status.length===0)&&n(`status`),(r.districts===null||typeof r.districts!=`object`||Array.isArray(r.districts))&&n(`districts`);let i=new Set,a=new Set(t.sectors.map(e=>e.id)),o=Object.entries(r.districts).map(([e,t])=>{let r=t;(typeof r!=`object`||!r||Object.keys(r).sort().join()!==`name,sectors`)&&n(`districts.${e}: expected name and sectors`),(typeof r.name!=`string`||r.name.length===0)&&n(`districts.${e}.name`),(!Array.isArray(r.sectors)||r.sectors.length===0)&&n(`districts.${e}.sectors`);for(let t of r.sectors)(typeof t!=`string`||!a.has(t))&&n(`districts.${e}: unknown sector ${String(t)}`),i.has(t)&&n(`districts.${e}: sector ${String(t)} in two districts`),i.add(t);return{id:e,name:r.name,sectors:r.sectors}});for(let e of a)i.has(e)||n(`sector ${e} has no district`);(typeof r.hq!=`string`||!a.has(r.hq))&&n(`hq: unknown sector`);let s=o.find(e=>e.sectors.includes(r.hq));s.sectors.length!==1&&n(`hq: its district holds other sectors`);let c=r.unlocks;(typeof c!=`object`||!c||Object.keys(c).sort().join()!==[...Fi].sort().join())&&n(`unlocks: expected droneBay, rocketDepot, rocketTurret, artillery`);for(let e of Fi)o.some(t=>t.id===c[e])||n(`unlocks.${e}: unknown district ${String(c[e])}`);c.artillery!==s.id&&n(`unlocks.artillery: the HQ district unlocks the artillery`);let l=xe();(r.garrison===null||typeof r.garrison!=`object`)&&n(`garrison`);let u=Pe({archetypes:{...l.archetypes,...Te(),...Oe(),[fe]:K().hostile},garrison:{...l.garrison,...r.garrison},waves:r.waves});(!Array.isArray(r.waveTiers)||r.waveTiers.length!==u.waves.length||r.waveTiers[0]!==0)&&n(`waveTiers: one per wave, starting at 0`);let d=r.waveTiers;d.forEach((e,r)=>{(typeof e!=`number`||!Number.isSafeInteger(e)||r>0&&e<=d[r-1]||e>t.sectors.length)&&n(`waveTiers: ascending integers within the sector count`)});let f=r.outlines;(typeof f!=`object`||!f)&&n(`outlines`);for(let[e,t]of Object.entries(f))o.some(t=>t.id===e)||n(`outlines: unknown district ${e}`),(typeof t!=`string`||!/^#[0-9a-f]{6}$/.test(t))&&n(`outlines.${e}: expected #rrggbb`);for(let e of[`droneBay`,`rocketDepot`,`rocketTurret`])Object.hasOwn(f,c[e])||n(`outlines: the ${String(c[e])} district needs a colour`);return(typeof r.statusSeconds!=`number`||!(r.statusSeconds>=.5&&r.statusSeconds<=10))&&n(`statusSeconds`),{districts:o,hq:r.hq,unlocks:c,roster:u,waveTiers:d,statusSeconds:r.statusSeconds,artillery:jt(r.artillery),outlines:f}}function Li(e,t){let n=0;for(let r=0;r<e.length;r++)t>=e[r]&&(n=r);return n}function Ri(e,t,n,r){let i=e.states.length,a=new Int16Array(i).fill(-2),o=[];for(let t=0;t<i;t++)e.states[t]===`CONTROLLED`&&(a[t]=-1,o.push(t));let s=-1;for(let n=0;n<o.length&&s<0;n++){let r=o[n];if(t.has(r)&&e.states[r]!==`CONTROLLED`){s=r;break}for(let t of e.neighbours[r])a[t]===-2&&(a[t]=r,o.push(t))}if(s<0)return null;let c=s;for(;a[c]>=0&&e.states[a[c]]!==`CONTROLLED`;)c=a[c];if(e.states[c]===`LOCKED`){let t=n.find(e=>e.sector===c&&e.via===a[c])??n.find(t=>t.sector===c&&e.states[t.via]===`CONTROLLED`);return t===void 0?null:{x:t.x,z:t.z,sector:c}}let l=r[c];return l==null?null:{x:l.x,z:l.z,sector:c}}function zi(e,t,n,r,i){let a=e=>t[e]===`LOCKED`&&n.some(t=>t.sector===e)&&n.every(t=>t.sector!==e||t.requires>r),o=new Set([...e].filter(e=>!a(e)));if(o.size>0)return o;for(let n=0;n<t.length;n++)n!==i&&t[n]!==`CONTROLLED`&&!e.has(n)&&!a(n)&&o.add(n);return o}var Bi=Object.freeze({guide:[.35,.85,1],guideReach:4,warning:[.95,.25,.12],blast:[1,.5,.15],shell:.3,fall:.5,height:14,blastSeconds:.45});function Vi(e,t,n,r,i){let a=null;return{artillery:()=>a,install(o){let{context:s,tx:l}=o,{app:d,sim:f,scene:p}=s,h=d.graphicsDevice,g=e.territory(),_=t.bay(),v=t.launcher(),y=t.turret();if(_===null||v===null||y===null)throw Error(`The CITY 01 route requires the drone, rocket and turret addons installed first`);let b=le();b!==null&&l.acquire(`heavy-assaults`,()=>{b.heavyData=U()},()=>{b.heavyData=null}),b!==null&&l.acquire(`wave-scatter`,()=>{b.scatter=Fe()},()=>{b.scatter=null});let x=new Nt(n.artillery,f.c.timing.step);a=x;let S=f.participant,C={step:e=>{S?.step(e),x.step(e)}};l.acquire(`artillery-participant`,()=>{f.participant=C},()=>{f.participant=S});let T=g.sectorAt(0,0),E=g.data.sectors.findIndex(e=>e.id===n.hq),D=new Int16Array(g.data.sectors.length);n.districts.forEach((e,t)=>{for(let n of e.sectors)D[g.data.sectors.findIndex(e=>e.id===n)]=t});let O=e=>n.districts.findIndex(t=>t.id===e),k={droneBay:O(n.unlocks.droneBay),rocketDepot:O(n.unlocks.rocketDepot),rocketTurret:O(n.unlocks.rocketTurret)},A=new Uint8Array(n.districts.length),j=e=>`${n.districts[e].name}${Pi.need}`;_.blockedText=j(k.droneBay),v.blockedText=j(k.rocketDepot),y.blockedText=j(k.rocketTurret);let M=()=>{A.fill(0);let e=0;for(let t=0;t<g.states.length;t++)g.states[t]===`CONTROLLED`&&(A[D[t]]=1,t!==T&&e++);r.controlled=e,_.blocked=A[k.droneBay]===0,v.blocked=A[k.rocketDepot]===0,y.blocked=A[k.rocketTurret]===0,x.unlocked=g.states[E]===`CONTROLLED`};M();let N=ke();if(N!==null){N.highlight=E;for(let[e,t]of Object.entries(n.outlines))for(let r of n.districts[O(e)].sectors)N.outlines.push([g.data.sectors.findIndex(e=>e.id===r),t]);N.setLegend(Se,[...Object.entries(n.outlines).map(([e,t])=>({color:t,label:n.districts[O(e)].name.replace(` 지구`,``).replace(` 기지`,``)})),{color:Ce.highlight,label:`HQ`}])}let P=[{x:_.data.bay.x,z:_.data.bay.z,r:_.data.ringRadius,model:_,text:`${n.districts[k.droneBay].name}${Pi.hint}`},{x:v.data.depot.x,z:v.data.depot.z,r:v.data.ringRadius,model:v,text:`${n.districts[k.rocketDepot].name}${Pi.hint}`},...y.data.sites.map(e=>({x:e.x,z:e.z,r:y.data.ringRadius,model:y,text:`${n.districts[k.rocketTurret].name}${Pi.hint}`}))],F=``,I=ue(ae()),L=new Set,R=null,ee=-1,z=()=>{L.clear();let e=[_.blocked?k.droneBay:-1,v.blocked?k.rocketDepot:-1,y.blocked?k.rocketTurret:-1].filter(e=>e>=0);e.length===0&&!x.unlocked&&e.push(D[E]);for(let t=0;t<g.states.length;t++)e.includes(D[t])&&L.add(t);let t=L.size===0?L:zi(L,g.states,he.gates,r.controlled,T);R=t.size===0?null:Ri(g,t,he.gates,I)},B=e=>{let t=new w;return t.useLighting=!1,t.emissive.set(e[0],e[1],e[2]),t.diffuse.set(0,0,0),t.update(),t},V=B(Bi.warning),H=B(Bi.blast),te=B([.1,.12,.13]),W=ne(1,me.presentation,!0),G=new c(h);G.setPositions(W.positions),G.setNormals(W.normals),G.setIndices(W.indices),G.update();let K=ne(1,me.presentation,!1),q=new c(h);q.setPositions(K.positions),q.setNormals(K.normals),q.setIndices(K.indices),q.update();let J=ie([[0,0,0,1,1,1,1,1,1]]),Y=new c(h);Y.setPositions(J.positions),Y.setNormals(J.normals),Y.setColors32(J.colors),Y.setIndices(J.indices),Y.update();let re=[V,H,te,G,q,Y],oe=(e,t,n)=>(e.addComponent(`render`,{type:`asset`,meshInstances:[new u(t,n,e)]}),e.enabled=!1,p.root.addChild(e),re.push(e),e),X=Array.from({length:n.artillery.shells},(e,t)=>({warn:oe(new m(`artillery-warn-${t}`),G,V),shell:oe(new m(`artillery-shell-${t}`),Y,te),blast:oe(new m(`artillery-blast-${t}`),q,H),blastLeft:0,landing:0}));for(let e of X)e.shell.setLocalScale(Bi.shell,Bi.shell*2,Bi.shell);let se=ie(_e().map(e=>[...e.slice(0,6),...Bi.guide])),ce=new c(h);ce.setPositions(se.positions),ce.setNormals(se.normals),ce.setColors32(se.colors),ce.setIndices(se.indices),ce.update();let de=new w;de.diffuseVertexColor=!0,de.vertexColorGamma=!0,de.update(),re.push(ce,de);let fe=oe(new m(`city-guide`),ce,de);l.own(`city-visuals`,()=>{for(let e=re.length-1;e>=0;e--)re[e].destroy()});let pe=``,Z=0,ge=g.current,ve=ge>=0?D[ge]:-1,ye=x.calls,be=x.unlocked,xe=A.slice(),we=f.c.timing.step,Te=n.artillery.radius;return{enemyDied:()=>{},tickEnded:(e,t)=>{if(M(),g.stateRevision!==ee&&(ee=g.stateRevision,z()),F=``,t.alive){for(let e of P)if(e.model.blocked&&(t.x-e.x)**2+(t.z-e.z)**2<=e.r*e.r){F=e.text;break}}},render:e=>{if(x.unlocked&&!be)be=!0,pe=Pi.liberated,Z=n.statusSeconds*2;else if(Z<=0)for(let e=0;e<A.length;e++)A[e]===1&&xe[e]===0&&(e===k.droneBay||e===k.rocketDepot||e===k.rocketTurret)&&(pe=`${n.districts[e].name}${Pi.unlocked}`,Z=n.statusSeconds);if(xe.set(A),g.current!==ge){ge=g.current;let e=ge>=0?D[ge]:-1;e!==ve&&e>=0&&Z<=0&&(pe=n.districts[e].name,Z=n.statusSeconds*.7,i.districtFlashes++),ve=e}x.calls!==ye&&(ye=x.calls,i.barrages++,Z<=0&&(pe=Pi.barrage,Z=n.statusSeconds*.5)),Z>0&&(Z=Math.max(0,Z-e));let t=f.player,r=R,a=r!==null&&t.alive&&(r.x-t.x)**2+(r.z-t.z)**2>Bi.guideReach**2;fe.enabled!==a&&(fe.enabled=a),a&&r!==null&&(fe.setLocalPosition(t.x,.02,t.z),fe.setLocalEulerAngles(0,Math.atan2(r.x-t.x,r.z-t.z)*180/Math.PI,0)),ln.on=a,r!==null&&(ln.x=r.x,ln.z=r.z);let o=f.tick+f.accumulator/we;for(let t=0;t<X.length;t++){let n=X[t],r=x.landAt[t]>0;if(n.warn.enabled!==r&&(n.warn.enabled=r),r){n.landing=x.landAt[t],n.warn.setLocalPosition(x.x[t],.05,x.z[t]),n.warn.setLocalScale(Te,1,Te);let e=(x.landAt[t]-o)*we,r=e<=Bi.fall;n.shell.enabled!==r&&(n.shell.enabled=r),r&&n.shell.setLocalPosition(x.x[t],Math.max(.3,Bi.height*e/Bi.fall),x.z[t])}else n.shell.enabled&&(n.shell.enabled=!1),n.landing>0&&(n.landing=0,n.blastLeft=Bi.blastSeconds,n.blast.setLocalPosition(x.x[t],.06,x.z[t]));if(n.blastLeft>0){n.blastLeft=Math.max(0,n.blastLeft-e);let t=Te*(.3+.7*(1-n.blastLeft/Bi.blastSeconds));n.blast.setLocalScale(t,1,t)}n.blast.enabled!==n.blastLeft>0&&(n.blast.enabled=n.blastLeft>0)}},replacesMarker:!1,labelWindow:()=>!1,status:()=>Z>0?pe:F,snapshot:()=>({defense:{},turret:{},extra:{city:{controlled:r.controlled,tier:Li(n.waveTiers,r.controlled),hqHeld:x.unlocked,blocked:{droneBay:_.blocked,rocketDepot:v.blocked,rocketTurret:y.blocked},held:n.districts.filter((e,t)=>A[t]===1).map(e=>e.id),district:g.current>=0?n.districts[D[g.current]].id:null,artillery:{unlocked:x.unlocked,calls:x.calls,landed:x.landed,hits:x.hits,kills:x.kills,searches:x.searches},minimapHighlight:N===null?null:N.highlight,minimapOutlines:N===null?0:N.outlines.length,hint:F,guide:R===null?null:{...R,id:g.data.sectors[R.sector].id},arrow:fe.enabled,participant:f.participant===C,stats:{...i}}}})}}}}function Hi(){let e=[],t=new Set,n=r=>{if(typeof r!=`object`||!r||t.has(r))return;t.add(r);let i=r;typeof i.x==`number`&&typeof i.z==`number`&&e.push({x:i.x,z:i.z});for(let e of Array.isArray(r)?r:Object.values(i))n(e)};for(let e of[Ae(),we(),Ie(),Z(),Ee(),ye(),Ne(),ve(),Me(),je()])n(e);return e}function Ui(e,t=qi()){let n=new Map(pe.sectors.map(e=>[e.id,e.initial]));for(let t of e)n.set(t.id,t.state);return e=>t.districts.find(t=>t.id===e)?.sectors.some(e=>n.get(e)===`CONTROLLED`)??!1}function Wi(e,t=qi()){return n=>{let r=e();return t.districts.find(e=>e.id===n)?.sectors.some(e=>r.states[r.data.sectors.findIndex(t=>t.id===e)]===`CONTROLLED`)??!1}}function Gi(e=qi()){let t=U().extraSpecials;if(t.length!==e.waveTiers.length)throw Error(`Invalid s30_heavy data: extraSpecials needs one list per CITY 01 wave tier`);for(let n of t)for(let t of n)if(!Object.hasOwn(e.roster.hostiles,t))throw Error(`Invalid s30_heavy data: unknown archetype ${t}`);return t}var Ki=null;function qi(){return Ki===null&&(Ki=Ii()),Ki}async function Ji(e,t){let n=qi(),r={districtFlashes:0,barrages:0},i={controlled:0},a=Gi(n),o={...n.roster,pick:()=>n.roster.waves[Li(n.waveTiers,i.controlled)],heavy:()=>a[Li(n.waveTiers,i.controlled)]},s={bursts:0,reused:0,hits:0},c=document.querySelector(`#loading .loading-text`),l=await q(void 0,c===null?null:(e,t)=>{t>0&&(c.textContent=`불러오는 중… ${Math.floor(e/t*100)}%`)});G(l,l===null?[]:Hi());let u={drawn:0,groups:0,culled:0,hidden:0,frames:0},d={dropped:0,picked:0,healed:0,active:0},f={shown:!1,step:``,finished:!1,skipped:!1},p={alerts:0,casts:0,arrivals:0,cancels:0,pushed:0,minimapTaps:0,edgeArrows:0},m={reinforcements:0,launches:0,destroyed:0,held:!1},h={replans:0,planned:null,markerDraws:0},g={offers:0,picks:0,rerolls:0,open:!1,pending:0,owned:[],supportNear:!1},_=()=>l===null?In({shadows:0,frames:0}):[In({shadows:0,frames:0}),bn(l,u),qn(l,{swapped:0}),Xn({rings:0}),sr({live:0,emitted:0}),pr({shots:0,hits:0,misses:0,numbers:0}),wr({zones:0,bursts:0,guide:!1}),Ti(),Gt(Pn,{quality:`high`,active:!1})].reduceRight((e,t)=>Y(t,e)),v=B.operation,y={value:0},b={phase:``,wave:0,launched:0,built:[],ended:null,record:null,saved:null},x=()=>Y(It(s),Y(Ni(l,d),_()));return ge(e,t,{addon:v===null?(e,t)=>Y(Vi(e,t,n,i,r),Y(Si(e,m),Y(Ur(e,t,()=>i.controlled,g),Y(si(e,t,o,h),Y(fi(e,n,p),Y(Rr(()=>i.controlled,f),Y(hi(Wi(e.territory)),x()))))))):(e,t)=>Y(Ur(e,t,()=>y.value,g,void 0,{sectorPicks:!1,xpScale:v.xpScale}),Y(mi(e,t,v,g,y,b),x())),routeKeys:v===null?{city:`s18_city`,raid:`s27_raid`}:{city:`s18_city`,operation:`operations`},roster:o})}export{Bi as S18_LOOK,Pi as S18_TEXT,Fi as UNLOCKS,qi as cityDataOnce,Vi as createCityAddon,zi as guideTargets,Gi as heavyExtrasOnce,Wi as liveDistrictHeld,Ii as loadCityData,Ri as nextStep,Ji as prepareCityRoute,Ui as savedDistrictHeld,Li as tierOf};