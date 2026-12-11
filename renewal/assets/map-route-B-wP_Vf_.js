import{$t as e,Cn as t,E as n,Ht as r,O as i,Q as a,Qt as o,S as s,T as c,Tn as l,Tt as u,Wt as d,_t as f,a as p,bt as m,et as h,h as g,ht as _,mt as v,n as y,nt as b,rt as x,vn as S,vt as C,wn as w,x as T,xn as E,xt as D,yn as O}from"./acquisition-rrKGOVZ2.js";import{c as k,d as A,i as j,l as M,m as N,n as P,p as F,t as I}from"./plane-geometry-BSkFe-yg.js";import{a as L,c as R,i as ee,l as z,o as te,s as ne,t as re}from"./sprint2-CZ9U6C2x.js";var ie=class{static concentric(e,t){let n=[];n.push(0,0);let r=2*Math.PI/e/t;for(let t=1;t<=e;t++){let i=t/e,a=2*Math.PI*i,o=Math.max(1,Math.floor(a/r)),s=2*Math.PI/o;for(let e=0;e<o;e++){let t=e*s,r=i*Math.cos(t),a=i*Math.sin(t);n.push(r,a)}}return n}},B=class extends b{_shader=null;quadRender=null;cullMode=0;frontFace=0;blendState=D.NOBLEND;depthState=m.NODEPTH;stencilFront=null;stencilBack=null;viewport;scissor;set shader(e){this.quadRender?.destroy(),this.quadRender=null,this._shader=e,e&&(this.quadRender=new c(e))}get shader(){return this._shader}execute(){this.device.setDrawStates(this.blendState,this.depthState,this.cullMode,this.frontFace,this.stencilFront,this.stencilBack),this.quadRender?.render(this.viewport,this.scissor)}},ae=`none`,V=`lighting`,oe=`combine`,se=`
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
`,ce=`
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
`,H=class extends B{constructor(t,a,s={}){super(t),this.sourceTexture=a,this.premultiplyTexture=s.premultiplyTexture,i.get(t,o).set(`downsamplePS`,se),i.get(t,e).set(`downsamplePS`,ce);let c=s.boxFilter??!1,l=`${c?`Box`:``}-${s.premultiplyTexture?`Premultiply`:``}-${s.premultiplySrcChannel??``}-${s.removeInvalid?`RemoveInvalid`:``}`,u=new Map;c&&u.set(`BOXFILTER`,``),s.premultiplyTexture&&u.set(`PREMULTIPLY`,``),s.removeInvalid&&u.set(`REMOVE_INVALID`,``),u.set(`{PREMULTIPLY_SRC_CHANNEL}`,s.premultiplySrcChannel??`x`),this.shader=n.createShader(t,{uniqueName:`DownSampleShader:${l}`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`downsamplePS`,fragmentDefines:u}),this.sourceTextureId=t.scope.resolve(`sourceTexture`),this.premultiplyTextureId=t.scope.resolve(`premultiplyTexture`),this.sourceInvResolutionId=t.scope.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2)}setSourceTexture(e){this._sourceTexture=e,this.options.resizeSource=e}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.premultiplyTexture&&this.premultiplyTextureId.setValue(this.premultiplyTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},le=`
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
`,ue=`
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
`,U=class extends B{constructor(t,a){super(t),this.sourceTexture=a,i.get(t,o).set(`upsamplePS`,le),i.get(t,e).set(`upsamplePS`,ue),this.shader=n.createShader(t,{uniqueName:`UpSampleShader`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`upsamplePS`}),this.sourceTextureId=t.scope.resolve(`sourceTexture`),this.sourceInvResolutionId=t.scope.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2)}execute(){this.sourceTextureId.setValue(this.sourceTexture),this.sourceInvResolutionValue[0]=1/this.sourceTexture.width,this.sourceInvResolutionValue[1]=1/this.sourceTexture.height,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},de=class extends x{bloomTexture;blurLevel=16;bloomRenderTarget;textureFormat;renderTargets=[];constructor(e,t,n){super(e),this._sourceTexture=t,this.textureFormat=n,this.bloomRenderTarget=this.createRenderTarget(0),this.bloomTexture=this.bloomRenderTarget.colorBuffer}destroy(){this.destroyRenderPasses(),this.destroyRenderTargets()}destroyRenderTargets(e=0){for(let t=e;t<this.renderTargets.length;t++){let e=this.renderTargets[t];e.destroyTextureBuffers(),e.destroy()}this.renderTargets.length=0}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0}createRenderTarget(e){return new v({depth:!1,colorBuffer:new u(this.device,{name:`BloomTexture${e}`,width:1,height:1,format:this.textureFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})})}createRenderTargets(e){for(let t=0;t<e;t++){let e=t===0?this.bloomRenderTarget:this.createRenderTarget(t);this.renderTargets.push(e)}}calcMipLevels(e,t,n){return Math.floor(Math.log2(Math.min(e,t))-Math.log2(n))}createRenderPasses(e){let t=this.device,n=this._sourceTexture;for(let r=0;r<e;r++){let e=new H(t,n),i=this.renderTargets[r];e.init(i,{resizeSource:n,scaleX:.5,scaleY:.5}),e.setClearColor(w.BLACK),this.beforePasses.push(e),n=i.colorBuffer}n=this.renderTargets[e-1].colorBuffer;for(let r=e-2;r>=0;r--){let e=new U(t,n),i=this.renderTargets[r];e.init(i),e.blendState=D.ADDBLEND,this.beforePasses.push(e),n=i.colorBuffer}}onDisable(){this.renderTargets[0]?.resize(1,1),this.destroyRenderPasses(),this.destroyRenderTargets(1)}frameUpdate(){super.frameUpdate();let e=this.calcMipLevels(this._sourceTexture.width,this._sourceTexture.height,1),t=l.clamp(e,1,this.blurLevel);this.renderTargets.length!==t&&(this.destroyRenderPasses(),this.destroyRenderTargets(1),this.createRenderTargets(t),this.createRenderPasses(t))}},fe={composePS:`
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
`,composeDeclarationsPS:``,composeMainStartPS:``,composeMainEndPS:``},W={composePS:`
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
`,composeDeclarationsPS:``,composeMainStartPS:``,composeMainEndPS:``},pe=class extends B{sceneTexture=null;bloomIntensity=.01;_bloomTexture=null;_cocTexture=null;blurTexture=null;blurTextureUpscale=!1;_ssaoTexture=null;_toneMapping=0;_gradingEnabled=!1;gradingSaturation=1;gradingContrast=1;gradingBrightness=1;gradingTint=new w(1,1,1,1);_shaderDirty=!0;_vignetteEnabled=!1;vignetteInner=.5;vignetteOuter=1;vignetteCurvature=.5;vignetteIntensity=.3;vignetteColor=new w(0,0,0);_fringingEnabled=!1;fringingIntensity=10;_colorEnhanceEnabled=!1;colorEnhanceShadows=0;colorEnhanceHighlights=0;colorEnhanceVibrance=0;colorEnhanceDehaze=0;colorEnhanceMidtones=0;_taaEnabled=!1;_hdrScene=!0;_sharpness=.5;_gammaCorrection=1;_colorLUT=null;_colorLUT2=null;colorLUTIntensity=1;colorLUT2Intensity=1;colorLUTBlend=0;_key=``;_debug=null;_customComposeChunks=new Map([[`composeDeclarationsPS`,``],[`composeMainStartPS`,``],[`composeMainEndPS`,``]]);constructor(t){super(t),i.get(t,o).add(fe,!1),i.get(t,e).add(W,!1);let{scope:n}=t;this.sceneTextureId=n.resolve(`sceneTexture`),this.bloomTextureId=n.resolve(`bloomTexture`),this.cocTextureId=n.resolve(`cocTexture`),this.ssaoTextureId=n.resolve(`ssaoTexture`),this.blurTextureId=n.resolve(`blurTexture`),this.bloomIntensityId=n.resolve(`bloomIntensity`),this.bcsId=n.resolve(`brightnessContrastSaturation`),this.tintId=n.resolve(`tint`),this.vignetterParamsId=n.resolve(`vignetterParams`),this.vignetteColorId=n.resolve(`vignetteColor`),this.fringingIntensityId=n.resolve(`fringingIntensity`),this.sceneTextureInvResId=n.resolve(`sceneTextureInvRes`),this.sceneTextureInvResValue=new Float32Array(2),this.sharpnessId=n.resolve(`sharpness`),this.colorLUTId=n.resolve(`colorLUT`),this.colorLUT2Id=n.resolve(`colorLUT2`),this.colorLUTParams=new Float32Array(3),this.colorLUTParamsId=n.resolve(`colorLUTParams`),this.colorEnhanceParamsId=n.resolve(`colorEnhanceParams`),this.colorEnhanceMidtonesId=n.resolve(`colorEnhanceMidtones`)}set debug(e){this._debug!==e&&(this._debug=e,this._shaderDirty=!0)}get debug(){return this._debug}set colorLUT(e){this._colorLUT!==e&&(this._colorLUT=e,this._shaderDirty=!0,this._validateColorLUT(e,`colorLUT`))}get colorLUT(){return this._colorLUT}set colorLUT2(e){this._colorLUT2!==e&&(this._colorLUT2=e,this._shaderDirty=!0,this._validateColorLUT(e,`colorLUT2`))}get colorLUT2(){return this._colorLUT2}_validateColorLUT(e,t){}set bloomTexture(e){this._bloomTexture!==e&&(this._bloomTexture=e,this._shaderDirty=!0)}get bloomTexture(){return this._bloomTexture}set cocTexture(e){this._cocTexture!==e&&(this._cocTexture=e,this._shaderDirty=!0)}get cocTexture(){return this._cocTexture}set ssaoTexture(e){this._ssaoTexture!==e&&(this._ssaoTexture=e,this._shaderDirty=!0)}get ssaoTexture(){return this._ssaoTexture}set taaEnabled(e){this._taaEnabled!==e&&(this._taaEnabled=e,this._shaderDirty=!0)}get taaEnabled(){return this._taaEnabled}set gradingEnabled(e){this._gradingEnabled!==e&&(this._gradingEnabled=e,this._shaderDirty=!0)}get gradingEnabled(){return this._gradingEnabled}set vignetteEnabled(e){this._vignetteEnabled!==e&&(this._vignetteEnabled=e,this._shaderDirty=!0)}get vignetteEnabled(){return this._vignetteEnabled}set fringingEnabled(e){this._fringingEnabled!==e&&(this._fringingEnabled=e,this._shaderDirty=!0)}get fringingEnabled(){return this._fringingEnabled}set colorEnhanceEnabled(e){this._colorEnhanceEnabled!==e&&(this._colorEnhanceEnabled=e,this._shaderDirty=!0)}get colorEnhanceEnabled(){return this._colorEnhanceEnabled}set toneMapping(e){this._toneMapping!==e&&(this._toneMapping=e,this._shaderDirty=!0)}get toneMapping(){return this._toneMapping}set sharpness(e){this._sharpness!==e&&(this._sharpness=e,this._shaderDirty=!0)}get sharpness(){return this._sharpness}get isSharpnessEnabled(){return this._sharpness>0}set hdrScene(e){this._hdrScene!==e&&(this._hdrScene=e,this._shaderDirty=!0)}get hdrScene(){return this._hdrScene}postInit(){this.setClearColor(w.BLACK),this.setClearDepth(1),this.setClearStencil(0)}frameUpdate(){let t=+!(this.renderTarget??this.device.backBuffer).isColorBufferSrgb(0);this._gammaCorrection!==t&&(this._gammaCorrection=t,this._shaderDirty=!0);let s=i.get(this.device,this.device.isWebGPU?e:o);for(let[e,t]of this._customComposeChunks.entries()){let n=s.get(e);n!==t&&(this._customComposeChunks.set(e,n),this._shaderDirty=!0)}if(this._shaderDirty){this._shaderDirty=!1;let e=a[this._gammaCorrection],t=this._customComposeChunks,i=f(t.get(`composeDeclarationsPS`)??``),o=f(t.get(`composeMainStartPS`)??``),s=f(t.get(`composeMainEndPS`)??``),c=`${this.toneMapping}-${e}-${this.bloomTexture?`bloom`:`nobloom`}-${this.cocTexture?`dof`:`nodof`}-${this.blurTextureUpscale?`dofupscale`:``}-${this.ssaoTexture?`ssao`:`nossao`}-${this.gradingEnabled?`grading`:`nograding`}-${this.colorEnhanceEnabled?`colorenhance`:`nocolorenhance`}-${this.colorLUT?`colorlut`:`nocolorlut`}-${this.colorLUT2?`colorlut2`:`nocolorlut2`}-${this.vignetteEnabled?`vignette`:`novignette`}-${this.fringingEnabled?`fringing`:`nofringing`}-${this.taaEnabled?`taa`:`notaa`}-${this.isSharpnessEnabled?this._hdrScene?`cashdr`:`cas`:`nocas`}-${this._debug??``}-decl${i}-start${o}-end${s}`;if(this._key!==c){this._key=c;let t=new Map;t.set(`TONEMAP`,h[this.toneMapping]),t.set(`GAMMA`,e),this.bloomTexture&&t.set(`BLOOM`,!0),this.cocTexture&&t.set(`DOF`,!0),this.blurTextureUpscale&&t.set(`DOF_UPSCALE`,!0),this.ssaoTexture&&t.set(`SSAO`,!0),this.gradingEnabled&&t.set(`GRADING`,!0),this.colorEnhanceEnabled&&t.set(`COLOR_ENHANCE`,!0),this.colorLUT&&t.set(`COLOR_LUT`,!0),this.colorLUT&&this.colorLUT2&&t.set(`COLOR_LUT2`,!0),this.vignetteEnabled&&t.set(`VIGNETTE`,!0),this.fringingEnabled&&t.set(`FRINGING`,!0),this.taaEnabled&&t.set(`TAA`,!0),this.isSharpnessEnabled&&(t.set(`CAS`,!0),this._hdrScene&&t.set(`CAS_HDR`,!0)),this._debug&&t.set(`DEBUG_COMPOSE`,this._debug),this.shader=n.createShader(this.device,{uniqueName:`ComposeShader-${c}`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`composePS`,fragmentDefines:t})}}}execute(){let e=this.sceneTexture;this.sceneTextureId.setValue(e),this.sceneTextureInvResValue[0]=1/e.width,this.sceneTextureInvResValue[1]=1/e.height,this.sceneTextureInvResId.setValue(this.sceneTextureInvResValue),this._bloomTexture&&(this.bloomTextureId.setValue(this._bloomTexture),this.bloomIntensityId.setValue(this.bloomIntensity)),this._cocTexture&&(this.cocTextureId.setValue(this._cocTexture),this.blurTextureId.setValue(this.blurTexture)),this._ssaoTexture&&this.ssaoTextureId.setValue(this._ssaoTexture),this._gradingEnabled&&(this.bcsId.setValue([this.gradingBrightness,this.gradingContrast,this.gradingSaturation]),this.tintId.setValue([this.gradingTint.r,this.gradingTint.g,this.gradingTint.b])),this._colorEnhanceEnabled&&(this.colorEnhanceParamsId.setValue([this.colorEnhanceShadows,this.colorEnhanceHighlights,this.colorEnhanceVibrance,this.colorEnhanceDehaze]),this.colorEnhanceMidtonesId.setValue(this.colorEnhanceMidtones));let t=this._colorLUT;t&&(this.colorLUTParams[0]=this.colorLUTIntensity,this.colorLUTParams[1]=this.colorLUT2Intensity,this.colorLUTParams[2]=this.colorLUTBlend,this.colorLUTParamsId.setValue(this.colorLUTParams),this.colorLUTId.setValue(t),this._colorLUT2&&this.colorLUT2Id.setValue(this._colorLUT2)),this._vignetteEnabled&&(this.vignetterParamsId.setValue([this.vignetteInner,this.vignetteOuter,this.vignetteCurvature,this.vignetteIntensity]),this.vignetteColorId.setValue([this.vignetteColor.r,this.vignetteColor.g,this.vignetteColor.b])),this._fringingEnabled&&this.fringingIntensityId.setValue(this.fringingIntensity/1024),this.isSharpnessEnabled&&this.sharpnessId.setValue(l.lerp(-.125,-.2,this.sharpness)),super.execute()}},me=`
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
`,he=`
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
`,ge=`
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
`,_e=`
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
`,ve=class extends B{historyIndex=0;historyTexture=null;historyTextures=[];historyRenderTargets=[];constructor(t,a,s){super(t),this.sourceTexture=a,this.cameraComponent=s,i.get(t,o).set(`sampleCatmullRomPS`,me),i.get(t,e).set(`sampleCatmullRomPS`,he),i.get(t,o).set(`taaResolvePS`,ge),i.get(t,e).set(`taaResolvePS`,_e);let c=new Map;c.set(`QUALITY_HIGH`,!0),n.addScreenDepthChunkDefines(t,s.shaderParams,c),this.shader=n.createShader(t,{uniqueName:`TaaResolveShader`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`taaResolvePS`,fragmentDefines:c});let{scope:l}=t;this.sourceTextureId=l.resolve(`sourceTexture`),this.textureSizeId=l.resolve(`textureSize`),this.textureSize=new Float32Array(2),this.historyTextureId=l.resolve(`historyTexture`),this.viewProjPrevId=l.resolve(`matrix_viewProjectionPrevious`),this.viewProjInvId=l.resolve(`matrix_viewProjectionInverse`),this.jittersId=l.resolve(`jitters`),this.cameraParams=new Float32Array(4),this.cameraParamsId=l.resolve(`camera_params`),this.setup()}destroy(){this.renderTarget&&=(this.renderTarget.destroyTextureBuffers(),this.renderTarget.destroy(),null)}setup(){for(let e=0;e<2;++e)this.historyTextures[e]=new u(this.device,{name:`TAA-History-${e}`,width:4,height:4,format:this.sourceTexture.format,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1}),this.historyRenderTargets[e]=new v({colorBuffer:this.historyTextures[e],depth:!1});this.historyTexture=this.historyTextures[0],this.init(this.historyRenderTargets[0],{resizeSource:this.sourceTexture})}before(){this.sourceTextureId.setValue(this.sourceTexture),this.historyTextureId.setValue(this.historyTextures[1-this.historyIndex]),this.textureSize[0]=this.sourceTexture.width,this.textureSize[1]=this.sourceTexture.height,this.textureSizeId.setValue(this.textureSize);let e=this.cameraComponent.camera;this.viewProjPrevId.setValue(e._viewProjPrevious.data),this.viewProjInvId.setValue(e._viewProjInverse.data),this.jittersId.setValue(e._jitters),this.cameraParamsId.setValue(e.fillShaderParams(this.cameraParams))}update(){return this.historyIndex=1-this.historyIndex,this.historyTexture=this.historyTextures[this.historyIndex],this.renderTarget=this.historyRenderTargets[this.historyIndex],this.historyTexture}},ye=`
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
`,be=`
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
`,xe=class extends B{focusDistance;focusRange;constructor(t,a,s){super(t),this.cameraComponent=a,i.get(t,o).set(`cocPS`,ye),i.get(t,e).set(`cocPS`,be);let c=new Map;s&&c.set(`NEAR_BLUR`,``),n.addScreenDepthChunkDefines(t,a.shaderParams,c),this.shader=n.createShader(t,{uniqueName:`CocShader-${s}`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`cocPS`,fragmentDefines:c}),this.paramsId=t.scope.resolve(`params`),this.paramsValue=new Float32Array(3),this.cameraParams=new Float32Array(4),this.cameraParamsId=t.scope.resolve(`camera_params`)}execute(){let{paramsValue:e,focusRange:t}=this;e[0]=this.focusDistance+.001,e[1]=t,e[2]=1/t,this.paramsId.setValue(e);let n=this.cameraComponent.camera;this.cameraParamsId.setValue(n.fillShaderParams(this.cameraParams)),super.execute()}},Se=`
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
`,Ce=`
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
`,we=class extends B{blurRadiusNear=1;blurRadiusFar=1;_blurRings=3;_blurRingPoints=3;constructor(t,n,r,a){super(t),this.nearTexture=n,this.farTexture=r,this.cocTexture=a,i.get(t,o).set(`dofBlurPS`,Se),i.get(t,e).set(`dofBlurPS`,Ce);let{scope:s}=t;this.kernelId=s.resolve(`kernel[0]`),this.kernelCountId=s.resolve(`kernelCount`),this.blurRadiusNearId=s.resolve(`blurRadiusNear`),this.blurRadiusFarId=s.resolve(`blurRadiusFar`),this.nearTextureId=s.resolve(`nearTexture`),this.farTextureId=s.resolve(`farTexture`),this.cocTextureId=s.resolve(`cocTexture`)}set blurRings(e){this._blurRings!==e&&(this._blurRings=e,this.shader=null)}get blurRings(){return this._blurRings}set blurRingPoints(e){this._blurRingPoints!==e&&(this._blurRingPoints=e,this.shader=null)}get blurRingPoints(){return this._blurRingPoints}createShader(){this.kernel=new Float32Array(ie.concentric(this.blurRings,this.blurRingPoints));let e=this.kernel.length>>1,t=this.nearTexture!==null,i=new Map;i.set(`{KERNEL_COUNT}`,e),i.set(`{INV_KERNEL_COUNT}`,1/e),t&&i.set(`NEAR_BLUR`,``),this.shader=n.createShader(this.device,{uniqueName:`DofBlurShader-${e}-${t?`nearBlur`:`noNearBlur`}`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`dofBlurPS`,fragmentDefines:i})}execute(){this.shader||this.createShader(),this.nearTextureId.setValue(this.nearTexture),this.farTextureId.setValue(this.farTexture),this.cocTextureId.setValue(this.cocTexture),this.kernelId.setValue(this.kernel),this.kernelCountId.setValue(this.kernel.length>>1),this.blurRadiusNearId.setValue(this.blurRadiusNear),this.blurRadiusFarId.setValue(this.blurRadiusFar),super.execute()}},Te=class extends x{focusDistance=100;focusRange=50;blurRadius=1;blurRings=3;blurRingPoints=3;highQuality=!0;cocTexture=null;blurTexture=null;cocPass=null;farPass=null;blurPass=null;constructor(e,t,n,r,i,a){super(e),this.highQuality=i,this.cocPass=this.setupCocPass(e,t,n,a),this.beforePasses.push(this.cocPass);let o=i?n:r;this.farPass=this.setupFarPass(e,o,.5),this.beforePasses.push(this.farPass),this.blurPass=this.setupBlurPass(e,r,a,i?2:.5),this.beforePasses.push(this.blurPass)}destroy(){this.destroyRenderPasses(),this.cocPass=null,this.farPass=null,this.blurPass=null,this.destroyRT(this.cocRT),this.destroyRT(this.farRt),this.destroyRT(this.blurRt),this.cocRT=null,this.farRt=null,this.blurRt=null}destroyRenderPasses(){for(let e=0;e<this.beforePasses.length;e++)this.beforePasses[e].destroy();this.beforePasses.length=0}destroyRT(e){e&&(e.destroyTextureBuffers(),e.destroy())}setupCocPass(e,t,n,r){let i=r?53:52;this.cocRT=this.createRenderTarget(`CoCTexture`,i),this.cocTexture=this.cocRT.colorBuffer;let a=new xe(e,t,r);return a.init(this.cocRT,{resizeSource:n}),a.setClearColor(w.BLACK),a}setupFarPass(e,t,n){this.farRt=this.createRenderTarget(`FarDofTexture`,t.format);let r=new H(e,t,{boxFilter:!0,premultiplyTexture:this.cocTexture,premultiplySrcChannel:`r`});return r.init(this.farRt,{resizeSource:t,scaleX:n,scaleY:n}),r.setClearColor(w.BLACK),r}setupBlurPass(e,t,n,r){let i=this.farRt?.colorBuffer;this.blurRt=this.createRenderTarget(`DofBlurTexture`,t.format),this.blurTexture=this.blurRt.colorBuffer;let a=new we(e,n?t:null,i,this.cocTexture);return a.init(this.blurRt,{resizeSource:t,scaleX:r,scaleY:r}),a.setClearColor(w.BLACK),a}createTexture(e,t){return new u(this.device,{name:e,width:1,height:1,format:t,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1})}createRenderTarget(e,t){return new v({colorBuffer:this.createTexture(e,t),depth:!1,stencil:!1})}frameUpdate(){super.frameUpdate(),this.cocPass.focusDistance=this.focusDistance,this.cocPass.focusRange=this.focusRange,this.blurPass.blurRadiusNear=this.blurRadius,this.blurPass.blurRadiusFar=this.blurRadius*(this.highQuality?1:.5),this.blurPass.blurRings=this.blurRings,this.blurPass.blurRingPoints=this.blurRingPoints}},Ee=[],De=`uSceneDepthMap`,Oe=class extends b{viewBindGroups=[];linearDepthTexture;linearDepthClearValue=new w(0,0,0,0);constructor(e,t,n,r,i){super(e),this.scene=t,this.renderer=n,this.camera=r,this.setupRenderTarget(i)}destroy(){super.destroy(),this.camera.shaderParams.sceneDepthMapLinear=!1,this.renderTarget?.destroy(),this.renderTarget=null,this.linearDepthTexture?.destroy(),this.linearDepthTexture=null,this.viewBindGroups.forEach(e=>{e.defaultUniformBuffer.destroy(),e.destroy()}),this.viewBindGroups.length=0}setupRenderTarget(e){let{device:t}=this;this.linearDepthFormat=t.textureFloatRenderable?15:7,this.linearDepthTexture=u.createDataTexture2D(t,`SceneLinearDepthTexture`,1,1,this.linearDepthFormat);let n=new v({name:`PrepassRT`,colorBuffer:this.linearDepthTexture,depth:!0,samples:1});this.camera.shaderParams.sceneDepthMapLinear=!0,this.init(n,e)}after(){this.device.scope.resolve(De).setValue(this.linearDepthTexture)}execute(){let{renderer:e,scene:t,renderTarget:n}=this,r=this.camera.camera,i=t.layers.layerList,a=t.layers.subLayerEnabled,o=t.layers.subLayerList;for(let t=0;t<i.length;t++){let s=i[t];if(s.id===1)break;if(s.enabled&&a[t]&&s.camerasSet.has(r)){let i=s.getCulledInstances(r),a=o[t]?i.transparent:i.opaque;for(let e=0;e<a.length;e++){let t=a[e];t.material?.depthWrite&&Ee.push(t)}e.renderForwardLayer(r,n,null,void 0,1,this.viewBindGroups,{meshInstances:Ee}),Ee.length=0}}}frameUpdate(){super.frameUpdate();let{camera:e}=this;this.setClearDepth(e.clearDepthBuffer?1:void 0);let t;if(e.clearDepthBuffer){let n=e.farClip-Number.MIN_VALUE;t=this.linearDepthClearValue,this.linearDepthFormat===15?t.r=n:N.float2RGBA8(n,t)}this.setClearColor(t)}},ke=`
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
`,Ae=`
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
`,je=class extends B{constructor(t,a,s,c){super(t),this.sourceTexture=a,i.get(t,o).set(`depthAwareBlurPS`,ke),i.get(t,e).set(`depthAwareBlurPS`,Ae);let l=new Map;c&&l.set(`HORIZONTAL`,``),n.addScreenDepthChunkDefines(t,s.shaderParams,l),this.shader=n.createShader(t,{uniqueName:`DepthAware${c?`Horizontal`:`Vertical`}BlurShader`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`depthAwareBlurPS`,fragmentDefines:l});let u=this.device.scope;this.sourceTextureId=u.resolve(`sourceTexture`),this.sourceInvResolutionId=u.resolve(`sourceInvResolution`),this.sourceInvResolutionValue=new Float32Array(2),this.filterSizeId=u.resolve(`filterSize`)}execute(){this.filterSizeId.setValue(4),this.sourceTextureId.setValue(this.sourceTexture);let{width:e,height:t}=this.sourceTexture;this.sourceInvResolutionValue[0]=1/e,this.sourceInvResolutionValue[1]=1/t,this.sourceInvResolutionId.setValue(this.sourceInvResolutionValue),super.execute()}},Me=`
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
`,Ne=`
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
`,Pe=class extends B{radius=5;intensity=1;power=1;sampleCount=10;minAngle=5;randomize=!1;ssaoTexture;_scale=1;_blueNoise=new A(19);constructor(t,a,s,c){super(t),this.sourceTexture=a,this.cameraComponent=s,i.get(t,o).set(`ssaoPS`,Me),i.get(t,e).set(`ssaoPS`,Ne);let l=new Map;n.addScreenDepthChunkDefines(t,s.shaderParams,l),this.shader=n.createShader(t,{uniqueName:`SsaoShader`,attributes:{aPosition:r},vertexChunk:`quadVS`,fragmentChunk:`ssaoPS`,fragmentDefines:l});let u=this.createRenderTarget(`SsaoFinalTexture`);this.ssaoTexture=u.colorBuffer,this.init(u,{resizeSource:this.sourceTexture});let d=new w(0,0,0,0);if(this.setClearColor(d),c){let e=this.createRenderTarget(`SsaoTempTexture`),n=new je(t,u.colorBuffer,s,!0);n.init(e,{resizeSource:u.colorBuffer}),n.setClearColor(d);let r=new je(t,e.colorBuffer,s,!1);r.init(u,{resizeSource:u.colorBuffer}),r.setClearColor(d),this.afterPasses.push(n),this.afterPasses.push(r)}this.ssaoTextureId=t.scope.resolve(`ssaoTexture`),this.ssaoTextureSizeInvId=t.scope.resolve(`ssaoTextureSizeInv`)}destroy(){if(this.renderTarget?.destroyTextureBuffers(),this.renderTarget?.destroy(),this.renderTarget=null,this.afterPasses.length>0){let e=this.afterPasses[0].renderTarget;e?.destroyTextureBuffers(),e?.destroy()}this.afterPasses.forEach(e=>e.destroy()),this.afterPasses.length=0,super.destroy()}set scale(e){this._scale=e,this.scaleX=e,this.scaleY=e}get scale(){return this._scale}createRenderTarget(e){return new v({depth:!1,colorBuffer:u.createDataTexture2D(this.device,e,1,1,52)})}execute(){let{device:e,sourceTexture:t,sampleCount:n,minAngle:r,scale:i}=this,{width:a,height:o}=this.renderTarget.colorBuffer,s=e.scope;s.resolve(`uAspect`).setValue(a/o),s.resolve(`uInvResolution`).setValue([1/a,1/o]),s.resolve(`uSampleCount`).setValue([n,1/n]);let c=Math.sin(r*l.DEG_TO_RAD);s.resolve(`uMinHorizonAngleSineSquared`).setValue(c*c);let u=1/(n-.5)*10*2*3.141,d=this.radius/i,f=.1*d,p=2*(f*2*3.141)*this.intensity/n,m=.5*t.height;s.resolve(`uSpiralTurns`).setValue(10),s.resolve(`uAngleIncCosSin`).setValue([Math.cos(u),Math.sin(u)]),s.resolve(`uMaxLevel`).setValue(0),s.resolve(`uInvRadiusSquared`).setValue(1/(d*d)),s.resolve(`uBias`).setValue(.001),s.resolve(`uPeak2`).setValue(f*f),s.resolve(`uIntensity`).setValue(p),s.resolve(`uPower`).setValue(this.power),s.resolve(`uProjectionScaleRadius`).setValue(m*d),s.resolve(`uRandomize`).setValue(this.randomize?this._blueNoise.value():0),super.execute()}after(){this.ssaoTextureId.setValue(this.ssaoTexture);let e=this.sourceTexture;this.ssaoTextureSizeInvId.setValue([1/e.width,1/e.height])}},Fe=class{formats;stencil=!1;samples=1;sceneColorMap=!1;lastGrabLayerId=2;lastGrabLayerIsTransparent=!1;lastSceneLayerId=3;lastSceneLayerIsTransparent=!0;taaEnabled=!1;bloomEnabled=!1;ssaoType=ae;ssaoBlurEnabled=!0;prepassEnabled=!1;dofEnabled=!1;dofNearBlur=!1;dofHighQuality=!0},Ie=new Fe,Le=class extends x{app;prePass;scenePass;composePass;bloomPass;ssaoPass;taaPass;scenePassHalf;dofPass;_renderTargetScale=1;layersDirty=!1;cameraFrame;rt=null;constructor(e,t,n,r={}){super(e.graphicsDevice),this.app=e,this.cameraComponent=n,this.cameraFrame=t,this.options=this.sanitizeOptions(r),this.setupRenderPasses(this.options)}destroy(){this.reset()}reset(){this.sceneTexture=null,this.sceneTextureHalf=null,this.rt&&=(this.rt.destroyTextureBuffers(),this.rt.destroy(),null),this.rtHalf&&=(this.rtHalf.destroyTextureBuffers(),this.rtHalf.destroy(),null),this.beforePasses.forEach(e=>e.destroy()),this.beforePasses.length=0,this.prePass=null,this.scenePass=null,this.scenePassTransparent=null,this.colorGrabPass=null,this.composePass=null,this.bloomPass=null,this.ssaoPass=null,this.taaPass=null,this.afterPass=null,this.scenePassHalf=null,this.dofPass=null}sanitizeOptions(e){return e=Object.assign({},Ie,e),(e.taaEnabled||e.ssaoType!==`none`||e.dofEnabled)&&(e.prepassEnabled=!0),e}set renderTargetScale(e){this._renderTargetScale=e,this.scenePass&&(this.scenePass.scaleX=e,this.scenePass.scaleY=e)}get renderTargetScale(){return this._renderTargetScale}needsReset(e){let t=this.options;return e.ssaoType!==t.ssaoType||e.ssaoBlurEnabled!==t.ssaoBlurEnabled||e.taaEnabled!==t.taaEnabled||e.samples!==t.samples||e.stencil!==t.stencil||e.bloomEnabled!==t.bloomEnabled||e.prepassEnabled!==t.prepassEnabled||e.sceneColorMap!==t.sceneColorMap||e.dofEnabled!==t.dofEnabled||e.dofNearBlur!==t.dofNearBlur||e.dofHighQuality!==t.dofHighQuality||((e,t)=>e!==t&&(!(Array.isArray(e)&&Array.isArray(t))||e.length!==t.length||!e.every((e,n)=>e===t[n])))(e.formats,t.formats)}update(e){e=this.sanitizeOptions(e),(this.needsReset(e)||this.layersDirty)&&(this.layersDirty=!1,this.reset()),this.options=e,this.sceneTexture||this.setupRenderPasses(this.options)}createRenderTarget(e,t,n,r,i){let a=new u(this.device,{name:e,width:4,height:4,format:this.hdrFormat,mipmaps:!1,minFilter:1,magFilter:1,addressU:1,addressV:1});return new v({colorBuffer:a,depth:t,stencil:n,samples:r,flipY:i})}setupRenderPasses(e){let{device:t}=this,n=this.cameraComponent,r=n.renderTarget;this.hdrFormat=t.getRenderableHdrFormat(e.formats,!0,e.samples)||7,this._bloomEnabled=e.bloomEnabled&&this.hdrFormat!==7,this._sceneHalfEnabled=this._bloomEnabled||e.dofEnabled,n.shaderParams.ssaoEnabled=e.ssaoType===V;let i=!!r?.flipY;this.rt=this.createRenderTarget(`SceneColor`,!0,e.stencil,e.samples,i),this.sceneTexture=this.rt.colorBuffer,this._sceneHalfEnabled&&(this.rtHalf=this.createRenderTarget(`SceneColorHalf`,!1,!1,1,i),this.sceneTextureHalf=this.rtHalf.colorBuffer),this.sceneOptions={resizeSource:r,scaleX:this.renderTargetScale,scaleY:this.renderTargetScale},this.createPasses(e);let a=this.collectPasses();this.beforePasses=a.filter(e=>e!=null),this.updateCameraUseFlags()}updateCameraUseFlags(){let e=new Map,t=new Map;for(let n=0;n<this.beforePasses.length;n++){let r=this.beforePasses[n];if(r instanceof M){let n=r.renderActions;for(let r=0;r<n.length;r++){let i=n[r],a=i.camera;a&&(e.has(a)||e.set(a,i),t.set(a,i))}}}e.forEach(e=>{e.firstCameraUse=!0}),t.forEach(e=>{e.lastCameraUse=!0})}collectPasses(){return[this.prePass,this.ssaoPass,this.scenePass,this.colorGrabPass,this.scenePassTransparent,this.taaPass,this.scenePassHalf,this.bloomPass,this.dofPass,this.composePass,this.afterPass]}createPasses(e){this.setupScenePrepass(e),this.setupSsaoPass(e);let t=this.setupScenePass(e),n=this.setupTaaPass(e);this.setupSceneHalfPass(e,n),this.setupBloomPass(e,this.sceneTextureHalf),this.setupDofPass(e,this.sceneTexture,this.sceneTextureHalf),this.setupComposePass(e),this.setupAfterPass(e,t)}setupScenePrepass(e){if(e.prepassEnabled){let{app:e,device:t,cameraComponent:n}=this,{scene:r,renderer:i}=e;this.prePass=new Oe(t,r,i,n,this.sceneOptions)}}setupScenePassSettings(e){e.gammaCorrection=0,e.toneMapping=6}setupScenePass(e){let{app:t,device:n,cameraComponent:r}=this,{scene:i,renderer:a}=t,o=i.layers;this.scenePass=new M(n,o,i,a),this.setupScenePassSettings(this.scenePass),this.scenePass.init(this.rt,this.sceneOptions);let s=e.sceneColorMap?e.lastGrabLayerId:e.lastSceneLayerId,c=e.sceneColorMap?e.lastGrabLayerIsTransparent:e.lastSceneLayerIsTransparent,l={lastAddedIndex:0,clearRenderTarget:!0};return l.lastAddedIndex=this.scenePass.addLayers(o,r,l.lastAddedIndex,l.clearRenderTarget,s,c),l.clearRenderTarget=!1,e.sceneColorMap&&(this.colorGrabPass=new F(n),this.colorGrabPass.source=this.rt,this.scenePassTransparent=new M(n,o,i,a),this.setupScenePassSettings(this.scenePassTransparent),this.scenePassTransparent.init(this.rt),l.lastAddedIndex=this.scenePassTransparent.addLayers(o,r,l.lastAddedIndex,l.clearRenderTarget,e.lastSceneLayerId,e.lastSceneLayerIsTransparent),this.scenePassTransparent.rendersAnything||(this.scenePassTransparent.destroy(),this.scenePassTransparent=null),this.scenePassTransparent&&e.prepassEnabled&&(this.scenePassTransparent.depthStencilOps.storeDepth=!0)),l}setupSsaoPass(e){let{ssaoBlurEnabled:t,ssaoType:n}=e,{device:r,cameraComponent:i}=this;n!==`none`&&(this.ssaoPass=new Pe(r,this.sceneTexture,i,t))}setupSceneHalfPass(e,t){this._sceneHalfEnabled&&(this.scenePassHalf=new H(this.device,this.sceneTexture,{boxFilter:!0,removeInvalid:!0}),this.scenePassHalf.name=`RenderPassSceneHalf`,this.scenePassHalf.init(this.rtHalf,{resizeSource:t,scaleX:.5,scaleY:.5}),this.scenePassHalf.setClearColor(w.BLACK))}setupBloomPass(e,t){this._bloomEnabled&&(this.bloomPass=new de(this.device,t,this.hdrFormat))}setupDofPass(e,t,n){e.dofEnabled&&(this.dofPass=new Te(this.device,this.cameraComponent,t,n,e.dofHighQuality,e.dofNearBlur))}setupTaaPass(e){let t=this.sceneTexture;return e.taaEnabled&&(this.taaPass=new ve(this.device,this.sceneTexture,this.cameraComponent),t=this.taaPass.historyTexture),t}setupComposePass(e){this.composePass=new pe(this.device),this.composePass.bloomTexture=this.bloomPass?.bloomTexture,this.composePass.hdrScene=this.hdrFormat!==7,this.composePass.taaEnabled=e.taaEnabled,this.composePass.cocTexture=this.dofPass?.cocTexture,this.composePass.blurTexture=this.dofPass?.blurTexture,this.composePass.blurTextureUpscale=!this.dofPass?.highQuality;let t=this.cameraComponent.renderTarget;this.composePass.init(t),this.composePass.ssaoTexture=e.ssaoType===`combine`?this.ssaoPass.ssaoTexture:null}setupAfterPass(e,t){let{app:n,cameraComponent:r}=this,{scene:i,renderer:a}=n,o=i.layers,s=r.renderTarget;this.afterPass=new M(this.device,o,i,a),this.afterPass.init(s),this.afterPass.addLayers(o,r,t.lastAddedIndex,t.clearRenderTarget)}frameUpdate(){this.layersDirty&&this.cameraFrame.update(),super.frameUpdate();let e=this.taaPass?.update()??this.rt.colorBuffer;this.composePass.sceneTexture=e,this.scenePassHalf?.setSourceTexture(e)}},Re=class{_enabled=!0;rendering={renderFormats:[18,12,14],stencil:!1,renderTargetScale:1,samples:1,sceneColorMap:!1,sceneDepthMap:!1,toneMapping:0,sharpness:0};ssao={type:ae,blurEnabled:!0,randomize:!1,intensity:.5,radius:30,samples:12,power:6,minAngle:10,scale:1};bloom={intensity:0,blurLevel:16};grading={enabled:!1,brightness:1,contrast:1,saturation:1,tint:new w(1,1,1,1)};colorLUT={texture:null,intensity:1,texture2:null,intensity2:1,blend:0};vignette={intensity:0,inner:.5,outer:1,curvature:.5,color:new w(0,0,0)};taa={enabled:!1,jitter:1};fringing={intensity:0};colorEnhance={enabled:!1,shadows:0,highlights:0,vibrance:0,midtones:0,dehaze:0};dof={enabled:!1,nearBlur:!1,focusDistance:100,focusRange:10,blurRadius:3,blurRings:4,blurRingPoints:5,highQuality:!0};debug=null;options=new Fe;renderPassCamera=null;constructor(e,t){this.app=e,this.cameraComponent=t,this.updateOptions(),this.enable(),this.cameraLayersChanged=t.on(`set:layers`,()=>{this.renderPassCamera&&(this.renderPassCamera.layersDirty=!0)})}destroy(){this.disable(),this.cameraLayersChanged.off()}enable(){this.renderPassCamera=this.createRenderPass(),this.cameraComponent.framePasses=[this.renderPassCamera]}disable(){let e=this.cameraComponent;e.framePasses?.forEach(e=>{e.destroy()}),e.framePasses=[],e.rendering=null,e.jitter=0,e.shaderParams.ssaoEnabled=!1,this.renderPassCamera=null}createRenderPass(){return new Le(this.app,this,this.cameraComponent,this.options)}set enabled(e){this._enabled!==e&&(e?this.enable():this.disable(),this._enabled=e)}get enabled(){return this._enabled}updateOptions(){let{options:e,rendering:t,bloom:n,taa:r,ssao:i}=this;e.stencil=t.stencil,e.samples=t.samples,e.sceneColorMap=t.sceneColorMap,e.prepassEnabled=t.sceneDepthMap,e.bloomEnabled=n.intensity>0,e.taaEnabled=r.enabled,e.ssaoType=i.type,e.ssaoBlurEnabled=i.blurEnabled,e.formats=t.renderFormats.slice(),e.dofEnabled=this.dof.enabled,e.dofNearBlur=this.dof.nearBlur,e.dofHighQuality=this.dof.highQuality}update(){if(!this._enabled)return;let e=this.cameraComponent,{options:t,renderPassCamera:n,rendering:r,bloom:i,grading:a,colorEnhance:o,vignette:s,fringing:c,taa:u,ssao:d}=this;this.updateOptions(),n.update(t);let{composePass:f,bloomPass:p,ssaoPass:m,dofPass:h}=n;n.renderTargetScale=l.clamp(r.renderTargetScale,.1,1),f.toneMapping=r.toneMapping,f.sharpness=r.sharpness,t.bloomEnabled&&p&&(f.bloomIntensity=i.intensity,p.blurLevel=i.blurLevel),t.dofEnabled&&(h.focusDistance=this.dof.focusDistance,h.focusRange=this.dof.focusRange,h.blurRadius=this.dof.blurRadius,h.blurRings=this.dof.blurRings,h.blurRingPoints=this.dof.blurRingPoints),t.ssaoType!==`none`&&(m.intensity=d.intensity,m.power=d.power,m.radius=d.radius,m.sampleCount=d.samples,m.minAngle=d.minAngle,m.scale=d.scale,m.randomize=d.randomize),f.gradingEnabled=a.enabled,a.enabled&&(f.gradingSaturation=a.saturation,f.gradingBrightness=a.brightness,f.gradingContrast=a.contrast,f.gradingTint=a.tint),f.colorLUT=this.colorLUT.texture,f.colorLUTIntensity=this.colorLUT.intensity,f.colorLUT2=this.colorLUT.texture2,f.colorLUT2Intensity=this.colorLUT.intensity2,f.colorLUTBlend=this.colorLUT.blend,f.vignetteEnabled=s.intensity>0,f.vignetteEnabled&&(f.vignetteInner=s.inner,f.vignetteOuter=s.outer,f.vignetteCurvature=s.curvature,f.vignetteIntensity=s.intensity,f.vignetteColor.copy(s.color)),f.fringingEnabled=c.intensity>0,f.fringingEnabled&&(f.fringingIntensity=c.intensity),f.colorEnhanceEnabled=o.enabled,o.enabled&&(f.colorEnhanceShadows=o.shadows,f.colorEnhanceHighlights=o.highlights,f.colorEnhanceVibrance=o.vibrance,f.colorEnhanceMidtones=o.midtones,f.colorEnhanceDehaze=o.dehaze),e.jitter=u.enabled?u.jitter:0,f.debug=this.debug,f.debug===`ssao`&&t.ssaoType===`none`&&(f.debug=null),f.debug===`vignette`&&!f.vignetteEnabled&&(f.debug=null)}},ze={status:`PROVISIONAL (S36: every hostile archetype in one file, moved from s11_enemies, s14_armor, s15_transport, s17_tank and the combat rifleman; values unchanged, wallFactor dropped with the walls)`,archetypes:{rifleman:{hp:30,damage:5,interval:1,range:7,speed:2,attack:`direct`,windup:0,splash:0,lock:0},assault:{hp:30,damage:5,interval:.6,range:2,speed:3.2,attack:`direct`,windup:0,splash:0,lock:0},machineGunner:{hp:70,damage:2,interval:.15,range:8,speed:1.6,attack:`direct`,windup:0,splash:0,lock:0},sniper:{hp:25,damage:30,interval:4,range:16,speed:1.8,attack:`aimed`,windup:1.5,splash:1,lock:.6},heavyInfantry:{hp:160,damage:8,interval:.8,range:2.5,speed:2.2,attack:`direct`,windup:0,splash:0,lock:0},rpg:{hp:40,damage:30,interval:4.5,range:12,speed:2,attack:`lobbed`,windup:.8,splash:1.6,lock:0},grenadier:{hp:40,damage:20,interval:3.5,range:10,speed:2,attack:`lobbed`,windup:1.3,splash:2.4,lock:0},elite:{hp:110,damage:7,interval:.4,range:2,speed:3.8,attack:`direct`,windup:0,splash:0,lock:0},armoredVehicle:{hp:360,damage:3,interval:.25,range:9,speed:2,attack:`direct`,windup:0,splash:0,lock:0,armor:.75},apc:{hp:380,damage:2,interval:.3,range:8,speed:2.6,attack:`direct`,windup:0,splash:0,lock:0,armor:.7},heavyApc:{hp:950,damage:4,interval:.3,range:9,speed:2,attack:`direct`,windup:0,splash:0,lock:0,armor:.8},tank:{hp:1400,damage:35,interval:5,range:14,speed:1.6,attack:`lobbed`,windup:1.2,splash:2.2,lock:0,armor:.85}},transport:{carriers:{apc:[`assault`,`assault`,`assault`,`assault`],heavyApc:[`assault`,`assault`,`assault`,`assault`,`heavyInfantry`,`heavyInfantry`]},unloadRange:9,scatter:1.4,passengerSlots:12}};function Be(e=ze){let t=e=>{throw Error(`Invalid enemies data: ${e}`)},n=(e,n)=>((typeof e!=`object`||!e||Array.isArray(e))&&t(`${n}: expected object`),e),r=n(e,`root`);Object.keys(r).sort().join()!==`archetypes,status,transport`&&t(`unknown or missing key`),(typeof r.status!=`string`||r.status.length===0)&&t(`status`);let i={};for(let[e,a]of Object.entries(n(r.archetypes,`archetypes`))){te.includes(e)||t(`unknown archetype ${e}`);try{i[e]=R(a)}catch(n){t(`${e}: ${n.message}`)}}for(let e of te)Object.hasOwn(i,e)||t(`missing archetype ${e}`);let a=n(r.transport,`transport`);Object.keys(a).sort().join()!==`carriers,passengerSlots,scatter,unloadRange`&&t(`transport: unknown or missing key`);let o={},s=0;for(let[e,r]of Object.entries(n(a.carriers,`transport.carriers`))){(!Object.hasOwn(i,e)||!((i[e].armor??0)>0))&&t(`carriers: ${e} is not an armored archetype`),(!Array.isArray(r)||r.length<1||r.length>8)&&t(`carriers.${e}: expected 1..8 passengers`);for(let n of r)(typeof n!=`string`||!Object.hasOwn(i,n)||Object.hasOwn(a.carriers,n))&&t(`carriers.${e}: unknown or carrier passenger ${String(n)}`);o[e]=r,s=Math.max(s,r.length)}let c=(e,n,r,i)=>((typeof e!=`number`||!Number.isFinite(e)||e<r||e>i)&&t(`${n}: expected a number in ${r}..${i}`),e),l=c(a.unloadRange,`unloadRange`,2,20),u=c(a.scatter,`scatter`,0,3),d=c(a.passengerSlots,`passengerSlots`,1,32);return(!Number.isSafeInteger(d)||d<s)&&t(`passengerSlots: an integer at least the largest crew`),{hostiles:i,transport:{unloadRange:l,scatter:u,carriers:o},passengerSlots:d}}var Ve=null;function He(){return Ve??=Be()}var Ue=Object.freeze({gridMax:8,wavesMax:6,groupCountMax:60,propsMax:24,levelMax:999}),We=/^m\d{2}_[a-z0-9_]+$/,Ge=/^[a-z][a-z0-9_]*$/,Ke=e=>t=>{throw Error(`Invalid ${e}: ${t}`)},qe=(e,t,n)=>((typeof e!=`object`||!e||Array.isArray(e))&&n(`${t}: expected object`),e),Je=(e,t,n,r)=>{for(let i of Object.keys(e))t.includes(i)||r(`${n}: unknown key ${i}`);for(let i of t)Object.hasOwn(e,i)||r(`${n}: missing key ${i}`)},Ye=(e,t,n)=>((typeof e!=`string`||e.length===0)&&n(`${t}: expected text`),e),Xe=(e,t,n)=>e===null?null:Ye(e,t,n),Ze=(e,t,n,r,i)=>((!Number.isSafeInteger(e)||e<n||e>r)&&i(`${t}: expected an integer in ${n}..${r}`),e),Qe=(e,t,n,r,i)=>((typeof e!=`number`||!Number.isFinite(e)||e<n||e>r)&&i(`${t}: expected a number in ${n}..${r}`),e),$e=(e,t,n)=>((!Array.isArray(e)||e.length!==3)&&n(`${t}: expected [r, g, b]`),e.forEach((e,r)=>Qe(e,`${t}[${r}]`,0,1,n)),e),et=(e,t,n,r)=>{(!Array.isArray(e)||e.length!==2)&&r(`${n}: expected [col, row]`);let i=e;return[Ze(i[0],`${n}[0]`,0,t[0]-1,r),Ze(i[1],`${n}[1]`,0,t[1]-1,r)]},tt=e=>`${e[0]},${e[1]}`;function nt(e,t,n,r=Ke(`wave`)){(!Array.isArray(e)||e.length===0||e.length%2!=0)&&r(`${n}: expected [archetype, count, ...]`);let i=[];for(let a=0;a<e.length;a+=2){let o=e[a];(typeof o!=`string`||!t.has(o))&&r(`${n}[${a}]: unknown archetype ${String(o)}`),i.push({archetype:o,count:Ze(e[a+1],`${n}[${a+1}]`,1,Ue.groupCountMax,r)})}return i}function rt(e,t){let n=Ke(`map data`),r=qe(e,`map`,n);Je(r,[`id`,`name`,`order`,`recommendedLevel`,`grid`,`startZone`,`bossZone`,`theme`,`zones`,`enemySkin`,`signatureEnemy`,`hazard`,`boss`],`map`,n);let i=Ye(r.id,`id`,n);We.test(i)||n(`id ${i}: expected mNN_name`);let a=Ke(`map data ${i}`);(!Array.isArray(r.grid)||r.grid.length!==2)&&a(`grid: expected [cols, rows]`);let o=[Ze(r.grid[0],`grid[0]`,1,Ue.gridMax,a),Ze(r.grid[1],`grid[1]`,1,Ue.gridMax,a)],s=et(r.startZone,o,`startZone`,a),c=et(r.bossZone,o,`bossZone`,a);o[0]*o[1]>1&&tt(s)===tt(c)&&a(`bossZone: must differ from startZone`);let l=Ye(r.theme,`theme`,a);Object.hasOwn(t.themes,l)||a(`theme: unknown theme ${l}`);let u=t.themes[l].propSets;Array.isArray(r.zones)||a(`zones: expected array`);let d=new Set,f=[];return r.zones.forEach((e,n)=>{let r=qe(e,`zones[${n}]`,a);Je(r,[`cell`,`waves`,`props`],`zones[${n}]`,a);let i=et(r.cell,o,`zones[${n}].cell`,a),c=tt(i);c===tt(s)&&a(`zones[${n}]: the start zone has no entry`),d.has(c)&&a(`zones[${n}]: cell ${c} listed twice`),d.add(c),(!Array.isArray(r.waves)||r.waves.length>Ue.wavesMax)&&a(`zones[${n}].waves: expected at most ${Ue.wavesMax} waves`);let p=r.waves.map((e,r)=>nt(e,t.archetypes,`zones[${n}].waves[${r}]`,a)),m=Ye(r.props,`zones[${n}].props`,a);Object.hasOwn(u,m)||a(`zones[${n}].props: theme ${l} has no prop set ${m}`),f.push({cell:i,waves:p,props:m})}),f.length!==o[0]*o[1]-1&&a(`zones: expected one entry for each of the ${o[0]*o[1]-1} cells besides the start zone`),{id:i,name:Ye(r.name,`name`,a),order:Ze(r.order,`order`,0,999,a),recommendedLevel:Ze(r.recommendedLevel,`recommendedLevel`,1,Ue.levelMax,a),grid:o,startZone:s,bossZone:c,theme:l,zones:f,enemySkin:Ye(r.enemySkin,`enemySkin`,a),signatureEnemy:Xe(r.signatureEnemy,`signatureEnemy`,a),hazard:Xe(r.hazard,`hazard`,a),boss:Xe(r.boss,`boss`,a)}}function it(e,t){let n=Ke(`theme data`),r=qe(e,`theme`,n);Je(r,[`id`,`name`,`palette`,`light`,`particles`,`propSets`],`theme`,n);let i=Ye(r.id,`id`,n);Ge.test(i)||n(`id ${i}: expected lower_snake_case`);let a=Ke(`theme data ${i}`),o=qe(r.palette,`palette`,a);Je(o,[`ground`,`street`,`building`,`boundary`,`sky`,`fog`],`palette`,a);let s=qe(r.light,`light`,a);Je(s,[`color`,`intensity`,`pitch`,`yaw`],`light`,a);let c=qe(r.propSets,`propSets`,a),l={},u=t/2;for(let[e,n]of Object.entries(c))(!Array.isArray(n)||n.length>Ue.propsMax)&&a(`propSets.${e}: expected at most ${Ue.propsMax} boxes`),l[e]=n.map((n,r)=>{let i=`propSets.${e}[${r}]`;(!Array.isArray(n)||n.length!==5)&&a(`${i}: expected [dx, dz, width, depth, height]`);let[o,s,c,l,d]=n.map((e,n)=>Qe(e,`${i}[${n}]`,n<2?-u:.1,n<2?u:n<4?t:40,a));return(Math.abs(o)+c/2>u||Math.abs(s)+l/2>u)&&a(`${i}: outside the zone`),[o,s,c,l,d]});return{id:i,name:Ye(r.name,`name`,a),palette:{ground:$e(o.ground,`palette.ground`,a),street:$e(o.street,`palette.street`,a),building:$e(o.building,`palette.building`,a),boundary:$e(o.boundary,`palette.boundary`,a),sky:$e(o.sky,`palette.sky`,a),fog:$e(o.fog,`palette.fog`,a)},light:{color:$e(s.color,`light.color`,a),intensity:Qe(s.intensity,`light.intensity`,0,10,a),pitch:Qe(s.pitch,`light.pitch`,-90,90,a),yaw:Qe(s.yaw,`light.yaw`,-360,360,a)},particles:Xe(r.particles,`particles`,a),propSets:l}}function at(e,t){return{size:t,cols:e.grid[0],rows:e.grid[1],halfX:e.grid[0]*t/2,halfZ:e.grid[1]*t/2}}function ot(e,t){return{x:(t[0]+.5)*e.size-e.halfX,z:(t[1]+.5)*e.size-e.halfZ}}function st(e,t,n){let r=Math.floor((t+e.halfX)/e.size),i=Math.floor((n+e.halfZ)/e.size);return r<0||i<0||r>=e.cols||i>=e.rows?-1:r+i*e.cols}var ct=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function lt(e,t){let n={...e};for(let[e,r]of Object.entries(t)){let t=n[e];n[e]=ct(t)&&ct(r)?{...t,...r}:r}return n}function ut(e,t,n=!1){return{install(r){let i=e.install(r),a=t.install(r),o=()=>i.status?i.status():``,s=()=>a.status?a.status():``;return{enemyDied:(e,t,n,r,o)=>{i.enemyDied(e,t,n,r,o),a.enemyDied(e,t,n,r,o)},tickEnded:(e,t)=>{i.tickEnded(e,t),a.tickEnded(e,t)},render:e=>{i.render(e),a.render(e)},status:n?()=>s()||o():()=>o()||s(),snapshot:()=>lt(i.snapshot?i.snapshot():{},a.snapshot?a.snapshot():{})}}}}function dt(e){return e.length===0?{install:()=>({enemyDied:()=>{},tickEnded:()=>{},render:()=>{}})}:e.reduceRight((e,t)=>ut(t,e))}function ft(e,t={}){return{...t.fixture?{fixture:t.fixture}:{},...t.movement?{movement:t.movement}:{},...t.constrain?{constrain:t.constrain}:{},...t.enemies?{enemies:t.enemies}:{},...t.effects?{effects:t.effects}:{},install(n){let{sim:r,acquisition:i}=n,a=typeof matchMedia==`function`?matchMedia(`(prefers-reduced-motion: reduce)`):null,o=e.install({context:n,reducedMotion:()=>a!==null&&a.matches,tx:i}),s={enemyDied:o.enemyDied,tickEnded:o.tickEnded};i.acquire(`addon-observer`,()=>{r.observer=s},()=>{r.observer=null});let c=document.getElementById(`combat-status`);return c&&i.acquire(`addon-status-live`,()=>{c.setAttribute(`aria-live`,`polite`)},()=>{c.removeAttribute(`aria-live`)}),t.debugGlobal,{afterAdvance:()=>{},render:e=>o.render(e),status:()=>o.status?o.status():``}}}}var G=(e,t,n)=>({k:`box`,p:e,s:t,c:n}),pt=(e,t,n,r,i,a)=>({k:`taper`,p:e,b:t,t:n,h:r,c:i,o:a}),K=(e,t,n,r,i,a,o)=>({k:`cyl`,a:e,p:t,r:n,l:r,n:i,c:a,r2:o});function mt(e,t,n){let[r,i,a]=t,o=i[0]-r[0],s=i[1]-r[1],c=i[2]-r[2],l=a[0]-r[0],u=a[1]-r[1],d=a[2]-r[2],f=s*d-c*u,p=c*l-o*d,m=o*u-s*l,h=Math.hypot(f,p,m);if(h<1e-12)return;f/=h,p/=h,m/=h;let g=e.positions.length/3,_=Math.round(n[0]*255),v=Math.round(n[1]*255),y=Math.round(n[2]*255);for(let n of t)e.positions.push(n[0],n[1],n[2]),e.normals.push(f,p,m),e.colors.push(_,v,y,255);for(let n=1;n+1<t.length;n++)e.indices.push(g,g+n,g+n+1)}function ht(e,t){let[n,r,i]=e,a=r[0]-n[0],o=r[1]-n[1],s=r[2]-n[2],c=i[0]-n[0],l=i[1]-n[1],u=i[2]-n[2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c,m=0,h=0,g=0;for(let t of e)m+=t[0],h+=t[1],g+=t[2];return m=m/e.length-t[0],h=h/e.length-t[1],g=g/e.length-t[2],d*m+f*h+p*g>=0?e:[...e].reverse()}function gt(e,t,n,r,i){let[a,o,s]=e,c=t[0]/2,l=t[1]/2,u=n[0]/2,d=n[1]/2,f=a+i[0],p=s+i[1];return[[a-c,o,s-l],[a+c,o,s-l],[a+c,o,s+l],[a-c,o,s+l],[f-u,o+r,p-d],[f+u,o+r,p-d],[f+u,o+r,p+d],[f-u,o+r,p+d]]}function _t(e,t,n){let[r,i,a,o,s,c,l,u]=t,d=[0,0,0];for(let e of t)d[0]+=e[0]/8,d[1]+=e[1]/8,d[2]+=e[2]/8;for(let t of[[s,c,l,u],[r,i,a,o],[r,i,c,s],[i,a,l,c],[a,o,u,l],[o,r,s,u]])mt(e,ht(t,d),n)}function vt(e,t){let n=Math.max(3,Math.round(t.n)),r=t.l/2,i=t.r2??t.r,a=(e,n,r)=>t.a===`y`?[t.p[0]+n,t.p[1]+e,t.p[2]+r]:t.a===`x`?[t.p[0]+e,t.p[1]+r,t.p[2]+n]:[t.p[0]+r,t.p[1]+n,t.p[2]+e],o=(e,t)=>Array.from({length:n},(r,i)=>{let o=i/n*Math.PI*2+Math.PI/n;return a(e,Math.cos(o)*t,Math.sin(o)*t)}),s=o(-r,t.r),c=o(r,i),l=[t.p[0],t.p[1],t.p[2]];for(let r=0;r<n;r++){let a=(r+1)%n;mt(e,ht(i>1e-9?[s[r],s[a],c[a],c[r]]:[s[r],s[a],c[r]],l),t.c)}mt(e,ht(s,a(0,0,0)),t.c),i>1e-9&&mt(e,ht(c,a(0,0,0)),t.c)}function yt(e){let t={positions:[],normals:[],colors:[],indices:[]};for(let n of e)if(n.k===`box`){let[e,r,i]=n.s;_t(t,gt([n.p[0],n.p[1]-r/2,n.p[2]],[e,i],[e,i],r,[0,0]),n.c)}else n.k===`taper`?_t(t,gt(n.p,n.b,n.t,n.h,n.o??[0,0]),n.c):vt(t,n);return t}var bt=e=>G([e[0],e[1],e[2]],[e[3],e[4],e[5]],[e[6],e[7],e[8]]);function xt(e){if(typeof e!=`object`||!e||e.version!==2)throw Error(`Invalid art manifest`);let t=e.entries;if(typeof t!=`object`||!t)throw Error(`Invalid art manifest entries`);for(let[e,n]of Object.entries(t)){for(let t of[`frames`,`vertices`,`indices`,`pos`,`nrm`,`col`,`idx`])if(!Number.isInteger(n[t])||n[t]<0)throw Error(`Invalid art entry ${e}.${t}`);if(!Array.isArray(n.bounds)||n.bounds.length!==6)throw Error(`Invalid art entry ${e}.bounds`);if(!Array.isArray(n.q)||n.q.length!==6)throw Error(`Invalid art entry ${e}.q`)}return t}async function St(e,t,n){if(e.body===null||n===null)return new Uint8Array(await e.arrayBuffer());let r=e.body.getReader(),i=[],a=0;for(;;){let{done:e,value:o}=await r.read();if(e)break;i.push(o),a+=o.byteLength,n(Math.min(a,t),t)}let o=new Uint8Array(a),s=0;for(let e of i)o.set(e,s),s+=e.byteLength;return o}async function Ct(e){return e.byteLength<2||e[0]!==31||e[1]!==139?e.slice().buffer:new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()}async function wt(e=`/frontline-forge-play/renewal/`,t=null){try{let n=await fetch(`${e}art/art.json`);if(!n.ok)return null;let r=await n.json(),i=await fetch(`${e}art/art.bin.gz`);if(!i.ok)return null;let a=await Ct(await St(i,r.gzipLength??0,t));return r.byteLength===a.byteLength?{entries:xt(r),bin:a}:null}catch{return null}}function Tt(e,t,n=0){let r=e.entries[t];if(r===void 0)throw Error(`Unknown art entry ${t}`);let i=Math.min(Math.max(0,n),r.frames-1),a=r.vertices,o=new Int16Array(e.bin,r.pos+i*a*6,a*3),s=new Int8Array(e.bin,r.nrm+i*a*3,a*3),c=new Float32Array(a*3),l=new Float32Array(a*3),u=r.q;for(let e=0;e<a*3;e++){let t=e%3;c[e]=u[t]+u[t+3]*o[e]/32767,l[e]=s[e]/127}return{positions:c,normals:l,colors:new Uint8Array(e.bin,r.col,a*4),indices:r.idx32?new Uint32Array(e.bin,r.idx,r.indices):new Uint16Array(e.bin,r.idx,r.indices)}}function Et(e,t,n,r=0){let i=Tt(t,n,r),a=new s(e);return a.setPositions(i.positions),a.setNormals(i.normals),a.setColors32(i.colors),a.setIndices(i.indices),a.update(),a}function Dt(){let e=new p;return e.diffuseVertexColor=!0,e.diffuseVertexColorChannel=`rgb`,e.vertexColorGamma=!0,e.useMetalness=!0,e.metalness=1,e.metalnessVertexColor=!0,e.metalnessVertexColorChannel=`a`,e.gloss=.25,e.update(),e}var Ot=Object.freeze({street:2.6,curb:.5,curbHeight:.07,dash:[1.6,.18],dashGap:3.2,asphalt:[.2,.21,.22],curbColor:[.44,.45,.43],dashColor:[.78,.74,.55],walls:[[.52,.5,.46],[.6,.54,.42],[.5,.36,.3],[.42,.46,.5]],roof:[.26,.27,.28],window:[.15,.19,.23],windowLit:[.55,.5,.32],door:[.18,.15,.12],unit:[.62,.63,.62],sandbag:[.6,.53,.38],crate:[.44,.35,.22],tarp:[.3,.36,.26],lockedShade:.55,buildingHeight:2}),kt=(e,t)=>[e[0]*t,e[1]*t,e[2]*t];function At(e,t,n,r){let i=Ot,a=r?i.lockedShade:1,o=n/2,s=i.street,c=[],l=kt(i.asphalt,a),u=kt(i.curbColor,a),d=kt(i.dashColor,a);for(let r of[-1,1])c.push(G([e+r*(o-s/2),0,t],[s,.02,n],l),G([e,0,t+r*(o-s/2)],[n,.02,s],l)),c.push(G([e+r*(o-s-i.curb/2),i.curbHeight/2,t],[i.curb,i.curbHeight,n-2*s],u),G([e,i.curbHeight/2,t+r*(o-s-i.curb/2)],[n-2*s,i.curbHeight,i.curb],u));let f=i.dash[0]+i.dashGap;for(let n=-o+f/2;n<o;n+=f)c.push(G([e-o,.012,t+n],[i.dash[1],.01,i.dash[0]],d),G([e+n,.012,t-o],[i.dash[0],.01,i.dash[1]],d));return c}function jt(e,t,n,r,i,a,o,s){let c=Ot,l=kt(c.walls[o%c.walls.length],s),u=kt(c.roof,s),d=kt(c.windowLit,s),f=kt(c.window,s),p=.35,m=.2;e.push(G([t,a/2,n],[r,a,i],l)),e.push(G([t,a+.02,n],[r-.1,.04,i-.1],u)),e.push(G([t,a+p/2,n-i/2+m/2],[r,p,m],l),G([t,a+p/2,n+i/2-m/2],[r,p,m],l)),e.push(G([t-r/2+m/2,a+p/2,n],[m,p,i-2*m],l),G([t+r/2-m/2,a+p/2,n],[m,p,i-2*m],l));let h=e=>Math.max(1,Math.floor(e/1.5));for(let s=0;1.2+s*1.6+.4<=a;s++){let a=1.2+s*1.6,c=h(r),l=h(i);for(let l=0;l<c;l++){let u=t-r/2+(l+.5)*(r/c),p=(l+s+o)%4==1?d:f;e.push(G([u,a,n-i/2-.03],[.7,.75,.06],p),G([u,a,n+i/2+.03],[.7,.75,.06],p))}for(let c=0;c<l;c++){let u=n-i/2+(c+.5)*(i/l),p=(c+s+o)%4==2?d:f;e.push(G([t-r/2-.03,a,u],[.06,.75,.7],p),G([t+r/2+.03,a,u],[.06,.75,.7],p))}}e.push(G([t+r/2+.04,.55,n],[.08,1.1,.8],kt(c.door,s))),e.push(G([t-r/4,a+.3,n-i/4],[Math.min(1,r/3),.6,Math.min(.8,i/3)],kt(c.unit,s))),o%2==0&&e.push(K(`y`,[t+r/4,a+.45,n+i/4],Math.min(.5,r/6),.9,8,kt(c.unit,s*.8)))}function Mt(e,t,n,r,i,a,o){let s=Ot,c=kt(s.sandbag,o),l=r>=i,u=l?r:i,d=l?i:r,f=Math.max(1,Math.round(u/1.2)),p=u/f,m=Math.max(.4,a-.3),h=(r,i,a,o,s,c,u)=>e.push(l?G([t+r,a,n+i],[o,c,s],u):G([t+i,a,n+r],[s,c,o],u));e.push(G([t,.1,n],[r,.2,i],kt(s.sandbag,o*.8)));for(let e=0;e<f;e++){if(e%3==2)continue;let t=-u/2+(e+.5)*p,n=m*[1,.72,.55][e*7%3],r=e%4==0?kt(s.crate,o):e%4==1?kt(s.tarp,o):kt(s.crate,o*.82);h(t,d*.12,n/2,p*.86,d*.66,n,r)}let g=Math.max(1,Math.round(u/.7)),_=u/g;for(let r=0;r<2;r++)for(let i=0;i<g-r;i++){let a=-u/2+(i+.5+r*.5)*_,o=.2+r*.24;e.push(l?pt([t+a,o,n-d*.36],[_*.95,.42],[_*.72,.3],.24,c):pt([t-d*.36,o,n+a],[.42,_*.95],[.3,_*.72],.24,c))}}function Nt(e,t,n,r,i,a,o){let s=o?Ot.lockedShade:1,c=[];return i>=Ot.buildingHeight?jt(c,e,t,n,r,i,a,s):Mt(c,e,t,n,r,i,s),c}var Pt=null;function Ft(e,t=[]){Pt=e===null?null:{pack:e,avoid:t,cache:new Map}}var It=()=>Pt!==null,Lt=Object.freeze({industrial:[`industrial-`,`military-`,`city-hq`],heightFactor:1.5,corner:11.5,streetSpot:6,clear:4.5,edgeInset:4.1,edgeSpots:[-8.5,-4.5,4.5,8.5],cover:{car:`prop-Broken_Car`,bags:`prop-Sack_Trench`,container:`prop-Container_Small`,crate:`prop-Crate`,tires:`prop-Tires`}}),Rt=e=>{if(Pt===null||Pt.pack.entries[e]===void 0)return null;let t=Pt.cache.get(e);return t===void 0&&(t=Tt(Pt.pack,e),Pt.cache.set(e,t)),t};function q(e,t,n,r,i,a,o=1){let s=Rt(t);if(s===null)return!1;let c=i*Math.PI/180,l=Math.cos(c),u=Math.sin(c),d=e.positions.length/3,f=s.positions,p=s.normals,m=s.colors;for(let t=0;t<f.length;t+=3){e.positions.push((l*f[t]+u*f[t+2])*a+n,f[t+1]*a,(-u*f[t]+l*f[t+2])*a+r),e.normals.push(l*p[t]+u*p[t+2],p[t+1],-u*p[t]+l*p[t+2]);let i=t/3*4;e.colors.push(Math.round(m[i]*o),Math.round(m[i+1]*o),Math.round(m[i+2]*o),255)}for(let t=0;t<s.indices.length;t++)e.indices.push(d+s.indices[t]);return!0}var zt=e=>{let t=Pt.pack.entries[e].bounds;return{w:t[3]-t[0],h:t[4]-t[1],d:t[5]-t[2]}};function Bt(e,t,n,r,i,a,o,s,c){if(Pt===null)return;let l=c?Ot.lockedShade:1;if(o>=Ot.buildingHeight){let c=Lt.industrial.some(e=>t.startsWith(e))?`bldg-i-`:`bldg-c-`,u=Object.keys(Pt.pack.entries).filter(e=>e.startsWith(c)),d=[];for(let e of u)for(let t of[0,90]){let n=zt(e),r=t===0?n.w:n.d,s=t===0?n.d:n.w,c=Math.min(i/r,a/s),l=Math.abs(n.h*c-o*Lt.heightFactor)+3*Math.abs(Math.log(i/a/(r/s)));d.push({id:e,yaw:t,s:c,score:l})}d=d.sort((e,t)=>e.score-t.score).slice(0,3);let f=d[s%d.length];q(e,f.id,n,r,f.yaw+s%2*180,f.s,l);return}let u=i>=a,d=u?i:a,f=u?a:i,p=u?90:0,m=Lt.cover;if(d>=4.5&&f>=2.2&&s%3==0){let t=zt(m.car);q(e,m.car,n,r,p+s%2*180,Math.min(f/t.w,d/t.d),l);return}if(f>=2&&s%3==1){let t=zt(m.container),i=Math.min(f/t.d,d/t.w,1.2);q(e,m.container,n,r,u?0:90,i,l),q(e,m.crate,n+(u?d/2-.6:f/2-.5),r+(u?f/2-.5:d/2-.6),20*s,1,l);return}let h=zt(m.bags),g=Math.max(1,Math.round(d/h.w)),_=d/g/h.w;for(let t=0;t<g;t++){let i=-d/2+(t+.5)*(d/g);q(e,m.bags,u?n+i:n-f*.2,u?r-f*.2:r+i,u?0:90,_,l)}q(e,s%2==0?m.tires:m.crate,u?n+d*.3:n+f*.25,u?r+f*.25:r+d*.3,35*s,1,l)}function Vt(e,t,n,r,i,a,o){if(Pt===null)return;let s=a?Ot.lockedShade:1,c=Lt,l=i/2,u=(e,t)=>[...Pt.avoid,...o].every(n=>Math.hypot(n.x-e,n.z-t)>=c.clear);[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([i,a],o)=>{let l=n+i*c.corner,d=r+a*c.corner;u(l,d)&&((t+o)%3==2?q(e,`prop-Street_Light`,l+i*1.2,d+a*1.2,i>0?270:90,.8,s):q(e,`prop-Tree`,l,d,(t*47+o*90)%360,.7+(t+o)%3*.12,s))});let d=l-c.edgeInset;for(let i=0;i<4;i++){let a=i<2,o=i%2==0?-1:1;for(let l of c.edgeSpots){let c=a?n+l:n+o*d,f=a?r+o*d:r+l,p=a?0:90,m=t*13+i*5+Math.round(l)&7;if(!u(c,f))continue;let h=+!!a,g=+!a,_=a?0:-o,v=a?-o:0;if(m===0||m===5)q(e,`prop-Sack_Trench_Small`,c,f,p,.9,s),q(e,`prop-Crate`,c+h*1.6+_*.6,f+g*1.6+v*.6,20,.8,s);else if(m===1)for(let t=0;t<3;t++)q(e,`prop-Exploding_Barrel`,c+h*(t-1)*.85+_*(t===1?.6:0),f+g*(t-1)*.85+v*(t===1?.6:0),t*40,.8,s);else m===2||m===6?(q(e,`prop-Pallet`,c,f,p,.8,s),q(e,`prop-Crate`,c-h*.4,f-g*.4,0,.9,s),q(e,`prop-Cardboard_Boxes`,c+h*.8+_*.2,f+g*.8+v*.2,30,.7,s)):m===3?q(e,`prop-Metal_Fence`,c,f,p,1,s):m===4?(q(e,`prop-Tree`,c,f,(t*31+i*70)%360,.45,s),q(e,`prop-Tree`,c+h*1.3+_*.5,f+g*1.3+v*.5,120,.32,s)):(q(e,`prop-Gas_Tank`,c,f,0,.8,s),q(e,`prop-Crate`,c+h*1.1,f+g*1.1,45,.7,s))}}let f=l-Ot.street/2;for(let[i,a,o]of[[n-f,r+(t%2*2-1)*c.streetSpot,0],[n+(t%2*2-1)*c.streetSpot,r-f,90]])u(i,a)&&(t%4==0?q(e,`prop-Broken_Car`,i,a,o+8,.75,s):t%4==1?(q(e,`prop-Barrier_Single`,i,a,o+90,1,s),q(e,`prop-Traffic_Cone`,i+1.4,a+1.2,0,1,s)):t%4==2&&q(e,`prop-Debris_Pile`,i,a,o,1,s))}var Ht=`frontline-forge-quality`,Ut=Object.freeze({warmupSeconds:3,probeSeconds:4,minFps:52}),Wt=null;function Gt(){try{let e=globalThis.localStorage?.getItem(Ht);if(e===`low`||e===`high`)return e}catch{}return Wt??`high`}function Kt(e){Wt=e;try{globalThis.localStorage?.setItem(Ht,e)}catch{}}function qt(){try{let e=globalThis.localStorage?.getItem(Ht);return e===`low`||e===`high`}catch{return!1}}function Jt(e,t){return t>0&&e/t<Ut.minFps?`low`:`high`}var Yt=Object.freeze({ssao:{intensity:.45,radius:2.2,samples:10,power:5,minAngle:10,scale:.5},bloom:{intensity:.04,blurLevel:14},vignette:{intensity:.35,inner:.55,outer:1.25,curvature:.6},dof:{focusRange:16,blurRadius:3.2,blurRings:3,blurRingPoints:3},grading:{saturation:1.08,contrast:1.04,brightness:1},msaa:{high:4,low:2}});function Xt(e,t){return{install(n){let{app:r}=n.context,i=Yt,a=r.root.findByName(`portrait-camera`),o=null,s=0,c=n=>{o?.destroy(),o=null,t.quality=n,t.active=!1;let c=a?.camera??null;if(c===null)return;let l=new Re(r,c);l.rendering.toneMapping=3,l.rendering.samples=n===`high`?Yt.msaa.high:Yt.msaa.low,l.ssao.type=n===`high`?oe:ae,Object.assign(l.ssao,{intensity:i.ssao.intensity,radius:i.ssao.radius,samples:i.ssao.samples,power:i.ssao.power,minAngle:i.ssao.minAngle,scale:i.ssao.scale,blurEnabled:!0}),l.bloom.intensity=i.bloom.intensity,l.bloom.blurLevel=i.bloom.blurLevel,Object.assign(l.vignette,i.vignette),l.grading.enabled=!0,l.grading.saturation=i.grading.saturation,l.grading.contrast=i.grading.contrast,l.grading.brightness=i.grading.brightness,l.dof.enabled=n===`high`,l.dof.nearBlur=!0,l.dof.focusDistance=e(),s=l.dof.focusDistance,l.dof.focusRange=i.dof.focusRange,l.dof.blurRadius=i.dof.blurRadius,l.dof.blurRings=i.dof.blurRings,l.dof.blurRingPoints=i.dof.blurRingPoints,l.dof.highQuality=!1,l.update(),o=l,t.active=!0};c(Gt());let l=0,u=qt()?-1:0,d=0,f=0;return n.tx.own(`post-fx`,()=>{o?.destroy(),o=null}),{enemyDied:()=>{},tickEnded:()=>{},render:n=>{if(u>=0&&(d+=n,d>Ut.warmupSeconds&&(u++,f+=n),f>=Ut.probeSeconds&&(qt()||(Wt=Jt(u,f)),u=-1,t.auto=Wt)),++l%60==0){let e=Gt();e!==t.quality&&c(e)}let r=e();o!==null&&o.dof.enabled&&Math.abs(r-s)>.05&&(o.dof.focusDistance=r,s=r,o.update())},snapshot:()=>({extra:{post:{...t}}})}}}}var Zt=[],Qt=[];function J(e,t,n,r,i=0,a=0,o=1){if(Zt.length>64)return;let s=Qt.pop()??{kind:e,x:t,y:n,z:r,dx:i,dz:a,size:o};s.kind=e,s.x=t,s.y=n,s.z=r,s.dx=i,s.dz=a,s.size=o,Zt.push(s)}function $t(e){for(let t=0;t<Zt.length;t++)e(Zt[t]),Qt.push(Zt[t]);Zt.length=0}var en=[],tn=[];function nn(){return tn.pop()??{flashOnly:!1,fx:0,fy:0,fz:0,tx:0,ty:0,tz:0,friendly:!0,weight:0,flash:!0,fire:!1}}function rn(e,t,n,r,i,a,o,s,c,l=!1){if(en.length>32)return;let u=nn();u.flashOnly=!1,u.fx=e,u.fy=t,u.fz=n,u.tx=r,u.ty=i,u.tz=a,u.friendly=o,u.weight=s,u.flash=c,u.fire=l,en.push(u)}function an(e){for(let t=0;t<en.length;t++)e(en[t]),tn.push(en[t]);en.length=0}var on={fire:!1,weight:0},sn={left:0,total:0,fromX:0,fromZ:0},cn={hidden:!1,blinkLeft:0},ln={amount:0};function un(e){ln.amount=Math.min(.6,Math.max(ln.amount,e))}var Y={flash:null,kickX:null,kickZ:null,player:-1},dn=[],fn={on:!1,x:0,z:0},pn=Object.freeze({capacity:24,infantry:{fall:.32,tilt:84,slide:.35,lie:1.3,sink:.7,depth:.7},vehicle:{lie:2.6,sink:1,depth:2.3,blast:1.3,smokeEvery:.22,smokeUntil:2.4,shake:.2,shakeReach:14}}),mn={tilt:0,back:0,drop:0,done:!1};function hn(e,t){if(t){let t=pn.vehicle,n=Math.min(1,Math.max(0,(e-t.lie)/t.sink));return mn.tilt=0,mn.back=0,mn.drop=t.depth*n*n,mn.done=e>=t.lie+t.sink,mn}let n=pn.infantry,r=Math.min(1,e/n.fall),i=Math.min(1,Math.max(0,(e-n.fall-n.lie)/n.sink));return mn.tilt=n.tilt*r*r,mn.back=n.slide*r,mn.drop=n.depth*i,mn.done=e>=n.fall+n.lie+n.sink,mn}function gn(e,t,n,r,i,a,o){let s=a*Math.PI/180,c=Math.cos(s),l=Math.sin(s),u=o*Math.PI/180,d=Math.cos(u),f=Math.sin(u);e[t]=c,e[t+1]=0,e[t+2]=-l,e[t+3]=0,e[t+4]=f*l,e[t+5]=d,e[t+6]=f*c,e[t+7]=0,e[t+8]=d*l,e[t+9]=-f,e[t+10]=d*c,e[t+11]=0,e[t+12]=n,e[t+13]=r,e[t+14]=i,e[t+15]=1}var _n=Object.freeze({player:{color:[.3,.85,1],strength:.85,power:2.2},hostile:{color:[1,.42,.22],strength:.75,power:2.2}}),vn=e=>Number.isInteger(e)?`${e}.0`:String(e);function yn(e){let t=e.color;return`
uniform vec3 material_emissive;
uniform float material_emissiveIntensity;
void getEmission() {
  dEmission = material_emissive * material_emissiveIntensity;
  float rim = pow(1.0 - clamp(dot(dNormalW, dViewDirW), 0.0, 1.0), ${vn(e.power)});
  dEmission += vec3(${vn(t[0])}, ${vn(t[1])}, ${vn(t[2])}) * (rim * ${vn(e.strength)});
}
`}function bn(e,t){e.getShaderChunks(o).set(`emissivePS`,yn(t)),e.shaderChunksVersion=`2.8`,e.update()}var xn=Object.freeze({stride:1.7,still:.35,view:26,runFrames:6,turnRate:720,turrets:{tank:`tank-turret`,armoredVehicle:`armored-turret`},rolling:{tank:4/11,armoredVehicle:.42,apc:.4,heavyApc:3.9/10},turretRate:110,hullRate:150,recoil:.3,recoilReturn:.35,notUnits:[`bldg-`,`prop-`,`fac-`,`fac2-`,`tank-turret`,`armored-turret`,`item-`],vehicles:[`armoredVehicle`,`apc`,`heavyApc`,`tank`],hide:[`instanced-riflemen`,`enemy-accessory-`,`player-gear`]}),Sn={data:null};function Cn(e,t){return{install(n){let{context:r,tx:i}=n,{app:a,scene:o,sim:s}=r,c=a.graphicsDevice,l=xn,u=s.pool.slots.length+1,d=_.getDefaultInstancingFormat(c),f=pn.capacity,m=[];i.own(`unit-view`,()=>{for(let e=m.length-1;e>=0;e--)m[e].destroy()});let h=Dt(),v=Dt();m.push(h,v),bn(h,_n.hostile),bn(v,_n.player);let b=new p;b.useLighting=!1,b.diffuse.set(0,0,0),b.emissive.set(1,1,1),b.emissiveIntensity=1.6,b.blendType=1,b.depthWrite=!1,b.update(),m.push(b);let x=[],S=[],w=[];for(let t of Object.keys(e.entries)){let n=e.entries[t];if(!(n.frames<1||l.notUnits.some(e=>t.startsWith(e))&&!Object.values(l.turrets).includes(t))){x.push(t),S.push(w.length);for(let r=0;r<n.frames;r++){let n=Et(c,e,t,r),i=new C(c,d,u+f,{usage:1}),a=new y(`unit-${t}-${r}`),s=new g(n,t===`player`?v:h,a);s.setInstancing(i,!1),s.instancingCount=0,s.cull=!1;let l=new y(`unit-flash-${t}-${r}`),p=new C(c,d,u,{usage:1}),_=new g(n,b,l);_.setInstancing(p,!1),_.instancingCount=0,_.cull=!1,a.addComponent(`render`,{type:`asset`,meshInstances:[s],castShadows:!0}),o.root.addChild(a),l.addComponent(`render`,{type:`asset`,meshInstances:[_],castShadows:!1}),o.root.addChild(l),m.push(a,l,n,i,p),w.push({mi:s,vb:i,data:new Float32Array(i.lock()),count:0,fmi:_,fvb:p,fdata:new Float32Array(p.lock()),fcount:0})}}}let T=e=>x.indexOf(e),E=T(`player`),D=s.pool.slots,O=new Float32Array(u),k=new Float32Array(u),A=new Float32Array(u),j=new Uint8Array(u),M=new Int16Array(u).fill(-1),N=new Float32Array(u),P=new Float32Array(u),F=new Uint8Array(u);Sn.data=N,i.own(`unit-body-yaw`,()=>{Sn.data=null});let I=new Float32Array(u),L=new Float32Array(u),R=new Float64Array(u),ee=x.map(e=>l.turrets[e]===void 0?-1:x.indexOf(l.turrets[e])),z=x.map(e=>l.rolling[e]!==void 0),te=x.map(e=>l.rolling[e]??1),ne=[],re=()=>{let e=t=>{for(let n of t.children)l.hide.some(e=>n.name.startsWith(e))&&n.enabled&&(n.enabled=!1,ne.push(n)),e(n)};e(o.root);for(let e of o.player.children)e.enabled&&!e.name.startsWith(`unit-`)&&(e.enabled=!1,ne.push(e));let n=o.root.findByName(`automatic-weapon-facing`);if(n)for(let e of n.children)e.enabled&&(e.enabled=!1,ne.push(e));t.hidden=ne.length};i.own(`unit-view-restore`,()=>{for(let e of ne)e.parent!==null&&(e.enabled=!0)});let ie=0,B=(e,t,n,r,i,a)=>{let o=i*Math.PI/180,s=Math.cos(o)*a,c=Math.sin(o)*a;e[t]=s,e[t+1]=0,e[t+2]=-c,e[t+3]=0,e[t+4]=0,e[t+5]=a,e[t+6]=0,e[t+7]=0,e[t+8]=c,e[t+9]=0,e[t+10]=s,e[t+11]=0,e[t+12]=n,e[t+13]=0,e[t+14]=r,e[t+15]=1},ae=(e,t,n,r,i=-1)=>{i>=0&&(t+=oe[i],n+=se[i]),B(e.data,e.count*16,t,n,r,1),e.count++,i>=0&&V[i]>0&&(B(e.fdata,e.fcount*16,t,n,r,1.04),e.fcount++)},V=new Float32Array(u),oe=new Float32Array(u),se=new Float32Array(u);Y.flash=V,Y.kickX=oe,Y.kickZ=se,Y.player=u-1,i.own(`unit-fx`,()=>{Y.flash=null,Y.kickX=null,Y.kickZ=null,Y.player=-1});let ce=(e,t,n,r,i=l.turnRate,a=!1,o=!1)=>{let s=o?t:F[e]===1?P[e]:a?N[e]:t;if(n)return N[e]=s,s;let c=((s-N[e])%360+540)%360-180,u=i*r;return N[e]=Math.abs(c)<=u?s:N[e]+Math.sign(c)*u,N[e]},H=(t,n,r,i,a)=>{let o=e.entries[x[n]].frames;if(o===1)return 0;if(j[t]===0||M[t]!==n)return j[t]=1,M[t]=n,O[t]=r,k[t]=i,A[t]=t*.37%1,F[t]=0,z[n]?0:o-1;let s=r-O[t],c=i-k[t],u=Math.hypot(s,c);return O[t]=r,k[t]=i,a<=0||u/a<l.still?(F[t]=0,z[n]?Math.floor(A[t]*o)%o:o-1):(F[t]=1,P[t]=Math.atan2(-s,-c)*180/Math.PI,z[n]?(A[t]=(A[t]+u/te[n])%1,Math.floor(A[t]*o)%o):(A[t]=(A[t]+u/l.stride)%1,Math.min(l.runFrames-1,Math.floor(A[t]*l.runFrames))))},le=new Int16Array(f).fill(-1),ue=new Int16Array(f),U=new Int16Array(f),de=new Uint8Array(f),fe=new Float32Array(f),W=new Float32Array(f),pe=new Float32Array(f),me=new Float32Array(f),he=new Float32Array(f),ge=new Float32Array(f),_e=0,ve=pn,ye=(t,n,r)=>{let i=T(t);if(i<0)return;let a=-1,o=9;for(let e=0;e<D.length;e++){if(j[e]===0||M[e]!==i)continue;let t=(O[e]-n)*(O[e]-n)+(k[e]-r)*(k[e]-r);t<o&&(o=t,a=e)}if(a<0)return;let c=_e;_e=(_e+1)%f;let u=z[i]||l.vehicles.includes(t);if(le[c]=i,ue[c]=ee[i],de[c]=+!!u,U[c]=u?0:e.entries[x[i]].frames-1,fe[c]=O[a],W[c]=k[a],pe[c]=N[a],me[c]=I[a],he[c]=0,ge[c]=0,u){J(`explosion`,fe[c],0,W[c],0,0,ve.vehicle.blast);let e=s.player,t=Math.hypot(fe[c]-e.x,W[c]-e.z);t<ve.vehicle.shakeReach&&un(ve.vehicle.shake*(1-t/ve.vehicle.shakeReach))}},be=e=>{let t=s.player,n=0;for(let r=0;r<f;r++){let i=le[r];if(i<0)continue;let a=he[r];he[r]+=e;let o=de[r]===1,s=hn(he[r],o);if(s.done){le[r]=-1;continue}if(o?he[r]<ve.vehicle.smokeUntil&&he[r]>=ge[r]&&(J(`smoke`,fe[r],1.2,W[r],0,0,1.3),ge[r]+=ve.vehicle.smokeEvery):a<ve.infantry.fall&&he[r]>=ve.infantry.fall&&J(`dust`,fe[r],0,W[r],0,0,1),Math.abs(fe[r]-t.x)>l.view||Math.abs(W[r]-t.z)>l.view)continue;let c=pe[r]*Math.PI/180,u=fe[r]+Math.sin(c)*s.back,d=W[r]+Math.cos(c)*s.back,f=w[S[i]+U[r]];gn(f.data,f.count*16,u,-s.drop,d,pe[r],s.tilt),f.count++,n++,ue[r]>=0&&(f=w[S[ue[r]]],gn(f.data,f.count*16,u,-s.drop,d,me[r],0),f.count++)}return n};return{enemyDied:(e,t,n,r,i)=>{ye(n,r,i)},tickEnded:()=>{},render:e=>{t.frames++,ie<30&&(re(),ie++);for(let e=0;e<w.length;e++)w[e].count=0,w[e].fcount=0;let n=Math.exp(-e/.06);for(let t=0;t<u;t++)V[t]>0&&(V[t]=Math.max(0,V[t]-e)),oe[t]*=n,se[t]*=n;let r=s.player,i=0,a=0;if(r.alive&&E>=0&&!cn.hidden&&!(cn.blinkLeft>0&&Math.floor(cn.blinkLeft*10)%2==1)){let t=u-1,n=j[t]===0||M[t]!==E,a=H(t,E,r.x,r.z,e),o=s.target.slot>=0?s.pool.slots[s.target.slot]:null,c=o!==null&&o.active&&o.generation===s.target.generation,d=c?Math.atan2(r.x-o.x,r.z-o.z)*180/Math.PI:r.aim;ae(w[S[E]+a],r.x,r.z,ce(t,d,n,e,l.turnRate,!1,c),t),i++}else j[u-1]=0;for(let t=0;t<D.length;t++){let n=D[t];if(!n.active){j[t]=0;continue}if(Math.abs(n.x-r.x)>l.view||Math.abs(n.z-r.z)>l.view){j[t]=0,a++;continue}let o=T(s.archetype[n.record]);if(o<0)continue;let c=j[t]===0||M[t]!==o,u=H(t,o,n.x,n.z,e),d=ee[o];if(ae(w[S[o]+u],n.x,n.z,ce(t,n.aim,c,e,z[o]?l.hullRate:l.turnRate,z[o]),t),i++,d>=0){c&&(I[t]=n.aim,L[t]=0,R[t]=n.windupUntil);let r=((n.aim-I[t])%360+540)%360-180,i=l.turretRate*e;I[t]=Math.abs(r)<=i?n.aim:I[t]+Math.sign(r)*i,R[t]>0&&n.windupUntil===0&&(L[t]=1),R[t]=n.windupUntil,L[t]=Math.max(0,L[t]-e/l.recoilReturn);let a=I[t]*Math.PI/180,o=l.recoil*L[t]*L[t];ae(w[S[d]],n.x+Math.sin(a)*o,n.z+Math.cos(a)*o,I[t],t)}}let o=be(e),c=0;for(let e=0;e<w.length;e++){let t=w[e];t.count>0&&(t.vb.unlock(),c++),t.mi.instancingCount=t.count,t.fcount>0&&t.fvb.unlock(),t.fmi.instancingCount=t.fcount}t.drawn=i,t.groups=c,t.culled=a,t.corpses=o},snapshot:()=>({extra:{units:{...t}}})}}}}var wn=Object.freeze({fov:30,pitch:52,yaw:45,halfHeight:14.45,playerScreenY:.6,zoomMin:.8,zoomMax:1.2,follow:7,occlusion:{radius:1.9,minHeight:.3,keep:.3,targetHeight:1}}),Tn=`frontline-forge-zoom`,En=e=>Math.min(wn.zoomMax,Math.max(wn.zoomMin,e));function Dn(e){let t=wn,n=t.halfHeight/En(e),r=t.pitch*Math.PI/180,i=n/Math.tan(t.fov*Math.PI/360),a=(t.playerScreenY-.5)*2*n/Math.sin(r);return{dist:i,ahead:a,focus:i-a*Math.cos(r)}}var On={value:1};function kn(){try{let e=Number(globalThis.localStorage?.getItem(Tn));On.value=Number.isFinite(e)&&e>0?En(e):1}catch{On.value=1}return On.value}function An(){try{globalThis.localStorage?.setItem(Tn,String(On.value))}catch{}}function jn(e){let t=0,n=1,r=e=>Math.hypot(e[0].clientX-e[1].clientX,e[0].clientY-e[1].clientY),i=e=>{e.touches.length===2&&(t=r(e.touches),n=On.value)},a=e=>{e.touches.length===2&&t>0&&(On.value=En(n*r(e.touches)/t))},o=e=>{e.touches.length<2&&t>0&&(t=0,An())},s=e=>{On.value=En(On.value*Math.exp(-e.deltaY*.001)),An()};return e.addEventListener(`touchstart`,i,{passive:!0}),e.addEventListener(`touchmove`,a,{passive:!0}),e.addEventListener(`touchend`,o,{passive:!0}),e.addEventListener(`touchcancel`,o,{passive:!0}),e.addEventListener(`wheel`,s,{passive:!0}),()=>{e.removeEventListener(`touchstart`,i),e.removeEventListener(`touchmove`,a),e.removeEventListener(`touchend`,o),e.removeEventListener(`touchcancel`,o),e.removeEventListener(`wheel`,s)}}var Mn=`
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
`;function Nn(e){let t=e.getShaderChunks(o),n=e.alphaTest;return t.set(`alphaTestPS`,Mn),e.shaderChunksVersion=`2.8`,e.alphaTest<=0&&(e.alphaTest=1e-4),e.update(),()=>{t.delete(`alphaTestPS`),e.alphaTest=n,e.update()}}function Pn(e){let t=wn.occlusion,n=new Float32Array(3),r=new Float32Array(3),i=new Float32Array([t.radius,t.minHeight,t.keep]),a=e.scope.resolve(`occ_cam`),o=e.scope.resolve(`occ_target`),s=e.scope.resolve(`occ_params`);return(e,c,l,u,d,f)=>{n[0]=e,n[1]=c,n[2]=l,r[0]=u,r[1]=d+t.targetHeight,r[2]=f,a.setValue(n),o.setValue(r),s.setValue(i)}}var Fn=Object.freeze({shadow:{opacity:.28,lowOpacity:.45,infantry:.95,vehicle:[2.7,4.3],tank:[3.1,4.6],y:.025},vehicles:[`armoredVehicle`,`apc`,`heavyApc`]}),In=Object.freeze({exposure:1,key:{color:[1,.88,.72],intensity:1.8,pitch:48,yaw:62},fills:[{color:[.62,.72,.95],intensity:.45,pitch:80,yaw:200},{color:[.55,.42,.3],intensity:.3,pitch:-80,yaw:20}],ambient:[.3,.31,.36],shadow:{resolution:2048,distance:85,bias:.25,normalOffsetBias:.06,intensity:.92},camera:{fov:wn.fov,near:1,far:160},clear:[.2,.21,.25]});function Ln(){return Dn(On.value).focus}var Rn=/^(unit-|(sector|zone)-.+-(concrete|asphalt|hazard|glow)$|ground-shadows|fx-particles|player)/;function zn(e){return{install(t){let{context:n,tx:r}=t,{app:i,scene:a,sim:o}=n,c=i.graphicsDevice,l=Fn,u=[];r.own(`art`,()=>{for(let e=u.length-1;e>=0;e--)u[e].destroy()});let d=(e,t=!0)=>{let n=new s(c);return n.setPositions(e.positions),n.setNormals(e.normals),t&&n.setColors32(e.colors),n.setIndices(e.indices),n.update(),u.push(n),n},f=o.pool.slots.length+1,m=_.getDefaultInstancingFormat(c),h=new p;h.useLighting=!1,h.diffuse.set(0,0,0),h.emissive.set(0,0,0),h.opacity=l.shadow.opacity,h.blendType=2,h.depthWrite=!1,h.update(),u.push(h);let v=d(yt([K(`y`,[0,0,0],.5,.01,14,[0,0,0])]),!1),b=new C(c,m,f,{usage:1}),x=new Float32Array(b.lock());u.push(b);let S=new y(`ground-shadows`),T=new g(v,h,S);T.setInstancing(b,!1),T.instancingCount=0,T.cull=!1,S.addComponent(`render`,{type:`asset`,meshInstances:[T]}),a.root.addChild(S),u.push(S);let E=(e,t,n,r,i,a)=>{let o=e*16,s=r*Math.PI/180,c=Math.cos(s),u=Math.sin(s);x[o]=c*i,x[o+1]=0,x[o+2]=-u*i,x[o+3]=0,x[o+4]=0,x[o+5]=1,x[o+6]=0,x[o+7]=0,x[o+8]=u*a,x[o+9]=0,x[o+10]=c*a,x[o+11]=0,x[o+12]=t,x[o+13]=l.shadow.y,x[o+14]=n,x[o+15]=1};if(It()){let e=i.root.findByName(`S1-movement`),t=i.batcher.getGroupByName(`S1-static`),n=e===null?[]:e.children.filter(e=>e.enabled&&(e.name===`ground`||e.name===`tile-x`||e.name===`tile-z`));for(let e of n)e.enabled=!1;t!==null&&n.length>0&&i.batcher.markGroupDirty(t.id),r.own(`art-s1-ground`,()=>{for(let e of n)e.parent!==null&&(e.enabled=!0);t!==null&&n.length>0&&i.batcher.getGroupByName(`S1-static`)!==null&&i.batcher.markGroupDirty(t.id)})}let D=In,O=i.root.findByName(`portrait-camera`),k=a.root.findByName(`light`)??i.root.findByName(`light`),A=i.scene.ambientLight.clone(),j=i.scene.exposure,M=k?.light??null,N=M!==null&&k!==null?{color:M.color.clone(),intensity:M.intensity,euler:k.getLocalEulerAngles().clone(),cast:M.castShadows,type:M.shadowType,res:M.shadowResolution,dist:M.shadowDistance,bias:M.shadowBias,nob:M.normalOffsetBias,cascades:M.numCascades,strength:M.shadowIntensity}:null;M!==null&&k!==null&&(M.color=new w(D.key.color[0],D.key.color[1],D.key.color[2]),M.intensity=D.key.intensity,k.setLocalEulerAngles(D.key.pitch,D.key.yaw,0),M.castShadows=!0,M.shadowType=4,M.shadowResolution=D.shadow.resolution,M.shadowDistance=D.shadow.distance,M.shadowBias=D.shadow.bias,M.normalOffsetBias=D.shadow.normalOffsetBias,M.numCascades=1,M.shadowIntensity=D.shadow.intensity),D.fills.map((e,t)=>{let n=new y(`fill-light-${t}`);return n.addComponent(`light`,{type:`directional`,color:new w(e.color[0],e.color[1],e.color[2]),intensity:e.intensity,castShadows:!1}),n.setLocalEulerAngles(e.pitch,e.yaw,0),i.root.addChild(n),u.push(n),n}),i.scene.ambientLight=new w(D.ambient[0],D.ambient[1],D.ambient[2]),i.scene.exposure=D.exposure;let P=O?.camera??null,F=P===null?null:{projection:P.projection,fov:P.fov,near:P.nearClip,far:P.farClip,tone:P.toneMapping,gamma:P.gammaCorrection,clear:P.clearColor.clone()};P!==null&&(P.toneMapping=3,P.gammaCorrection=1,P.projection=0,P.fov=D.camera.fov,P.nearClip=D.camera.near,P.farClip=D.camera.far,P.clearColor=new w(D.clear[0],D.clear[1],D.clear[2]));let I=wn,L=I.pitch*Math.PI/180,R=I.yaw*Math.PI/180,ee=Math.cos(R),z=Math.sin(R);kn();let te=jn(i.graphicsDevice.canvas),ne=Pn(i.graphicsDevice),re=NaN,ie=0,B=0,ae=()=>{let e=B;if(O===null)return;let t=Dn(On.value),n=o.player,r=n.x-ee*t.ahead,i=n.z-z*t.ahead;if(Number.isNaN(re))re=r,ie=i;else if(sn.left>0){sn.left=Math.max(0,sn.left-e);let t=1-sn.left/sn.total,n=t*t*(3-2*t);re=sn.fromX+(r-sn.fromX)*n,ie=sn.fromZ+(i-sn.fromZ)*n}else{let t=1-Math.exp(-I.follow*e);re+=(r-re)*t,ie+=(i-ie)*t}sn.left===0&&(sn.fromX=re,sn.fromZ=ie);let a=re+ee*Math.cos(L)*t.dist,s=Math.sin(L)*t.dist,c=ie+z*Math.cos(L)*t.dist,l=0,u=0;if(ln.amount>.001){let t=ln.amount;l=(Math.random()-.5)*2*t,u=(Math.random()-.5)*2*t,ln.amount*=Math.exp(-e*9)}else ln.amount=0;O.setPosition(a+l,s+u,c-l),V||=(O.lookAt(re,0,ie),!0),ne(a,s,c,n.x,0,n.z)},V=!1,oe=e=>{for(let t of e.children){let e=t.render;if(e&&e.castShadows)for(let t of e.meshInstances){let n=t.material;if(n.blendType!==3||n.useLighting===!1){e.castShadows=!1;break}}if(e&&!Rn.test(t.name)&&t!==a.player)for(let t of e.meshInstances){let e=t.material;!se.has(e)&&e.blendType===3&&e.useLighting!==!1&&(se.add(e),ce.push(Nn(e)))}oe(t)}},se=new Set,ce=[];r.own(`art-see-through`,()=>{for(let e of ce)e()});let H=0,le=59;return i.on(`prerender`,ae),r.own(`art-light`,()=>{i.off(`prerender`,ae),te(),i.scene.ambientLight=A,i.scene.exposure=j,M!==null&&k!==null&&N!==null&&(M.color=N.color,M.intensity=N.intensity,k.setLocalEulerAngles(N.euler),M.castShadows=N.cast,M.shadowType=N.type,M.shadowResolution=N.res,M.shadowDistance=N.dist,M.shadowBias=N.bias,M.normalOffsetBias=N.nob,M.numCascades=N.cascades,M.shadowIntensity=N.strength),P!==null&&F!==null&&O!==null&&O.parent!==null&&(P.projection=F.projection,P.fov=F.fov,P.nearClip=F.near,P.farClip=F.far,P.toneMapping=F.tone,P.gammaCorrection=F.gamma,P.clearColor=F.clear)}),{enemyDied:()=>{},tickEnded:()=>{},render:t=>{if(B=t,H<30&&(oe(i.root),H++),M!==null&&++le%60==0){let e=Gt()===`high`,t=e?l.shadow.opacity:l.shadow.lowOpacity;M.castShadows!==e&&(M.castShadows=e),h.opacity!==t&&(h.opacity=t,h.update())}e.frames++;let n=0,r=o.pool.slots,a=o.player;a.alive&&E(n++,a.x,a.z,0,l.shadow.infantry,l.shadow.infantry);for(let e=0;e<r.length;e++){let t=r[e];if(!t.active)continue;let i=o.archetype[t.record],a=Sn.data===null?t.aim:Sn.data[e];i===`tank`?E(n++,t.x,t.z,a,l.shadow.tank[0],l.shadow.tank[1]):l.vehicles.includes(i)?E(n++,t.x,t.z,a,l.shadow.vehicle[0],l.shadow.vehicle[1]):E(n++,t.x,t.z,t.aim,l.shadow.infantry,l.shadow.infantry)}n>0&&b.unlock(),T.instancingCount=n,e.shadows=n},snapshot:()=>({extra:{art:{...e}}})}}}}var Bn=Object.freeze({tracer:{length:.5,width:[.05,.08,.13],flight:.08,spread:2,friendly:[1,.95,.55],hostile:[1,.38,.12],fire:[1,.45,.05],intensity:5},flash:{size:[.55,.8,1.25],life:.065,light:{range:4,intensity:3,color:[1,.7,.3]}},hit:{sparks:[5,6,8],blast:.8},hole:{size:.22,life:2.5},number:{rise:1.1,life:.75,big:30,height:2.3},shake:{blast:.35,reach:12,playerHit:.08},pools:{tracers:48,flashes:16,lights:3,holes:24,numbers:16}}),Vn=class{camera;hitTest;owned=[];tracerVb=[];tracerData=[];tracerMi=[];flashVb;flashData;flashMi;holeVb;holeData;holeMi;t={sx:new Float32Array(48),sy:new Float32Array(48),sz:new Float32Array(48),ex:new Float32Array(48),ey:new Float32Array(48),ez:new Float32Array(48),age:new Float32Array(48),on:new Uint8Array(48),fr:new Uint8Array(48),w:new Uint8Array(48)};f={x:new Float32Array(16),y:new Float32Array(16),z:new Float32Array(16),age:new Float32Array(16),size:new Float32Array(16),on:new Uint8Array(16),spin:new Float32Array(16)};h={x:new Float32Array(24),z:new Float32Array(24),age:new Float32Array(24),on:new Uint8Array(24)};lights=[];numbers=[];nt=0;nf=0;nh=0;nl=0;nn=0;seed=777;tmp=new t;sp=new t;shots=0;hits=0;misses=0;numbersShown=0;handleShot=e=>{e.flashOnly?this.flash(e.fx,e.fy,e.fz,e.tx,e.tz,e.weight):this.shot(e.fx,e.fy,e.fz,e.tx,e.ty,e.tz,e.friendly,e.weight,e.flash,e.fire)};constructor(e,t,n,r){this.camera=n,this.hitTest=r;let i=e.graphicsDevice,a=Bn,o=a.pools,c=_.getDefaultInstancingFormat(i),l=new y(`combat-fx`);t.addChild(l),this.owned.push(l);let u=s.fromGeometry(i,new j);this.owned.push(u);let d=s.fromGeometry(i,new I({halfExtents:new E(.5,.5),widthSegments:1,lengthSegments:1}));this.owned.push(d);let f=(e,t,n,r=null)=>{let i=new p;return i.useLighting=!1,i.diffuse.set(0,0,0),i.emissive.set(e[0],e[1],e[2]),i.emissiveIntensity=t,r&&(i.emissiveMap=n?r:null,i.opacityMap=r,i.opacityMapChannel=`a`),i.blendType=n?1:2,i.depthWrite=!1,i.cull=0,i.useFog=!1,i.update(),this.owned.push(i),i},m=(e,t,n)=>{let r=new C(i,c,n,{usage:1});this.owned.push(r);let a=new g(e,t,l);return a.setInstancing(r,!1),a.instancingCount=0,a.cull=!1,{vb:r,data:new Float32Array(r.lock()),mi:a}};for(let e of[a.tracer.friendly,a.tracer.hostile,a.tracer.fire]){let t=m(u,f(e,a.tracer.intensity,!0),o.tracers);this.tracerVb.push(t.vb),this.tracerData.push(t.data),this.tracerMi.push(t.mi)}let h=m(d,f([1,.75,.35],4.5,!0,this.texture(i,`muzzle-star`,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(255,255,230,1)`),n.addColorStop(.25,`rgba(255,220,120,0.9)`),n.addColorStop(1,`rgba(255,140,40,0)`),e.fillStyle=n,e.beginPath();for(let n=0;n<12;n++){let r=n/12*Math.PI*2,i=(n%2?.16:.5)*t;e.lineTo(t/2+Math.cos(r)*i,t/2+Math.sin(r)*i)}e.closePath(),e.fill()})),o.flashes);this.flashVb=h.vb,this.flashData=h.data,this.flashMi=h.mi;let v=this.texture(i,`bullet-hole`,(e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(15,15,15,0.95)`),n.addColorStop(.45,`rgba(30,28,25,0.7)`),n.addColorStop(1,`rgba(40,36,30,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)}),b=new p;b.useLighting=!1,b.diffuse.set(0,0,0),b.emissive.set(.1,.1,.1),b.opacityMap=v,b.opacityMapChannel=`a`,b.blendType=2,b.depthWrite=!1,b.update(),this.owned.push(b);let x=m(d,b,o.holes);this.holeVb=x.vb,this.holeData=x.data,this.holeMi=x.mi,l.addComponent(`render`,{type:`asset`,meshInstances:[...this.tracerMi,this.flashMi,this.holeMi],castShadows:!1});let S=a.flash.light;for(let e=0;e<o.lights;e++){let t=new y(`muzzle-light-${e}`);t.addComponent(`light`,{type:`omni`,color:new w(S.color[0],S.color[1],S.color[2]),intensity:S.intensity,range:S.range,castShadows:!1}),t.enabled=!1,l.addChild(t),this.lights.push({e:t,left:0})}for(let e=0;e<o.numbers;e++){let e=document.createElement(`div`);e.className=`damage-number`,e.hidden=!0,document.body.append(e),this.owned.push({destroy:()=>e.remove()}),this.numbers.push({el:e,x:0,y:0,z:0,age:0,on:!1,text:``})}}texture(e,t,n){let r=document.createElement(`canvas`);r.width=64,r.height=64;let i=r.getContext(`2d`);if(i===null)throw Error(`2D canvas unavailable`);n(i,64);let a=new u(e,{name:t,format:7,mipmaps:!0,minFilter:1,magFilter:1});return a.setSource(r),this.owned.push(a),a}destroy(){for(let e=this.owned.length-1;e>=0;e--)this.owned[e].destroy()}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}flash(e,t,n,r,i,a){let o=Bn,s=this.nf;if(this.nf=(this.nf+1)%this.f.on.length,this.f.x[s]=e,this.f.y[s]=t,this.f.z[s]=n,this.f.age[s]=0,this.f.size[s]=o.flash.size[a],this.f.on[s]=1,this.f.spin[s]=this.rnd()*Math.PI,Gt()===`high`){let r=this.lights[this.nl];this.nl=(this.nl+1)%this.lights.length,r.left=o.flash.life,r.e.enabled=!0,r.e.setPosition(e,t,n)}a===0?J(`casing`,e-r*.6,t-.1,n-i*.6,-i,r,1):J(`smoke`,e,t,n,r,i,.8+a*.4)}shot(e,t,n,r,i,a,o,s,c=!0,l=!1){let u=Bn.tracer,d=r-e,f=a-n,p=Math.hypot(d,f)||1;c&&this.flash(e,t,n,d/p,f/p,s);let m=(this.rnd()*2-1)*u.spread*Math.PI/180,h=Math.cos(m),g=Math.sin(m),_=this.nt;this.nt=(this.nt+1)%this.t.on.length,this.t.sx[_]=e,this.t.sy[_]=t,this.t.sz[_]=n,this.t.ex[_]=e+d*h-f*g,this.t.ey[_]=i,this.t.ez[_]=n+d*g+f*h,this.t.age[_]=0,this.t.on[_]=1,this.t.fr[_]=o?l?2:1:0,this.t.w[_]=s,this.shots++}land(e,t,n,r,i){let a=Bn;if(this.hitTest(e,n,r)){this.hits++,J(`sparks`,e,Math.max(.6,t),n,0,0,a.hit.sparks[i]),i===2&&this.blast(e,n,a.hit.blast,!1);return}this.misses++,J(`dust`,e,0,n,0,0,.7+i*.3);let o=this.nh;this.nh=(this.nh+1)%this.h.on.length,this.h.x[o]=e,this.h.z[o]=n,this.h.age[o]=0,this.h.on[o]=1}blast(e,t,n,r,i=e,a=t){if(J(`explosion`,e,0,t,0,0,n),r){let r=Bn.shake,o=Math.hypot(e-i,t-a);o<r.reach&&un(r.blast*n*(1-o/r.reach))}}number(e,t,n){let r=Bn.number,i=this.numbers[this.nn];this.nn=(this.nn+1)%this.numbers.length;let a=String(Math.round(n));i.x=e+(this.rnd()-.5)*.4,i.y=r.height,i.z=t,i.age=0,i.on=!0,i.text!==a&&(i.el.textContent=a,i.text=a),i.el.classList.toggle(`big`,n>=r.big),i.el.hidden=!1,this.numbersShown++}update(e){an(this.handleShot);let t=Bn,n=this.camera?.getWorldTransform().data,r=n?n[0]:1,i=n?n[1]:0,a=n?n[2]:0,o=n?n[4]:0,s=n?n[5]:1,c=n?n[6]:0,l=n?n[8]:0,u=n?n[9]:0,d=n?n[10]:1,f=[0,0,0];for(let n=0;n<this.t.on.length;n++){if(this.t.on[n]===0)continue;this.t.age[n]+=e;let r=Math.min(1,this.t.age[n]/t.tracer.flight),i=this.t.ex[n]-this.t.sx[n],a=this.t.ey[n]-this.t.sy[n],o=this.t.ez[n]-this.t.sz[n],s=Math.hypot(i,a,o)||1;if(r>=1){this.t.on[n]=0,this.land(this.t.ex[n],this.t.ey[n],this.t.ez[n],this.t.fr[n]!==0,this.t.w[n]);continue}let c=this.t.fr[n]===1?0:this.t.fr[n]===2?2:1,l=this.tracerData[c],u=f[c]*16,d=t.tracer.width[this.t.w[n]],p=Math.min(t.tracer.length*(1+this.t.w[n]*.3),s),m=i/s,h=a/s,g=o/s,_=-g,v=m,y=Math.hypot(_,v)||1,b=this.t.sx[n]+i*r,x=this.t.sy[n]+a*r,S=this.t.sz[n]+o*r;l[u]=_/y*d,l[u+1]=0,l[u+2]=v/y*d,l[u+3]=0,l[u+4]=0,l[u+5]=d,l[u+6]=0,l[u+7]=0,l[u+8]=m*p,l[u+9]=h*p,l[u+10]=g*p,l[u+11]=0,l[u+12]=b,l[u+13]=x,l[u+14]=S,l[u+15]=1,f[c]++}for(let e=0;e<3;e++)f[e]>0&&this.tracerVb[e].unlock(),this.tracerMi[e].instancingCount=f[e];let p=0;for(let n=0;n<this.f.on.length;n++){if(this.f.on[n]===0)continue;if(this.f.age[n]+=e,this.f.age[n]>=t.flash.life){this.f.on[n]=0;continue}let f=this.f.size[n]*(1-this.f.age[n]/t.flash.life*.4),m=Math.cos(this.f.spin[n])*f,h=Math.sin(this.f.spin[n])*f,g=p*16,_=this.flashData;_[g]=r*m+o*h,_[g+1]=i*m+s*h,_[g+2]=a*m+c*h,_[g+3]=0,_[g+4]=l,_[g+5]=u,_[g+6]=d,_[g+7]=0,_[g+8]=r*h-o*m,_[g+9]=i*h-s*m,_[g+10]=a*h-c*m,_[g+11]=0,_[g+12]=this.f.x[n],_[g+13]=this.f.y[n],_[g+14]=this.f.z[n],_[g+15]=1,p++}p>0&&this.flashVb.unlock(),this.flashMi.instancingCount=p;for(let t of this.lights)t.left>0&&(t.left-=e,(t.left<=0||Gt()===`low`)&&(t.left=0,t.e.enabled=!1));let m=0;for(let n=0;n<this.h.on.length;n++){if(this.h.on[n]===0)continue;if(this.h.age[n]+=e,this.h.age[n]>=t.hole.life){this.h.on[n]=0;continue}let r=t.hole.size*Math.min(1,(t.hole.life-this.h.age[n])*2),i=m*16,a=this.holeData;a[i]=r,a[i+1]=0,a[i+2]=0,a[i+3]=0,a[i+4]=0,a[i+5]=1,a[i+6]=0,a[i+7]=0,a[i+8]=0,a[i+9]=0,a[i+10]=r,a[i+11]=0,a[i+12]=this.h.x[n],a[i+13]=.02,a[i+14]=this.h.z[n],a[i+15]=1,m++}m>0&&this.holeVb.unlock(),this.holeMi.instancingCount=m;let h=this.camera?.camera??null;for(let n of this.numbers){if(!n.on)continue;if(n.age+=e,n.age>=t.number.life||h===null){n.on=!1,n.el.hidden=!0;continue}let r=n.age/t.number.life,i=r<.15?r/.15:1;this.tmp.set(n.x,n.y+t.number.rise*Math.sqrt(r),n.z),h.worldToScreen(this.tmp,this.sp),n.el.style.transform=`translate(${this.sp.x.toFixed(1)}px, ${this.sp.y.toFixed(1)}px) translate(-50%, -50%) scale(${(.6+.4*i).toFixed(2)})`,n.el.style.opacity=(r<.7?1:1-(r-.7)/.3).toFixed(2)}}},Hn=/^(instanced-combat-effects|mg-turret-fx-\d+)$/,Un=/^(mortar-.+-blast|artillery-blast-\d+|grenade-blast|rocket-blast|rt-.+-blast|at-.+-blast)$/,Wn=[`armoredVehicle`,`apc`,`heavyApc`,`tank`];function Gn(e){return{install(t){let{context:n,tx:r}=t,{app:i,sim:a,scene:o}=n,s=a.pool.slots,c=(e,t,n,r,i)=>(e-n)**2+(t-r)**2<=i*i,l=new Vn(i,o.root,i.root.findByName(`portrait-camera`),(e,t,n)=>{if(!n)return a.player.alive&&c(e,t,a.player.x,a.player.z,1.1);for(let n=0;n<s.length;n++){let r=s[n];if(r.active&&c(e,t,r.x,r.z,Wn.includes(a.archetype[r.record])?2:1.1))return!0}return!1}),u=[],d=[],f=new Set;r.own(`combat-fx`,()=>{for(let e of u)e.visible=!0;l.destroy()});let p=e=>{for(let t of e.children){if(!f.has(t)){if(Hn.test(t.name)&&t.render){f.add(t);for(let e of t.render.meshInstances)e.visible=!1,u.push(e)}else Un.test(t.name)&&(f.add(t),d.push({e:t,on:t.enabled}))}p(t)}},m=a.tracers.slots,h=new Float64Array(m.length),g=new Float32Array(5),_=new Float32Array(s.length),v=new Float64Array(s.length),y=a.player.hp,b=0,x=(e,t,n,r)=>{Y.kickX!==null&&Y.kickZ!==null&&e>=0&&(Y.kickX[e]+=t*r,Y.kickZ[e]+=n*r)};return{enemyDied:()=>{},tickEnded:()=>{},render:t=>{b<30&&(p(o.root),b++);for(let e=0;e<m.length;e++){let t=m[e];if(t.until===h[e]||(h[e]=t.until,t.until<=a.tick))continue;let n=t.tx-t.x,r=t.tz-t.z,i=Math.hypot(n,r)||1,o=n/i,u=r/i,d=a.player;if(!t.hostile&&c(t.x,t.z,d.x,d.z,1)){l.shot(d.x+o*.9,1.15,d.z+u*.9,t.tx,1,t.tz,!0,on.weight,!0,on.fire),x(Y.player,-o,-u,.07);continue}if(!t.hostile){let e=-1,n=5.76;for(let r=0;r<dn.length;r++){let i=dn[r].root.getPosition(),a=(i.x-t.x)**2+(i.z-t.z)**2;a<n&&(n=a,e=r)}if(e>=0){let n=dn[e].muzzleWorld(g);l.shot(n[0],n[1],n[2],t.tx,1,t.tz,!0,dn[e].weight,!1)}else l.shot(t.x,2.4,t.z,t.tx,1,t.tz,!0,0);continue}let f=-1,p=1.6*1.6;for(let e=0;e<s.length;e++){let n=s[e];if(!n.active)continue;let r=(n.x-t.x)**2+(n.z-t.z)**2;r<p&&(p=r,f=e)}let _=f>=0&&Wn.includes(a.archetype[s[f].record]);l.shot(t.x+o*(_?2.2:.8),_?1.7:1.15,t.z+u*(_?2.2:.8),t.tx,1,t.tz,!1,_?2:0),x(f,-o,-u,_?.12:.06)}for(let e=0;e<s.length;e++){let t=s[e];if(!t.active)_[e]=0;else if(v[e]!==t.generation)v[e]=t.generation,_[e]=t.hp;else{if(t.hp<_[e]){let n=_[e]-t.hp,r=t.x-a.player.x,i=t.z-a.player.z,o=Math.hypot(r,i)||1;l.number(t.x,t.z,n),Y.flash!==null&&(Y.flash[e]=.1),x(e,r/o,i/o,Wn.includes(a.archetype[t.record])?.04:.14)}_[e]=t.hp}}a.player.alive&&a.player.hp<y&&(un(Bn.shake.playerHit),Y.flash!==null&&Y.player>=0&&(Y.flash[Y.player]=.1)),y=a.player.hp;for(let e=0;e<d.length;e++){let t=d[e],n=t.e.enabled&&t.e.parent?.enabled!==!1;if(n&&!t.on){let e=t.e.getPosition();l.blast(e.x,e.z,1,!0,a.player.x,a.player.z)}t.on=n}l.update(t),e.shots=l.shots,e.hits=l.hits,e.misses=l.misses,e.numbers=l.numbersShown},snapshot:()=>({extra:{combatFx:{...e}}})}}}}var X=Object.freeze({dark:[.1,.12,.13],rubber:[.08,.08,.09],metal:[.24,.26,.28],olive:[.36,.38,.22],oliveLight:[.42,.44,.27],ammo:[.42,.36,.2],steel:[.3,.33,.36],steelLight:[.38,.41,.44],ghillie:[.27,.36,.2],red:[.55,.12,.1],gold:[.86,.68,.2],tag:[.92,.5,.15],glass:[.3,.48,.55],khaki:[.5,.43,.29],khakiDark:[.4,.34,.23],green:[.24,.32,.22],greenDark:[.17,.23,.17],cyan:[.2,.67,.76]}),Kn={shell:X.khaki,vest:X.khaki,pouch:X.khakiDark,pack:X.khakiDark,patch:null};X.green,X.green,X.greenDark,X.greenDark,X.cyan;function qn(e,t=!0){let n=[pt([0,1.72,0],[.43,.42],[.37,.36],.23,e.shell),pt([0,1.95,0],[.37,.36],[.22,.21],.06,e.shell),G([0,1.1,-.2],[.5,.46,.06],e.vest),G([0,1.1,.2],[.5,.46,.06],e.vest),G([-.15,.93,-.245],[.12,.13,.05],e.pouch),G([0,.93,-.245],[.12,.13,.05],e.pouch),G([.15,.93,-.245],[.12,.13,.05],e.pouch),G([0,.76,0],[.64,.07,.4],X.dark),G([-.16,.07,-.03],[.24,.14,.32],X.rubber),G([.16,.07,-.03],[.24,.14,.32],X.rubber)];return t&&n.push(G([.25,.99,-.5],[.07,.17,.1],X.dark),K(`z`,[.25,1.14,-.95],.025,.28,6,X.dark),G([.25,1.22,-.3],[.05,.05,.14],X.dark)),e.pack!==null&&n.push(G([0,1.12,.31],[.42,.44,.16],e.pack),K(`x`,[0,1.4,.31],.08,.44,6,e.vest)),e.patch!==null&&n.push(G([-.455,1.2,-.08],[.01,.12,.12],e.patch),G([.455,1.2,-.08],[.01,.12,.12],e.patch)),n}var Jn=e=>e.map(bt),Yn={...Kn,pack:null},Xn=(e,t,n,r,i)=>i.flatMap(i=>[-e,e].flatMap(e=>[K(`x`,[e,t,i],n,r,10,X.rubber),K(`x`,[e,t,i],n*.42,r+.04,6,X.metal)])),Zn=Object.freeze({rifleman:qn(Kn),assault:[...qn(Kn),G([0,1.62,-.16],[.32,.1,.02],X.dark)],machineGunner:[...qn(Yn),...Jn([[.3,1.12,-.62,.2,.22,1.2,...X.dark],[0,1.02,.3,.5,.38,.26,...X.ammo],[0,2.02,0,.36,.06,.34,...X.tag]]),K(`z`,[.3,1.14,-1.32],.04,.3,6,X.dark),G([.3,.95,-.9],[.04,.22,.04],X.dark)],sniper:[...qn(Yn),...Jn([[.25,1.16,-.85,.08,.1,1.6,...X.dark],[0,1.2,.24,.78,1,.12,...X.ghillie],[0,2,.04,.44,.1,.44,...X.ghillie]]),K(`z`,[.25,1.28,-.6],.05,.4,6,X.metal)],heavyInfantry:[...qn(Yn),...Jn([[0,1.08,0,.92,.88,.6,...X.steel],[-.52,1.44,0,.32,.22,.48,...X.steel],[.52,1.44,0,.32,.22,.48,...X.steel]]),pt([0,1.6,-.21],[.42,.06],[.42,.06],.3,X.steelLight),G([0,1.72,-.25],[.3,.05,.02],X.dark)],rpg:[...qn(Kn),K(`z`,[.3,1.58,-.1],.09,1.4,8,X.olive),K(`z`,[.3,1.58,-.88],.06,.26,8,X.red,.16)],grenadier:[...qn(Yn),...Jn([[.28,1.12,-.5,.22,.22,.6,...X.dark],[0,1.15,-.25,.66,.13,.04,...X.ammo],[0,.86,.22,.52,.26,.22,...X.ammo],[0,2.02,0,.36,.06,.34,...X.ammo]]),K(`z`,[.28,1.12,-.86],.08,.14,8,X.dark)],elite:[...qn(Yn),...Jn([[0,1.1,.24,.62,1.05,.06,...X.red],[-.4,1.25,-.08,.2,.1,.26,...X.gold],[.4,1.25,-.08,.2,.1,.26,...X.gold]]),pt([0,2.01,0],[.4,.4],[.3,.3],.1,X.gold)],armoredVehicle:[pt([0,.45,0],[1.9,3],[1.8,2.5],.75,X.olive,[0,.2]),G([-1.05,.42,0],[.34,.62,3.1],X.rubber),G([1.05,.42,0],[.34,.62,3.1],X.rubber),...Xn(1.05,.33,.26,.38,[-1.1,-.37,.37,1.1]),G([-1.05,.77,0],[.42,.06,3.2],X.olive),G([1.05,.77,0],[.42,.06,3.2],X.olive),pt([0,1.2,.15],[1.3,1.5],[.95,1.1],.72,X.oliveLight),G([0,1.6,-.62],[.42,.3,.2],X.olive),K(`z`,[0,1.62,-1.35],.07,1.3,6,X.dark),K(`y`,[.25,1.95,.45],.18,.06,8,X.olive),G([0,1.93,.62],[.5,.04,.36],X.tag),G([.6,1.3,1.25],[.3,.2,.4],X.dark)],apc:[pt([0,.5,0],[1.9,3.2],[1.7,2.4],1,X.steel,[0,.3]),G([0,.5,0],[1.94,.3,3.24],X.dark),...Xn(1,.36,.36,.26,[-1.1,0,1.1]),pt([0,1.5,0],[.9,.9],[.6,.6],.45,X.steelLight),K(`z`,[0,1.75,-.72],.05,.9,6,X.dark),G([0,.95,1.62],[1,.8,.06],X.dark),G([-.45,1.25,-1.1],[.35,.15,.05],X.glass),G([.45,1.25,-1.1],[.35,.15,.05],X.glass),G([0,1.97,0],[.4,.04,.4],X.tag)],heavyApc:[pt([0,.6,0],[2.2,3.8],[2,3],1.05,X.olive,[0,.3]),G([0,.6,0],[2.24,.34,3.84],X.dark),...Xn(1.15,.42,.4,.28,[-1.35,-.45,.45,1.35]),pt([0,1.65,.1],[1,1.1],[.7,.8],.4,X.oliveLight),K(`z`,[0,1.85,-.95],.07,1.3,6,X.dark),G([0,1.1,1.92],[1.2,.9,.06],X.dark),G([0,2.07,.3],[.5,.04,.4],X.tag),G([-.7,1.67,1],[.4,.04,.4],X.tag),G([-1.12,1,.2],[.06,.3,1.4],X.ammo),G([1.12,1,.2],[.06,.3,1.4],X.ammo)],tank:[G([0,.55,0],[2.3,.55,3.8],X.olive),pt([0,.82,0],[2.5,3.9],[2.3,3.2],.38,X.olive,[0,.25]),G([-1.32,.45,0],[.44,.8,4],X.rubber),G([1.32,.45,0],[.44,.8,4],X.rubber),...Xn(1.32,.34,.28,.48,[-1.5,-.9,-.3,.3,.9,1.5]),pt([0,1.2,.35],[1.8,2.1],[1.4,1.6],.75,X.oliveLight,[0,.1]),G([0,1.55,-.8],[.6,.4,.3],X.olive),K(`z`,[0,1.6,-2.05],.1,2.4,8,X.dark),K(`z`,[0,1.6,-3.3],.16,.32,8,X.dark),K(`y`,[.45,2,.7],.22,.12,8,X.olive),K(`z`,[.45,2.12,.45],.03,.4,6,X.dark),G([0,1.96,1.1],[.9,.03,.3],X.red),G([0,1.5,1.45],[1.2,.35,.3],X.ammo)]});function Qn(e){let t=[],n=[],r=[],i=[],a=[[[1,0,0],[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]]],[[-1,0,0],[[-1,-1,1],[-1,1,1],[-1,1,-1],[-1,-1,-1]]],[[0,1,0],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]]],[[0,-1,0],[[-1,-1,1],[-1,-1,-1],[1,-1,-1],[1,-1,1]]],[[0,0,1],[[1,-1,1],[1,1,1],[-1,1,1],[-1,-1,1]]],[[0,0,-1],[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]]]];for(let[o,s,c,l,u,d,f,p,m]of e)for(let[e,h]of a){let a=t.length/3;for(let i of h)t.push(o+i[0]*l/2,s+i[1]*u/2,c+i[2]*d/2),n.push(e[0],e[1],e[2]),r.push(Math.round(f*255),Math.round(p*255),Math.round(m*255),255);i.push(a,a+1,a+2,a,a+2,a+3)}return{positions:t,normals:n,colors:r,indices:i}}var $n=Object.freeze({height:.075,tube:.2,thickness:.02,segments:48,dashes:16,dashDuty:.6});function er(e,t,n,r){let i=(t[0]+t[2]+t[4]+t[6])/4,a=(t[1]+t[3]+t[5]+t[7])/4,o=t=>{let o=e.positions.length/3,s=t[1][0]-t[0][0],c=t[1][1]-t[0][1],l=t[1][2]-t[0][2],u=t[2][0]-t[0][0],d=t[2][1]-t[0][1],f=t[2][2]-t[0][2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u,g=(t[0][0]+t[2][0])/2-i,_=(t[0][1]+t[2][1])/2-(n+r)/2,v=(t[0][2]+t[2][2])/2-a,y=p*g+m*_+h*v<0,b=Math.hypot(p,m,h)||1;p/=b,m/=b,h/=b,y&&(p=-p,m=-m,h=-h);for(let n of t)e.positions.push(n[0],n[1],n[2]),e.normals.push(p,m,h);y?e.indices.push(o,o+2,o+1,o,o+3,o+2):e.indices.push(o,o+1,o+2,o,o+2,o+3)},s=e=>[t[2*e],n,t[2*e+1]],c=e=>[t[2*e],r,t[2*e+1]];o([c(0),c(1),c(2),c(3)]),o([s(0),s(3),s(2),s(1)]);for(let e=0;e<4;e++){let t=(e+1)%4;o([s(e),s(t),c(t),c(e)])}}function tr(e,t,n=$n){let r={positions:[],normals:[],indices:[]},i=e-n.tube/2,a=e+n.tube/2,o=n.height-n.thickness/2,s=n.height+n.thickness/2,c=(e,t)=>{let n=Math.cos(e),c=Math.sin(e),l=Math.cos(t),u=Math.sin(t);er(r,[i*n,-i*c,a*n,-a*c,a*l,-a*u,i*l,-i*u],o,s)};if(t&&n.dashes>0){let e=2*Math.PI/n.dashes,t=n.segments/n.dashes,r=e*n.dashDuty;for(let i=0;i<n.dashes;i++)for(let n=0;n<t;n++)c(i*e+r*n/t,i*e+r*(n+1)/t)}else for(let e=0;e<n.segments;e++)c(2*Math.PI*e/n.segments,2*Math.PI*(e+1)/n.segments);return r}var nr=Zn,rr=Object.freeze({color:[.95,.18,.14],laserWidth:.05,lockedWidth:.16,laserHeight:1.15,lasers:8});function ir(e){return{install(t){let{context:n,tx:r}=t,{app:i,sim:a,scene:o}=n,c=i.graphicsDevice,l=a.pool.slots.length,u=Object.keys(nr),d={};u.forEach((t,n)=>{d[t]=n,e.accessories[t]=0});let f=new p;f.diffuseVertexColor=!0,f.vertexColorGamma=!0,f.update();let m=new p;m.useLighting=!1,m.diffuse.set(0,0,0),m.emissive.set(rr.color[0],rr.color[1],rr.color[2]),m.update();let h=_.getDefaultInstancingFormat(c),v=[f,m],b=u.map(e=>{let t=yt(nr[e]),n=new s(c);n.setPositions(t.positions),n.setNormals(t.normals),n.setColors32(t.colors),n.setIndices(t.indices),n.update();let r=new C(c,h,l,{usage:1}),i=new Float32Array(r.lock()),a=new y(`enemy-accessory-${e}`),u=new g(n,f,a);return u.setInstancing(r,!1),u.instancingCount=0,u.cull=!1,a.addComponent(`render`,{type:`asset`,meshInstances:[u]}),o.root.addChild(a),v.push(a,n,r),{mi:u,vb:r,data:i,count:0}}),x=Qn([[0,0,0,1,1,1,1,1,1]]),S=new s(c);S.setPositions(x.positions),S.setNormals(x.normals),S.setIndices(x.indices),S.update();let w=Array.from({length:rr.lasers},(e,t)=>{let n=new y(`sniper-laser-${t}`);return n.addComponent(`render`,{type:`asset`,meshInstances:[new g(S,m,n)]}),n.enabled=!1,o.root.addChild(n),v.push(n),n}),T=tr(1,!1),E=new s(c);E.setPositions(T.positions),E.setNormals(T.normals),E.setIndices(T.indices),E.update();let D=Array.from({length:a.strikeAt.length},(e,t)=>{let n=new y(`strike-circle-${t}`);return n.addComponent(`render`,{type:`asset`,meshInstances:[new g(E,m,n)]}),n.enabled=!1,o.root.addChild(n),v.push(n),n});return v.push(S,E),r.own(`enemy-look`,()=>{for(let e=v.length-1;e>=0;e--)v[e].destroy()}),{enemyDied:()=>{},tickEnded:()=>{},render:()=>{e.frames++;for(let e=0;e<b.length;e++)b[e].count=0;let t=a.pool.slots,n=a.player,r=0;for(let e=0;e<t.length;e++){let i=t[e];if(!i.active)continue;let o=d[a.archetype[i.record]];if(o!==void 0){let e=b[o],t=e.count*16,n=i.aim*Math.PI/180,r=Math.cos(n),a=Math.sin(n),s=e.data;s[t]=r,s[t+1]=0,s[t+2]=-a,s[t+3]=0,s[t+4]=0,s[t+5]=1,s[t+6]=0,s[t+7]=0,s[t+8]=a,s[t+9]=0,s[t+10]=r,s[t+11]=0,s[t+12]=i.x,s[t+13]=0,s[t+14]=i.z,s[t+15]=1,e.count++}if(i.windupUntil>0&&n.alive&&r<w.length){let t=w[r++],n=a.aimX[e],o=a.aimZ[e],s=n-i.x,c=o-i.z,l=Math.hypot(s,c),u=a.tick>=i.windupUntil-a.ticks(a.stats[i.record].lock)?rr.lockedWidth:rr.laserWidth;t.setLocalPosition((i.x+n)/2,rr.laserHeight,(i.z+o)/2),t.setLocalEulerAngles(0,Math.atan2(s,c)*180/Math.PI,0),t.setLocalScale(u,u,l),t.enabled||=!0}}for(let e=r;e<w.length;e++)w[e].enabled&&(w[e].enabled=!1);for(let t=0;t<b.length;t++){let n=b[t];n.count>0&&n.vb.unlock(),n.mi.instancingCount=n.count,e.accessories[u[t]]=n.count}let i=0;for(let e=0;e<D.length;e++){let t=a.strikeAt[e]>0,n=D[e];if(t){n.setLocalPosition(a.strikeX[e],0,a.strikeZ[e]);let t=a.strikeRadius[e];n.setLocalScale(t,1,t),i++}n.enabled!==t&&(n.enabled=t)}e.lasers=r,e.circles=i},snapshot:()=>({extra:{roster:{look:{...e,accessories:{...e.accessories}},telegraphs:a.telegraphs,strikesLanded:a.strikesLanded,strikeHits:a.strikeHits,aimDodges:a.aimDodges,specials:a.pool.slots.filter(e=>e.active&&a.archetype[e.record]!==`assault`).map(e=>({archetype:a.archetype[e.record],x:e.x,z:e.z,hp:e.hp,pursuing:e.pursuing,windupUntil:e.windupUntil,asleep:a.asleep[e.record]===1,holding:a.holding[e.record]===1})),alive:Object.fromEntries(te.map(e=>[e,a.pool.slots.filter(t=>t.active&&a.archetype[t.record]===e).length]))}}})}}}}var ar=Object.freeze({capacity:256,view:26,dust:{color:[.78,.73,.64],opacity:.32,size:.55,grow:1.6,life:.55,every:.22,minSpeed:.6,y:.18},spark:{color:[1,.78,.35],intensity:3.2,size:.16,life:.22,speed:4.5,count:5,y:1},flash:{color:[1,.62,.22],intensity:4,size:.7,life:.07,ahead:.75,y:1.15},coin:{color:[1,.86,.3],intensity:3,size:.22,life:.6,count:7,radius:.7,rise:1.6,y:1},casing:{color:[.86,.66,.28],size:.09,life:.5,speed:2.2},smoke:{color:[.62,.62,.64],opacity:.38,size:.55,grow:2.4,life:.9,rise:.8},tankDust:{size:1.4,every:.12,behind:2.1},heal:{color:[.3,1,.5],intensity:3,size:.28,life:.8,rise:1.8},explosion:{flash:2.2,sparks:10,smoke:4}}),or=0,sr=1,cr=2,lr=3,ur=4,dr=5,fr=6,pr=7,mr=class{camera;holder;owned=[];vbs=[];datas=[];mis=[];counts=new Int32Array(pr);px;py;pz;vx;vy;vz;age;life;sz;kind;next=0;seed=12345;warm=0;live=0;emitted=0;handle=e=>this.request(e);constructor(e,t,n){this.camera=n;let r=e.graphicsDevice,i=ar,a=i.capacity,o=document.createElement(`canvas`);o.width=64,o.height=64;let c=o.getContext(`2d`);if(c===null)throw Error(`2D canvas unavailable`);let l=c.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,`rgba(255,255,255,1)`),l.addColorStop(.35,`rgba(255,255,255,0.75)`),l.addColorStop(1,`rgba(255,255,255,0)`),c.fillStyle=l,c.fillRect(0,0,64,64);let d=new u(r,{name:`particle-dot`,format:7,mipmaps:!0,minFilter:1,magFilter:1});d.setSource(o),this.owned.push(d);let f=s.fromGeometry(r,new I({halfExtents:new E(.5,.5),widthSegments:1,lengthSegments:1}));this.owned.push(f);let m=(e,t,n,r=1)=>{let i=new p;return i.useLighting=!1,i.diffuse.set(0,0,0),i.emissive.set(e[0],e[1],e[2]),i.emissiveIntensity=n,i.opacityMap=d,i.opacityMapChannel=`a`,i.opacity=r,i.emissiveMap=t?d:null,i.blendType=t?1:2,i.cull=0,i.depthWrite=!1,i.useFog=!1,i.update(),this.owned.push(i),i},h=[m(i.dust.color,!1,1,i.dust.opacity),m(i.spark.color,!0,i.spark.intensity),m(i.flash.color,!0,i.flash.intensity),m(i.coin.color,!0,i.coin.intensity),m(i.casing.color,!1,1,1),m(i.smoke.color,!1,1,i.smoke.opacity),m(i.heal.color,!0,i.heal.intensity)],v=_.getDefaultInstancingFormat(r);this.holder=new y(`fx-particles`),t.addChild(this.holder),this.owned.push(this.holder);for(let e=0;e<pr;e++){let t=new C(r,v,a,{usage:1});this.owned.push(t),this.vbs.push(t),this.datas.push(new Float32Array(t.lock()));let n=new g(f,h[e],this.holder);n.setInstancing(t,!1),n.instancingCount=0,n.cull=!1,this.mis.push(n)}this.holder.addComponent(`render`,{type:`asset`,meshInstances:this.mis,castShadows:!1}),this.px=new Float32Array(a),this.py=new Float32Array(a),this.pz=new Float32Array(a),this.vx=new Float32Array(a),this.vy=new Float32Array(a),this.vz=new Float32Array(a),this.age=new Float32Array(a),this.life=new Float32Array(a),this.sz=new Float32Array(a),this.kind=new Uint8Array(a)}destroy(){for(let e=this.owned.length-1;e>=0;e--)this.owned[e].destroy()}rnd(){return this.seed=this.seed*1664525+1013904223>>>0,this.seed/4294967296}emit(e,t,n,r,i,a,o,s,c){let l=this.next;this.next=(this.next+1)%this.life.length,this.px[l]=t,this.py[l]=n,this.pz[l]=r,this.vx[l]=i,this.vy[l]=a,this.vz[l]=o,this.sz[l]=s,this.life[l]=c,this.age[l]=0,this.kind[l]=e,this.emitted++}sparks(e,t,n,r,i=ar.spark.speed){let a=ar.spark;for(let o=0;o<r;o++){let r=this.rnd()*Math.PI*2,o=i*(.5+this.rnd());this.emit(sr,e,t,n,Math.cos(r)*o,1.5+this.rnd()*2.5,Math.sin(r)*o,a.size,a.life*(.7+this.rnd()*.6))}}dust(e,t,n,r,i,a=ar.dust.life){this.emit(or,e,ar.dust.y,t,n,.4,r,i,a)}coinBurst(e,t){let n=ar.coin;for(let r=0;r<n.count;r++){let i=r/n.count*Math.PI*2+this.rnd();this.emit(lr,e+Math.cos(i)*n.radius,n.y,t+Math.sin(i)*n.radius,Math.cos(i)*.4,n.rise*(.6+this.rnd()*.8),Math.sin(i)*.4,n.size,n.life)}}request(e){let t=ar,n=Gt()===`low`;if(e.kind===`muzzle`){this.emit(cr,e.x,e.y,e.z,0,0,0,t.flash.size*e.size,t.flash.life);for(let n=0;n<3;n++)this.emit(sr,e.x,e.y,e.z,e.dx*t.spark.speed*(.6+this.rnd())+(this.rnd()-.5),1+this.rnd(),e.dz*t.spark.speed*(.6+this.rnd())+(this.rnd()-.5),t.spark.size,t.spark.life*.7)}else if(e.kind===`smoke`)n||this.emit(dr,e.x+e.dx*.2,e.y,e.z+e.dz*.2,e.dx*.6,t.smoke.rise,e.dz*.6,t.smoke.size*e.size,t.smoke.life);else if(e.kind===`casing`)n||this.emit(ur,e.x,e.y,e.z,e.dx*t.casing.speed+(this.rnd()-.5)*.6,2+this.rnd(),e.dz*t.casing.speed+(this.rnd()-.5)*.6,t.casing.size,t.casing.life);else if(e.kind===`heal`)this.emit(fr,e.x,e.y,e.z,e.dx,t.heal.rise,e.dz,t.heal.size,t.heal.life);else if(e.kind===`sparks`)this.sparks(e.x,e.y,e.z,Math.round(e.size));else if(e.kind===`explosion`){if(this.emit(cr,e.x,e.y+.4,e.z,0,.5,0,t.flash.size*t.explosion.flash*e.size,.16),this.sparks(e.x,e.y+.3,e.z,t.explosion.sparks,t.spark.speed*1.4),!n)for(let n=0;n<t.explosion.smoke;n++)this.emit(dr,e.x+(this.rnd()-.5)*e.size,e.y+.3,e.z+(this.rnd()-.5)*e.size,this.rnd()-.5,t.smoke.rise*(.8+this.rnd()),this.rnd()-.5,t.smoke.size*1.6*e.size,t.smoke.life*1.4);this.dust(e.x,e.z,0,0,t.dust.size*2.5*e.size)}else this.dust(e.x,e.z,e.dx,e.dz,t.dust.size*e.size)}update(e){$t(this.handle);let t=ar,n=this.camera?.getWorldTransform().data,r=n?n[0]:1,i=n?n[1]:0,a=n?n[2]:0,o=n?n[4]:0,s=n?n[5]:1,c=n?n[6]:0,l=n?n[8]:0,u=n?n[9]:0,d=n?n[10]:1;this.counts.fill(0);let f=0;for(let n=0;n<this.life.length;n++){if(this.life[n]<=0)continue;if(this.age[n]+=e,this.age[n]>=this.life[n]){this.life[n]=0;continue}let p=this.age[n]/this.life[n],m=this.kind[n];this.px[n]+=this.vx[n]*e,this.py[n]+=this.vy[n]*e,this.pz[n]+=this.vz[n]*e,(m===sr||m===ur)&&(this.vy[n]-=9*e),m===ur&&this.py[n]<.05&&(this.py[n]=.05,this.vy[n]=0,this.vx[n]*=.8,this.vz[n]*=.8);let h=this.sz[n]*(m===or?1+(t.dust.grow-1)*p:m===dr?1+(t.smoke.grow-1)*p:m===cr||m===ur?1:1-p*.8)*(m===or||m===dr?1-p*p:1),g=this.counts[m]*16,_=this.datas[m];_[g]=r*h,_[g+1]=i*h,_[g+2]=a*h,_[g+3]=0,_[g+4]=l,_[g+5]=u,_[g+6]=d,_[g+7]=0,_[g+8]=-o*h,_[g+9]=-s*h,_[g+10]=-c*h,_[g+11]=0,_[g+12]=this.px[n],_[g+13]=this.py[n],_[g+14]=this.pz[n],_[g+15]=1,this.counts[m]++,f++}if(this.warm<3){this.warm++;for(let e=0;e<pr;e++)this.counts[e]===0&&(this.datas[e].fill(0,0,16),this.datas[e][15]=1,this.counts[e]=1)}for(let e=0;e<pr;e++)this.counts[e]>0&&this.vbs[e].unlock(),this.mis[e].instancingCount=this.counts[e];this.live=f}};function hr(e){return{install(t){let{context:n,tx:r}=t,{app:i,sim:a,scene:o}=n,s=ar,c=new mr(i,o.root,i.root.findByName(`portrait-camera`));r.own(`particles`,()=>c.destroy());let l=a.pool.slots.length+1,u=new Float32Array(l),d=new Float32Array(l),f=new Float32Array(l),p=new Uint8Array(l),m=(e,t,n,r)=>{if(p[e]===0){p[e]=1,d[e]=t,f[e]=n;return}let i=Math.hypot(t-d[e],n-f[e]),o=d[e],m=f[e];if(d[e]=t,f[e]=n,r<=0||i/r<s.dust.minSpeed){u[e]=0;return}if(u[e]-=r,u[e]>0)return;let h=e<l-1&&a.archetype[a.pool.slots[e].record]===`tank`;if(u[e]=h?s.tankDust.every:s.dust.every,h){let e=(t-o)/i,r=(n-m)/i;for(let i of[-.9,.9])c.emit(or,t-e*s.tankDust.behind-r*i,s.dust.y,n-r*s.tankDust.behind+e*i,-e*.6,.45,-r*.6,s.tankDust.size,s.dust.life*1.4)}else c.emit(or,t+(c.rnd()-.5)*.3,s.dust.y,n+(c.rnd()-.5)*.3,(c.rnd()-.5)*.4,.35,(c.rnd()-.5)*.4,s.dust.size,s.dust.life)};return{enemyDied:()=>{},tickEnded:()=>{},render:t=>{let n=a.player,r=a.pool.slots;n.alive?m(l-1,n.x,n.z,t):p[l-1]=0;for(let e=0;e<r.length;e++){let i=r[e];!i.active||Math.abs(i.x-n.x)>s.view||Math.abs(i.z-n.z)>s.view?p[e]=0:m(e,i.x,i.z,t)}c.update(t),e.live=c.live,e.emitted=c.emitted},snapshot:()=>({extra:{particles:{...e}}})}}}}var Z=Object.freeze({y:.06,guideY:.04,depthBias:-2,zone:{fill:.15,rim:.035,stripeBand:.16,stripes:7,stripeSpin:.12,blink:.3,blinkHz:12,burst:.45,burstGrow:.8},guide:{chevrons:4,spacing:1.05,flow:1.3,reach:4.2,fadeNear:4,fadeFar:9,width:.7,markerSize:1.6,markerSpin:40,bob:.18,bobHz:1.2},pools:{zones:12,bursts:6}}),gr=`
attribute vec3 aPosition;
attribute vec2 aUv0;
uniform mat4 matrix_model;
uniform mat4 matrix_viewProjection;
varying vec2 vUv;
void main(void) { vUv = aUv0; gl_Position = matrix_viewProjection * matrix_model * vec4(aPosition, 1.0); }`,_r=`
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
  float rimW = ${Z.zone.rim.toFixed(3)} / max(uScale, 0.2) * 3.0;
  float rim = smoothstep(1.0 - rimW - aa, 1.0 - rimW, edge) * inside;
  float aaA = fwidth(along) * 1.5;
  float fill = 1.0 - smoothstep(uProgress - aaA, uProgress, along);
  float band = smoothstep(1.0 - ${Z.zone.stripeBand.toFixed(2)} - aa, 1.0 - ${Z.zone.stripeBand.toFixed(2)}, edge) * (1.0 - rim) * inside;
  float sCoord = (uKind < 0.5 || uKind > 1.5) ? ang * ${Z.zone.stripes.toFixed(1)} / 3.14159 + edge * 3.0 - uTime * ${Z.zone.stripeSpin.toFixed(2)} * 6.0 : (p.x + p.y) * uScale * 1.2 - uTime * 0.8;
  float sf = fract(sCoord), sw = fwidth(sCoord) * 1.2;
  float stripe = smoothstep(0.5 - sw, 0.5 + sw, sf) * (1.0 - smoothstep(1.0 - sw, 1.0, sf)) * band;
  float alpha = inside * (${Z.zone.fill.toFixed(2)} + fill * 0.32 + stripe * 0.35) + rim * (0.85 + uInside * 0.15);
  if (uBlink > 0.5) alpha *= 0.35 + 0.65 * step(0.5, fract(uTime * ${Z.zone.blinkHz.toFixed(1)}));
  vec3 red = vec3(1.0, 0.05, 0.03);
  vec3 col = mix(red * (0.9 + fill * 0.6), vec3(1.0, 0.22, 0.15), rim) * (1.0 + rim * (0.6 + uInside * 1.8));
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
}`,vr=`
uniform float uT;
varying vec2 vUv;
void main(void) {
  vec2 p = vUv * 2.0 - 1.0; float r = length(p) * 1.8, aa = fwidth(r) * 1.5;
  float ringR = 1.0 + uT * ${Z.zone.burstGrow.toFixed(2)}, w = 0.06 + uT * 0.05;
  float ring = smoothstep(ringR - w - aa, ringR - w, r) * (1.0 - smoothstep(ringR - aa, ringR, r));
  float flash = (1.0 - smoothstep(1.0 - aa, 1.0, r)) * (1.0 - smoothstep(0.0, 0.3, uT));
  float a = ring * (1.0 - uT) + flash * 0.8;
  gl_FragColor = vec4(vec3(1.0, 0.95, 0.85) * (1.0 + flash * 2.0), clamp(a, 0.0, 1.0));
}`,yr=`
uniform float uLength, uTime, uFade;
varying vec2 vUv;
void main(void) {
  float across = vUv.x * 2.0 - 1.0, along = vUv.y * uLength;
  float c = along / ${Z.guide.spacing.toFixed(2)} - uTime * ${Z.guide.flow.toFixed(2)} + abs(across) * 0.55;
  float f = fract(c), aa = fwidth(c) * 1.5;
  float chev = smoothstep(0.0, aa, f) * (1.0 - smoothstep(0.32 - aa, 0.32, f)) * (1.0 - smoothstep(0.85, 1.0, abs(across)));
  float front = smoothstep(0.0, 0.25, vUv.y), rear = 0.35 + 0.65 * vUv.y, tail = 1.0 - smoothstep(0.85, 1.0, vUv.y);
  float a = chev * front * rear * tail * uFade;
  gl_FragColor = vec4(vec3(0.2, 1.0, 0.95) * 2.4 * a, a); // additive: colour carries the mask
}`,br=`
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
}`;function xr(e,t,n){let i=new k({uniqueName:e,vertexGLSL:gr,fragmentGLSL:t,attributes:{aPosition:r,aUv0:d}});return i.blendType=n?1:2,i.depthWrite=!1,i.cull=0,i.depthBias=Z.depthBias,i.slopeDepthBias=Z.depthBias,i.update(),i}var Sr=class{camera;owned=[];zones=[];bursts=[];chevron;marker;pin;edge;edgeText;edgeShown=``;danger;dangerOn=!1;time=0;tmp=new t;sp=new t;constructor(e,t,n){this.camera=n;let r=e.graphicsDevice,i=Z.pools,a=s.fromGeometry(r,new I({halfExtents:new E(1,1),widthSegments:1,lengthSegments:1}));this.owned.push(a);let o=xr(`ff-danger-zone`,_r,!1),c=xr(`ff-danger-burst`,vr,!1),l=xr(`ff-guide-chevrons`,yr,!0),u=xr(`ff-guide-marker`,br,!0);this.owned.push(o,c,l,u);let d=(e,n,r)=>{let i=new y(e),o=new g(a,n,i);return o.calculateSortDistance=()=>r,i.addComponent(`render`,{type:`asset`,meshInstances:[o],castShadows:!1}),i.enabled=!1,t.addChild(i),this.owned.push(i),{e:i,mi:o}};for(let e=0;e<i.zones;e++){let t=d(`danger-zone-${e}`,o,0);this.zones.push({...t,on:!1})}for(let e=0;e<i.bursts;e++){let t=d(`danger-burst-${e}`,c,0);this.bursts.push({...t,t:1})}this.chevron=d(`guide-chevrons`,l,1e6),this.marker=d(`guide-marker`,u,1e6);let f=new p;f.useLighting=!1,f.diffuse.set(0,0,0),f.emissive.set(.2,1,.95),f.emissiveIntensity=2.2,f.update(),this.owned.push(f);let m=s.fromGeometry(r,new P({baseRadius:.22,peakRadius:0,height:.45,heightSegments:1,capSegments:12}));this.owned.push(m),this.pin=new y(`guide-pin`),this.pin.addComponent(`render`,{type:`asset`,meshInstances:[new g(m,f)],castShadows:!1}),this.pin.setLocalEulerAngles(180,0,0),this.pin.enabled=!1,t.addChild(this.pin),this.owned.push(this.pin),this.edge=document.createElement(`div`),this.edge.id=`guide-edge`,this.edge.hidden=!0;let h=document.createElement(`span`);h.className=`guide-edge-arrow`,h.textContent=`➤`;let _=document.createElement(`span`);_.className=`guide-edge-text`,this.edgeText=document.createTextNode(``),_.append(this.edgeText),this.edge.append(h,_),document.body.append(this.edge),this.owned.push({destroy:()=>this.edge.remove()}),this.danger=document.createElement(`div`),this.danger.id=`danger-edge`,document.body.append(this.danger),this.owned.push({destroy:()=>this.danger.remove()})}destroy(){for(let e=this.owned.length-1;e>=0;e--)this.owned[e].destroy()}claim(){for(let e=0;e<this.zones.length;e++)if(!this.zones[e].on)return this.zones[e].on=!0,this.zones[e].e.enabled=!0,e;return-1}release(e){e<0||(this.zones[e].on=!1,this.zones[e].e.enabled=!1)}zone(e,t,n,r,i,a,o,s,c,l,u){let d=this.zones[e],f=d.e,p=Z;if(t===1){let e=Math.cos(a),t=Math.sin(a);f.setLocalPosition(n+t*o/2,p.y,r+e*o/2),f.setLocalEulerAngles(0,a*180/Math.PI,0),f.setLocalScale(i,1,o/2)}else f.setLocalPosition(n,p.y,r),f.setLocalEulerAngles(0,a*180/Math.PI,0),f.setLocalScale(i,1,i);let m=d.mi;m.setParameter(`uKind`,t),m.setParameter(`uProgress`,Math.min(1,Math.max(0,c))),m.setParameter(`uTime`,this.time),m.setParameter(`uInside`,+!!u),m.setParameter(`uBlink`,+(l<=p.zone.blink)),m.setParameter(`uSector`,s),m.setParameter(`uScale`,t===1?o:i)}burst(e,t,n){let r=this.bursts[0];for(let e of this.bursts)if(e.t>=1){r=e;break}r.t=0,r.mi.setParameter(`uT`,0),r.e.enabled=!0,r.e.setLocalPosition(e,Z.y+.005,t),r.e.setLocalScale(n*1.8,1,n*1.8)}setDanger(e){e!==this.dangerOn&&(this.dangerOn=e,this.danger.classList.toggle(`on`,e))}guide(e,t,n,r,i){let a=Z.guide,o=r-t,s=i-n,c=Math.hypot(o,s),l=e&&c>1.2;if(this.chevron.e.enabled!==l&&(this.chevron.e.enabled=l,this.marker.e.enabled=l,this.pin.enabled=l),!l){this.edgeOff();return}let u=Math.atan2(o,s),d=Math.min(a.reach,Math.max(.5,c-1)),f=Math.min(1,Math.max(0,(c-a.fadeNear)/(a.fadeFar-a.fadeNear)));this.chevron.e.setLocalPosition(t+o/c*(.4+d/2),Z.guideY,n+s/c*(.4+d/2)),this.chevron.e.setLocalEulerAngles(0,u*180/Math.PI,0),this.chevron.e.setLocalScale(a.width/2,1,d/2),this.chevron.mi.setParameter(`uLength`,d),this.chevron.mi.setParameter(`uTime`,this.time),this.chevron.mi.setParameter(`uFade`,.25+.75*f),this.marker.e.setLocalPosition(r,Z.guideY,i),this.marker.e.setLocalScale(a.markerSize/2,1,a.markerSize/2),this.marker.mi.setParameter(`uAngle`,this.time*a.markerSpin*Math.PI/180),this.pin.setLocalPosition(r,1+a.bob*Math.sin(this.time*a.bobHz*Math.PI*2),i);let p=this.camera;if(p===null)return;this.tmp.set(r,0,i),p.worldToScreen(this.tmp,this.sp);let m=innerWidth,h=innerHeight;if(!(this.sp.z<0||this.sp.x<0||this.sp.x>m||this.sp.y<0||this.sp.y>h)){this.edgeOff();return}let g=m/2,_=h/2,v=this.sp.x-g,y=this.sp.y-_;this.sp.z<0&&(v=-v,y=-y);let b=Math.min((g-36)/Math.max(.001,Math.abs(v)),(_-36)/Math.max(.001,Math.abs(y))),x=g+v*b,S=_+y*b,C=Math.atan2(y,v);this.edge.hidden=!1,this.edge.style.transform=`translate(${x.toFixed(0)}px, ${S.toFixed(0)}px) translate(-50%, -50%)`,this.edge.firstChild.style.transform=`rotate(${C.toFixed(2)}rad)`;let w=`${Math.round(c)}m`;w!==this.edgeShown&&(this.edgeText.data=w,this.edgeShown=w)}edgeOff(){this.edge.hidden||(this.edge.hidden=!0)}update(e){this.time+=e;for(let t of this.bursts)t.t>=1||(t.t=Math.min(1,t.t+e/Z.zone.burst),t.mi.setParameter(`uT`,t.t),t.t>=1&&(t.e.enabled=!1))}},Cr=[{test:/^strike-circle-\d+$/,kind:0,seconds:`windup`,burst:!0},{test:/^mortar-.+-warn$/,kind:0,seconds:1.5,burst:!0},{test:/^artillery-warn-\d+$/,kind:0,seconds:1.5,burst:!0},{test:/^assault-danger$/,kind:0,seconds:15,burst:!1},{test:/^sniper-laser-\d+$/,kind:1,seconds:`windup`,burst:!1}];function wr(e){for(let t=0;t<Cr.length;t++)if(Cr[t].test.test(e))return t;return-1}function Tr(e){return{install(t){let{context:n,tx:r}=t,{app:i,sim:a,scene:o}=n,s=a.c.timing.step,c=i.root.findByName(`portrait-camera`)?.camera??null,l=new Sr(i,o.root,c),u=[];r.own(`ground-fx`,()=>{for(let e of u)e.visible=!0;l.destroy(),l.setDanger(!1)});let d=Cr.map(e=>e.seconds===`windup`?1:e.seconds),f=[],p=new Set,m=!1,h=0,g=0,_=e=>{for(let t of e.children){if(!p.has(t)){let e=t.render?wr(t.name):-1;if(e>=0){p.add(t);for(let e of t.render.meshInstances)e.visible=!1,u.push(e);f.push({e:t,src:e,on:!1,zone:-1,start:0,dur:1,x:0,z:0,r:1})}else if(t.name===`city-guide`&&t.render){p.add(t);for(let e of t.render.meshInstances)e.visible=!1,u.push(e);m=!0}}_(t)}},v=()=>{let e=1/0;for(let t of a.pool.slots)t.active&&t.windupUntil>a.tick&&(e=Math.min(e,(t.windupUntil-a.tick)*s));return e===1/0?1:e};return{enemyDied:()=>{},tickEnded:()=>{},render:t=>{g<30&&(_(o.root),g++),h+=t,l.update(t);let n=a.player,r=!1,i=0;for(let t of f){let a=t.e.enabled&&t.e.parent?.enabled!==!1;if(a&&!t.on&&(t.zone=l.claim(),t.start=h,t.dur=Cr[t.src].seconds===`windup`?v():d[t.src]),!a&&t.on&&(Cr[t.src].seconds!==`windup`&&(d[t.src]=Math.max(.3,h-t.start)),Cr[t.src].burst&&(l.burst(t.x,t.z,t.r),e.bursts++),l.release(t.zone),t.zone=-1),t.on=a,!a||t.zone<0)continue;i++;let o=t.e.getWorldTransform().data,s=t.e.render.meshInstances[0]?.mesh,c=s?s.aabb.halfExtents:null,u=(h-t.start)/t.dur,f=t.dur-(h-t.start);if(Cr[t.src].kind===1){let e=o[8],i=o[10],a=Math.hypot(e,o[9],i)*(c?c.z*2:1),s=Math.atan2(e,i),d=o[12],p=o[14],m=d-Math.sin(s)*a/2,h=p-Math.cos(s)*a/2,g=.45,_=(n.x-m)*Math.sin(s)+(n.z-h)*Math.cos(s),v=Math.abs((n.x-m)*Math.cos(s)-(n.z-h)*Math.sin(s)),y=_>=0&&_<=a&&v<=g;r||=y,l.zone(t.zone,1,m,h,g,s,a,0,u,f,y),t.x=d,t.z=p,t.r=g}else{let e=Math.max(.3,(c?c.x:1)*Math.hypot(o[0],o[1],o[2])),i=o[12],a=o[14],s=(n.x-i)**2+(n.z-a)**2<=e*e;r||=s,l.zone(t.zone,0,i,a,e,0,0,0,u,f,s),t.x=i,t.z=a,t.r=e}}l.setDanger(r&&n.alive);let s=fn,c=m&&s.on&&n.alive;l.guide(c,n.x,n.z,s.x,s.z),e.zones=i,e.guide=c},snapshot:()=>({extra:{groundFx:{...e}}})}}}}var Er={status:`PROVISIONAL`,heal:30,lifetimeSeconds:25,pickupRadius:1.4,maxActive:6,defaultChance:.07,dropChance:{rifleman:.07,assault:.08,machineGunner:.15,sniper:.15,rpg:.15,grenadier:.15,heavyInfantry:.25,elite:.35,armoredVehicle:.6,apc:.45,heavyApc:.6,tank:1}};function Dr(e){if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`Invalid s23_health data: expected object`);let t=e,n=[`status`,`heal`,`lifetimeSeconds`,`pickupRadius`,`maxActive`,`defaultChance`,`dropChance`];for(let e of Object.keys(t))if(!n.includes(e))throw Error(`Invalid s23_health data ${e}: unknown field`);let r=(e,n,r)=>{let i=t[e];if(typeof i!=`number`||!Number.isFinite(i)||i<n||i>r)throw Error(`Invalid s23_health data ${e}: expected ${n}..${r}`)};if(typeof t.status!=`string`||t.status===``)throw Error(`Invalid s23_health data status`);if(r(`heal`,1,1e3),r(`lifetimeSeconds`,1,600),r(`pickupRadius`,.2,10),r(`defaultChance`,0,1),!Number.isSafeInteger(t.maxActive)||t.maxActive<1||t.maxActive>64)throw Error(`Invalid s23_health data maxActive: expected integer 1..64`);let i=t.dropChance;if(typeof i!=`object`||!i||Array.isArray(i))throw Error(`Invalid s23_health data dropChance`);for(let[e,t]of Object.entries(i))if(typeof t!=`number`||!(t>=0&&t<=1))throw Error(`Invalid s23_health data dropChance.${e}: expected 0..1`);return e}function Or(e){let t=(e^2654435769)>>>0;return t=Math.imul(t^t>>>16,2246822507)>>>0,t=Math.imul(t^t>>>13,3266489909)>>>0,t=(t^t>>>16)>>>0,t/4294967296}var kr=class{data;x;z;until;active;dropped=0;picked=0;expired=0;healed=0;skippedFull=0;lifeTicks;constructor(e,t){this.data=e;let n=e.maxActive;this.x=new Float64Array(n),this.z=new Float64Array(n),this.until=new Float64Array(n),this.active=new Uint8Array(n),this.lifeTicks=Math.max(1,Math.round(e.lifetimeSeconds/t))}chance(e){return this.data.dropChance[e]??this.data.defaultChance}enemyDied(e,t,n,r,i){if(Or(e)>=this.chance(n))return!1;for(let e=0;e<this.active.length;e++)if(this.active[e]===0)return this.active[e]=1,this.x[e]=r,this.z[e]=i,this.until[e]=t+this.lifeTicks,this.dropped++,!0;return this.skippedFull++,!1}tickEnded(e,t,n,r,i,a){let o=this.data.pickupRadius*this.data.pickupRadius,s=0;for(let c=0;c<this.active.length;c++)this.active[c]!==0&&(e>=this.until[c]?(this.active[c]=0,this.expired++):s===0&&r&&i<a&&(this.x[c]-t)**2+(this.z[c]-n)**2<=o&&(this.active[c]=0,this.picked++,s=Math.min(this.data.heal,a-i),this.healed+=s));return s}},Ar=null;function jr(){return Ar??=Dr(Er)}var Mr=Object.freeze({bob:.12,bobHz:.9,spin:90,lift:.25,glow:[.25,.95,.45],glowSize:1.3,textSeconds:2,text:e=>`+${e} HP`});function Nr(e,t,n=jr()){return{install(r){let{context:i,tx:a}=r,{app:o,sim:s,scene:c}=i,l=Mr,u=o.graphicsDevice,d=new kr(n,s.c.timing.step),f=[];a.own(`health`,()=>{for(let e=f.length-1;e>=0;e--)f[e].destroy()});let m=Dt();f.push(m);let h=new p;h.useLighting=!1,h.diffuse.set(0,0,0),h.emissive.set(l.glow[0],l.glow[1],l.glow[2]),h.emissiveIntensity=1.6,h.opacity=.35,h.blendType=1,h.depthWrite=!1,h.update(),f.push(h);let _=e!==null&&e.entries[`item-medkit`]!==void 0?Et(u,e,`item-medkit`,0):null;_&&f.push(_);let v=Array.from({length:n.maxActive},(e,t)=>{let n=new y(`health-${t}`);n.enabled=!1,c.root.addChild(n),f.push(n);let r=new y(`health-${t}-case`);_?r.addComponent(`render`,{type:`asset`,meshInstances:[new g(_,m)]}):(r.addComponent(`render`,{type:`box`,material:m}),r.setLocalScale(.6,.36,.42)),n.addChild(r);let i=new y(`health-${t}-glow`);return i.addComponent(`render`,{type:`cylinder`,material:h,castShadows:!1}),i.setLocalScale(l.glowSize,.02,l.glowSize),i.setLocalPosition(0,.03,0),n.addChild(i),{root:n,body:r}}),b=0,x=0,S=``;return{enemyDied:(e,t,n,r,i)=>{d.enemyDied(e,t,n,r,i)},tickEnded:(e,t)=>{let n=d.tickEnded(e,t.x,t.z,t.alive,s.player.hp,s.weapon.hp);if(n>0){let e=s.healPlayer(n);S=l.text(e),x=l.textSeconds;for(let e=0;e<6;e++){let n=e/6*Math.PI*2;J(`heal`,t.x+Math.cos(n)*.5,.9,t.z+Math.sin(n)*.5,Math.cos(n)*.3,Math.sin(n)*.3)}}},render:e=>{b+=e,x>0&&(x=Math.max(0,x-e));let n=0;for(let e=0;e<v.length;e++){let t=v[e],r=d.active[e]===1;t.root.enabled!==r&&(t.root.enabled=r),r&&(n++,t.root.setLocalPosition(d.x[e],0,d.z[e]),t.body.setLocalPosition(0,l.lift+l.bob*Math.sin((b*l.bobHz+e*.3)*Math.PI*2),0),t.body.setLocalEulerAngles(0,(b*l.spin+e*50)%360,0))}t.dropped=d.dropped,t.picked=d.picked,t.healed=d.healed,t.active=n},snapshot:()=>({extra:{health:{...t}}}),status:()=>x>0?S:``}}}}var Pr=16,Fr=class{slots;nodes;poses;buffers;counts=new Int32Array(2);dirty=new Uint8Array([1,1]);constructor(e,t,n,r,i){this.slots=e,this.nodes=e.map((e,n)=>{let r=new T(`instanced-combat-effect-${n}`);return t.addChild(r),r}),this.poses=this.nodes.map(e=>new L(e,n,r)),this.buffers=i??[new Float32Array(e.length*Pr),new Float32Array(e.length*Pr)]}pack(e){let t=this.counts[0],n=this.counts[1];this.counts[0]=0,this.counts[1]=0;for(let t=0;t<this.slots.length;t++){let n=this.slots[t];if(!(n.until>e))continue;this.poses[t].apply(n);let r=+!!n.hostile,i=this.counts[r],a=this.buffers[r],o=i*Pr,s=this.nodes[t].getWorldTransform().data;for(let e=0;e<Pr;e++)a[o+e]!==s[e]&&(a[o+e]=s[e],this.dirty[r]=1);this.counts[r]=i+1}return this.counts[0]!==t&&(this.dirty[0]=1),this.counts[1]!==n&&(this.dirty[1]=1),this.dirty[0]!==0||this.dirty[1]!==0}};function Ir(e){return{install(t){let{app:n,sim:r,scene:i,tx:a}=t,o=[...r.tracers.slots,...r.impacts.slots],s=n.graphicsDevice,c=i.part(i.root,`instanced-combat-effect-template`,t.playerFx,0,1.1,0,.05,.05,.05);c.enabled=!1;let l=c.render.meshInstances[0].mesh,u=new y(`instanced-combat-effects`);i.root.addChild(u);let d=_.getDefaultInstancingFormat(s),f=[new C(s,d,o.length,{usage:1}),new C(s,d,o.length,{usage:1})],p=new Fr(o,i.root,t.cueGeometry,t.palette,[new Float32Array(f[0].lock()),new Float32Array(f[1].lock())]),m=[t.playerFx,t.hostileFx].map((e,t)=>{let n=new g(l,e,u);return n.setInstancing(f[t],!1),n.instancingCount=0,n});return u.addComponent(`render`,{type:`asset`,meshInstances:m}),a.own(`instanced-combat-effects`,()=>{u.destroy();for(let e of p.nodes)e.destroy();c.destroy();for(let e of f)e.destroy()}),{frame(){if(e.frames++,p.pack(r.tick)){for(let t=0;t<2;t++)p.dirty[t]!==0&&(f[t].unlock(),m[t].instancingCount=p.counts[t],p.dirty[t]=0,e.uploads++);e.player=p.counts[0],e.hostile=p.counts[1],e.live=e.player+e.hostile}}}}}}var Lr=16,Rr=Math.PI/180*.5,zr=class{capacity;bar;soldier;head;rifle;bars;count=0;barCount=0;soldierDirty=!0;barsDirty=!0;lastSlot;lastX;lastZ;lastAim;lastBarSlot;lastBarX;lastBarZ;lastBarHp;headLocal;rifleLocal;constructor(e,t,n,r,i,a,o,s){if(this.capacity=e,this.bar=r,!Number.isSafeInteger(e)||e<1)throw Error(`Invalid rifleman capacity`);let c=t=>{if(t!==void 0&&t.length<e*Lr)throw Error(`Rifleman instance buffer too small`);return t??new Float32Array(e*Lr)};this.soldier=c(i),this.head=c(a),this.rifle=c(o),this.bars=c(s),this.headLocal=Float32Array.from(t.data),this.rifleLocal=Float32Array.from(n.data),this.lastSlot=new Int32Array(e).fill(-1),this.lastX=new Float64Array(e),this.lastZ=new Float64Array(e),this.lastAim=new Float64Array(e),this.lastBarSlot=new Int32Array(e).fill(-1),this.lastBarX=new Float64Array(e),this.lastBarZ=new Float64Array(e),this.lastBarHp=new Float64Array(e)}pack(e){let t=e.pool.slots,n=e.tick,r=this.bar,i=this.soldier,a=this.head,o=this.rifle,s=this.bars,c=this.headLocal,l=this.rifleLocal,u=0,d=0;for(let e=0;e<t.length&&u<this.capacity;e++){let f=t[e];if(f.active){if(this.lastSlot[u]!==f.slot||this.lastX[u]!==f.x||this.lastZ[u]!==f.z||this.lastAim[u]!==f.aim){this.lastSlot[u]=f.slot,this.lastX[u]=f.x,this.lastZ[u]=f.z,this.lastAim[u]=f.aim;let e=f.aim*Rr,t=Math.sin(0),n=Math.cos(0),r=Math.sin(e),s=Math.cos(e),d=Math.sin(0),p=Math.cos(0),m=t*s*p-n*r*d,h=n*r*p+t*s*d,g=n*s*d-t*r*p,_=n*s*p+t*r*d,v=m+m,y=h+h,b=g+g,x=m*v,S=m*y,C=m*b,w=h*y,T=h*b,E=g*b,D=_*v,O=_*y,k=_*b,A=u*Lr;i[A]=(1-(w+E))*1,i[A+1]=(S+k)*1,i[A+2]=(C-O)*1,i[A+3]=0,i[A+4]=(S-k)*1,i[A+5]=(1-(x+E))*1,i[A+6]=(T+D)*1,i[A+7]=0,i[A+8]=(C+O)*1,i[A+9]=(T-D)*1,i[A+10]=(1-(x+w))*1,i[A+11]=0,i[A+12]=f.x,i[A+13]=0,i[A+14]=f.z,i[A+15]=1;let j=i[A],M=i[A+1],N=i[A+2],P=i[A+3],F=i[A+4],I=i[A+5],L=i[A+6],R=i[A+7],ee=i[A+8],z=i[A+9],te=i[A+10],ne=i[A+11],re=i[A+12],ie=i[A+13],B=i[A+14],ae=i[A+15];for(let e=0;e<2;e++){let t=e===0?c:l,n=e===0?a:o;for(let e=0;e<16;e+=4){let r=t[e],i=t[e+1],a=t[e+2],o=t[e+3];n[A+e]=j*r+F*i+ee*a+re*o,n[A+e+1]=M*r+I*i+z*a+ie*o,n[A+e+2]=N*r+L*i+te*a+B*o,n[A+e+3]=P*r+R*i+ne*a+ae*o}}this.soldierDirty=!0}if(u++,n<f.healthUntil){if(this.lastBarSlot[d]!==f.slot||this.lastBarX[d]!==f.x||this.lastBarZ[d]!==f.z||this.lastBarHp[d]!==f.hp){this.lastBarSlot[d]=f.slot,this.lastBarX[d]=f.x,this.lastBarZ[d]=f.z,this.lastBarHp[d]=f.hp;let e=r.width*f.hp/f.maxHp,t=r.thickness,n=r.thickness,i=d*Lr;s[i]=1*e,s[i+1]=0*e,s[i+2]=0*e,s[i+3]=0,s[i+4]=0*t,s[i+5]=1*t,s[i+6]=0*t,s[i+7]=0,s[i+8]=0*n,s[i+9]=0*n,s[i+10]=1*n,s[i+11]=0,s[i+12]=f.x,s[i+13]=r.height,s[i+14]=f.z,s[i+15]=1,this.barsDirty=!0}d++}}}u!==this.count&&(this.count=u,this.soldierDirty=!0),d!==this.barCount&&(this.barCount=d,this.barsDirty=!0);for(let e=u;e<this.capacity&&this.lastSlot[e]!==-1;e++)this.lastSlot[e]=-1;for(let e=d;e<this.capacity&&this.lastBarSlot[e]!==-1;e++)this.lastBarSlot[e]=-1;return this.soldierDirty||this.barsDirty}};function Br(e){return{install(t){let{app:n,sim:r,scene:i,tx:a,material:o}=t,s=n.graphicsDevice,c=e.stats,l=r.pool.slots.length,u=i.soldier(`instanced-rifleman-template`,o),d=e.consolidate(s,[u]);a.own(`instanced-rifleman-template`,()=>d.destroy());let f=e=>{let t=u.findByName(e),n=t?.render?.meshInstances[0];if(!t||!n)throw Error(`Missing rifleman template part ${e}`);return{mesh:n.mesh,material:n.material,local:t.getLocalTransform().clone()}},p=f(`rigid-torso`),m=f(`rigid-left-arm`),h=f(`head`),v=f(`rifle`);for(let e of[p,m])for(let t=0;t<16;t++)if(e.local.data[t]!==O.IDENTITY.data[t])throw Error(`Rigid group transform is not identity`);u.enabled=!1;let b=_.getDefaultInstancingFormat(s),x=[],S=()=>{let e=new C(s,b,l,{usage:1});return x.push(e),e},w=S(),T=S(),E=S(),D=S();a.own(`instanced-rifleman-buffers`,()=>{for(let e of x)e.destroy();x.length=0});let k=e=>new Float32Array(e.lock()),A=new zr(l,h.local,v.local,e.bar,k(w),k(T),k(E),k(D)),j=[];a.own(`instanced-rifleman-entities`,()=>{for(let e=j.length-1;e>=0;e--)j[e].destroy();j.length=0});let M=[],N=(e,t)=>{let n=new y(e);i.root.addChild(n),j.push(n);let r=t.map(e=>{let t=new g(e.mesh,e.material,n);return t.setInstancing(e.vb,!1),t.instancingCount=0,t});return n.addComponent(`render`,{type:`asset`,meshInstances:r}),M.push(...r),r},P=N(`instanced-riflemen`,[{mesh:p.mesh,material:p.material,vb:w},{mesh:m.mesh,material:m.material,vb:w},{mesh:h.mesh,material:h.material,vb:T},{mesh:v.mesh,material:v.material,vb:E}]),F=N(`instanced-rifleman-bars`,[{mesh:h.mesh,material:o,vb:D}]);return c.mode=`instanced`,c.capacity=l,{frame(){if(c.frames++,A.pack(r)){if(A.soldierDirty){w.unlock(),T.unlock(),E.unlock();for(let e=0;e<P.length;e++)P[e].instancingCount=A.count;A.soldierDirty=!1,c.soldierUploads++,c.uploads+=3}A.barsDirty&&(D.unlock(),F[0].instancingCount=A.barCount,A.barsDirty=!1,c.barUploads++,c.uploads++),c.instances=A.count,c.bars=A.barCount}}}}}}function Vr(e){return{mode:e,capacity:0,instances:0,bars:0,uploads:0,soldierUploads:0,barUploads:0,frames:0}}var Hr={id:`m00_test`,name:`테스트 맵`,order:0,recommendedLevel:1,grid:[2,1],startZone:[0,0],bossZone:[1,0],theme:`test_flat`,zones:[{cell:[1,0],waves:[],props:`few`}],enemySkin:`urban`,signatureEnemy:null,hazard:null,boss:null},Ur={id:`m01_outskirts`,name:`외곽 시가지`,order:1,recommendedLevel:1,grid:[3,3],startZone:[0,0],bossZone:[2,2],theme:`urban_dusk`,zones:[{cell:[1,0],props:`residential`,waves:[[`rifleman`,8],[`rifleman`,6,`assault`,3],[`rifleman`,5,`machineGunner`,1]]},{cell:[0,1],props:`market`,waves:[[`rifleman`,6,`assault`,2],[`rifleman`,6,`sniper`,1],[`assault`,5,`rifleman`,3]]},{cell:[2,0],props:`depot`,waves:[[`rifleman`,8,`machineGunner`,1],[`rifleman`,6,`grenadier`,2],[`assault`,6,`rifleman`,4]]},{cell:[1,1],props:`plaza`,waves:[[`rifleman`,6,`assault`,4],[`rifleman`,6,`machineGunner`,2,`sniper`,1],[`heavyInfantry`,2,`assault`,6]]},{cell:[0,2],props:`residential`,waves:[[`rifleman`,8,`rpg`,1],[`rifleman`,6,`assault`,4,`grenadier`,1],[`rifleman`,6,`heavyInfantry`,1,`machineGunner`,1]]},{cell:[2,1],props:`market`,waves:[[`rifleman`,8,`machineGunner`,2],[`assault`,8,`grenadier`,2],[`rifleman`,6,`heavyInfantry`,2,`sniper`,1]]},{cell:[1,2],props:`depot`,waves:[[`rifleman`,8,`sniper`,2],[`assault`,6,`rpg`,2,`rifleman`,2],[`elite`,1,`rifleman`,8,`machineGunner`,1]]},{cell:[2,2],props:`towers`,waves:[[`rifleman`,10,`machineGunner`,2],[`assault`,8,`grenadier`,2,`rpg`,1],[`heavyInfantry`,3,`elite`,2,`rifleman`,6]]}],enemySkin:`urban`,signatureEnemy:null,hazard:null,boss:null},Wr={id:`test_flat`,name:`테스트 평지`,palette:{ground:[.24,.29,.28],street:[.2,.21,.23],building:[.3,.33,.33],boundary:[.36,.38,.36],sky:[.2,.21,.25],fog:[.2,.21,.25]},light:{color:[1,.88,.72],intensity:1.8,pitch:48,yaw:62},particles:null,propSets:{none:[],few:[[-8,-9,6,5,4],[9,6,5,7,6],[-7,9,4,4,2]]}},Gr={id:`urban_dusk`,name:`해 질 녘 시가지`,palette:{ground:[.31,.3,.28],street:[.2,.2,.22],building:[.46,.4,.34],boundary:[.42,.4,.36],sky:[.36,.3,.32],fog:[.36,.3,.32]},light:{color:[1,.82,.62],intensity:1.8,pitch:40,yaw:62},particles:null,propSets:{none:[],residential:[[-12,-12,6,6,5],[12,12,5,6,7],[12,-12,5,4,3],[-12,12,4,5,4]],market:[[-12,-12,5,5,3],[12,-12,6,5,4],[-12,12,6,6,6],[12,12,4,4,2]],depot:[[-12,-11,7,8,6],[12,12,7,6,5],[11,-13,4,3,2]],plaza:[[-13,-13,4,4,8],[13,13,4,4,8],[-13,13,4,4,3],[13,-13,4,4,3]],towers:[[-12,-12,6,6,12],[12,12,6,6,10],[12,-12,5,5,6],[-12,12,5,5,7]]}},Kr={status:`PROVISIONAL (S36: shared map runtime values; per-map content lives in data/maps/, looks in data/themes/)`,zoneSize:32,enemyCapacity:96,recordSlots:96,defaultMap:`m01_outskirts`},qr=Object.assign({"../../data/maps/m00_test.json":Hr,"../../data/maps/m01_outskirts.json":Ur}),Jr=Object.assign({"../../data/themes/test_flat.json":Wr,"../../data/themes/urban_dusk.json":Gr});function Yr(e){let t=e=>{throw Error(`Invalid maps data: ${e}`)};(typeof e!=`object`||!e||Array.isArray(e))&&t(`expected object`);let n=e;Object.keys(n).sort().join()!==`defaultMap,enemyCapacity,recordSlots,status,zoneSize`&&t(`unknown or missing key`),(typeof n.status!=`string`||n.status===``)&&t(`status`),(typeof n.zoneSize!=`number`||!(n.zoneSize>=8&&n.zoneSize<=128))&&t(`zoneSize: expected 8..128`);for(let e of[`enemyCapacity`,`recordSlots`])(!Number.isSafeInteger(n[e])||n[e]<1||n[e]>512)&&t(`${e}: expected an integer in 1..512`);return n.recordSlots>n.enemyCapacity&&t(`recordSlots: must fit in enemyCapacity`),(typeof n.defaultMap!=`string`||n.defaultMap===``)&&t(`defaultMap`),e}var Xr=e=>e.slice(e.lastIndexOf(`/`)+1).replace(/\.json$/,``);function Zr(e=qr,t=Jr,n=Kr,r=new Set(Object.keys(He().hostiles))){let i=Yr(n),a={};for(let[e,n]of Object.entries(t)){let t=it(n,i.zoneSize);if(t.id!==Xr(e))throw Error(`Invalid theme data ${e}: id ${t.id} differs from the file name`);a[t.id]=t}let o=[],s=new Set;for(let[t,n]of Object.entries(e)){let e=rt(n,{archetypes:r,themes:a});if(e.id!==Xr(t))throw Error(`Invalid map data ${t}: id ${e.id} differs from the file name`);if(s.has(e.order))throw Error(`Invalid map data ${e.id}: order ${e.order} used twice`);s.add(e.order),o.push(e)}if(o.sort((e,t)=>e.order-t.order),!o.some(e=>e.id===i.defaultMap))throw Error(`Invalid maps data: defaultMap ${i.defaultMap} has no map file`);return{runtime:i,themes:a,maps:o,byId:e=>o.find(t=>t.id===e)??null}}var Qr=null;function $r(){return Qr??=Zr()}var ei=Object.freeze({tile:4,size:256,concrete:{base:238,slabs:2,seam:.55,slabVariation:10,grit:2600,stains:5,cracks:3},asphalt:{base:232,grit:5200,patches:4,cracks:4}});function ti(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var ni=(e,t=1)=>`rgba(${e|0},${e|0},${e|0},${t})`;function ri(e,t,n,r){for(let i=0;i<t;i++){let t=n()<.5?120+n()*60:255,i=.06+n()*.14,a=n()<.85?1:2;e.fillStyle=ni(t,i),e.fillRect(Math.floor(n()*r),Math.floor(n()*r),a,a)}}function ii(e,t,n){let r=t()*n,i=t()*n,a=t()*Math.PI*2,o=8+Math.floor(t()*10);e.strokeStyle=ni(70,.45),e.lineWidth=1;for(let s=0;s<o;s++){a+=(t()-.5)*1.1;let o=r+Math.cos(a)*6,s=i+Math.sin(a)*6;for(let[t,a]of[[0,0],[-n,0],[n,0],[0,-n],[0,n]])e.beginPath(),e.moveTo(r+t,i+a),e.lineTo(o+t,s+a),e.stroke();r=o,i=s}}function ai(e,t,n,r,i,a){let o=t()*n,s=t()*n,c=r*(.5+t());for(let[t,r]of[[0,0],[-n,0],[n,0],[0,-n],[0,n]]){let n=e.createRadialGradient(o+t,s+r,0,o+t,s+r,c);n.addColorStop(0,ni(i,a)),n.addColorStop(1,ni(i,0)),e.fillStyle=n,e.fillRect(o+t-c,s+r-c,c*2,c*2)}}function oi(e,t,n=21){let r=ei.concrete,i=ti(n),a=t/r.slabs;for(let t=0;t<r.slabs;t++)for(let n=0;n<r.slabs;n++)e.fillStyle=ni(r.base-i()*r.slabVariation),e.fillRect(t*a,n*a,a,a);ri(e,r.grit,i,t);for(let n=0;n<r.stains;n++)ai(e,i,t,26,150,.12);for(let n=0;n<r.cracks;n++)ii(e,i,t);for(let n=0;n<r.slabs;n++){let i=n*a;e.fillStyle=ni(r.base*r.seam),e.fillRect(i,0,2,t),e.fillRect(0,i,t,2),e.fillStyle=ni(255,.35),e.fillRect(i+2,0,1,t),e.fillRect(0,i+2,t,1)}}function si(e,t,n=7){let r=ei.asphalt,i=ti(n);e.fillStyle=ni(r.base),e.fillRect(0,0,t,t);for(let n=0;n<r.patches;n++)ai(e,i,t,40,i()<.5?170:255,.18);ri(e,r.grit,i,t);for(let n=0;n<r.cracks;n++)ii(e,i,t)}function ci(e,t,n){let r=ei.size,i=document.createElement(`canvas`);i.width=r,i.height=r;let a=i.getContext(`2d`);if(a===null)throw Error(`2D canvas unavailable`);n(a,r);let o=new u(e,{name:t,format:20,mipmaps:!0,minFilter:5,magFilter:1,addressU:0,addressV:0,anisotropy:4});return o.setSource(i),o}function li(e){let t=e=>{let t=new p;return t.diffuseMap=e,t.diffuseVertexColor=!0,t.vertexColorGamma=!0,t.update(),t},n=ci(e,`ground-concrete`,(e,t)=>oi(e,t)),r=ci(e,`ground-asphalt`,(e,t)=>si(e,t)),i=ci(e,`ground-hazard`,(e,t)=>gi(e,t)),a=t(n),o=t(r),s=t(i),c=new p;return c.useLighting=!1,c.diffuse.set(0,0,0),c.emissive.set(1,1,1),c.emissiveVertexColor=!0,c.vertexColorGamma=!0,c.blendType=1,c.depthWrite=!1,c.useFog=!1,c.update(),{concrete:a,asphalt:o,hazard:s,glow:c,destroy:()=>{a.destroy(),o.destroy(),s.destroy(),c.destroy(),n.destroy(),r.destroy(),i.destroy()}}}function ui(e){let t=e.length/3,n=new Float32Array(t*2),r=1/ei.tile;for(let i=0;i<t;i++)n[i*2]=e[i*3]*r,n[i*2+1]=e[i*3+2]*r;return n}var di=Object.freeze({hazard:{width:.42,corner:2.6,inset:3.35,pad:1.45,y:.004,yellow:[.96,.76,.16],dark:[.12,.12,.13]},glow:{band:2.4,inset:3.1,pool:.3,poolLevel:.3,y:.012,hostile:[.5,.07,.04],contested:[.45,.24,.04]},concrete:[.33,.355,.39],locked:[.2,.2,.21]}),fi=()=>({positions:[],normals:[],colors:[],uvs:[],indices:[]});function pi(e,t,n,r,i){let a=e.positions.length/3;for(let a=0;a<4;a++){e.positions.push(n[a*2],t,n[a*2+1]),e.normals.push(0,1,0);let o=r[a]??r[0];e.colors.push(Math.round(o[0]*255),Math.round(o[1]*255),Math.round(o[2]*255),255),e.uvs.push(i[a*2],i[a*2+1])}e.indices.push(a,a+2,a+1,a,a+3,a+2)}function mi(e,t,n,r,i,a,o,s){let c=Math.hypot(i-n,a-r),l=-(a-r)/c*o/2,u=(i-n)/c*o/2,d=c/o;pi(e,t,[n-l,r-u,i-l,a-u,i+l,a+u,n+l,r+u],[s],[0,0,d,0,d,1,0,1])}function hi(e,t,n,r){let i=di.hazard,a=fi(),o=n/2-i.inset,s=[1,1,1];for(let n of[-1,1])for(let r of[-1,1]){let c=e+n*o,l=t+r*o;mi(a,i.y,c,l,c-n*i.corner,l,i.width,s),mi(a,i.y,c,l-r*i.width/2,c,l-r*i.corner,i.width,s)}if(r!==null){let e=i.pad,t=r.x,n=r.z;mi(a,i.y,t-e,n-e,t+e,n-e,i.width,s),mi(a,i.y,t-e,n+e,t+e,n+e,i.width,s),mi(a,i.y,t-e,n-e+i.width/2,t-e,n+e-i.width/2,i.width,s),mi(a,i.y,t+e,n-e+i.width/2,t+e,n+e-i.width/2,i.width,s)}return a}function gi(e,t){let n=di.hazard,r=e=>`rgb(${e.map(e=>Math.round(e*255)).join(`,`)})`;e.fillStyle=r(n.dark),e.fillRect(0,0,t,t),e.fillStyle=r(n.yellow);for(let n of[-t,0,t])for(let r of[0,t/2])e.beginPath(),e.moveTo(n+r,t),e.lineTo(n+r+t/4,t),e.lineTo(n+r+t/4+t,0),e.lineTo(n+r+t,0),e.closePath(),e.fill();ri(e,900,ti(3),t)}var _i=Object.freeze({groundY:-.16,groundThickness:.3,barrier:{thickness:.3,height:.9}});function vi(e,t,n,r,i){let a=_i,{x:o,z:s}=ot(n,[r,i]),c=n.size,l=c/2,u=[[o,a.groundY,s,c,a.groundThickness,c,...t.palette.ground]];for(let[n,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let f=r+n,p=i+d;if(f>=0&&p>=0&&f<e.grid[0]&&p<e.grid[1])continue;let m=l-a.barrier.thickness/2,h=t.palette.boundary;u.push(n===0?[o,a.barrier.height/2,s+d*m,c,a.barrier.height,a.barrier.thickness,...h]:[o+n*m,a.barrier.height/2,s,a.barrier.thickness,a.barrier.height,c,...h])}return u}function yi(e,t,n,r){return{install(i){let{context:a,tx:o}=i,{app:c,scene:l}=a,u=c.graphicsDevice,d=It(),f=[];if(o.own(`map-world`,()=>{for(let e=f.length-1;e>=0;e--)f[e].destroy()}),!d){let e=c.root.findByName(`S1-movement`),t=c.batcher.getGroupByName(`S1-static`),n=e===null?[]:e.children.filter(e=>e.enabled&&(e.name===`ground`||e.name===`tile-x`||e.name===`tile-z`));for(let e of n)e.enabled=!1;t!==null&&n.length>0&&c.batcher.markGroupDirty(t.id),o.own(`map-world-s1-ground`,()=>{for(let e of n)e.parent!==null&&(e.enabled=!0)})}let m=new p;m.diffuseVertexColor=!0,m.vertexColorGamma=!0,m.update(),f.push(m);let h=d?li(u):null;h!==null&&f.push(h);let _=new Map(e.zones.map(e=>[`${e.cell[0]},${e.cell[1]}`,e])),v=(e,t)=>{let n=new s(u);return n.setPositions(e.positions),n.setNormals(e.normals),n.setColors32(e.colors),t&&n.setUvs(0,`uvs`in e?e.uvs:ui(e.positions)),n.setIndices(e.indices),n.update(),f.push(n),n};for(let i=0;i<n.rows;i++)for(let a=0;a<n.cols;a++){let o=a+i*n.cols,s=`${e.id}-${a}-${i}`,{x:c,z:u}=ot(n,[a,i]),p=n.size,b=_.get(`${a},${i}`)??null,x=b===null?[]:t.propSets[b.props],S=vi(e,t,n,a,i),C=S[0],w=S.slice(1),T=new y(`zone-${s}`);l.root.addChild(T),f.push(T),r.zones++;let E=d?w.map(bt):[...S.map(bt),...At(c,u,p,!1)];d||x.forEach(([e,t,n,r,i],a)=>{E.push(...Nt(c+e,u+t,n,r,i,o*7+a,!1))});let D=yt(E);if(d&&(x.forEach(([e,t,n,r,i],a)=>Bt(D,s,c+e,u+t,n,r,i,o*7+a,!1)),Vt(D,o,c,u,p,!1,[])),D.indices.length>0&&T.addComponent(`render`,{type:`asset`,meshInstances:[new g(v(D,!1),m,T)]}),r.boxes+=E.length+x.length,h!==null){let e=[[`concrete`,yt([bt([...C.slice(0,6),...di.concrete])])],[`asphalt`,yt(At(c,u,p,!1))],[`hazard`,hi(c,u,p,null)]];for(let[t,n]of e){if(n.indices.length===0)continue;let e=new y(`zone-${s}-${t}`);T.addChild(e),e.addComponent(`render`,{type:`asset`,meshInstances:[new g(v(n,!0),h[t],e)],castShadows:!1})}}}return{enemyDied:()=>{},tickEnded:()=>{},render:()=>{},snapshot:()=>({mapWorld:{...r}})}}}}var bi=Object.freeze({bursts:24,debris:8,seconds:.8,ring:1.6,rise:4,spread:3.6,gravity:12,size:.28,flash:.9,flashSeconds:.18,infantry:[1,.85,.45],vehicle:[1,.5,.12],vehicleScale:2.6,vehicles:[`armoredVehicle`,`apc`,`heavyApc`,`tank`],hitSeconds:.35,lowHp:.3});function xi(e,t){let n=e/t*Math.PI*2+.4;return{x:Math.cos(n),z:Math.sin(n),up:e%2==0?1:.65}}function Si(e){return{install(t){let{context:n,tx:r}=t,{app:i,scene:a,sim:o}=n,c=i.graphicsDevice,l=bi,u=e=>{let t=new p;return t.useLighting=!1,t.emissive.set(e[0],e[1],e[2]),t.diffuse.set(0,0,0),t.update(),t},d=u(l.infantry),f=u(l.vehicle),m=tr(1,!1),h=new s(c);h.setPositions(m.positions),h.setNormals(m.normals),h.setIndices(m.indices),h.update();let _=Qn([[0,0,0,1,1,1,1,1,1]]),v=new s(c);v.setPositions(_.positions),v.setNormals(_.normals),v.setColors32(_.colors),v.setIndices(_.indices),v.update();let b=[d,f,h,v],x=Array.from({length:l.bursts},(e,t)=>{let n=new y(`burst-${t}`);n.enabled=!1,a.root.addChild(n),b.push(n);let r=new y(`burst-${t}-ring`),i=new g(h,d,r);r.addComponent(`render`,{type:`asset`,meshInstances:[i]}),n.addChild(r);let o=Array.from({length:l.debris},(e,r)=>{let i=new y(`burst-${t}-bit-${r}`),a=new g(v,d,i);return i.addComponent(`render`,{type:`asset`,meshInstances:[a]}),n.addChild(i),{e:i,mi:a}}),s=new y(`burst-${t}-flash`),c=new g(v,d,s);return s.addComponent(`render`,{type:`asset`,meshInstances:[c]}),n.addChild(s),{root:n,ringE:r,ringMi:i,bits:o,flashE:s,flashMi:c,age:-1,scale:1}});r.own(`polish-bursts`,()=>{for(let e=b.length-1;e>=0;e--)b[e].destroy()});let S=document.createElement(`div`);S.id=`hit-vignette`,document.body.appendChild(S),r.own(`polish-vignette`,()=>S.remove());let C=0,w=o.player.hp,T=0,E=!1;return{enemyDied:(t,n,r,i,a)=>{let o=x[C];for(let e=0;e<x.length;e++){let t=x[(C+e)%x.length];if(t.age<0){o=t,C=(C+e)%x.length;break}}o.age>=0&&e.reused++,C=(C+1)%x.length;let s=l.vehicles.includes(r),c=s?f:d;o.age=0,o.scale=s?l.vehicleScale:1,o.root.setLocalPosition(i,0,a),o.root.enabled=!0,o.ringMi.material!==c&&(o.ringMi.material=c),o.flashMi.material!==c&&(o.flashMi.material=c);for(let e of o.bits)e.mi.material!==c&&(e.mi.material=c);e.bursts++},tickEnded:()=>{},render:t=>{for(let e of x){if(e.age<0)continue;if(e.age+=t,e.age>=l.seconds){e.age=-1,e.root.enabled=!1;continue}let n=e.age/l.seconds,r=e.scale,i=l.ring*r*(.3+.7*n);e.ringE.setLocalPosition(0,.06,0),e.ringE.setLocalScale(i,1,i);let a=e.age<l.flashSeconds?l.flash*r*(1-e.age/l.flashSeconds):1e-4;e.flashE.setLocalPosition(0,.8*r,0),e.flashE.setLocalScale(a,a,a);for(let t=0;t<e.bits.length;t++){let i=xi(t,e.bits.length),a=l.spread*r*e.age,o=.4+l.rise*r*i.up*e.age-.5*l.gravity*e.age*e.age,s=l.size*r*(1-.6*n);e.bits[t].e.setLocalPosition(i.x*a,Math.max(.05,o),i.z*a),e.bits[t].e.setLocalScale(s,s,s)}}let n=o.player;n.hp<w&&(T=l.hitSeconds,e.hits++,S.classList.remove(`hit`),S.offsetWidth,S.classList.add(`hit`)),w=n.hp,T>0&&(T-=t,T<=0&&S.classList.remove(`hit`));let r=n.hp>0&&n.hp<=o.weapon.hp*l.lowHp;r!==E&&(E=r,S.classList.toggle(`low`,E))},snapshot:()=>({extra:{polish:{...e,active:x.filter(e=>e.age>=0).length,vignette:S.className}}})}}}}var Ci=1.5;function wi(e){e.graphicsDevice.maxPixelRatio=Math.min(window.devicePixelRatio,Ci),e.resizeCanvas(window.innerWidth,window.innerHeight),e.graphicsDevice.canvas.dataset.renderPixelRatioCap=String(Ci),e.once(`destroy`,Di(e.graphicsDevice,window)),e.once(`destroy`,Oi(e,window))}function Ti(e){return{install(t){let{context:n,tx:r}=t,{app:i,scene:a}=n,o=null,s=null,c=-1,l=()=>{o!==null&&(o.destroy(),o=null),s!==null&&(s.destroy(),s=null)};r.own(`shader-prewarm`,l);let u=()=>{let t=new Set,n=[],r=_.getDefaultInstancingFormat(i.graphicsDevice);s=new C(i.graphicsDevice,r,1,{usage:0,data:new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]).buffer}),o=new y(`shader-prewarm`),o.setPosition(0,-5,0);let l=(e,r,i)=>{if(!r.depthTest||r.blendType!==3)return;let a=`${e.id}:${r.id}:${i}`;if(t.has(a))return;t.add(a);let c=new g(e,r,o);i?c.setInstancing(s,!1):c.cull=!1,n.push(c)},u=(e,t)=>{let n=e,r=t&&e.enabled;if(n.render)for(let e of n.render.meshInstances)e.instancingData===null?r||l(e.mesh,e.material,!1):(!r||e.instancingCount===0)&&l(e.mesh,e.material,!0);for(let t of e.children)u(t,r)};u(a.root,!0),o.addComponent(`render`,{type:`asset`,meshInstances:n}),a.root.addChild(o),e.prewarmed=n.length,c=2};return{enemyDied:()=>{},tickEnded:()=>{},render:()=>{c<0?u():c>0&&--c===0&&l(),e.framesLeft=c},snapshot:()=>({presentation:{shaderPrewarm:{...e}}})}}}}function Ei(e){return{install(t){let{context:n,tx:r}=t,{scene:i}=n,a=i.camera.camera;if(a){let t=[...a.layers];e.cameraLayersBefore=t,a.layers=[0],e.cameraLayersAfter=[...a.layers],r.own(`render-trim-camera-layers`,()=>{i.camera.camera&&(i.camera.camera.layers=t)})}let o=[i.player,i.root.findByName(`automatic-weapon-facing`),i.root.findByName(`recovery-protection-cue`)];for(let t of o){if(!t)continue;let n=t=>{let r=t;if(r.render)for(let t of r.render.meshInstances)t.cull=!1,e.uncullable++;for(let e of t.children)n(e)};n(t)}return{enemyDied:()=>{},tickEnded:()=>{},render:()=>{},snapshot:()=>{let t=n.app.graphicsDevice;return{presentation:{renderTrim:{cameraLayersBefore:[...e.cameraLayersBefore],cameraLayersAfter:[...e.cameraLayersAfter],uncullable:e.uncullable},renderPixelRatio:{cap:Ci,deviceMaxPixelRatio:t.maxPixelRatio,devicePixelRatio:window.devicePixelRatio,framebuffer:{width:t.width,height:t.height},cssViewport:{width:window.innerWidth,height:window.innerHeight}}}}}}}}}function Di(e,t){let n=e.updateClientRect.bind(e);return n(),e.updateClientRect=()=>{},e.on(`resizecanvas`,n),t.addEventListener(`resize`,n),()=>{e.off(`resizecanvas`,n),t.removeEventListener(`resize`,n),delete e.updateClientRect}}function Oi(e,t){let n=e.updateCanvasSize.bind(e),r=e.resizeCanvas.bind(e),i=!0,a=()=>{i=!0};return e.updateCanvasSize=()=>{i&&(i=!1,n())},e.resizeCanvas=(e,t)=>(i=!0,r(e,t)),t.addEventListener(`resize`,a),()=>{t.removeEventListener(`resize`,a),delete e.updateCanvasSize,delete e.resizeCanvas}}var ki={status:`PROVISIONAL`,debounceSeconds:2,loadTimeoutMs:1500,noticeSeconds:5};function Ai(e){if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`Invalid save data: expected object`);let t=e,n=[`status`,`debounceSeconds`,`loadTimeoutMs`,`noticeSeconds`];for(let e of Object.keys(t))if(!n.includes(e))throw Error(`Invalid save data ${e}: unknown field`);for(let e of n)if(!(e in t))throw Error(`Invalid save data ${e}: missing field`);if(typeof t.status!=`string`||t.status.length===0)throw Error(`Invalid save data status`);let r=t.debounceSeconds;if(typeof r!=`number`||!Number.isFinite(r)||r<.25||r>10)throw Error(`Invalid save data debounceSeconds: expected 0.25..10`);let i=t.loadTimeoutMs;if(typeof i!=`number`||!Number.isSafeInteger(i)||i<100||i>5e3)throw Error(`Invalid save data loadTimeoutMs: expected integer 100..5000`);let a=t.noticeSeconds;if(typeof a!=`number`||!Number.isFinite(a)||a<1||a>30)throw Error(`Invalid save data noticeSeconds: expected 1..30`);return e}function ji(e={BASE_URL:`/frontline-forge-play/renewal/`,DEV:!1,MODE:`demo`,PROD:!0,SSR:!1}){return e.DEV?`dev`:e.MODE===`profiling`?`profile`:e.MODE===`demo`?`demo`:`release`}var Mi=Ai(ki),Ni=e=>`frontline-forge-restart-${e}`;function Pi(e){try{return globalThis.localStorage?.setItem(Ni(e),`1`),globalThis.localStorage?.getItem(Ni(e))===`1`}catch{return!1}}function Fi(e){try{return globalThis.localStorage?.getItem(Ni(e))===`1`}catch{return!1}}function Ii(e){try{globalThis.localStorage?.removeItem(Ni(e))}catch{}}var Li={status:`PROVISIONAL`,moveMeters:4,doneSeconds:1.2,finishSeconds:6};function Ri(e){if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`Invalid s24_tutorial data: expected object`);let t=e,n=[`status`,`moveMeters`,`doneSeconds`,`finishSeconds`];for(let e of Object.keys(t))if(!n.includes(e))throw Error(`Invalid s24_tutorial data ${e}: unknown field`);if(typeof t.status!=`string`||t.status===``)throw Error(`Invalid s24_tutorial data status`);let r=(e,n,r)=>{let i=t[e];if(typeof i!=`number`||!Number.isFinite(i)||i<n||i>r)throw Error(`Invalid s24_tutorial data ${e}: expected ${n}..${r}`)};return r(`moveMeters`,.5,50),r(`doneSeconds`,0,10),r(`finishSeconds`,1,30),e}var zi=null;function Bi(){return zi??=Ri(Li)}var Vi=Object.freeze([{id:`move`,title:`이동`,text:`화면 아래쪽을 누른 채 드래그하면 병사가 움직입니다.`},{id:`enter`,title:`구역 진입`,text:`바닥에 빛나는 경계선을 넘으면 그 구역의 전투가 시작됩니다.`},{id:`fight`,title:`전투`,text:`공격은 자동입니다. 적에게 다가가면 병사가 알아서 쏩니다.`},{id:`orb`,title:`경험치 구슬`,text:`쓰러진 적이 떨어뜨린 구슬 가까이 가면 빨려 와 경험치가 쌓입니다.`},{id:`clear`,title:`구역 클리어`,text:`구역의 적을 모두 처치하면 구역이 클리어되고 맞닿은 구역이 열립니다.`}]),Hi=Object.freeze({skip:`건너뛰기`,done:`완료!`,finishTitle:`준비 완료`,finish:`구역을 모두 깨면 보스 구역이 열립니다. 레벨이 오를 때마다 카드를 골라 병사를 키우세요.`}),Ui=class{done=new Uint8Array(Vi.length);mark(e){this.done[Vi.findIndex(t=>t.id===e)]=1}current(){for(let e=0;e<this.done.length;e++)if(this.done[e]===0)return e;return-1}},Wi=class{data;progress=new Ui;shown=0;doneLeft=0;finishLeft=0;finished=!1;constructor(e){this.data=e}update(e){return this.shown===-2?!1:this.shown===-1?(this.finishLeft-=e,this.finishLeft<=0&&(this.shown=-2,this.finished=!0,!0)):this.doneLeft>0?(this.doneLeft-=e,this.doneLeft>0?!1:(this.doneLeft=0,this.next())):this.progress.done[this.shown]===1&&(this.doneLeft=this.data.doneSeconds,this.doneLeft>0||this.next())}next(){let e=this.progress.current();return e>=0?this.shown=e:(this.shown=-1,this.finishLeft=this.data.finishSeconds),!0}skip(){this.shown=-2,this.finished=!0}},Gi=`frontline-forge-tutorial-demo`;function Ki(){try{return globalThis.localStorage?.getItem(Gi)===`done`}catch{return!1}}function qi(){try{globalThis.localStorage?.setItem(Gi,`done`)}catch{}}function Ji(){try{globalThis.localStorage?.removeItem(Gi)}catch{}}var Yi={replay:null};function Xi(e,t,n=Bi()){return{install(r){let{tx:i}=r,a=new Wi(n),o=a.progress,s=!1,c=!Ki(),l=!1,u=0,d=0,f=0,p=0,m=0,h=document.createElement(`section`);h.id=`tutorial`,h.setAttribute(`role`,`status`),h.hidden=!0;let g=document.createElement(`div`);g.className=`tutorial-head`;let _=document.createElement(`span`);_.className=`tutorial-step`;let v=document.createElement(`strong`);v.className=`tutorial-title`;let y=document.createElement(`button`);y.type=`button`,y.className=`tutorial-skip`,y.textContent=Hi.skip;let b=document.createElement(`p`);b.className=`tutorial-text`;let x=document.createElement(`div`);x.className=`tutorial-dots`;let S=Vi.map(()=>{let e=document.createElement(`i`);return x.append(e),e});g.append(_,v,y),h.append(g,b,x);let C=e=>{c&&(c=!1,qi(),h.hidden=!0,t.finished=!0,t.skipped=e,t.shown=!1)};y.addEventListener(`click`,()=>{a.skip(),C(!0)});let w=()=>{if(a.shown===-2){C(!1);return}let e=a.shown===-1,n=e?-1:a.shown,r=e?null:Vi[n];_.textContent=e?``:`${n+1}/${Vi.length}`,v.textContent=e?Hi.finishTitle:r.title,b.textContent=e?Hi.finish:a.doneLeft>0?`${r.title} ${Hi.done}`:r.text,h.dataset.state=e?`finish`:a.doneLeft>0?`done`:`step`;for(let e=0;e<S.length;e++)S[e].className=o.done[e]===1?`on`:e===n?`now`:``;t.step=e?`finish`:r.id};return c&&document.body.append(h),Yi.replay=()=>{a=new Wi(n),o=a.progress,s=!0,c=!0,l=!1,h.hidden=!0,t.finished=!1,t.skipped=!1,h.isConnected||document.body.append(h)},i.own(`tutorial`,()=>{h.remove(),Yi.replay=null}),{enemyDied:()=>{c&&o.mark(`fight`)},tickEnded:(r,i)=>{if(c){if(!l){if(l=!0,u=i.x,d=i.z,f=e.orbs(),p=e.zonesEntered(),m=e.zonesCleared(),!s&&e.returning()){C(!1);return}h.hidden=!1,t.shown=!0,w()}o.done[0]===0&&(i.x-u)**2+(i.z-d)**2>=n.moveMeters**2&&o.mark(`move`),e.zonesEntered()>p&&o.mark(`enter`),e.orbs()>f&&o.mark(`orb`),e.zonesCleared()>m&&o.mark(`clear`)}},render:e=>{c&&l&&a.update(e)&&w()},snapshot:()=>({extra:{tutorial:{...t,done:[...o.done]}}})}}}}var Zi=Object.freeze({button:`설정`,title:`설정`,quality:e=>`화질: ${e?`높음`:`낮음`}`,replay:`안내 다시 보기`,restart:`처음부터 하기`,confirm:`레벨, 카드, 맵 진행과 기록이 모두 지워지고 처음부터 시작합니다. 되돌릴 수 없습니다.`,confirmYes:`처음부터 시작`,confirmNo:`취소`,close:`닫기`,failed:`이 브라우저에서는 저장을 지울 수 없습니다.`}),Qi=[];function $i(e=document){let t=Zi,n=(t,n,r=``)=>{let i=e.createElement(t);return n&&(i.className=n),r&&(i.textContent=r),i},r=n(`button`,``);r.id=`settings-toggle`,r.type=`button`,r.textContent=t.button,r.setAttribute(`aria-haspopup`,`true`),r.setAttribute(`aria-expanded`,`false`);let i=n(`section`,``);i.id=`settings-menu`,i.hidden=!0,i.setAttribute(`role`,`dialog`),i.setAttribute(`aria-label`,t.title);let a=n(`div`,`settings-main`),o=n(`div`,`settings-confirm`);o.hidden=!0;let s=n(`button`,`settings-item`),c=n(`button`,`settings-item`,t.replay),l=n(`button`,`settings-item danger`,t.restart),u=n(`button`,`settings-item quiet`,t.close),d=n(`p`,`settings-message`,t.confirm),f=n(`button`,`settings-item danger`,t.confirmYes),p=n(`button`,`settings-item`,t.confirmNo);for(let e of[s,c,l,u,f,p])e.type=`button`;let m=n(`div`,`settings-dev`);a.append(n(`strong`,`settings-title`,t.title),s,c,l,m,u),o.append(n(`strong`,`settings-title`,t.restart),d,f,p),i.append(a,o),e.body.append(r,i);let h=()=>{let e=t.quality(Gt()===`high`);s.textContent!==e&&(s.textContent=e)},g=e=>{i.hidden=!e,r.setAttribute(`aria-expanded`,String(e)),e&&(h(),a.hidden=!1,o.hidden=!0,d.textContent=t.confirm,f.disabled=!1,c.hidden=Yi.replay===null,m.replaceChildren(...Qi.map(e=>{let t=n(`button`,`settings-item quiet`,e.label);return t.type=`button`,t.addEventListener(`click`,()=>{e.run(),g(!1)}),t})),m.hidden=Qi.length===0)};r.addEventListener(`click`,()=>g(i.hidden)),u.addEventListener(`click`,()=>g(!1)),s.addEventListener(`click`,()=>{Kt(Gt()===`high`?`low`:`high`),h()}),c.addEventListener(`click`,()=>{Yi.replay?.(),g(!1)}),l.addEventListener(`click`,()=>{a.hidden=!0,o.hidden=!1}),p.addEventListener(`click`,()=>g(!1)),f.addEventListener(`click`,()=>{Pi(ji())?(Ji(),location.reload()):(d.textContent=t.failed,f.disabled=!0)});let _=e=>{!i.hidden&&!i.contains(e.target)&&!r.contains(e.target)&&g(!1)};return e.addEventListener(`pointerdown`,_,!0),()=>{e.removeEventListener(`pointerdown`,_,!0),r.remove(),i.remove()}}var ea=Object.freeze({margin:8,panels:[`minimap`,`minimap-legend`,`combat-hp`,`coin-counter`,`combat-status`,`diagnostics`,`settings-toggle`,`settings-menu`,`tutorial`,`card-hud`,`alert-stack`],layoutEvery:30,label:/^(zone-label-\d+|.+-label)$/});function ta(e,t,n,r){let i=0,a=0;e.l<t.l?i=t.l-e.l:e.r>t.r&&(i=t.r-e.r),e.t<t.t?a=t.t-e.t:e.b>t.b&&(a=t.b-e.b);for(let r of n){let n=e.l+i,o=e.r+i,s=e.t+a,c=e.b+a;if(o<=r.l||n>=r.r||c<=r.t||s>=r.b)continue;let l=r.r-n,u=r.b-s,d=r.l-o,f=0,p=0,m=1/0;o+l<=t.r&&l<m&&(m=l,f=l,p=0),c+u<=t.b&&u<m&&(m=u,f=0,p=u),n+d>=t.l&&-d<m&&(m=-d,f=d,p=0),m!==1/0&&(i+=f,a+=p)}r.dx=i,r.dy=a}function na(){return{install(e){let{context:n,tx:r}=e,{app:i,sim:a,scene:o}=n,s=ea;document.body.classList.add(`city-ui`);let c=$i();r.own(`ui-art`,()=>{c(),document.body.classList.remove(`city-ui`),document.getElementById(`combat-hp`)?.style.removeProperty(`--hp`)});let l=i.root.findByName(`portrait-camera`),u=l?.camera??null,d=[],f=new Set,p=e=>{for(let n of e.children)!f.has(n)&&n.render&&s.label.test(n.name)&&(f.add(n),d.push({e:n,base:n.getLocalPosition().clone(),wrote:new t,moved:!1})),p(n)};r.own(`ui-art-labels`,()=>{for(let e of d)e.moved&&e.e.parent!==null&&e.e.setLocalPosition(e.base)});let m=[],h={l:0,t:0,r:0,b:0},g=()=>{m.length=0;for(let e of s.panels){let t=document.getElementById(e);if(t===null||t.hidden)continue;let n=t.getBoundingClientRect();n.width>0&&n.height>0&&m.push({l:n.left-s.margin,t:n.top-s.margin,r:n.right+s.margin,b:n.bottom+s.margin})}h.l=s.margin,h.t=s.margin,h.r=innerWidth-s.margin,h.b=innerHeight-s.margin},_=document.getElementById(`combat-hp`),v=0,y=-1,b=new t,x=new t,S=new t,C=new t,w={dx:0,dy:0},T={l:0,t:0,r:0,b:0};return{enemyDied:()=>{},tickEnded:()=>{},render:()=>{v<30&&p(o.root),v%s.layoutEvery===0&&g(),v++;let e=Math.max(0,Math.round(a.player.hp/a.weapon.hp*100));if(e!==y&&_!==null&&(_.style.setProperty(`--hp`,`${e}%`),y=e),u===null||l===null)return;let t=i.graphicsDevice.canvas.clientHeight||innerHeight;S.copy(l.right),C.copy(l.up);for(let e=0;e<d.length;e++){let n=d[e],r=n.e;if(!r.enabled||r.parent===null)continue;let i=r.getLocalPosition();if(n.moved&&!i.equals(n.wrote)&&(n.base.copy(i),n.moved=!1),r.setLocalPosition(n.base),b.copy(r.getPosition()),u.worldToScreen(b,x),x.z<=0||x.x<0||x.x>h.r+s.margin||x.y<0||x.y>h.b+s.margin){n.moved=!1;continue}let a=r.getScale(),o=a.x*.5,c=a.z*.5,l=t/(2*Math.tan(u.fov*Math.PI/360)*x.z);T.l=x.x-o*l,T.r=x.x+o*l,T.t=x.y-c*l,T.b=x.y+c*l,ta(T,h,m,w),w.dx===0&&w.dy===0?n.moved=!1:(b.x+=(S.x*w.dx-C.x*w.dy)/l,b.y+=(S.y*w.dx-C.y*w.dy)/l,b.z+=(S.z*w.dx-C.z*w.dy)/l,r.setPosition(b),n.wrote.copy(r.getLocalPosition()),n.moved=!0)}},snapshot:()=>({extra:{uiArt:{labels:d.length}}})}}}}var ra=Object.freeze({operations:Object.freeze({})}),ia=/^[a-zA-Z0-9]{2,32}$/,aa=/^m\d{2}_[a-z0-9_]{1,40}$/,oa=/^\d{1,2},\d{1,2}$/;function sa(){return{hero:{level:1,xp:0,pending:0,cards:[],rerolls:0,evolutions:[]},maps:{},current:null,profile:{legacy:{},legacyNoticeShown:!1}}}var Q=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function ca(e,t){return Object.keys(e).length===t.length&&t.every(t=>Object.prototype.hasOwnProperty.call(e,t))}var la=e=>typeof e==`number`&&Number.isSafeInteger(e)&&e>=0,ua=[`schemaVersion`,`channel`,`writeSequence`,`savedAt`,`coin`],da=[...ua,`construction`],fa=[...da,`territory`],pa=[`schemaVersion`,`channel`,`writeSequence`,`savedAt`,`hero`,`maps`,`current`,`profile`],ma=(e,t,n)=>{let r=null;for(let i=0;i<e.length;i++){if(!(i in e))return`${n}[${i}] hole`;if(!t(e[i]))return`${n}[${i}]`;let a=Q(e[i])?e[i].id:e[i];if(r!==null&&!(a>r))return`${n}[${i}] not strictly ascending`;r=a}return null};function ha(e,t){if(!Q(e))return`record is not an object`;if(!ca(e,pa))return`record keys`;if(e.schemaVersion!==6)return`schemaVersion`;if(e.channel!==t)return`channel`;if(!la(e.writeSequence)||e.writeSequence<1)return`writeSequence`;if(typeof e.savedAt!=`number`||!Number.isFinite(e.savedAt)||e.savedAt<0)return`savedAt`;let n=e.hero;if(!Q(n)||!ca(n,[`level`,`xp`,`pending`,`cards`,`rerolls`,`evolutions`]))return`hero keys`;if(!la(n.level)||n.level<1||n.level>1e5)return`hero.level`;if(!la(n.xp)||n.xp>1e9)return`hero.xp`;if(!la(n.pending)||n.pending>999)return`hero.pending`;if(!la(n.rerolls)||n.rerolls>99)return`hero.rerolls`;if(!Array.isArray(n.cards)||n.cards.length>64)return`hero.cards`;let r=ma(n.cards,e=>Q(e)&&ca(e,[`id`,`lv`])&&typeof e.id==`string`&&ia.test(e.id)&&la(e.lv)&&e.lv>=1&&e.lv<=9,`hero.cards`);if(r!==null)return r;if(!Array.isArray(n.evolutions)||n.evolutions.length>64)return`hero.evolutions`;let i=ma(n.evolutions,e=>typeof e==`string`&&ia.test(e),`hero.evolutions`);if(i!==null)return i;let a=e.maps;if(!Q(a))return`maps`;let o=Object.keys(a);if(o.length>256)return`maps length`;for(let e of o){if(!aa.test(e))return`maps id ${e}`;let t=a[e];if(!Q(t)||!ca(t,[`cleared`,`plays`,`bestTimeSec`,`bestKills`]))return`maps.${e} keys`;if(typeof t.cleared!=`boolean`)return`maps.${e}.cleared`;for(let n of[`plays`,`bestTimeSec`,`bestKills`])if(!la(t[n])||t[n]>1e9)return`maps.${e}.${n}`}let s=e.current;if(s!==null){if(!Q(s)||!ca(s,[`mapId`,`zones`,`seed`]))return`current keys`;if(typeof s.mapId!=`string`||!aa.test(s.mapId))return`current.mapId`;if(!la(s.seed)||s.seed>4294967295)return`current.seed`;if(!Q(s.zones))return`current.zones`;let e=Object.keys(s.zones);if(e.length>64)return`current.zones length`;for(let t of e)if(!oa.test(t)||s.zones[t]!==`cleared`)return`current.zones.${t}`}let c=e.profile;if(!Q(c)||!ca(c,[`legacy`,`legacyNoticeShown`]))return`profile keys`;if(typeof c.legacyNoticeShown!=`boolean`)return`profile.legacyNoticeShown`;if(!Q(c.legacy))return`profile.legacy`;let l=Object.keys(c.legacy);if(l.some(e=>e!==`campaignV5`))return`profile.legacy keys`;if(l.length===1){let e=c.legacy.campaignV5,t=[`fromVersion`,`sectorsHeld`,`buildingsComplete`,`wallet`,`cardsOwned`,`operationRuns`];if(!Q(e)||!ca(e,t))return`profile.legacy.campaignV5 keys`;for(let n of t)if(!la(e[n]))return`profile.legacy.campaignV5.${n}`;if(e.fromVersion<1||e.fromVersion>5)return`profile.legacy.campaignV5.fromVersion`}return e}function ga(e){if(!ca(e,[...fa,`cards`,`profile`]))throw Error(`v5 record keys`);let t=JSON.parse(JSON.stringify(e)),n=t.territory.sectors.filter(e=>e.state===`CONTROLLED`).length,r=t.construction.zones.filter(e=>e.complete).length,i=0;for(let e of Object.values(t.profile.operations))i+=e.runs;if(!Number.isSafeInteger(i))throw Error(`v5 operation runs`);let a={fromVersion:5,sectorsHeld:n,buildingsComplete:r,wallet:t.coin.wallet,cardsOwned:t.cards.owned.length,operationRuns:i},o=sa();return{schemaVersion:6,channel:t.channel,writeSequence:t.writeSequence,savedAt:t.savedAt,...o,profile:{legacy:{campaignV5:a},legacyNoticeShown:!1}}}function _a(e){let t=JSON.parse(JSON.stringify(ra));if(Q(e))for(let n of Object.keys(e))t[n]=JSON.parse(JSON.stringify(e[n]));return t}function va(e){if(!ca(e,ua))throw Error(`v1 record keys`);let t=e.coin;if(!Q(t)||!ca(t,[`wallet`,`worldDrops`])||!Array.isArray(t.worldDrops))throw Error(`v1 coin block`);let n=[];for(let e=0;e<t.worldDrops.length;e++){if(!(e in t.worldDrops))throw Error(`v1 worldDrops[${e}] hole`);let r=t.worldDrops[e];if(!Q(r))throw Error(`v1 worldDrops[${e}]`);let i={};for(let e of Object.keys(r))i[e]=r[e];n.push(i)}return{schemaVersion:2,channel:e.channel,writeSequence:e.writeSequence,savedAt:e.savedAt,coin:{wallet:t.wallet,worldDrops:n},construction:{zones:[]}}}function ya(e){if(!ca(e,da))throw Error(`v2 record keys`);return{...JSON.parse(JSON.stringify(e)),schemaVersion:3,territory:{sectors:[]}}}function ba(e){if(!ca(e,fa))throw Error(`v3 record keys`);return{...JSON.parse(JSON.stringify(e)),schemaVersion:4,cards:{owned:[],xp:0,xpLevel:0,pending:0,rerolls:0,sectorPicks:0}}}function xa(e){if(!ca(e,[...fa,`cards`]))throw Error(`v4 record keys`);return{...JSON.parse(JSON.stringify(e)),schemaVersion:5,profile:_a(null)}}var Sa=Object.freeze({1:va,2:ya,3:ba,4:xa,5:ga});function Ca(e,t){if(!Q(e))return{kind:`invalid`,reason:`record is not an object`};let n=e.schemaVersion;if(typeof n!=`number`||!Number.isSafeInteger(n)||n<1)return{kind:`invalid`,reason:`schemaVersion`};if(n>t.current)return{kind:`newer`,version:n};if(n===t.current){let n=t.validate(e);return typeof n==`string`?{kind:`invalid`,reason:n}:{kind:`current`,record:n}}let r=e;for(let e=n;e<t.current;e++){let n=Object.prototype.hasOwnProperty.call(t.migrations,e)?t.migrations[e]:void 0;if(!n)return{kind:`invalid`,reason:`missing migration ${e}->${e+1}`};let i;try{i=n(r)}catch(t){return{kind:`invalid`,reason:`migration ${e}->${e+1} failed: ${String(t)}`}}if(!Q(i)||i.schemaVersion!==e+1)return{kind:`invalid`,reason:`migration ${e}->${e+1} produced a wrong version`};r=i}let i=t.validate(r);return typeof i==`string`?{kind:`invalid`,reason:`migrated record: ${i}`}:i.writeSequence===e.writeSequence?{kind:`migrated`,record:i,fromVersion:n}:{kind:`invalid`,reason:`migration changed writeSequence`}}function wa(e,t,n=Sa){return Ca(e,{current:6,migrations:n,validate:e=>ha(e,t)})}var Ta={fresh:`none`,loaded:`none`,migrated:`none`,disabled:`none`,quarantined:`recovered`,readOnlyNewer:`readOnly`,readOnlyQuarantineFailed:`readOnly`,readOnlyConflict:`readOnly`,readOnlyTimeout:`unavailable`,unavailable:`unavailable`},Ea=class{options;outcome=`disabled`;writable=!1;loaded=null;migratedFrom=null;backupKey=null;lastFlush=null;stats={loadMs:0,writes:0,failures:0,lastWriteMs:0,writeSequence:0,dirty:!1,inFlight:!1,flushes:0};backend=null;source=null;writeFailed=!1;timer=0;timerActive=!1;followUp=!1;disposed=!1;closed=!1;record;constructor(e){this.options=e,this.record={schemaVersion:6,channel:e?.channel??`dev`,writeSequence:0,savedAt:0,...sa()}}get notice(){return this.outcome===`readOnlyConflict`?`readOnly`:this.writeFailed?`writeFailed`:Ta[this.outcome]}load(){let e=this.options,t=e.now();return new Promise(n=>{let r=!1,i=(i,o,s,c)=>r?(o?.close(),!1):(r=!0,e.clearTimer(a),this.outcome=i,this.loaded=c,this.stats.loadMs=e.now()-t,c&&Object.assign(this.record,Da(c)),o&&(this.backend=o,this.writable=!0,this.stats.writeSequence=s,o.onversionchange=()=>this.conflict()),n(),!0),a=e.setTimer(()=>{i(`readOnlyTimeout`,null,0,null)},e.loadTimeoutMs);(async()=>{let t;try{t=await e.open()}catch(e){i(e?.name===`VersionError`?`readOnlyNewer`:`unavailable`,null,0,null);return}if(r){t.close();return}let n;try{n=await t.read()}catch{t.close(),i(`unavailable`,null,0,null);return}if(r){t.close();return}if(n===void 0){i(`fresh`,t,0,null);return}let a=(e.decide??wa)(n,e.channel);if(a.kind===`current`){i(`loaded`,t,a.record.writeSequence,Da(a.record));return}if(a.kind===`newer`){t.close(),i(`readOnlyNewer`,null,0,null);return}if(a.kind===`migrated`){let o=await t.backup(n,`backup-v${a.fromVersion}-${a.record.writeSequence}`,e.now()).catch(()=>null);if(r){t.close();return}if(o===null){t.close(),i(`readOnlyQuarantineFailed`,null,0,null);return}i(`migrated`,t,a.record.writeSequence,Da(a.record))&&(this.migratedFrom=a.fromVersion,this.backupKey=o);return}let o=await t.quarantine(n,`quarantine-${e.now()}`).catch(()=>!1);r?t.close():o?i(`quarantined`,t,0,null):(t.close(),i(`readOnlyQuarantineFailed`,null,0,null))})()})}bind(e){this.source=e}markDirty(){this.writable&&!this.disposed&&(this.stats.dirty=!0,this.schedule())}get pending(){return this.stats.dirty}flush(e){this.lastFlush=e,this.stats.flushes++,this.writable&&this.source&&this.pending&&(this.cancelTimer(),this.attempt())}dispose(){this.disposed||(this.flush(`dispose`),this.disposed=!0,this.cancelTimer(),this.stats.inFlight||this.close())}schedule(){this.timerActive||this.disposed||!this.options||(this.timerActive=!0,this.timer=this.options.setTimer(()=>{this.timerActive=!1,this.attempt()},this.options.debounceMs))}cancelTimer(){this.timerActive&&(this.timerActive=!1,this.options.clearTimer(this.timer))}attempt(){if(!this.writable||!this.source||!this.backend||!this.pending||this.closed)return;if(this.stats.inFlight){this.followUp=!0;return}let e=this.options;this.source.exportState(this.record);let t=this.record;if(t.writeSequence=this.stats.writeSequence+1,t.savedAt=e.now(),typeof ha(t,e.channel)==`string`){this.stats.failures++,this.writeFailed=!0,this.schedule();return}this.stats.dirty=!1,this.stats.inFlight=!0;let n=e.now();this.backend.write(t,this.stats.writeSequence).catch(()=>`failed`).then(r=>{this.stats.inFlight=!1,this.stats.lastWriteMs=e.now()-n,r===`ok`?(this.stats.writes++,this.stats.writeSequence=t.writeSequence,this.writeFailed=!1):r===`conflict`?this.conflict():(this.stats.failures++,this.writeFailed=!0,this.stats.dirty=!0,this.schedule()),this.followUp&&(this.followUp=!1,this.attempt()),(this.disposed||!this.writable)&&!this.stats.inFlight&&this.close()})}conflict(){this.outcome=`readOnlyConflict`,this.writable=!1,this.followUp=!1,this.cancelTimer(),this.stats.inFlight||this.close()}close(){this.closed||(this.closed=!0,this.backend?.close())}};function Da(e){return JSON.parse(JSON.stringify({hero:e.hero,maps:e.maps,current:e.current,profile:e.profile}))}async function Oa(e){if(`disabled`in e)return new Ea(null);let t=new Ea(e);return await t.load(),t}function ka(e,t,n){let r=()=>{(n.visibilityState===`hidden`||n.hidden)&&e.flush(`hidden`)},i=()=>{e.flush(`pagehide`)},a=()=>{e.flush(`freeze`)};n.addEventListener(`visibilitychange`,r),t.addEventListener(`pagehide`,i),n.addEventListener(`freeze`,a);let o=!1;return()=>{o||(o=!0,n.removeEventListener(`visibilitychange`,r),t.removeEventListener(`pagehide`,i),n.removeEventListener(`freeze`,a))}}function Aa(e){if(typeof e!=`object`||!e)return JSON.stringify(e)??`undefined`;if(Array.isArray(e))return`[${e.map(e=>Aa(e)).join(`,`)}]`;let t=e;return`{${Object.keys(t).sort().map(e=>`${JSON.stringify(e)}:${Aa(t[e])}`).join(`,`)}}`}var ja=`records`,Ma=`progress`,Na=1;function Pa(e,t){return`frontline-forge-save-${e}${t===`review`?`-review`:t?`-fresh`:``}`}function Fa(){let e=globalThis;try{return e.indexedDB??void 0}catch{return}}function Ia(e){return new Promise((t,n)=>{e.onsuccess=()=>t(e.result),e.onerror=()=>n(e.error??Error(`IndexedDB request failed`))})}function La(e,t){return new Promise((n,r)=>{let i=e.deleteDatabase(t);i.onsuccess=()=>n(),i.onerror=()=>r(i.error??Error(`IndexedDB delete failed`))})}function Ra(e,t,n){return new Promise(r=>{let i=!1;e.oncomplete=()=>{i||(i=!0,r(t()))},e.onabort=()=>{i||(i=!0,r(n(e.error)))},e.onerror=e=>{e.preventDefault()}})}var za=e=>e?.name===`QuotaExceededError`?`quota`:`failed`;async function Ba(e,t,n){if(!e)throw Error(`IndexedDB unavailable`);n.deleteFirst&&await La(e,t);let r=e.open(t,Na);r.onupgradeneeded=()=>{let e=r.result;e.objectStoreNames.contains(ja)||e.createObjectStore(ja)};let i=await Ia(r),a=!1,o={onversionchange:null,read:async()=>Ia(i.transaction(ja,`readonly`).objectStore(ja).get(Ma)),write:(e,t)=>{let n;try{n=i.transaction(ja,`readwrite`)}catch(e){return Promise.resolve(za(e))}let r=`ok`,a=Ra(n,()=>r,za),o=n.objectStore(ja),s=o.get(Ma);return s.onsuccess=()=>{let i=s.result;if((i===void 0?0:typeof i==`object`&&i?i.writeSequence:void 0)!==t)r=`conflict`;else try{o.put(e,Ma)}catch{r=`failed`,n.abort()}},a},quarantine:(e,t)=>{let n;try{n=i.transaction(ja,`readwrite`)}catch{return Promise.resolve(!1)}let r=Ra(n,()=>!0,()=>!1);try{let r=n.objectStore(ja);r.add(e,t),r.delete(Ma)}catch{n.abort()}return r},backup:(e,t,n)=>{let r;try{r=i.transaction(ja,`readwrite`)}catch{return Promise.resolve(null)}let a=t,o=Ra(r,()=>a,()=>null);try{let i=r.objectStore(ja),o=i.get(t);o.onsuccess=()=>{try{if(o.result===void 0){i.add(e,t);return}if(Aa(o.result)===Aa(e))return;a=`${t}-${n}`,i.add(e,a)}catch{r.abort()}}}catch{r.abort()}return o},close:()=>{a||(a=!0,i.close())}};return i.onversionchange=()=>{o.close(),o.onversionchange?.()},o}var Va=(e,t,n,r)=>{let i=e.getAll(t);if(i.length===0)return r;if(i.length>1||!n.includes(i[0]))throw Error(`Invalid save route parameter ${t}`);return i[0]};function Ha(e){let t=new URLSearchParams(e),n=Va(t,`save`,[`fresh`,`off`],`persist`),r=Va(t,`savefault`,[`corrupt`,`newer`,`unavailable`,`timeout`,`quota`],`none`);if(r!==`none`&&n!==`fresh`)throw Error(`Invalid save route: savefault requires save=fresh (isolated database)`);if(r!==`none`)throw Error(`Invalid save route: savefault is dev/profile only`);return{save:n,fault:r}}function Ua(e,t){return e===`corrupt`?{schemaVersion:1,channel:t,writeSequence:3,savedAt:0,corrupt:!0}:{schemaVersion:7,channel:t,writeSequence:9,savedAt:0}}function Wa(e,t,n,r=Fa){if(e.fault!==`none`&&e.save!==`fresh`)throw Error(`Forced save conditions require the isolated database`);let i=e.save===`fresh`,a=Pa(t,e.save===`review`?`review`:i),o=!i&&e.save!==`review`&&e.fault===`none`&&Fi(t),s=async()=>{let n=await Ba(e.fault===`unavailable`?void 0:r(),a,{deleteFirst:i||o});return o&&Ii(t),n},c=async e=>{let t=await s(),n=t.read,r=!1;return t.read=()=>r?n():(r=!0,Promise.resolve(e)),t};switch(e.fault){case`corrupt`:case`newer`:return{database:a,open:()=>c(Ua(e.fault,t))};case`timeout`:return{database:a,open:()=>new Promise((e,t)=>{setTimeout(()=>{s().then(e,t)},n*2)})};case`quota`:return{database:a,open:async()=>{let e=await s();return e.write=()=>Promise.resolve(`quota`),e}};default:return{database:a,open:s}}}var Ga=Object.freeze({recovered:`저장 데이터를 읽을 수 없어 새로 시작합니다. 기존 데이터는 따로 보관했습니다.`,unavailable:`저장 공간을 쓸 수 없어 이번 진행은 저장되지 않습니다.`,newer:`더 새로운 버전의 저장 데이터가 있어 이번 진행은 저장되지 않습니다.`,timeout:`저장 데이터를 불러오지 못해 이번 진행은 저장되지 않습니다.`});function Ka(e,t){switch(e){case`none`:return``;case`recovered`:return Ga.recovered;case`readOnly`:return t===`readOnlyNewer`?Ga.newer:Ga.unavailable;case`unavailable`:return t===`readOnlyTimeout`?Ga.timeout:Ga.unavailable;case`writeFailed`:return Ga.unavailable}}function qa(e){return!e.writable&&e.outcome!==`disabled`||e.notice===`writeFailed`}var Ja=class{noticeSeconds;lastNotice=`none`;currentText=``;remainingSeconds=0;completed=!0;shown=!1;condition=!1;label=!1;constructor(e){if(!Number.isFinite(e)||e<=0)throw Error(`SaveNoticePresenter expects positive noticeSeconds`);this.noticeSeconds=e}get text(){return this.currentText}get remaining(){return this.remainingSeconds}get unsavedCondition(){return this.condition}get unsavedLabel(){return this.label}status(){return this.remainingSeconds<=0?``:(this.shown=!0,this.currentText)}frame(e,t,n){n.notice!==this.lastNotice&&(this.lastNotice=n.notice,this.currentText=Ka(n.notice,n.outcome),this.remainingSeconds=this.currentText?this.noticeSeconds:0,this.completed=this.currentText===``),this.condition=qa(n),this.label=this.condition&&this.completed,this.shown&&!t&&e>0&&(this.remainingSeconds-=e,this.remainingSeconds<=0&&(this.completed=!0)),this.shown=!1}},Ya={status:`PROVISIONAL (S38: curve for 8-12 level-ups over the first clear of map 1; docs/renewal.md 4.3)`,xpCurve:{base:12,growth:4},orbXp:{default:1,machineGunner:2,sniper:2,rpg:2,grenadier:2,heavyInfantry:3,elite:4,armoredVehicle:6,apc:6,heavyApc:9,tank:12},orbs:{maxActive:96,magnetRadius:4.5,pickupRadius:.8,magnetSpeed:14,absorbSpeed:22,scatter:.6}},Xa={status:`PROVISIONAL (S34: assault and operation waves appear spread out instead of in one 6 m line; values in metres)`,width:14,rowGap:2.2,rowSize:5,jitter:.5,margin:1.5,goalKeep:.3,goalMax:2},Za={status:`PROVISIONAL (S37: zone combat; docs/renewal.md 4.2; times in seconds, distances in metres)`,enterDepth:1.2,entryDelay:.8,nextWaveKilled:.7,waveDelay:1.2,spawnEdges:[2,3],edgeInset:2.5,lockInset:.6,clearBannerSeconds:2.2};function Qa(e,t){let n=e=>{throw Error(`Invalid progression data: ${e}`)},r=(e,t,r)=>{(typeof e!=`object`||!e||Array.isArray(e))&&n(`${t}: expected object`);let i=e;return Object.keys(i).sort().join()!==[...r].sort().join()&&n(`${t}: unknown or missing key`),i},i=(e,t,r,i)=>((typeof e!=`number`||!Number.isFinite(e)||e<r||e>i)&&n(`${t}: ${r}..${i}`),e),a=r(e,`progression`,[`status`,`xpCurve`,`orbXp`,`orbs`]);(typeof a.status!=`string`||a.status===``)&&n(`status`);let o=r(a.xpCurve,`xpCurve`,[`base`,`growth`]);i(o.base,`xpCurve.base`,1,1e6),i(o.growth,`xpCurve.growth`,0,1e6),(a.orbXp===null||typeof a.orbXp!=`object`||Array.isArray(a.orbXp))&&n(`orbXp: expected object`);let s=a.orbXp;`default`in s||n(`orbXp.default: missing`);for(let[e,r]of Object.entries(s))e!=="default"&&!t.has(e)&&n(`orbXp.${e}: unknown archetype`),(!Number.isSafeInteger(r)||r<1||r>1e4)&&n(`orbXp.${e}: whole number 1..10000`);let c=r(a.orbs,`orbs`,[`maxActive`,`magnetRadius`,`pickupRadius`,`magnetSpeed`,`absorbSpeed`,`scatter`]);return(!Number.isSafeInteger(c.maxActive)||c.maxActive<1||c.maxActive>512)&&n(`orbs.maxActive: 1..512`),i(c.pickupRadius,`orbs.pickupRadius`,.1,5),i(c.magnetRadius,`orbs.magnetRadius`,c.pickupRadius,30),i(c.magnetSpeed,`orbs.magnetSpeed`,1,100),i(c.absorbSpeed,`orbs.absorbSpeed`,1,200),i(c.scatter,`orbs.scatter`,0,3),e}var $a=class{data;level=1;xp=0;pending=0;revision=0;gained=0;constructor(e){this.data=e}xpNeeded(e=this.level){return this.data.xpCurve.base+this.data.xpCurve.growth*e}orbValue(e){let t=this.data.orbXp;return t[e]??t.default}addXp(e){if(!(e>0))return 0;this.xp+=e,this.gained+=e;let t=0;for(;this.xp>=this.xpNeeded();)this.xp-=this.xpNeeded(),this.level++,this.pending++,t++;return this.revision++,t}takePick(){return this.pending!==0&&(this.pending--,this.revision++,!0)}restore(e){this.level=Math.max(1,e.level),this.xp=Math.max(0,e.xp),this.pending=Math.max(0,e.pending),this.revision++}exportState(e){e.level=this.level,e.xp=this.xp,e.pending=this.pending}},eo=class{rules;x;z;value;active;magnet;count=0;dropped=0;collected=0;merged=0;cursor=0;constructor(e){this.rules=e;let t=e.maxActive;this.x=new Float64Array(t),this.z=new Float64Array(t),this.value=new Int32Array(t),this.active=new Uint8Array(t),this.magnet=new Uint8Array(t)}drop(e,t,n,r){if(!(n>0))return;this.dropped++;let i=this.rules.maxActive,a=r*2.399963,o=this.rules.scatter*(.4+.6*(r*.618034%1));for(let r=0;r<i;r++)if(this.active[r]!==1){this.active[r]=1,this.magnet[r]=0,this.value[r]=n,this.x[r]=e+Math.cos(a)*o,this.z[r]=t+Math.sin(a)*o,this.count++;return}for(let e=0;e<i;e++){let t=(this.cursor+e)%i;if(this.active[t]===1){this.value[t]+=n,this.cursor=(t+1)%i,this.merged++;return}}}step(e,t,n,r,i){if(!r||this.count===0)return 0;let a=this.rules,o=0;for(let r=0;r<a.maxActive;r++){if(this.active[r]===0)continue;let s=t-this.x[r],c=n-this.z[r],l=Math.hypot(s,c);if(l<=a.pickupRadius){o+=this.value[r],this.active[r]=0,this.count--,this.collected++;continue}if((i||l<=a.magnetRadius)&&(this.magnet[r]=1),this.magnet[r]===0)continue;let u=Math.min(l,(i?a.absorbSpeed:a.magnetSpeed)*e);this.x[r]+=s/l*u,this.z[r]+=c/l*u}return o}clear(){let e=0;for(let t=0;t<this.rules.maxActive;t++)this.active[t]===1&&(e+=this.value[t],this.active[t]=0);return this.count=0,e}};function to(e){let t=e=>{throw Error(`Invalid s34_scatter data: ${e}`)},n=e;(typeof n!=`object`||!n||Object.keys(n).sort().join()!==`goalKeep,goalMax,jitter,margin,rowGap,rowSize,status,width`)&&t(`unknown or missing key`),(typeof n.status!=`string`||n.status===``)&&t(`status`);let r=(e,r,i)=>{let a=n[e];(typeof a!=`number`||!Number.isFinite(a)||a<r||a>i)&&t(`${e}: ${r}..${i}`)};return r(`width`,0,30),r(`rowGap`,0,6),r(`rowSize`,1,20),r(`jitter`,0,3),r(`margin`,0,8),r(`goalKeep`,0,.5),r(`goalMax`,0,3),Number.isInteger(n.rowSize)||t(`rowSize: whole number`),e}function no(e,t,n,r){if(t>=r-n)return[n,r];let i=e-t/2,a=e+t/2;return i<n&&(a+=n-i,i=n),a>r&&(i-=a-r,a=r),[i,a]}function ro(e,t){let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return(n-Math.floor(n))*2-1}function io(e,t,n,r,i,a,o,s,c,l=0){if(e<=0)return;let u=Math.ceil(e/i.rowSize),d=r===`x`?t:n,f=r===`x`?n:t,p=o===null?-1/0:r===`x`?o.minX:o.minZ,m=o===null?1/0:r===`x`?o.maxX:o.maxZ,h=o===null?-1/0:r===`x`?o.minZ:o.minX,g=o===null?1/0:r===`x`?o.maxZ:o.maxX,[_,v]=no(d,e>1?i.width:0,p,m),[y,b]=no(f,(u-1)*i.rowGap,h,g);for(let t=0;t<e;t++){let n=Math.floor(t/i.rowSize),o=Math.min(i.rowSize,e-n*i.rowSize),d=t%i.rowSize,f=o>1?(v-_)/(o-1):0,x=n%2==1&&o>1?f/4:0,S=o>1?_+d*f+x:(_+v)/2,C=u>1?y+(b-y)*n/(u-1):(y+b)/2;S=Math.min(m,Math.max(p,S+ro(t,a)*i.jitter)),C=Math.min(g,Math.max(h,C+ro(t+101,a)*i.jitter)),s[l+t]=r===`x`?S:C,c[l+t]=r===`x`?C:S}}Object.freeze([`LOCKED`,`OPEN`,`FIGHTING`,`CLEARED`]);function ao(e){let t=e=>{throw Error(`Invalid zones data: ${e}`)};(typeof e!=`object`||!e||Array.isArray(e))&&t(`expected object`);let n=e;Object.keys(n).sort().join()!==`clearBannerSeconds,edgeInset,enterDepth,entryDelay,lockInset,nextWaveKilled,spawnEdges,status,waveDelay`&&t(`unknown or missing key`),(typeof n.status!=`string`||n.status===``)&&t(`status`);let r=(e,r,i)=>{let a=n[e];(typeof a!=`number`||!Number.isFinite(a)||a<r||a>i)&&t(`${e}: ${r}..${i}`)};r(`enterDepth`,.1,8),r(`entryDelay`,0,10),r(`nextWaveKilled`,.1,1),r(`waveDelay`,0,30),r(`edgeInset`,.5,10),r(`lockInset`,0,4),r(`clearBannerSeconds`,.5,10);let i=n.spawnEdges;return(!Array.isArray(i)||i.length!==2||!i.every(e=>Number.isInteger(e)&&e>=1&&e<=4)||i[0]>i[1])&&t(`spawnEdges: [min, max] in 1..4`),e}function oo(e,t,n,r){let i=(Math.imul(e|0,2654435761)^Math.imul(t|0,2246822507)^Math.imul(n|0,3266489909)^Math.imul(r|0,668265263))>>>0;return i=Math.imul(i^i>>>15,739982445)>>>0,i=Math.imul(i^i>>>12,695872825)>>>0,i=(i^i>>>15)>>>0,i/4294967296}var so=class{map;layout;rules;states;cols;rows;start;boss;active=-1;revision=0;entered=0;clears=0;waveIndex=0;waveSize=0;waveAlive=0;zoneAlive=0;timer=0;waves;constructor(e,t,n){this.map=e,this.layout=t,this.rules=n,this.cols=t.cols,this.rows=t.rows,this.states=new Uint8Array(this.cols*this.rows),this.start=this.index(e.startZone),this.boss=this.index(e.bossZone),this.waves=Array.from({length:this.states.length},()=>[]);for(let t of e.zones)this.waves[this.index(t.cell)]=t.waves;this.reset()}index(e){return e[0]+e[1]*this.cols}cell(e){return[e%this.cols,Math.floor(e/this.cols)]}key(e){let[t,n]=this.cell(e);return`${t},${n}`}wavesOf(e){return this.waves[e]}get total(){return this.states.length-1}get clearedCount(){let e=0;for(let t=0;t<this.states.length;t++)t!==this.start&&this.states[t]===3&&e++;return e}get allCleared(){return this.clearedCount===this.total}reset(){this.states.fill(0),this.states[this.start]=3,this.active=-1,this.waveIndex=0,this.waveSize=0,this.waveAlive=0,this.zoneAlive=0,this.timer=0,this.openAround(),this.revision++}restore(e){this.reset();let t=new Set(e);for(let e=0;e<this.states.length;e++)t.has(this.key(e))&&(this.states[e]=3);this.openAround(),this.revision++}clearedKeys(e=[]){e.length=0;for(let t=0;t<this.states.length;t++)t!==this.start&&this.states[t]===3&&e.push(this.key(t));return e}openAround(){let e=this.clearedOthers();for(let t=0;t<this.states.length;t++){if(this.states[t]!==0||t===this.boss&&!e)continue;let n=t%this.cols,r=Math.floor(t/this.cols),i=(e,t)=>{let i=n+e,a=r+t;return i>=0&&a>=0&&i<this.cols&&a<this.rows&&this.states[i+a*this.cols]===3};(i(1,0)||i(-1,0)||i(0,1)||i(0,-1))&&(this.states[t]=1)}}clearedOthers(){for(let e=0;e<this.states.length;e++)if(e!==this.boss&&this.states[e]!==3)return!1;return!0}accessible(e){if(e<0)return!1;if(this.active>=0)return e===this.active;let t=this.states[e];return t===1||t===3}constrain(e,t,n){let r=this.layout;if(this.active>=0){let{x:t,z:n}=ot(r,this.cell(this.active)),i=r.size/2-this.rules.lockInset;e.x<t-i?e.x=t-i:e.x>t+i&&(e.x=t+i),e.z<n-i?e.z=n-i:e.z>n+i&&(e.z=n+i)}else this.accessible(st(r,e.x,e.z))||(this.accessible(st(r,e.x,n))?e.z=n:this.accessible(st(r,t,e.z))?e.x=t:(e.x=t,e.z=n))}depthInside(e,t,n){let{x:r,z:i}=ot(this.layout,this.cell(e)),a=this.layout.size/2;return Math.min(a-Math.abs(t-r),a-Math.abs(n-i))}update(e,t,n,r){if(this.active<0){if(!r)return`none`;let e=st(this.layout,t,n);return e<0||this.states[e]!==1||this.depthInside(e,t,n)<this.rules.enterDepth?`none`:(this.states[e]=2,this.active=e,this.entered++,this.revision++,this.waveIndex=0,this.waveSize=0,this.waveAlive=0,this.zoneAlive=0,this.timer=this.rules.entryDelay,`entered`)}this.timer>0&&(this.timer-=e);let i=this.waves[this.active];if(this.waveIndex<i.length){let e=this.waveSize*(1-this.rules.nextWaveKilled)+1e-9;return this.timer<=0&&(this.waveIndex===0||this.waveAlive<=e)?`wave`:`none`}return this.zoneAlive>0?`none`:(this.states[this.active]=3,this.active=-1,this.clears++,this.openAround(),this.revision++,this.allCleared?`mapCleared`:`cleared`)}nextWave(){return this.waves[this.active][this.waveIndex]}launched(e){this.waveSize=e,this.waveAlive=e,this.zoneAlive+=e,this.waveIndex++,this.timer=this.rules.waveDelay}killed(e){this.zoneAlive>0&&this.zoneAlive--,e===this.waveIndex-1&&this.waveAlive>0&&this.waveAlive--}},co=[[1,0],[-1,0],[0,1],[0,-1]];function lo(e,t,n,r,i,a,o,s,c,l){let u=e.layout,d=e.rules,{x:f,z:p}=ot(u,e.cell(t)),m=u.size/2,[h,g]=d.spawnEdges,_=Math.min(4,h+Math.floor(oo(s,t,n,1)*(g-h+1))),v=[0,1,2,3].map(e=>{let[r,o]=co[e],c=f+r*m,l=p+o*m;return{k:e,d:Math.hypot(c-i,l-a)+oo(s,t,n,10+e)*u.size*.5}}).sort((e,t)=>t.d-e.d).slice(0,_),y={minX:f-m+d.edgeInset,maxX:f+m-d.edgeInset,minZ:p-m+d.edgeInset,maxZ:p+m-d.edgeInset},b=0;for(let e=0;e<v.length;e++){let i=Math.floor(r/v.length)+ +(e<r%v.length);if(i===0)continue;let[a,u]=co[v[e].k];io(i,f+a*(m-d.edgeInset),p+u*(m-d.edgeInset),a===0?`x`:`z`,o,s*31+t*7+n*3+e,y,c,l,b),b+=i}}var uo=Object.freeze([`top-left`,`bottom-left`,`bottom-right`]),fo=`frontline-forge.minimap.corner`,po=Object.freeze({size:112,margin:6,hz:8,yawDegrees:45,state:[`#3d474b`,`#a8742a`,`#b3362e`,`#2f6b5a`],edge:`#0e1518`,boss:`#ff5a4a`,player:`#7ff3ff`});function mo(e){return uo[(uo.indexOf(e)+1)%uo.length]}function ho(e){try{let t=e?.getItem(fo);return uo.includes(t??``)?t:`top-left`}catch{return`top-left`}}var go=class{layout;pixels;scale;rx;rz;dx;dz;constructor(e,t,n){this.layout=e,this.pixels=t;let r=n*Math.PI/180;this.rx=Math.cos(r),this.rz=-Math.sin(r),this.dx=Math.sin(r),this.dz=Math.cos(r);let i=0;for(let[t,n]of[[-e.halfX,-e.halfZ],[e.halfX,-e.halfZ],[-e.halfX,e.halfZ],[e.halfX,e.halfZ]])i=Math.max(i,Math.abs(this.u(t,n)),Math.abs(this.v(t,n)));this.scale=t/2/i}u(e,t){return e*this.rx+t*this.rz}v(e,t){return e*this.dx+t*this.dz}px(e,t){return this.pixels/2+this.u(e,t)*this.scale}py(e,t){return this.pixels/2+this.v(e,t)*this.scale}},_o=Object.freeze([{color:po.state[3],label:`확보`},{color:po.state[1],label:`열림`},{color:po.state[2],label:`교전`},{color:po.state[0],label:`잠김`},{color:po.boss,label:`보스`}]);function vo(e,t,n,r=yo()){let i=po,a=Math.min(2,globalThis.devicePixelRatio||1),o=Math.round(i.size*a),s=document.createElement(`canvas`);s.id=`minimap`,s.width=o,s.height=o,s.setAttribute(`role`,`img`),s.setAttribute(`aria-label`,`미니맵 (누르면 위치 이동)`);let c=s.getContext(`2d`),l=new go(e,o-2*i.margin*a,i.yawDegrees),u=i.margin*a,d=e.size,f=ho(r),p=0,m=-1,h=NaN,g=NaN,_=document.createElement(`div`);_.id=`minimap-legend`;let v=()=>{s.dataset.corner=f,_.dataset.corner=f};v();let y=e=>{e.preventDefault(),e.stopPropagation(),f=mo(f),v(),T.taps++;try{r?.setItem(fo,f)}catch{}};s.addEventListener(`pointerdown`,y),_.addEventListener(`pointerdown`,y),document.body.appendChild(s),document.body.appendChild(_);let b=document.createElement(`div`);b.className=`row`;for(let e of _o){let t=document.createElement(`span`),n=document.createElement(`i`);n.style.background=e.color===i.boss?`transparent`:e.color,n.style.borderColor=e.color,t.append(n,document.createTextNode(e.label)),b.append(t)}_.append(b);let x=(e,t)=>u+l.px(e,t),S=(e,t)=>u+l.py(e,t),C=(e,t,n,r)=>{c.beginPath(),c.moveTo(x(e,t),S(e,t)),c.lineTo(x(n,t),S(n,t)),c.lineTo(x(n,r),S(n,r)),c.lineTo(x(e,r),S(e,r)),c.closePath()},w=()=>{c.clearRect(0,0,o,o),c.lineWidth=Math.max(1,a);for(let n=0;n<t.states.length;n++){let r=n%e.cols,o=Math.floor(n/e.cols),s=r*d-e.halfX,l=o*d-e.halfZ;C(s,l,s+d,l+d),c.fillStyle=i.state[t.states[n]],c.fill(),c.strokeStyle=i.edge,c.stroke(),n===t.boss&&(C(s+2,l+2,s+d-2,l+d-2),c.strokeStyle=i.boss,c.lineWidth=2*a,c.stroke(),c.lineWidth=Math.max(1,a))}n.alive&&(c.fillStyle=i.player,c.strokeStyle=i.edge,c.lineWidth=a,c.beginPath(),c.arc(x(n.x,n.z),S(n.x,n.z),3.5*a,0,Math.PI*2),c.fill(),c.stroke()),T.redraws++},T={element:s,corner:()=>f,redraws:0,taps:0,update(e){p-=e,!(p>0)&&(p=1/i.hz,!(t.revision===m&&Math.abs(n.x-h)<.2&&Math.abs(n.z-g)<.2)&&(m=t.revision,h=n.x,g=n.z,w()))},destroy(){s.removeEventListener(`pointerdown`,y),_.removeEventListener(`pointerdown`,y),s.remove(),_.remove()}};return w(),T}function yo(){try{return globalThis.localStorage??null}catch{return null}}var bo=Object.freeze({cleared:`구역 확보!`,mapCleared:e=>`${e} 클리어!`,again:`같은 맵을 새 배치로 다시 시작합니다`,down:`쓰러졌습니다 — 맵을 처음부터 다시 시작합니다 (레벨·경험치 유지)`,legacy:`새 버전으로 바뀌어 처음부터 시작합니다. 이전 기록은 따로 보관했습니다.`,fight:(e,t,n)=>`웨이브 ${e}/${t} · 남은 적 ${n}`,bossOpen:`보스 구역이 열렸습니다`}),xo=Object.freeze({border:{width:.35,y:.05,inset:.3,color:[1,.72,.25],pulseHz:1.1,low:.45,high:1.3},fightBorder:[1,.3,.2],wall:{height:1.4,thickness:.08,color:[1,.26,.16],opacity:.14},shade:{y:.07,opacity:.5},orb:{size:.34,y:.6,color:[.3,1,.62],spin:3,bob:.12,bobHz:2.2},bannerSeconds:2.2,longBannerSeconds:5,mapRestartSeconds:3.5,clearSparks:10}),So=null;function Co(){return So??={rules:ao(Za),progression:Qa(Ya,new Set(te)),scatter:to(Xa)}}var wo=e=>Math.floor(e()*4294967296)>>>0;function To(e,t,n,r=Co(),i=Math.random){let a=new so(e,t,r.rules),o=new $a(r.progression),s=new eo(r.progression.orbs),c=wo(i);n!==null&&(o.restore(n.hero),n.current!==null&&n.current.mapId===e.id&&(a.restore(Object.keys(n.current.zones)),c=n.current.seed));let l=n!==null&&(n.hero.level>1||n.hero.xp>0||Object.keys(n.maps).length>0||n.current!==null&&Object.keys(n.current.zones).length>0),u=n===null?{legacy:{},legacyNoticeShown:!1}:JSON.parse(JSON.stringify(n.profile));return{map:e,layout:t,data:r,run:a,hero:o,orbs:s,seed:c,maps:n===null?{}:JSON.parse(JSON.stringify(n.maps)),profile:u,cards:n===null?[]:n.hero.cards.map(e=>({...e})),rerolls:n?.hero.rerolls??0,evolutions:n===null?[]:[...n.hero.evolutions],runRecord:{seconds:0,kills:0},returning:l,legacyNotice:n!==null&&n.profile.legacy.campaignV5!==void 0&&!n.profile.legacyNoticeShown}}function Eo(e){return{exportState(t){let n=t.hero;n.level=e.hero.level,n.xp=e.hero.xp,n.pending=e.hero.pending,n.cards=e.cards.map(e=>({...e})),n.rerolls=e.rerolls,n.evolutions=[...e.evolutions],t.maps=JSON.parse(JSON.stringify(e.maps));let r={};for(let t of e.run.clearedKeys())r[t]=`cleared`;t.current={mapId:e.map.id,zones:r,seed:e.seed},t.profile=JSON.parse(JSON.stringify(e.profile))}}}function Do(e,t,n,r){let i=e[t],a=Math.max(0,Math.round(n)),o=Math.max(0,r),s=i===void 0?{cleared:!0,plays:1,bestTimeSec:a,bestKills:o}:{cleared:!0,plays:i.plays+1,bestTimeSec:i.cleared&&i.bestTimeSec>0?Math.min(i.bestTimeSec,a):a,bestKills:Math.max(i.bestKills,o)};return e[t]=s,s}var Oo=e=>new w(e[0],e[1],e[2]);function ko(e,n,r){return{install(i){let{context:a,tx:o}=i,{app:c,sim:l,scene:u}=a,{run:d,hero:f,orbs:m,layout:h,map:v}=e,b=xo,x=c.graphicsDevice,w=l.c.timing.step,T=new Map;for(let e=0;e<l.records.length;e++)T.set(l.records[e].id,e);let E=new Int16Array(l.records.length).fill(-1),D=new Float64Array(l.records.length),k=new Float64Array(l.records.length),A=()=>{for(let e=0;e<l.records.length;e++)(E[e]>=0||l.recordSlots[e]>=0||l.due[e]>=0)&&l.retire(e),E[e]=-1},j=()=>{let t=d.nextWave(),n=d.waveIndex,i=0;for(let e of t)i+=e.count;lo(d,d.active,n,i,l.player.x,l.player.z,e.data.scatter,e.seed,D,k);let a=0,o=0,s=0;for(let e of t)for(let t=0;t<e.count;t++,a++){for(;s<l.records.length&&(l.recordSlots[s]>=0||l.due[s]>=0);)s++;s>=l.records.length?r.lost++:(l.holding[s]=0,l.asleep[s]=0,l.launch(s,D[a],k[a],NaN,NaN,e.archetype)&&(E[s]=n,o++),s++)}d.launched(o),r.waves++,r.launched+=o},M=document.createElement(`div`);M.id=`zone-banner`,M.hidden=!0;let N=document.createElement(`div`);N.id=`hero-hud`;let P=document.createElement(`span`);P.className=`hero-level`;let F=document.createElement(`i`);F.className=`hero-xp`,N.append(P,F),document.body.append(N,M);let I=0,L=-1,R=(e,t=b.bannerSeconds)=>{M.textContent=e,M.hidden=!1,I=t},ee=vo(h,d,l.player);o.own(`zone-hud`,()=>{M.remove(),N.remove(),ee.destroy()});let z=[];o.own(`zone-views`,()=>{for(let e=z.length-1;e>=0;e--)z[e].destroy()});let te=(e,t,n)=>{let r=new p;return r.diffuse.set(0,0,0),r.emissive=Oo(e),r.useLighting=!1,r.blendType=t,r.opacity=n,r.depthWrite=!1,r.cull=0,r.update(),z.push(r),r},ne=te(b.border.color,1,1),re=te(b.fightBorder,1,1),ie=te(b.wall.color,1,b.wall.opacity),B=new p;B.diffuse.set(0,0,0),B.useLighting=!1,B.blendType=2,B.opacity=b.shade.opacity,B.depthWrite=!1,B.update(),z.push(B);let ae=e=>{let t=yt(e.map(bt)),n=new s(x);return n.setPositions(t.positions),n.setNormals(t.normals),n.setIndices(t.indices),n.update(),z.push(n),n},V=[],oe=new y(`zone-states`);u.root.addChild(oe),z.push(oe);for(let e=0;e<d.states.length;e++){let{x:t,z:n}=ot(h,d.cell(e)),r=h.size/2-b.border.inset,i=b.border.width,a=b.border.y,o=b.wall.thickness,s=b.wall.height,c=[[t,a,n-r,2*r,.02,i],[t,a,n+r,2*r,.02,i],[t-r,a,n,i,.02,2*r],[t+r,a,n,i,.02,2*r]].map(e=>[...e,1,1,1]),l=[[t,s/2,n-r,2*r,s,o],[t,s/2,n+r,2*r,s,o],[t-r,s/2,n,o,s,2*r],[t+r,s/2,n,o,s,2*r]].map(e=>[...e,1,1,1]),u=h.size/2,f=(t,n,r)=>{let i=new y(`zone-state-${t}-${e}`);oe.addChild(i);let a=new g(ae(n),r,i);return i.addComponent(`render`,{type:`asset`,meshInstances:[a],castShadows:!1,receiveShadows:!1}),i.enabled=!1,{e:i,mi:a}},p=f(`border`,c,ne),m=f(`walls`,l,ie),_=f(`shade`,[[t,b.shade.y,n,2*u,.02,2*u,0,0,0]],B);V.push({border:p.e,walls:m.e,shade:_.e,mi:p.mi})}let se=-1,ce=()=>{se=d.revision;for(let e=0;e<V.length;e++){let t=d.states[e],n=V[e];n.border.enabled=t===1||t===2,n.mi.material=t===2?re:ne,n.walls.enabled=t===2,n.shade.enabled=t===0}},H=new y(`zone-orb-template`);H.addComponent(`render`,{type:`box`}),H.enabled=!1,u.root.addChild(H),z.push(H);let le=te(b.orb.color,2,1);le.emissiveIntensity=1.6,le.update();let ue=e.data.progression.orbs.maxActive,U=new C(x,_.getDefaultInstancingFormat(x),ue,{usage:1});z.push(U);let de=new Float32Array(U.lock()),fe=new y(`zone-orbs`);u.root.addChild(fe),z.push(fe);let W=new g(H.render.meshInstances[0].mesh,le,fe);W.setInstancing(U,!1),W.instancingCount=0,fe.addComponent(`render`,{type:`asset`,meshInstances:[W],castShadows:!1});let pe=new O,me=new S,he=new t,ge=new t(b.orb.size,b.orb.size,b.orb.size),_e=0,ve=!1,ye=l.player.alive,be=0,xe=()=>{n?.markDirty()};n!==null&&n.bind(Eo(e)),e.legacyNotice&&(R(bo.legacy,b.longBannerSeconds),e.legacyNotice=!1,e.profile.legacyNoticeShown=!0,xe());let Se=t=>{A(),d.reset(),m.clear(),ve=!1,t&&(e.seed=e.seed*1664525+1013904223>>>0),e.runRecord.seconds=0,e.runRecord.kills=0};return ce(),{enemyDied(t,n,r,i,a){let o=l.deathEvents[(t-1)%l.deathEvents.length],s=T.get(o.recordId);s!==void 0&&(e.runRecord.kills++,m.drop(i,a,f.orbValue(r),t),E[s]>=0&&(d.killed(E[s]),E[s]=-1))},tickEnded(t,i){let a=i.alive;if(ye&&!a&&(r.deaths++,Se(!1),R(bo.down,b.longBannerSeconds),xe()),ye=a,be>0){if(be-=w,be<=0){Se(!0);let e=ot(h,v.startZone);l.player.x=e.x,l.player.z=e.z,R(bo.again),n?.markDirty(),n?.flush(`mapStart`)}return}(d.active>=0||d.clearedCount>0)&&(e.runRecord.seconds+=w);let o=d.update(w,i.x,i.z,a);if(o===`wave`)j();else if(o===`cleared`||o===`mapCleared`){r.clears++,ve=!0;let t=l.player;for(let e=0;e<b.clearSparks;e++){let n=e/b.clearSparks*Math.PI*2;J(`sparks`,t.x+Math.cos(n)*1.6,.5,t.z+Math.sin(n)*1.6,0,0,3)}o===`mapCleared`?(r.mapClears++,Do(e.maps,v.id,e.runRecord.seconds,e.runRecord.kills),R(bo.mapCleared(v.name),b.longBannerSeconds),be=b.mapRestartSeconds):R(d.states[d.boss]===1?`${bo.cleared} ${bo.bossOpen}`:bo.cleared),xe(),n?.flush(`zoneClear`)}let s=m.step(w,i.x,i.z,a,ve);if(ve&&m.count===0&&(ve=!1),s>0){r.orbs=m.collected,r.xp+=s;let e=f.addXp(s);e>0&&(r.levelUps+=e,J(`heal`,i.x,1.2,i.z,0,0,2)),xe()}},render(e){_e+=e,d.revision!==se&&ce();let t=b.border.low+(b.border.high-b.border.low)*(.5+.5*Math.sin(_e*Math.PI*2*b.border.pulseHz));ne.emissiveIntensity=t,ne.update();let n=0;for(let e=0;e<ue;e++)m.active[e]!==0&&(he.set(m.x[e],b.orb.y+Math.sin(_e*b.orb.bobHz*Math.PI*2+e)*b.orb.bob,m.z[e]),me.setFromEulerAngles(45,(_e*b.orb.spin*57.3+e*40)%360,45),pe.setTRS(he,me,ge),de.set(pe.data,n*16),n++);(n>0||W.instancingCount!==0)&&(U.unlock(),W.instancingCount=n),f.revision!==L&&(L=f.revision,P.textContent=`Lv ${f.level}`,F.style.setProperty(`--xp`,String(Math.min(1,f.xp/f.xpNeeded())))),I>0&&(I-=e,I<=0&&(M.hidden=!0)),ee.update(e)},status:()=>d.active>=0?bo.fight(Math.max(1,d.waveIndex),d.wavesOf(d.active).length,d.zoneAlive):``,snapshot:()=>({zones:{states:Array.from(d.states),active:d.active,wave:d.waveIndex,zoneAlive:d.zoneAlive,waveAlive:d.waveAlive,cleared:d.clearedCount,seed:e.seed,...r},live:l.records.map((e,t)=>l.recordSlots[t]>=0&&E[t]>=0?(()=>{let n=l.pool.slots[l.recordSlots[t]];return[e.archetype,+n.x.toFixed(1),+n.z.toFixed(1),n.active,n.pursuing,l.asleep[t],l.holding[t]]})():null).filter(e=>e!==null),hero:{level:f.level,xp:f.xp,need:f.xpNeeded(),pending:f.pending},orbs:{active:m.count,dropped:m.dropped,collected:m.collected},run:{...e.runRecord}})}}}}var Ao={status:`PROVISIONAL (S38: rarity by hero level, 8 kinds held, reroll charges from boss first clears; shield and chain lightning replace the two support-weapon cards)`,maxLevel:5,offerSize:3,maxKinds:8,rarities:{common:{name:`일반`,weight:60,lateWeight:40},rare:{name:`희귀`,weight:28,lateWeight:34},epic:{name:`영웅`,weight:10,lateWeight:19},legendary:{name:`전설`,weight:2,lateWeight:7}},rarityLevel:30,reroll:{start:0,perBossFirstClear:1,max:3},cards:[{id:`damage`,name:`공격력`,rarity:`common`,icon:`⚔`,text:`공격력 +{v}%`,values:[15,30,45,60,75]},{id:`fireRate`,name:`연사`,rarity:`common`,icon:`≫`,text:`연사 속도 +{v}%`,values:[20,40,60,80,100],synergy:`barrage`},{id:`range`,name:`사거리`,rarity:`common`,icon:`◎`,text:`사거리 +{v}%`,values:[15,30,45,60,75]},{id:`speed`,name:`이동속도`,rarity:`common`,icon:`➶`,text:`이동속도 +{v}%`,values:[10,20,30,40,50]},{id:`maxHp`,name:`최대 HP`,rarity:`common`,icon:`✚`,text:`최대 HP +{v}`,values:[20,40,60,80,100]},{id:`pierce`,name:`관통`,rarity:`rare`,icon:`➹`,text:`탄이 뒤의 적 {v}명을 더 맞힘`,values:[1,2,3,4,5],synergy:`railgun`},{id:`multishot`,name:`멀티샷`,rarity:`rare`,icon:`⋔`,text:`탄 +{v}발 (부채꼴)`,values:[1,2,3,4,5],synergy:`barrage`},{id:`ricochet`,name:`도탄`,rarity:`rare`,icon:`↯`,text:`맞은 탄이 근처 적에게 {v}번 튕김`,values:[1,2,3,4,5]},{id:`burn`,name:`화염탄`,rarity:`rare`,icon:`♨`,text:`맞은 적이 3초간 초당 {v} 피해 (주황 탄)`,values:[4,7,10,13,16],synergy:`napalm`},{id:`crit`,name:`크리티컬`,rarity:`rare`,icon:`✦`,text:`{v}% 확률로 2배 피해`,values:[10,18,26,34,42],synergy:`railgun`},{id:`vampire`,name:`흡혈`,rarity:`rare`,icon:`♥`,text:`내가 처치하면 HP +{v}`,values:[2,3,4,5,6]},{id:`fifthShot`,name:`강탄`,rarity:`common`,icon:`⑤`,text:`5번째 탄마다 {v}배 피해`,values:[3,3.5,4,4.5,5]},{id:`explode`,name:`처치 폭발`,rarity:`epic`,icon:`✸`,text:`내가 처치한 적이 폭발 (반경 2.5m, {v} 피해)`,values:[15,25,35,45,55],synergy:`napalm`},{id:`shield`,name:`보호막`,rarity:`rare`,icon:`⛨`,text:`{v}초마다 피해를 한 번 막는 보호막`,values:[12,10,8,6.5,5]},{id:`chain`,name:`연쇄 번개`,rarity:`epic`,icon:`ϟ`,text:`탄이 맞으면 {v}% 확률로 주변 적에게 번개가 튐`,values:[15,22,29,36,45]},{id:`minigun`,name:`미니건`,rarity:`legendary`,icon:`✺`,text:`연사 ×{v}, 이동속도 -25%`,values:[3,3.5,4,4.5,5]},{id:`drone`,name:`드론 동료`,rarity:`legendary`,icon:`✈`,text:`나를 따라다니며 사격하는 드론 (피해 {v})`,values:[8,12,16,20,24]},{id:`orbital`,name:`궤도 포격`,rarity:`legendary`,icon:`☄`,text:`6초마다 적 무리에 자동 포격 ({v} 피해)`,values:[40,60,80,100,120]}],evolutions:[{id:`barrage`,name:`탄막`,icon:`☰`,text:`탄 7발 부채꼴`,requires:{multishot:5,fireRate:3}},{id:`napalm`,name:`네이팜`,icon:`♒`,text:`폭발 자리에 4초간 불장판 (초당 12 피해)`,requires:{burn:1,explode:1}},{id:`railgun`,name:`레일건`,icon:`⟶`,text:`관통 무제한, 크리티컬 3배`,requires:{pierce:3,crit:3}}],effects:{fanDegrees:12,pierceReach:6,ricochetRange:4.5,ricochetDamage:.6,burnSeconds:3,burnTick:.5,explodeRadius:2.5,napalmSeconds:4,napalmDps:12,napalmRadius:2.5,napalmPools:6,barrageShots:7,railgunCrit:3,critScale:2,minigunSpeed:.75,chain:{jumps:3,range:4.5,damage:.6},drone:{interval:.4,range:8,orbit:1.6,height:2.2},orbital:{interval:6,range:11,radius:3,warning:1.2}}},jo=Object.freeze([`common`,`rare`,`epic`,`legendary`]),Mo=Object.freeze([`damage`,`fireRate`,`range`,`speed`,`maxHp`,`pierce`,`multishot`,`ricochet`,`burn`,`crit`,`vampire`,`fifthShot`,`explode`,`shield`,`chain`,`minigun`,`drone`,`orbital`]),No=Object.freeze([`barrage`,`napalm`,`railgun`]);function Po(e){let t=e=>{throw Error(`Invalid cards data: ${e}`)},n=(e,n,r,i=[])=>{(typeof e!=`object`||!e||Array.isArray(e))&&t(`${n}: expected an object`);let a=e;for(let e of Object.keys(a))!r.includes(e)&&!i.includes(e)&&t(`${n}.${e}: unknown field`);for(let e of r)e in a||t(`${n}.${e}: missing`);return a},r=(e,n,r,i)=>((typeof e!=`number`||!Number.isFinite(e)||e<r||e>i)&&t(`${n}: expected ${r}..${i}`),e),i=(e,n)=>((typeof e!=`string`||e.length===0)&&t(`${n}: expected text`),e),a=n(e,`cards`,[`status`,`maxLevel`,`offerSize`,`maxKinds`,`rarities`,`rarityLevel`,`reroll`,`cards`,`evolutions`,`effects`]);i(a.status,`status`);let o=r(a.maxLevel,`maxLevel`,1,9);r(a.offerSize,`offerSize`,1,4),r(a.maxKinds,`maxKinds`,1,64),(!Number.isInteger(a.maxLevel)||!Number.isInteger(a.offerSize)||!Number.isInteger(a.maxKinds))&&t(`maxLevel, offerSize and maxKinds are integers`);let s=n(a.rarities,`rarities`,jo);for(let e of jo){let t=n(s[e],`rarities.${e}`,[`name`,`weight`,`lateWeight`]);i(t.name,`rarities.${e}.name`),r(t.weight,`rarities.${e}.weight`,0,100),r(t.lateWeight,`rarities.${e}.lateWeight`,0,100)}r(a.rarityLevel,`rarityLevel`,2,1e3);let c=n(a.reroll,`reroll`,[`start`,`perBossFirstClear`,`max`]);for(let e of[`start`,`perBossFirstClear`,`max`])r(c[e],`reroll.${e}`,0,99),Number.isInteger(c[e])||t(`reroll.${e}: integer`);c.start>c.max&&t(`reroll.start: at most max`),Array.isArray(a.cards)||t(`cards: expected a list`);let l=new Set;for(let[e,s]of a.cards.entries()){let a=n(s,`cards[${e}]`,[`id`,`name`,`rarity`,`icon`,`text`,`values`],[`synergy`]);Mo.includes(a.id)||t(`cards[${e}].id: unknown card ${String(a.id)}`),l.has(a.id)&&t(`cards[${e}].id: duplicate`),l.add(a.id),i(a.name,`cards[${e}].name`),i(a.icon,`cards[${e}].icon`),i(a.text,`cards[${e}].text`),jo.includes(a.rarity)||t(`cards[${e}].rarity`),(!Array.isArray(a.values)||a.values.length!==o)&&t(`cards[${e}].values: one per level (${o})`);for(let t of a.values)r(t,`cards[${e}].values`,0,1e4);a.synergy!==void 0&&!No.includes(a.synergy)&&t(`cards[${e}].synergy: unknown evolution`)}for(let e of Mo)l.has(e)||t(`cards: ${e} missing`);Array.isArray(a.evolutions)||t(`evolutions: expected a list`);let u=new Set;for(let[e,s]of a.evolutions.entries()){let a=n(s,`evolutions[${e}]`,[`id`,`name`,`icon`,`text`,`requires`]);(!No.includes(a.id)||u.has(a.id))&&t(`evolutions[${e}].id`),u.add(a.id),i(a.name,`evolutions[${e}].name`),i(a.icon,`evolutions[${e}].icon`),i(a.text,`evolutions[${e}].text`);let c=n(a.requires,`evolutions[${e}].requires`,[],Mo);Object.keys(c).length<2&&t(`evolutions[${e}].requires: at least two cards`);for(let[n,i]of Object.entries(c))r(i,`evolutions[${e}].requires.${n}`,1,o),Number.isInteger(i)||t(`evolutions[${e}].requires.${n}: integer`)}for(let e of No)u.has(e)||t(`evolutions: ${e} missing`);let d=n(a.effects,`effects`,[`fanDegrees`,`pierceReach`,`ricochetRange`,`ricochetDamage`,`burnSeconds`,`burnTick`,`explodeRadius`,`napalmSeconds`,`napalmDps`,`napalmRadius`,`napalmPools`,`barrageShots`,`railgunCrit`,`critScale`,`minigunSpeed`,`chain`,`drone`,`orbital`]);r(d.fanDegrees,`effects.fanDegrees`,1,45),r(d.pierceReach,`effects.pierceReach`,1,30),r(d.ricochetRange,`effects.ricochetRange`,1,30),r(d.ricochetDamage,`effects.ricochetDamage`,.05,2),r(d.burnSeconds,`effects.burnSeconds`,.5,20),r(d.burnTick,`effects.burnTick`,.05,5),r(d.explodeRadius,`effects.explodeRadius`,.5,10),r(d.napalmSeconds,`effects.napalmSeconds`,.5,20),r(d.napalmDps,`effects.napalmDps`,0,1e3),r(d.napalmRadius,`effects.napalmRadius`,.5,10),r(d.napalmPools,`effects.napalmPools`,1,32),r(d.barrageShots,`effects.barrageShots`,2,15),r(d.railgunCrit,`effects.railgunCrit`,1,10),r(d.critScale,`effects.critScale`,1,10),r(d.minigunSpeed,`effects.minigunSpeed`,.2,1);let f=n(d.chain,`effects.chain`,[`jumps`,`range`,`damage`]);r(f.jumps,`effects.chain.jumps`,1,10),r(f.range,`effects.chain.range`,1,20),r(f.damage,`effects.chain.damage`,.05,3),Number.isInteger(f.jumps)||t(`effects.chain.jumps: integer`);let p=n(d.drone,`effects.drone`,[`interval`,`range`,`orbit`,`height`]);r(p.interval,`effects.drone.interval`,.05,10),r(p.range,`effects.drone.range`,1,30),r(p.orbit,`effects.drone.orbit`,0,10),r(p.height,`effects.drone.height`,0,10);let m=n(d.orbital,`effects.orbital`,[`interval`,`range`,`radius`,`warning`]);return r(m.interval,`effects.orbital.interval`,1,60),r(m.range,`effects.orbital.range`,1,40),r(m.radius,`effects.orbital.radius`,.5,10),r(m.warning,`effects.orbital.warning`,.1,10),m.warning>=m.interval&&t(`effects.orbital.warning: shorter than the interval`),e}var Fo=null;function Io(){return Fo??=Po(Ao)}function Lo(){return{damageMul:1,intervalMul:1,rangeMul:1,speedMul:1,maxHpAdd:0,pierce:0,extraShots:0,ricochet:0,burnDps:0,critChance:0,critScale:2,vampire:0,fifthScale:0,explodeDamage:0,shieldSeconds:0,chainChance:0,droneDamage:0,orbitalDamage:0,napalm:!1,railgun:!1,barrage:!1}}var Ro=class{data;random;levels=new Map;rerolls;revision=0;constructor(e,t){this.data=e,this.random=t,this.rerolls=e.reroll.start}level(e){return this.levels.get(e)??0}card(e){return this.data.cards.find(t=>t.id===e)}evolution(e){return this.data.evolutions.find(t=>t.id===e)}kinds(){let e=0;for(let t of this.data.cards)this.level(t.id)>0&&e++;return e}weights(e,t={common:0,rare:0,epic:0,legendary:0}){let n=Math.max(0,Math.min(1,(e-1)/(this.data.rarityLevel-1)));for(let e of jo){let r=this.data.rarities[e];t[e]=r.weight+(r.lateWeight-r.weight)*n}return t}readyEvolutions(){return this.data.evolutions.filter(e=>this.level(e.id)===0&&Object.entries(e.requires).every(([e,t])=>this.level(e)>=t))}offer(e){let t=[],n=this.data.offerSize,r=this.kinds()>=this.data.maxKinds;for(let e of this.readyEvolutions())t.length<1&&t.push({id:e.id,evolution:!0,rarity:`evolution`,level:1});let i=this.data.cards.filter(e=>this.level(e.id)<this.data.maxLevel&&(!r||this.level(e.id)>0)),a=this.weights(e);for(;t.length<n;){let e=i.filter(e=>!t.some(t=>t.id===e.id));if(e.length===0)break;let n=0;for(let t of jo)e.some(e=>e.rarity===t)&&(n+=a[t]);let r=null;if(n>0){let t=this.random()*n;for(let n of jo)if(e.some(e=>e.rarity===n)&&(t-=a[n],r=n,t<0))break}let o=r===null?e:e.filter(e=>e.rarity===r),s=o[Math.min(o.length-1,Math.floor(this.random()*o.length))];t.push({id:s.id,evolution:!1,rarity:s.rarity,level:this.level(s.id)+1})}return t}choose(e){let t=e.evolution?1:this.data.maxLevel;return this.level(e.id)>=t||e.evolution&&!this.readyEvolutions().some(t=>t.id===e.id)||!e.evolution&&this.level(e.id)===0&&this.kinds()>=this.data.maxKinds?!1:(this.levels.set(e.id,this.level(e.id)+1),this.revision++,!0)}canReroll(){return this.rerolls>0}reroll(){return this.canReroll()?(this.rerolls--,this.revision++,!0):!1}chargeReroll(){let e=this.rerolls;return this.rerolls=Math.min(this.data.reroll.max,this.rerolls+this.data.reroll.perBossFirstClear),this.rerolls!==e&&this.revision++,this.rerolls-e}value(e){let t=this.level(e),n=this.card(e);return t===0||n===void 0?0:n.values[t-1]}mods(e=Lo()){let t=Object.assign(e,Lo()),n=e=>this.value(e),r=this.data.effects;return t.damageMul=1+n(`damage`)/100,t.intervalMul=1/(1+n(`fireRate`)/100),n(`minigun`)>0&&(t.intervalMul/=n(`minigun`),t.speedMul*=r.minigunSpeed),t.rangeMul=1+n(`range`)/100,t.speedMul*=1+n(`speed`)/100,t.maxHpAdd=n(`maxHp`),t.pierce=n(`pierce`),t.extraShots=n(`multishot`),t.ricochet=n(`ricochet`),t.burnDps=n(`burn`),t.critChance=n(`crit`)/100,t.vampire=n(`vampire`),t.fifthScale=n(`fifthShot`),t.explodeDamage=n(`explode`),t.shieldSeconds=n(`shield`),t.chainChance=n(`chain`)/100,t.droneDamage=n(`drone`),t.orbitalDamage=n(`orbital`),t.barrage=this.level(`barrage`)>0,t.napalm=this.level(`napalm`)>0,t.railgun=this.level(`railgun`)>0,t.barrage&&(t.extraShots=Math.max(t.extraShots,r.barrageShots-1)),t.critScale=t.railgun?r.railgunCrit:r.critScale,t.railgun&&(t.pierce=99),t}exportState(e){e.cards.length=0,e.evolutions.length=0;let t=No;for(let n of[...this.levels.keys()].sort())t.includes(n)?e.evolutions.push(n):e.cards.push({id:n,lv:this.levels.get(n)});e.rerolls=this.rerolls}restore(e){this.levels.clear();for(let t of e.cards)t.lv>0&&this.levels.set(t.id,Math.min(t.lv,this.data.maxLevel));for(let t of e.evolutions)this.levels.set(t,1);this.rerolls=Math.max(0,Math.min(this.data.reroll.max,e.rerolls)),this.revision++}synergyText(e){let t=this.card(e);if(t?.synergy===void 0)return``;let n=this.evolution(t.synergy);return`시너지: ${n.name} (${Object.entries(n.requires).map(([e,t])=>`${this.card(e)?.name??e} Lv${t}`).join(` + `)})`}describe(e){if(e.evolution)return this.evolution(e.id).text;let t=this.card(e.id);return t.text.replace(`{v}`,String(t.values[e.level-1]))}},$=Object.freeze({shot:0,bounce:1,explode:2,napalm:3,burn:4,drone:5,orbitalWarn:6,orbitalBlast:7,crit:8,heal:9,power:10,chain:11,shieldUp:12,shieldBlock:13}),zo=class{fx;random;mods=Lo();ev={kind:new Uint8Array(128),x:new Float32Array(128),z:new Float32Array(128),tx:new Float32Array(128),tz:new Float32Array(128),value:new Float32Array(128)};eventSeq=0;burnUntil;burnGen;burnDps;poolX;poolZ;poolUntil;droneX=0;droneZ=0;droneAngle=0;droneNext=0;droneOn=!1;orbitalNext=0;orbitalAt=0;orbitalX=0;orbitalZ=0;shieldNext=0;shots=0;crits=0;kills=0;explosions=0;bounces=0;pierced=0;extraHits=0;healed=0;burnDamage=0;napalmDamage=0;droneShots=0;orbitalStrikes=0;chains=0;shields=0;seenBlocks=0;bufShot=new Int32Array(64);bufBounce=new Int32Array(64);bufBlast=new Int32Array(64);bufTick=new Int32Array(64);hitSlots=new Int32Array(32);hitN=0;h={slot:-1,generation:0};exploding=!1;appliedMaxHp=-1;constructor(e,t,n){this.fx=e,this.random=n,this.burnUntil=new Int32Array(t),this.burnGen=new Float64Array(t),this.burnDps=new Float32Array(t);let r=e.napalmPools;this.poolX=new Float32Array(r),this.poolZ=new Float32Array(r),this.poolUntil=new Int32Array(r)}apply(e,t){let n=this.mods,r=e.weapon;r.damage=t.damage*n.damageMul,r.interval=t.interval*n.intervalMul,r.range=t.range*n.rangeMul;let i=t.hp+n.maxHpAdd;r.hp=i,this.appliedMaxHp>=0&&i>this.appliedMaxHp&&e.healPlayer(i-this.appliedMaxHp),e.player.hp>i&&(e.player.hp=i),this.appliedMaxHp=i,e.moveScale=n.speedMul,n.shieldSeconds<=0&&(e.shield=0)}emit(e,t,n,r,i,a){let o=this.eventSeq%128,s=this.ev;s.kind[o]=e,s.x[o]=t,s.z[o]=n,s.tx[o]=r,s.tz[o]=i,s.value[o]=a,this.eventSeq++}wasHit(e){for(let t=0;t<this.hitN;t++)if(this.hitSlots[t]===e)return!0;return!1}hit(e,t,n){let r=e.pool.slots[t];if(!r.active||r.hp<=0)return!1;this.hitN<this.hitSlots.length&&(this.hitSlots[this.hitN++]=t);let i=r.x,a=r.z,o=r.generation;return this.h.slot=t,this.h.generation=o,e.damageEnemy(this.h,n),!r.active||r.generation!==o?(this.killed(e,i,a),!0):(this.mods.burnDps>0&&(this.burnUntil[t]=e.tick+e.ticks(this.fx.burnSeconds),this.burnGen[t]=o,this.burnDps[t]=this.mods.burnDps),!1)}killed(e,t,n){let r=this.mods;if(this.kills++,r.vampire>0){let i=e.healPlayer(r.vampire);i>0&&(this.healed+=i,this.emit($.heal,e.player.x,e.player.z,t,n,i))}if(r.explodeDamage>0&&!this.exploding){this.exploding=!0,this.explosions++,this.emit($.explode,t,n,t,n,this.fx.explodeRadius);let i=e.grid.within(t,n,this.fx.explodeRadius,this.bufBlast);for(let t=0;t<i;t++){let n=this.bufBlast[t],i=e.pool.slots[n];if(!i.active)continue;this.h.slot=n,this.h.generation=i.generation;let a=i.generation,o=i.x,s=i.z;e.damageEnemy(this.h,r.explodeDamage,!0),(!i.active||i.generation!==a)&&this.killed(e,o,s)}r.napalm&&this.spawnPool(e,t,n),this.exploding=!1}}spawnPool(e,t,n){let r=0;for(let e=1;e<this.poolUntil.length;e++)this.poolUntil[e]<this.poolUntil[r]&&(r=e);this.poolX[r]=t,this.poolZ[r]=n,this.poolUntil[r]=e.tick+e.ticks(this.fx.napalmSeconds),this.emit($.napalm,t,n,t,n,this.fx.napalmRadius)}shoot(e,t,n,r){let i=this.mods,a=e.player,o=this.fx;this.shots++,this.hitN=0;let s=e.weapon.damage;i.critChance>0&&this.random()<i.critChance&&(s*=i.critScale,this.crits++,this.emit($.crit,n,r,n,r,s)),i.fifthScale>0&&this.shots%5==0&&(s*=i.fifthScale,this.emit($.power,a.x,a.z,n,r,s));let c=n-a.x,l=r-a.z,u=Math.hypot(c,l)||1,d=c/u,f=l/u;if(this.hit(e,t.slot,s),i.pierce>0){let t=e.grid.within(n,r,o.pierceReach,this.bufShot),a=n,c=r;for(let o=0;o<i.pierce;o++){let i=-1,o=1/0;for(let a=0;a<t;a++){let t=this.bufShot[a],s=e.pool.slots[t];if(!s.active||this.wasHit(t))continue;let c=s.x-n,l=s.z-r,u=c*d+l*f,p=Math.abs(c*f-l*d);u>0&&p<=.9&&u<o&&(o=u,i=t)}if(i<0)break;let l=e.pool.slots[i];a=l.x,c=l.z,this.pierced++,this.hit(e,i,s)}(a!==n||c!==r)&&this.emit($.shot,n,r,a,c,1)}if(i.extraShots>0){let t=e.weapon.range,n=e.grid.within(a.x,a.z,t,this.bufShot),r=o.fanDegrees*Math.PI/360,c=Math.atan2(d,f);for(let l=1;l<=i.extraShots;l++){let i=c+(l+1>>1)*(l%2==1?1:-1)*(o.fanDegrees*Math.PI)/180,u=-1,d=1/0;for(let t=0;t<n;t++){let n=this.bufShot[t],o=e.pool.slots[n];if(!o.active||this.wasHit(n))continue;let s=Math.atan2(o.x-a.x,o.z-a.z)-i;s=Math.atan2(Math.sin(s),Math.cos(s));let c=(o.x-a.x)**2+(o.z-a.z)**2;Math.abs(s)<=r&&c<d&&(d=c,u=n)}if(u>=0){let t=e.pool.slots[u];this.emit($.shot,a.x,a.z,t.x,t.z,0),this.extraHits++,this.hit(e,u,s)}else this.emit($.shot,a.x,a.z,a.x+Math.sin(i)*t,a.z+Math.cos(i)*t,0)}}if(i.ricochet>0){let t=n,a=r,c=s;for(let n=0;n<i.ricochet;n++){let n=e.grid.within(t,a,o.ricochetRange,this.bufBounce),r=-1,i=1/0;for(let o=0;o<n;o++){let n=this.bufBounce[o],s=e.pool.slots[n];if(!s.active||this.wasHit(n))continue;let c=(s.x-t)**2+(s.z-a)**2;c<i&&(i=c,r=n)}if(r<0)break;let s=e.pool.slots[r];c*=o.ricochetDamage,this.emit($.bounce,t,a,s.x,s.z,c),t=s.x,a=s.z,this.bounces++,this.hit(e,r,c)}}if(i.chainChance>0&&this.random()<i.chainChance){let t=o.chain,i=n,a=r,c=s;this.chains++;for(let n=0;n<t.jumps;n++){let n=e.grid.within(i,a,t.range,this.bufBounce),r=-1,o=1/0;for(let t=0;t<n;t++){let n=this.bufBounce[t],s=e.pool.slots[n];if(!s.active||this.wasHit(n))continue;let c=(s.x-i)**2+(s.z-a)**2;c<o&&(o=c,r=n)}if(r<0)break;let s=e.pool.slots[r];c*=t.damage,this.emit($.chain,i,a,s.x,s.z,c),i=s.x,a=s.z,this.hit(e,r,c)}}}step(e){let t=this.mods,n=this.fx,r=e.player,i=e.tick;e.playerDamage=!0,e.shieldBlocks!==this.seenBlocks&&(this.seenBlocks=e.shieldBlocks,this.shieldNext=i+e.ticks(t.shieldSeconds),this.emit($.shieldBlock,r.x,r.z,r.x,r.z,0)),t.shieldSeconds>0&&r.alive&&e.shield===0&&i>=this.shieldNext&&(e.shield=1,this.shields++,this.emit($.shieldUp,r.x,r.z,r.x,r.z,0));let a=e.ticks(n.burnTick);if(i%a===0){let t=e.pool.slots;for(let n=0;n<this.burnUntil.length;n++){if(this.burnUntil[n]<i)continue;let r=t[n];if(!r.active||r.generation!==this.burnGen[n]){this.burnUntil[n]=0;continue}let o=r.x,s=r.z,c=r.generation,l=this.burnDps[n]*a*e.c.timing.step;this.h.slot=n,this.h.generation=c,this.burnDamage+=Math.min(r.hp,l),e.damageEnemy(this.h,l),this.emit($.burn,o,s,o,s,l),(!r.active||r.generation!==c)&&(this.burnUntil[n]=0,this.killed(e,o,s))}for(let r=0;r<this.poolUntil.length;r++){if(this.poolUntil[r]<i)continue;let o=e.grid.within(this.poolX[r],this.poolZ[r],n.napalmRadius,this.bufTick),s=n.napalmDps*a*e.c.timing.step;for(let n=0;n<o;n++){let r=this.bufTick[n],i=t[r];if(!i.active)continue;let a=i.x,o=i.z,c=i.generation;this.h.slot=r,this.h.generation=c,this.napalmDamage+=Math.min(i.hp,s),e.damageEnemy(this.h,s),(!i.active||i.generation!==c)&&this.killed(e,a,o)}}}if(this.droneOn=t.droneDamage>0&&r.alive,this.droneOn&&(this.droneAngle+=e.c.timing.step*1.4,this.droneX=r.x+Math.sin(this.droneAngle)*n.drone.orbit,this.droneZ=r.z+Math.cos(this.droneAngle)*n.drone.orbit,i>=this.droneNext)){let r=e.grid.nearest(this.droneX,this.droneZ,n.drone.range);if(r!==null){this.droneNext=i+e.ticks(n.drone.interval),this.droneShots++,this.emit($.drone,this.droneX,this.droneZ,r.x,r.z,t.droneDamage);let a=r.x,o=r.z,s=r.generation;this.h.slot=r.slot,this.h.generation=s,e.damageEnemy(this.h,t.droneDamage),(!r.active||r.generation!==s)&&this.killed(e,a,o)}}if(t.orbitalDamage>0){let a=n.orbital;if(this.orbitalAt===0&&i>=this.orbitalNext&&r.alive){let t=e.grid.within(r.x,r.z,a.range,this.bufTick),n=-1,o=-1;for(let r=0;r<t;r++){let i=e.pool.slots[this.bufTick[r]],s=0;for(let n=0;n<t;n++){let t=e.pool.slots[this.bufTick[n]];(i.x-t.x)**2+(i.z-t.z)**2<=a.radius*a.radius&&s++}s>o&&(o=s,n=this.bufTick[r])}if(n>=0){let t=e.pool.slots[n];this.orbitalX=t.x,this.orbitalZ=t.z,this.orbitalAt=i+e.ticks(a.warning),this.emit($.orbitalWarn,t.x,t.z,t.x,t.z,a.warning)}}else if(this.orbitalAt>0&&i>=this.orbitalAt){this.orbitalAt=0,this.orbitalNext=i+e.ticks(a.interval-a.warning),this.orbitalStrikes++,this.emit($.orbitalBlast,this.orbitalX,this.orbitalZ,this.orbitalX,this.orbitalZ,a.radius);let n=e.grid.within(this.orbitalX,this.orbitalZ,a.radius,this.bufTick);for(let r=0;r<n;r++){let n=this.bufTick[r],i=e.pool.slots[n];if(!i.active)continue;let a=i.x,o=i.z,s=i.generation;this.h.slot=n,this.h.generation=s,e.damageEnemy(this.h,t.orbitalDamage,!0),(!i.active||i.generation!==s)&&this.killed(e,a,o)}}}e.playerDamage=!1}},Bo=Object.freeze({title:`무기 강화`,reached:e=>`레벨 업 Lv ${e}`,more:e=>` (남은 선택 ${e})`,reroll:e=>`다시 뽑기 (${e})`,rerollNone:`다시 뽑기 없음 (보스 첫 클리어 때 충전)`,pick:`한 장을 고르세요`,isNew:`NEW`,evolution:`진화`,full:e=>`보유 ${e}/${e} · 가진 카드만 강화`,levelUp:(e,t)=>`Lv${e} → Lv${t}`,max:`MAX`}),Vo=Object.freeze({colors:{common:`#a9b4c2`,rare:`#4aa3ff`,epic:`#b65cff`,legendary:`#ffc83a`,evolution:`#ff7a3a`},flipSeconds:.5,stagger:.12,flySeconds:.45,auraSeconds:.9,nextDelay:.35,sparks:12,napalm:[1,.42,.08],warning:[1,.22,.12],drone:[.25,.95,1],shield:[.35,.8,1],shieldOpacity:.28,shieldSize:1.9}),Ho=e=>[parseInt(e.slice(1,3),16)/255,parseInt(e.slice(3,5),16)/255,parseInt(e.slice(5,7),16)/255];function Uo(e,n,r,i=Io()){return{install(a){let{context:o,tx:s}=a,{app:c,sim:l,scene:u}=o,d=Vo,f=Bo,m=new Ro(i,Math.random),h=e.hero;m.restore(e);let g=()=>{m.exportState(e)};s.acquire(`cards-control`,()=>{},()=>{});let _=new zo(i.effects,l.pool.slots.length,Math.random),v={...l.c.player},b=()=>{m.mods(_.mods),_.apply(l,v),on.fire=_.mods.burnDps>0,on.weight=+(m.level(`minigun`)>0),r.owned=[...m.levels.keys()]};b(),l.player.hp=l.weapon.hp;let x=l.participant,S={step:e=>{x?.step(e),_.step(e)}};s.acquire(`cards-combat`,()=>{l.participant=S,l.shotHook=_},()=>{l.participant=x,l.shotHook=null,l.shield=0,l.moveScale=1,Object.assign(l.weapon,v),on.fire=!1,on.weight=0});let C=document.createElement(`section`);C.id=`card-hud`,C.setAttribute(`aria-label`,f.title);let w=document.createElement(`div`);w.className=`card-icons`,C.append(w);let T=document.createElement(`section`);T.id=`card-pick`,T.hidden=!0,T.setAttribute(`role`,`dialog`),T.setAttribute(`aria-label`,f.title);let E=document.createElement(`div`);E.className=`card-pick-head`;let D=document.createElement(`strong`),O=document.createElement(`span`);E.append(D,O);let k=document.createElement(`div`);k.className=`card-row`;let A=document.createElement(`button`);A.type=`button`,A.className=`card-reroll`,T.append(E,k,A),document.body.append(C,T),s.own(`cards-dom`,()=>{C.remove(),T.remove()});let j=()=>{w.textContent=``;let e=[...i.evolutions.filter(e=>m.level(e.id)>0).map(e=>({id:e.id,icon:e.icon,name:e.name,color:d.colors.evolution,level:0})),...i.cards.filter(e=>m.level(e.id)>0).map(e=>({id:e.id,icon:e.icon,name:e.name,color:d.colors[e.rarity],level:m.level(e.id)}))];for(let t of e){let e=document.createElement(`span`);if(e.className=`card-icon`,e.style.setProperty(`--rarity`,t.color),e.title=t.name,e.dataset.card=t.id,e.textContent=t.icon,t.level>0){let n=document.createElement(`small`);n.textContent=t.level>=i.maxLevel?f.max:String(t.level),e.append(n)}w.append(e)}},M=``,N=()=>{let e=``;for(let[t,n]of m.levels)e+=`${t}${n}`;e!==M&&(M=e,j())};N();let P=c.root.findByName(`portrait-camera`)?.camera??null,F=!1,I=0,L=0,R=[],ee=-1,z=1,te=e=>{let n=new t(l.player.x,1,l.player.z),r=new t;P===null?(e.x=innerWidth/2,e.y=innerHeight/2):(P.worldToScreen(n,r),e.x=r.x,e.y=r.y)},ne=()=>{let e=m.canReroll();A.textContent=e?f.reroll(m.rerolls):f.rerollNone,A.disabled=!e,A.hidden=i.reroll.max===0},re=()=>{k.textContent=``,R.forEach((e,t)=>{let n=e.evolution,r=n?m.evolution(e.id):m.card(e.id),a=d.colors[e.rarity],o=document.createElement(`button`);o.type=`button`,o.className=`card rarity-${e.rarity}`,o.dataset.card=e.id,o.style.setProperty(`--rarity`,a),o.style.animationDelay=`${(t*d.stagger).toFixed(2)}s`;let s=document.createElement(`span`);s.className=`card-rarity`,s.textContent=n?f.evolution:i.rarities[e.rarity].name;let c=document.createElement(`span`);c.className=`card-art`,c.textContent=r.icon;let l=document.createElement(`strong`);l.className=`card-name`,l.textContent=r.name;let u=document.createElement(`span`);u.className=`card-level`,u.textContent=n?f.evolution:e.level===1?f.isNew:f.levelUp(e.level-1,e.level);let p=document.createElement(`p`);p.className=`card-text`,p.textContent=m.describe(e),o.append(s,c,l,u,p);let h=n?``:m.synergyText(e.id);if(h!==``){let e=document.createElement(`p`);e.className=`card-synergy`,e.textContent=h,o.append(e)}if(e.rarity===`legendary`||n)for(let e=0;e<d.sparks;e++){let e=document.createElement(`i`);e.className=`card-spark`,e.style.left=`${(Math.random()*100).toFixed(0)}%`,e.style.animationDelay=`${(Math.random()*1.6).toFixed(2)}s`,o.append(e)}o.addEventListener(`click`,()=>ae(t,o)),k.append(o)}),ne()},ie=()=>{R=m.offer(h.level),R.length===0?h.takePick():(z=h.level-h.pending+1,F=!0,r.open=!0,r.offers++,l.hold(!0),D.textContent=f.reached(z)+(h.pending>1?f.more(h.pending):``),O.textContent=m.kinds()>=i.maxKinds?`${f.full(i.maxKinds)} · ${f.pick}`:f.pick,T.hidden=!1,T.classList.remove(`leaving`),re())},B={left:0,color:[1,1,1]},ae=(e,t)=>{if(!F||I>0)return;let n=R[e];if(!m.choose(n))return;h.takePick(),r.picks++,b(),N(),g();let i=t.getBoundingClientRect(),a={x:0,y:0};te(a),t.style.setProperty(`--fly-x`,`${(a.x-(i.left+i.width/2)).toFixed(0)}px`),t.style.setProperty(`--fly-y`,`${(a.y-(i.top+i.height/2)).toFixed(0)}px`),t.classList.add(`chosen`),T.classList.add(`leaving`),B.color=Ho(d.colors[n.rarity]),I=d.flySeconds};A.addEventListener(`click`,()=>{!F||I>0||!m.canReroll()||(m.reroll(),r.rerolls++,g(),R=m.offer(h.level),re())}),s.own(`cards-hold`,()=>{l.hold(!1)});let V=[];s.own(`cards-world`,()=>{for(let e=V.length-1;e>=0;e--)V[e].destroy()});let oe=(e,t)=>{let n=new p;return n.useLighting=!1,n.diffuse.set(0,0,0),n.emissive.set(e[0],e[1],e[2]),n.emissiveIntensity=1.8,n.opacity=t,n.blendType=1,n.depthWrite=!1,n.update(),V.push(n),n},se=(e,t)=>{let n=new y(e);return n.addComponent(`render`,{type:`cylinder`,material:t,castShadows:!1}),n.enabled=!1,u.root.addChild(n),V.push(n),n},ce=oe([1,1,1],.55),H=se(`card-aura`,ce),le=Array.from({length:i.effects.napalmPools},(e,t)=>se(`card-napalm-${t}`,oe(d.napalm,.4))),ue=se(`card-orbital-warning`,oe(d.warning,.45)),U=new y(`card-shield`);U.addComponent(`render`,{type:`sphere`,material:oe(d.shield,d.shieldOpacity),castShadows:!1}),U.enabled=!1,u.root.addChild(U),V.push(U);let de=new y(`card-drone`);de.enabled=!1,u.root.addChild(de),V.push(de);let fe=new y(`card-drone-body`);fe.addComponent(`render`,{type:`box`,material:oe([.15,.2,.25],1),castShadows:!1}),fe.setLocalScale(.5,.16,.5),de.addChild(fe);let W=new y(`card-drone-light`);W.addComponent(`render`,{type:`sphere`,material:oe(d.drone,.9),castShadows:!1}),W.setLocalScale(.18,.18,.18),W.setLocalPosition(0,-.1,0),de.addChild(W);let pe=_.eventSeq,me=0,he=()=>{_.eventSeq-pe>128&&(pe=_.eventSeq-128);let e=_.ev,t=_.mods.burnDps>0;for(;pe<_.eventSeq;pe++){let n=pe%128,r=e.x[n],a=e.z[n],o=e.tx[n],s=e.tz[n];switch(e.kind[n]){case $.shot:e.value[n]===0?rn(r+(o-r)*.05,1.15,a+(s-a)*.05,o,1,s,!0,on.weight,!1,t):rn(r,1.05,a,o,1,s,!0,0,!1,t);break;case $.bounce:rn(r,1,a,o,1,s,!0,0,!1,t),J(`sparks`,r,1,a,0,0,.6);break;case $.power:rn(r,1.15,a,o,1,s,!0,2,!0,t);break;case $.crit:J(`sparks`,r,1.2,a,0,0,1.6);break;case $.explode:J(`explosion`,r,0,a,0,0,.9),un(.08);break;case $.burn:J(`smoke`,r,1,a,0,0,.5),J(`sparks`,r,.9,a,0,0,.4);break;case $.heal:J(`heal`,r,1,a,0,0,.8);break;case $.drone:rn(r,i.effects.drone.height,a,o,1,s,!0,0,!0);break;case $.orbitalBlast:J(`explosion`,r,0,a,0,0,1.8),un(.25);break;case $.chain:rn(r,1.2,a,o,1,s,!0,1,!1),J(`sparks`,o,1,s,0,0,.9);break;case $.shieldBlock:J(`sparks`,r,1.1,a,0,0,1.4)}}};return{enemyDied:()=>{},tickEnded:()=>{},render:e=>{if(me+=e,m.revision+h.revision!==ee&&(ee=m.revision+h.revision,N(),n?.markDirty(),r.pending=h.pending),I>0){if(I-=e,I<=0){I=0,F=!1,r.open=!1,T.hidden=!0,k.textContent=``,l.hold(!1),B.left=d.auraSeconds,ce.emissive.set(B.color[0],B.color[1],B.color[2]),ce.update();for(let e=0;e<10;e++){let t=e/10*Math.PI*2;J(`sparks`,l.player.x+Math.cos(t)*.6,1,l.player.z+Math.sin(t)*.6,Math.cos(t),Math.sin(t),.6)}L=d.nextDelay}}else F||(L>0?L-=e:h.pending>0&&l.player.alive&&!l.paused&&ie());if(F&&I===0&&!A.disabled!==m.canReroll()&&ne(),B.left>0){B.left=Math.max(0,B.left-e);let t=1-B.left/d.auraSeconds,n=.8+t*2.6;H.enabled=B.left>0,H.setLocalPosition(l.player.x,.08+t*.6,l.player.z),H.setLocalScale(n,.02,n),ce.opacity=.6*(1-t),ce.update()}else H.enabled&&=!1;he();for(let t=0;t<le.length;t++){let n=_.poolUntil[t]>l.tick,r=le[t];if(r.enabled!==n&&(r.enabled=n),n){let n=i.effects.napalmRadius*2*(.92+.08*Math.sin(me*9+t));r.setLocalPosition(_.poolX[t],.04,_.poolZ[t]),r.setLocalScale(n,.02,n),Math.random()<e*6&&J(`smoke`,_.poolX[t]+(Math.random()-.5)*2,.3,_.poolZ[t]+(Math.random()-.5)*2,0,0,.5)}}let t=_.orbitalAt>l.tick;if(ue.enabled!==t&&(ue.enabled=t),t){let e=i.effects.orbital.radius*2,t=.85+.15*Math.sin(me*16);ue.setLocalPosition(_.orbitalX,.05,_.orbitalZ),ue.setLocalScale(e*t,.02,e*t)}let a=l.shield>0&&l.player.alive;if(U.enabled!==a&&(U.enabled=a),a){let e=d.shieldSize*(.96+.04*Math.sin(me*5));U.setLocalPosition(l.player.x,.9,l.player.z),U.setLocalScale(e,e,e)}de.enabled!==_.droneOn&&(de.enabled=_.droneOn),_.droneOn&&(de.setLocalPosition(_.droneX,i.effects.drone.height+.12*Math.sin(me*3),_.droneZ),de.setLocalEulerAngles(0,me*220%360,0))},snapshot:()=>({extra:{cards:{...r,levels:Object.fromEntries(m.levels),kinds:m.kinds(),rerollCharges:m.rerolls,pickLevel:z,offer:F?R.map(e=>e.id):[],weapon:{...l.weapon},moveScale:l.moveScale,shield:l.shield,held:l.held,effects:{shots:_.shots,crits:_.crits,kills:_.kills,explosions:_.explosions,bounces:_.bounces,pierced:_.pierced,extraHits:_.extraHits,healed:_.healed,burnDamage:Math.round(_.burnDamage),napalmDamage:Math.round(_.napalmDamage),droneShots:_.droneShots,orbitalStrikes:_.orbitalStrikes,chains:_.chains,shields:_.shields,shieldBlocks:l.shieldBlocks}}}})}}}}var Wo=!1;function Go(e,t=$r(),n=Wo){let r=n?new URLSearchParams(e).get(`map`):null,i=t.byId(r??t.runtime.defaultMap);if(i===null)throw Error(`Unknown map ${String(r)}`);return i}function Ko(e,t,n,r){let i=ot(t,e.startZone),a=e.bossZone[0]!==e.startZone[0]||e.bossZone[1]!==e.startZone[1]?ot(t,e.bossZone):{x:i.x+t.size*.4,z:i.z+t.size*.4},o=Array.from({length:r},(e,t)=>({id:`wave-slot-${String(t).padStart(3,`0`)}`,archetype:`rifleman`,x:a.x,z:a.z}));return{status:`S36 map ${e.id}`,enemyCapacity:n,arenaLimit:Math.max(t.halfX,t.halfZ),outposts:[{id:`start-zone`,x:i.x,z:i.z,eligible:!0}],scenarios:{map:o}}}function qo(e){return t=>{t.x<-e.halfX?t.x=-e.halfX:t.x>e.halfX&&(t.x=e.halfX),t.z<-e.halfZ?t.z=-e.halfZ:t.z>e.halfZ&&(t.z=e.halfZ)}}function Jo(e,t){return{install(n){let{sim:r}=n.context,i=ot(t,e.startZone);for(let e=0;e<r.records.length;e++)r.retire(e);return r.player.x=i.x,r.player.z=i.z,{enemyDied:()=>{},tickEnded:()=>{},render:()=>{},snapshot:()=>({map:{id:e.id,grid:[...e.grid],startZone:[...e.startZone],bossZone:[...e.bossZone]}})}}}}function Yo(e){return{install(t){let n=new Ja(Mi.noticeSeconds),{sim:r}=t.context,i=ka(e,window,document);return t.tx.own(`save-session`,()=>{i(),e.dispose()}),{enemyDied:()=>{},tickEnded:()=>{},status:()=>n.status(),render:t=>{n.frame(t,r.paused,e)},snapshot:()=>({save:{outcome:e.outcome,writable:e.writable,notice:e.notice,writes:e.stats.writes,failures:e.stats.failures,migratedFrom:e.migratedFrom}})}}}}async function Xo(e){let t=Ha(e);if(t.save===`off`)return Oa({disabled:!0});let n=ji(),r=Wa(t,n,Mi.loadTimeoutMs);return Oa({channel:n,debounceMs:Mi.debounceSeconds*1e3,loadTimeoutMs:Mi.loadTimeoutMs,open:r.open,now:()=>Date.now(),setTimer:(e,t)=>window.setTimeout(e,t),clearTimer:e=>window.clearTimeout(e)})}async function Zo(e,t){wi(e);let n=$r(),r=Go(t,n),i=n.themes[r.theme],a=at(r,n.runtime.zoneSize),o=document.querySelector(`#loading .loading-text`),s=await wt(void 0,o===null?null:(e,t)=>{t>0&&(o.textContent=`불러오는 중… ${Math.floor(e/t*100)}%`)});Ft(s,[]);let c={...ne.combat,hostiles:He().hostiles},l=Ko(r,a,n.runtime.enemyCapacity,n.runtime.recordSlots),u={...z.movement,arenaLimit:l.arenaLimit},d=await Xo(t),f=To(r,a,d.loaded),p=qo(a),m=s===null?[zn({shadows:0,frames:0}),na()]:[zn({shadows:0,frames:0}),Cn(s,{drawn:0,groups:0,culled:0,hidden:0,frames:0}),hr({live:0,emitted:0}),Gn({shots:0,hits:0,misses:0,numbers:0}),Tr({zones:0,bursts:0,guide:!1}),na(),Xt(Ln,{quality:`high`,active:!1})];return ft(dt([Jo(r,a),Yo(d),yi(r,i,a,{zones:0,boxes:0}),ko(f,d,{waves:0,launched:0,lost:0,clears:0,deaths:0,orbs:0,xp:0,levelUps:0,mapClears:0}),Uo(f,d,{offers:0,picks:0,rerolls:0,open:!1,pending:0,owned:[]}),Xi({returning:()=>f.returning,orbs:()=>f.orbs.collected,zonesEntered:()=>f.run.entered,zonesCleared:()=>f.run.clears},{shown:!1,step:``,finished:!1,skipped:!1}),ir({accessories:{},lasers:0,circles:0,frames:0}),Nr(s,{dropped:0,picked:0,healed:0,active:0}),Si({bursts:0,reused:0,hits:0}),...m,Ti({prewarmed:0,framesLeft:-1}),Ei({cameraLayersBefore:[],cameraLayersAfter:[],uncullable:0})]),{fixture:{fixture:l,scenario:`map`,combat:c},movement:u,constrain:(e,t,n)=>{p(e),f.run.constrain(e,t,n)},enemies:Br({consolidate:ee,bar:re,stats:Vr(`instanced`)}),effects:Ir({live:0,player:0,hostile:0,uploads:0,frames:0}),debugGlobal:`__MAP__`})}export{Zo as prepareMapRoute};