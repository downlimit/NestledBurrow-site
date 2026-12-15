import{n as e,r as t}from"./rolldown-runtime-CNC7AqOf.js";import{n,t as r}from"./shaderStore-C5hmi3ce.js";import{f as i,h as a,l as o,n as s,o as c,r as l,t as u}from"./bakedVertexAnimation-BAlgC33R.js";import{t as d}from"./instancesDeclaration-CTHjAnjc.js";import{n as f,r as p,t as m}from"./vertexColorMixing-DzVyrHB9.js";var h=t({colorVertexShaderWGSL:()=>v}),g,_,v,y=e((()=>{n(),a(),l(),c(),p(),d(),s(),i(),u(),o(),f(),m(),g=`colorVertexShader`,_=`attribute position: vec3f;
#ifdef VERTEXCOLOR
attribute color: vec4f;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform view: mat4x4f;
#endif
#include<instancesDeclaration>
uniform viewProjection: mat4x4f;
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vColor: vec4f;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
var colorUpdated: vec4f=vertexInputs.color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
var worldPos: vec4f=finalWorld* vec4f(input.position,1.0);vertexOutputs.position=uniforms.viewProjection*worldPos;
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`,r.ShadersStoreWGSL[g]||(r.ShadersStoreWGSL[g]=_),v={name:g,shader:_}}));export{h as n,y as r,v as t};