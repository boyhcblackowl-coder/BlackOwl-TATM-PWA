import * as T from "../vendor/three.module.min.js";
export function createCharacterManager(characters,clipNames){
 const entries=new Map(characters.map(c=>[c.id,{...c,mixer:new T.AnimationMixer(c.root),action:null,mode:null}]));
 function play(id,mode="idle"){
  const e=entries.get(id);if(!e)return false;
  const clip=e.clips.find(c=>c.name===clipNames[mode]);
  if(!clip)return false;if(e.mode===mode)return true;
  const next=e.mixer.clipAction(clip);next.reset().play();if(e.action)e.action.crossFadeTo(next,.25,false);
  e.action=next;e.mode=mode;return true;
 }
 return {play,update(dt){for(const e of entries.values())e.mixer.update(Math.min(dt,.05));},available(id){return entries.get(id)?.clips.map(c=>c.name)||[];},dispose(){for(const e of entries.values()){e.mixer.stopAllAction();e.mixer.uncacheRoot(e.root);}entries.clear();}};
}
