import{n as e,r as t}from"./rolldown-runtime-CNC7AqOf.js";import{n,t as r}from"./shaderStore-C5hmi3ce.js";import{r as i}from"./bonesDeclaration-BFIdimGT.js";import{n as a,t as o}from"./bakedVertexAnimation-Cw2iezqg.js";import{r as s}from"./bonesVertex-DPGvSwGK.js";import{r as c}from"./clipPlaneVertex-B7Ah5L7Z.js";import{r as l}from"./clipPlaneVertexDeclaration-CMQ-YQPt.js";import{t as u}from"./instancesDeclaration-FhBu7Gor.js";import{n as d,r as f,t as p}from"./vertexColorMixing-qLKIQZcz.js";import{t as m}from"./instancesVertex-DaMCjM5w.js";var h=t({colorVertexShader:()=>v}),g,_,v,y=e((()=>{n(),i(),a(),l(),f(),u(),m(),s(),o(),c(),d(),p(),g=`colorVertexShader`,_=`attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform mat4 view;
#endif
#include<instancesDeclaration>
uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*worldPos;} else {gl_Position=viewProjectionR*worldPos;}
#else
gl_Position=viewProjection*worldPos;
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`,r.ShadersStore[g]||(r.ShadersStore[g]=_),v={name:g,shader:_}}));export{h as n,y as r,v as t};