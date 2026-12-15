import{n as e,r as t}from"./rolldown-runtime-CNC7AqOf.js";import{n,t as r}from"./shaderStore-C5hmi3ce.js";import{r as i}from"./bonesDeclaration-BFIdimGT.js";import{n as a,t as o}from"./bakedVertexAnimation-Cw2iezqg.js";import{t as s}from"./morphTargetsVertexGlobalDeclaration-DsKYoAS5.js";import{t as c}from"./morphTargetsVertexDeclaration-Bc31JCbf.js";import{t as l}from"./morphTargetsVertexGlobal-Dbgdr1aw.js";import{t as u}from"./morphTargetsVertex-DHG6piX8.js";import{r as d}from"./bonesVertex-DPGvSwGK.js";import{r as f}from"./clipPlaneVertex-B7Ah5L7Z.js";import{r as p}from"./clipPlaneVertexDeclaration-CMQ-YQPt.js";import{t as m}from"./logDepthDeclaration-X9NIsbEa.js";import{t as h}from"./instancesDeclaration-FhBu7Gor.js";import{t as g}from"./instancesVertex-DaMCjM5w.js";import{t as _}from"./logDepthVertex-JIWFOM0W.js";var v=t({outlineVertexShader:()=>x}),y,b,x,S=e((()=>{n(),i(),a(),s(),c(),p(),h(),m(),l(),u(),g(),d(),o(),f(),_(),y=`outlineVertexShader`,b=`attribute vec3 position;attribute vec3 normal;
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#include<clipPlaneVertexDeclaration>
uniform float offset;
#include<instancesDeclaration>
uniform mat4 viewProjection;
#ifdef ALPHATEST
varying vec2 vUV;uniform mat4 diffuseMatrix;
#ifdef UV1
attribute vec2 uv;
#endif
#ifdef UV2
attribute vec2 uv2;
#endif
#endif
#include<logDepthDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void)
{vec3 positionUpdated=position;vec3 normalUpdated=normal;
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
vec3 offsetPosition=positionUpdated+(normalUpdated*offset);
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(offsetPosition,1.0);gl_Position=viewProjection*worldPos;
#ifdef ALPHATEST
#ifdef UV1
vUV=vec2(diffuseMatrix*vec4(uvUpdated,1.0,0.0));
#endif
#ifdef UV2
vUV=vec2(diffuseMatrix*vec4(uv2Updated,1.0,0.0));
#endif
#endif
#include<clipPlaneVertex>
#include<logDepthVertex>
}
`,r.ShadersStore[y]||(r.ShadersStore[y]=b),x={name:y,shader:b}}));export{x as n,v as r,S as t};