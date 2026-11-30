import * as T from "../vendor/three.module.min.js";
const allowed=new Set(["presentation","projecthub","weeklymom","planner"]);
export function pickOfficeObject(event,canvas,camera,roots){
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return null;
 const pointer=new T.Vector2((event.clientX-rect.left)/rect.width*2-1,1-(event.clientY-rect.top)/rect.height*2);
 const ray=new T.Raycaster();ray.setFromCamera(pointer,camera);
 const hit=ray.intersectObjects(roots,true)[0];if(!hit)return null;
 let o=hit.object;
 while(o){if(allowed.has(o.userData.officeAction))return {type:"route",id:o.userData.officeAction};if(o.userData.agent)return {type:"agent",id:o.userData.agent};o=o.parent;}
 return null;
}
