import * as T from "../vendor/three.module.min.js";
import {loadOfficeAssets,validateManifest} from "./office-scene-loader.js";
import {createCharacterManager} from "./office-characters.js";
const IDs=["naboya","yoga","livia","naomi"];
const REQUIRED=["BO_PRESENTATION","BO_MEETING","BO_LIBRARY",...IDs.map(id=>"BO_MONITOR_"+id.toUpperCase())];
const ROUTES={BO_PRESENTATION:"presentation",BO_MEETING:"weeklymom",BO_LIBRARY:"projecthub",BO_LOUNGE:"projecthub",...Object.fromEntries(IDs.map(id=>["BO_MONITOR_"+id.toUpperCase(),"planner"]))};
export async function prepareHQ({manifest,overrides={},onProgress=()=>{}}){
 const m=validateManifest(manifest);
 const pack=await loadOfficeAssets({...m,hotspots:ROUTES},{overrides,onProgress});
 let manager;const scene=new T.Scene();
 try{
  const chars=IDs.map(id=>pack.characters.find(c=>c.id===id));
  for(const c of chars){
   let skinned=false;c.root.traverse(o=>{if(o.isSkinnedMesh)skinned=true;});
   if(!skinned)throw Error(c.id+": rigged humanoid required");
   for(const mode of ["idle","typing"]){if(!c.clips.some(clip=>clip.name===m.clips?.[mode]&&clip.duration>0&&clip.tracks.length))throw Error(c.id+": missing "+(m.clips?.[mode]||mode));}
  }
  const hotspots=[];pack.environment.traverse(o=>{if(o.userData.officeAction){let mesh=false;o.traverse(n=>{if(n.isMesh)mesh=true;});if(mesh)hotspots.push(o);}});
  const missing=REQUIRED.filter(name=>!hotspots.some(o=>o.name===name));if(missing.length)throw Error("Missing clickable nodes: "+missing.join(", "));
  scene.background=new T.Color(0x201e1a);
  scene.add(pack.environment,...chars.map(c=>c.root));
  const ambient=new T.HemisphereLight(0xfff0df,0x817364,1.65);scene.add(ambient);
  const key=new T.DirectionalLight(0xfff1dc,2.2);key.position.set(-6,10,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.1,far:35});key.shadow.normalBias=.025;scene.add(key);
  const fill=new T.DirectionalLight(0xe3edff,.9);fill.position.set(6,6,-4);scene.add(fill);
  manager=createCharacterManager(chars,m.clips);
  chars.forEach((c,i)=>{c.root.userData.agent=i;manager.play(c.id,"idle");});
  manager.update(0);scene.updateMatrixWorld(true);
  const positions=chars.map(c=>{const p=c.root.getWorldPosition(new T.Vector3());return {x:p.x,z:p.z};});
  const selection=positions.map(p=>{const ring=new T.Mesh(new T.RingGeometry(.62,.65,48),new T.MeshBasicMaterial({color:0xd7b779,side:T.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.set(p.x,.025,p.z);ring.visible=false;scene.add(ring);return ring;});
  let last=0;
  return {scene,targets:chars.map(c=>c.root),hotspots,selection,positions,
    labelAnchor(i){const c=chars[i];const bounds=new T.Box3().setFromObject(c.root);if(bounds.isEmpty())return new T.Vector3(positions[i].x,1.8,positions[i].z);return new T.Vector3(positions[i].x,bounds.max.y+.22,positions[i].z);},
    tick(t,statusOf){for(let i=0;i<chars.length;i++)manager.play(chars[i].id,statusOf(i)==="Demo working"?"typing":"idle");manager.update(last?Math.min(.05,Math.max(0,(t-last)/1000)):0);last=t;},
    dispose(){manager.dispose();pack.dispose();for(const ring of selection){ring.geometry.dispose();ring.material.dispose();}key.shadow.map?.dispose();}
  };
 }catch(e){manager?.dispose();pack.dispose();throw e;}
}
