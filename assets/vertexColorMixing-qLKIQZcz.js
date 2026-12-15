import{n as e}from"./rolldown-runtime-CNC7AqOf.js";import{n as t,t as n}from"./shaderStore-C5hmi3ce.js";var r,i,a=e((()=>{t(),r=`fogVertexDeclaration`,i=`#ifdef FOG
varying vec3 vFogDistance;
#endif
`,n.IncludesShadersStore[r]||(n.IncludesShadersStore[r]=i)})),o,s,c=e((()=>{t(),o=`fogVertex`,s=`#ifdef FOG
vFogDistance=(view*worldPos).xyz;
#endif
`,n.IncludesShadersStore[o]||(n.IncludesShadersStore[o]=s)})),l,u,d=e((()=>{t(),l=`vertexColorMixing`,u=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
vColor=vec4(1.0);
#ifdef VERTEXCOLOR
#ifdef VERTEXALPHA
vColor*=colorUpdated;
#else
vColor.rgb*=colorUpdated.rgb;
#endif
#endif
#ifdef INSTANCESCOLOR
vColor*=instanceColor;
#endif
#endif
`,n.IncludesShadersStore[l]||(n.IncludesShadersStore[l]=u)}));export{c as n,a as r,d as t};