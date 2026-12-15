import{n as e,r as t}from"./rolldown-runtime-CNC7AqOf.js";import{n,t as r}from"./shaderStore-C5hmi3ce.js";import{r as i}from"./bonesDeclaration-BFIdimGT.js";import{n as a,t as o}from"./bakedVertexAnimation-Cw2iezqg.js";import{t as s}from"./morphTargetsVertexGlobalDeclaration-DsKYoAS5.js";import{t as c}from"./morphTargetsVertexDeclaration-Bc31JCbf.js";import{t as l}from"./morphTargetsVertexGlobal-Dbgdr1aw.js";import{t as u}from"./morphTargetsVertex-DHG6piX8.js";import{r as d}from"./bonesVertex-DPGvSwGK.js";import{r as f}from"./clipPlaneVertex-B7Ah5L7Z.js";import{r as p}from"./clipPlaneVertexDeclaration-CMQ-YQPt.js";import{r as m}from"./helperFunctions-DpkT7aTU.js";import{n as h,t as g}from"./meshUboDeclaration-COXp5V2m.js";import{t as _}from"./instancesVertex-DaMCjM5w.js";var v=t({shadowMapVertexMetric:()=>x}),y,b,x,S=e((()=>{n(),y=`shadowMapVertexMetric`,b=`#if SM_USEDISTANCE==1
vPositionWSM=worldPos.xyz;
#endif
#if SM_DEPTHTEXTURE==1
#ifdef IS_NDC_HALF_ZRANGE
#define BIASFACTOR 0.5
#else
#define BIASFACTOR 1.0
#endif
#ifdef USE_REVERSE_DEPTHBUFFER
gl_Position.z-=biasAndScaleSM.x*gl_Position.w*BIASFACTOR;
#else
gl_Position.z+=biasAndScaleSM.x*gl_Position.w*BIASFACTOR;
#endif
#endif
#if defined(SM_DEPTHCLAMP) && SM_DEPTHCLAMP==1
zSM=gl_Position.z;gl_Position.z=0.0;
#elif SM_USEDISTANCE==0
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetricSM=(-gl_Position.z+depthValuesSM.x)/depthValuesSM.y+biasAndScaleSM.x;
#else
vDepthMetricSM=(gl_Position.z+depthValuesSM.x)/depthValuesSM.y+biasAndScaleSM.x;
#endif
#endif
`,r.IncludesShadersStore[y]||(r.IncludesShadersStore[y]=b),x={name:y,shader:b}})),C,w,T=e((()=>{n(),C=`sceneVertexDeclaration`,w=`uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
uniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;
`,r.IncludesShadersStore[C]||(r.IncludesShadersStore[C]=w)})),E,D,O=e((()=>{n(),E=`meshVertexDeclaration`,D=`uniform mat4 world;uniform float visibility;
`,r.IncludesShadersStore[E]||(r.IncludesShadersStore[E]=D)})),k,A,j=e((()=>{n(),T(),O(),k=`shadowMapVertexDeclaration`,A=`#include<sceneVertexDeclaration>
#include<meshVertexDeclaration>
`,r.IncludesShadersStore[k]||(r.IncludesShadersStore[k]=A)})),M,N,P=e((()=>{n(),h(),g(),M=`shadowMapUboDeclaration`,N=`layout(std140,column_major) uniform;
#include<sceneUboDeclaration>
#include<meshUboDeclaration>
`,r.IncludesShadersStore[M]||(r.IncludesShadersStore[M]=N)})),F,I,L=e((()=>{n(),F=`shadowMapVertexExtraDeclaration`,I=`#if SM_NORMALBIAS==1
uniform vec3 lightDataSM;
#endif
uniform vec3 biasAndScaleSM;uniform vec2 depthValuesSM;varying float vDepthMetricSM;
#if SM_USEDISTANCE==1
varying vec3 vPositionWSM;
#endif
#if defined(SM_DEPTHCLAMP) && SM_DEPTHCLAMP==1
varying float zSM;
#endif
`,r.IncludesShadersStore[F]||(r.IncludesShadersStore[F]=I)})),R,z,B=e((()=>{n(),R=`shadowMapVertexNormalBias`,z=`#if SM_NORMALBIAS==1
#if SM_DIRECTIONINLIGHTDATA==1
vec3 worldLightDirSM=normalize(-lightDataSM.xyz);
#else
vec3 directionToLightSM=lightDataSM.xyz-worldPos.xyz;vec3 worldLightDirSM=normalize(directionToLightSM);
#endif
float ndlSM=dot(vNormalW,worldLightDirSM);float sinNLSM=sqrt(1.0-ndlSM*ndlSM);float normalBiasSM=biasAndScaleSM.y*sinNLSM;worldPos.xyz-=vNormalW*normalBiasSM;
#endif
`,r.IncludesShadersStore[R]||(r.IncludesShadersStore[R]=z)})),V=t({shadowMapVertexShader:()=>W}),H,U,W,G=e((()=>{n(),i(),a(),s(),c(),m(),j(),P(),L(),p(),l(),u(),_(),d(),o(),B(),S(),f(),H=`shadowMapVertexShader`,U=`attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#ifdef INSTANCES
attribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;
#endif
#include<helperFunctions>
#include<__decl__shadowMapVertex>
#ifdef ALPHATEXTURE
varying vec2 vUV;uniform mat4 diffuseMatrix;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#endif
#include<shadowMapVertexExtraDeclaration>
#include<clipPlaneVertexDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void)
{vec3 positionUpdated=position;
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#ifdef NORMAL
vec3 normalUpdated=normal;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);
#ifdef NORMAL
mat3 normWorldSM=mat3(finalWorld);
#if defined(INSTANCES) && defined(THIN_INSTANCES)
vec3 vNormalW=normalUpdated/vec3(dot(normWorldSM[0],normWorldSM[0]),dot(normWorldSM[1],normWorldSM[1]),dot(normWorldSM[2],normWorldSM[2]));vNormalW=normalize(normWorldSM*vNormalW);
#else
#ifdef NONUNIFORMSCALING
normWorldSM=transposeMat3(inverseMat3(normWorldSM));
#endif
vec3 vNormalW=normalize(normWorldSM*normalUpdated);
#endif
#endif
#include<shadowMapVertexNormalBias>
gl_Position=viewProjection*worldPos;
#include<shadowMapVertexMetric>
#ifdef ALPHATEXTURE
#ifdef UV1
vUV=vec2(diffuseMatrix*vec4(uvUpdated,1.0,0.0));
#endif
#ifdef UV2
vUV=vec2(diffuseMatrix*vec4(uv2Updated,1.0,0.0));
#endif
#endif
#include<clipPlaneVertex>
}`,r.ShadersStore[H]||(r.ShadersStore[H]=U),W={name:H,shader:U}}));export{x as a,S as i,W as n,v as o,V as r,G as t};