import * as T from "../vendor/three.module.min.js";
import { GLTFLoader } from "./vendor/loaders/GLTFLoader.js";
export function disposeModels(roots){
 const geo=new Set(),mat=new Set(),tex=new Set(),skeletons=new Set();
 for(const root of roots)root?.traverse(o=>{if(o.geometry)geo.add(o.geometry);if(o.skeleton)skeletons.add(o.skeleton);for(const m of (Array.isArray(o.material)?o.material:[o.material]))if(m){mat.add(m);for(const v of Object.values(m))if(v?.isTexture)tex.add(v);}});
 for(const t of tex)t.dispose();for(const m of mat)m.dispose();for(const g of geo)g.dispose();for(const sk of skeletons)sk.dispose();
}
export function validateManifest(m){
 if(m?.version!==1||!m.environment||!Array.isArray(m.characters)||m.characters.length!==4)throw Error("Manifest v1 requires one office and four agents.");
 if(m.characters.map(c=>c.id).sort().join(",")!=="livia,naboya,naomi,yoga")throw Error("Agent IDs must match existing workspace.");
 for(const a of [m.environment,...m.characters]){
  if(!Array.isArray(a.position)||a.position.length!==3||!a.position.every(Number.isFinite)||!Number.isFinite(a.scale)||a.scale<=0||!Number.isFinite(a.rotationY))throw Error("Invalid model transform.");
  if(a.file!==null&&(typeof a.file!=="string"||!/^assets\/[a-zA-Z0-9_/-]+\.glb$/.test(a.file)||a.file.includes("..")))throw Error("Use a local self-contained GLB under assets/.");
 }
 return m;
}
export async function loadOfficeAssets(manifest,{overrides={},onProgress=()=>{}}={}){
 const m=validateManifest(manifest),specs=[["environment",m.environment],...m.characters.map(c=>[c.id,c])],missing=specs.filter(([id,a])=>!overrides[id]&&!a.file).map(([id])=>id);
 if(missing.length)throw Error("Assets not supplied: "+missing.join(", "));
 const roots=[],loaded={};let count=0;
 try{
  for(const [id,a] of specs){
   const file=overrides[id];
   if(file&&(!/\.glb$/i.test(file.name)||file.size>12*1024*1024))throw Error(id+": choose GLB under 12 MB.");
   const url=file?URL.createObjectURL(file):new URL(a.file,import.meta.url).href;
   try{
    const manager=new T.LoadingManager();
    manager.setURLModifier(value=>{if(value===url||value.startsWith("blob:")||value.startsWith("data:"))return value;throw Error("External GLB dependency blocked: "+value);});
    const gltf=await new GLTFLoader(manager).loadAsync(url);
    const root=gltf.scene;roots.push(root);root.position.set(...a.position);root.rotation.y=a.rotationY;root.scale.setScalar(a.scale);
    root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
    if(id!=="environment")root.userData.agent=id;
    else root.traverse(o=>{if(Object.hasOwn(m.hotspots||{},o.name))o.userData.officeAction=m.hotspots[o.name];});
    loaded[id]={root,clips:gltf.animations};onProgress(++count,specs.length,id);
   }finally{if(file)URL.revokeObjectURL(url);}
  }
  return {environment:loaded.environment.root,characters:m.characters.map(c=>({id:c.id,...loaded[c.id]})),dispose(){disposeModels(roots);}};
 }catch(e){disposeModels(roots);throw e;}
}
