(function officeModule(){
"use strict";
const people=[
 {id:"naboya",name:"Naboya",role:"TA & TM Manager",job:"AI Coordinator",color:"#283243",hair:"#30261e",skin:"#dca77d",x:-2.55,z:-1.82,scope:"Executive summary, strategic planning, KPI dan koordinasi tim.",links:[["Main Dashboard","overview"],["Weekly MoM","weeklymom"]]},
 {id:"yoga",name:"Yoga",role:"TA & TM Jr. Manager",job:"AI Controller",color:"#e1e4e8",hair:"#292420",skin:"#c99470",x:2.55,z:-1.82,scope:"Recruitment fulfillment, outstanding request dan validasi data.",links:[["Talent Acquisition","recruitment"],["Project Team","projecthub"]]},
 {id:"livia",name:"Livia",role:"TA & TM Supervisor",job:"AI Operations",color:"#c8a790",hair:"#493024",skin:"#d9a27f",x:-2.55,z:1.65,scope:"Recruitment, employer branding, employee engagement dan program.",links:[["Employer Branding","branding"],["People Culture","culture"],["Program Planner","planner"]]},
 {id:"naomi",name:"Naomi",role:"TA & TM Sr. Staff",job:"AI Data Specialist",color:"#e7d8c3",hair:"#352820",skin:"#d5a481",x:2.55,z:1.65,scope:"Data collection, talent pool, rekap dan administrasi recruitment.",links:[["Talent Acquisition","recruitment"],["Project Team","projecthub"]]}
];
function makeScene(T,people,logoImage){
 const scene=new T.Scene();scene.background=new T.Color(0x201e1a);
 const mats=new Map(),geos=new Map();
 function mat(color,roughness=.7,metalness=0){const k=[color,roughness,metalness].join("/");if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color,roughness,metalness}));return mats.get(k);}
 function mesh(g,m,parent,x=0,y=0,z=0){const a=new T.Mesh(g,m);a.position.set(x,y,z);a.castShadow=true;a.receiveShadow=true;parent.add(a);return a;}
 function roundedGeo(w,h,d,r){const key=[w,h,d,r].join("/");if(geos.has(key))return geos.get(key);r=Math.min(r,w*.24,h*.24,d*.24);const sh=new T.Shape();const x=w/2-r,y=h/2-r;sh.moveTo(-x,-y);sh.lineTo(x,-y);sh.lineTo(x,y);sh.lineTo(-x,y);sh.closePath();const g=new T.ExtrudeGeometry(sh,{depth:d-2*r,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:r,bevelThickness:r,curveSegments:4});g.translate(0,0,-(d-2*r)/2);geos.set(key,g);return g;}
 function box(p,x,y,z,w,h,d,c,r=.035,m=null){return mesh(roundedGeo(w,h,d,r),m||mat(c),p,x,y,z);}
 const sphere=new T.SphereGeometry(1,24,16),cyl=new T.CylinderGeometry(1,1,1,24),cone=new T.CylinderGeometry(.73,1,1,24);
 function ell(p,x,y,z,rx,ry,rz,c,m=null){const a=mesh(sphere,m||mat(c),p,x,y,z);a.scale.set(rx,ry,rz);return a;}
 function cylinder(p,x,y,z,r,h,c,taper=false,m=null){const a=mesh(taper?cone:cyl,m||mat(c),p,x,y,z);a.scale.set(r,h,r);return a;}
 function group(p,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);p.add(g);return g;}
 function texture(draw,w=512,h=512){const c=document.createElement("canvas");c.width=w;c.height=h;const a=c.getContext("2d");draw(a,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}
 const woodTex=texture((a,w,h)=>{
  a.fillStyle="#8c694c";a.fillRect(0,0,w,h);
  for(let i=0;i<600;i++){const yy=(i*73.618)%h;const n=Math.sin(i*12.9898)*43758.5453;const r=n-Math.floor(n);a.strokeStyle=i%3===0?"rgba(45,25,16,"+(.05+r*.13)+")":"rgba(210,170,126,"+(.04+r*.12)+")";a.lineWidth=.35+r*1.4;a.beginPath();a.moveTo(0,yy);a.bezierCurveTo(w*.32,yy+Math.sin(i*.71)*5,w*.68,yy+Math.cos(i*.39)*7,w,yy+Math.sin(i*.27)*3);a.stroke();}
 },1024,512);
 const wood=new T.MeshStandardMaterial({map:woodTex,roughness:.48,color:0xffffff});
 const floorTex=texture((a,w,h)=>{
  a.fillStyle="#77726b";a.fillRect(0,0,w,h);
  for(let j=0;j<8;j++)for(let i=-1;i<13;i++){const tw=w/12,th=h/8,xx=(i+(j%2)*.5)*tw,yy=j*th;const base=[156,164,170,160][((i+13)*7+j*3)%4];a.fillStyle="rgb("+base+","+(base-4)+","+(base-10)+")";a.fillRect(xx+1,yy+1,tw-2,th-2);
    a.save();a.beginPath();a.rect(xx+1,yy+1,tw-2,th-2);a.clip();
    for(let k=0;k<42;k++){const x=xx+((k*17.37+j*13)%tw),y=yy+((k*31.21+i*7+tw*100)%th);a.fillStyle=k%2?"#ffffff10":"#3b352b12";a.fillRect(x,y,2+k%3,1+k%2);}a.restore();
  }
 },1024,768);
 const floorM=new T.MeshStandardMaterial({map:floorTex,roughness:.63});
 const textile=texture((a,w,h)=>{a.fillStyle="#8b8985";a.fillRect(0,0,w,h);for(let i=0;i<w;i+=4){a.fillStyle="#ffffff18";a.fillRect(i,0,1,h);}for(let i=0;i<h;i+=4){a.fillStyle="#17171720";a.fillRect(0,i,w,1);}},256,256);
 const fabric=new T.MeshStandardMaterial({color:0x9a8d7c,map:textile,roughness:.94});
 const chairFabric=new T.MeshStandardMaterial({color:0x454548,map:textile,roughness:.93});
 const steel=new T.MeshStandardMaterial({color:0x545354,roughness:.36,metalness:.42});
 const floorG=new T.PlaneGeometry(12.8,8.8);floorG.rotateX(-Math.PI/2);mesh(floorG,floorM,scene,0,.045,0).castShadow=false;
 box(scene,0,-.15,0,13.05,.34,9.05,0x6e6559,.09);
 const wall=0xd2cabd,trim=0x806b52,black=0x242322,gold=0xc4a16a;
 box(scene,0,1.27,-4.36,13.0,2.55,.19,wall,.035);
 box(scene,-6.42,.92,-.02,.2,1.84,8.65,wall,.035);
 box(scene,6.42,.35,-.02,.2,.7,8.65,wall,.035);
 box(scene,0,.21,4.4,13,.42,.15,wall,.025);
 box(scene,0,.12,-4.2,12.75,.20,.12,trim);box(scene,-6.27,.11,0,.1,.17,8.5,trim);
 box(scene,0,2.54,-4.34,13.1,.10,.24,0x4c4540);box(scene,-6.42,1.84,0,.24,.10,8.7,0x4c4540);
 // Walnut slats and acoustic wall panels.
 for(let i=0;i<25;i++)box(scene,-3+i*.25,1.33,-4.19,.095,2.36,.105,0x806047,.012,wood);
 for(const x of [-5.1,5.1]){box(scene,x,1.56,-4.20,1.73,1.47,.055,0x4f4940,.025);box(scene,x,1.56,-4.16,1.62,1.36,.035,0x9e9587,.012,fabric);}
 for(const z of [-2.4,.15,2.7]){box(scene,-6.285,.91,z,.045,1.47,2.32,0xb8b0a3,.018);box(scene,-6.252,.91,z,.03,1.32,2.17,0xaaa398,.018);}
 for(const x of [-1.79,1.79])box(scene,x,1.40,-3.985,.035,1.87,.035,gold,.004);
 for(const y of [.47,2.33])box(scene,0,y,-3.985,3.61,.035,.035,gold,.004);
 box(scene,0,1.40,-4.05,3.46,1.77,.12,black,.055);
 const logo=texture((a,w,h)=>{a.fillStyle="#24211e";a.fillRect(0,0,w,h);if(logoImage){const height=225,width=height*logoImage.naturalWidth/logoImage.naturalHeight;a.drawImage(logoImage,(w-width)/2,12,width,height);}a.fillStyle="#d7b97c";a.textAlign="center";a.font="bold 34px sans-serif";a.fillText("BLACK OWL",w/2,281);a.font="15px sans-serif";a.fillText("I N D O N E S I A",w/2,307);},660,336);
 const sign=mesh(new T.PlaneGeometry(3.30,1.68),new T.MeshBasicMaterial({map:logo}),scene,0,1.40,-3.982);sign.castShadow=false;
 const glow=new T.MeshStandardMaterial({color:0xf9dca0,emissive:0xe7a955,emissiveIntensity:2,roughness:.5});
 box(scene,0,2.3,-4.0,5.85,.055,.09,gold,.012,glow);
 function plant(x,z,s=1){const p=group(scene,x,.05,z);p.scale.setScalar(s);cylinder(p,0,.28,0,.33,.56,0xa08b75,true);cylinder(p,0,.56,0,.31,.04,0x403a30);for(let i=0;i<9;i++){const a=i*2.39996,rad=.15+(i%3)*.11;const leaf=ell(p,Math.cos(a)*rad,.85+(i%4)*.12,Math.sin(a)*rad,.12,.42,.20,[0x376b43,0x57834b,0x749858][i%3]);leaf.rotation.z=-Math.cos(a)*.7;leaf.rotation.x=Math.sin(a)*.7;}return p;}
 plant(-5.76,-2.82,1.08);plant(5.77,-3.18,1.15);plant(-5.78,3.65,.9);plant(5.87,3.65,.8);
 const shelf=group(scene,-4.5,.05,-3.83);box(shelf,0,.9,0,1.72,1.8,.50,0x866343,.035,wood);for(let j=0;j<3;j++){box(shelf,0,.22+j*.51,.06,1.6,.065,.49,0xb18b59,.015,wood);for(let i=0;i<8;i++){const book=box(shelf,-.69+i*.19,.39+j*.51,.18,.13,.27+(i%3)*.04,.24,[0x7e3940,0x4e7180,0xc6a25b,0x617a5c,0xddd0bc][i%5],.012);if(i===7)book.rotation.z=-.16;}}
 // Lounge with upholstered cushions, rug, coffee table, water dispenser.
 const rug=mesh(new T.PlaneGeometry(2.55,2.9),fabric,scene,5.02,.06,1.63);rug.rotation.x=-Math.PI/2;rug.castShadow=false;
 const sofa=group(scene,5.75,.05,1.55);
 box(sofa,0,.23,0,1.12,.30,2.18,0x726c62,.055,fabric);
 box(sofa,.47,.72,0,.24,.91,2.16,0x726c62,.07,fabric);
 for(let i=0;i<3;i++){box(sofa,-.11,.46,-.67+i*.67,.84,.19,.64,0x726c62,.065,fabric);const back=box(sofa,.30,.78,-.67+i*.67,.27,.55,.63,0x726c62,.07,fabric);back.rotation.z=-.10;}
 for(const z of [-1.02,1.02]){box(sofa,-.05,.62,z,1.05,.39,.20,0x726c62,.055,fabric);for(const x of [-.37,.37])cylinder(sofa,x,.075,z*.88,.035,.15,black,false,steel);}
 const pillow=box(sofa,-.02,.78,-.57,.22,.41,.45,0xb58d53,.07);pillow.rotation.z=.18;
 cylinder(scene,4.68,.17,1.70,.43,.22,black);cylinder(scene,4.68,.37,1.70,.55,.10,0x987451,false,wood);box(scene,4.58,.46,1.7,.3,.045,.23,0xe4d7bf,.01);
 const cooler=group(scene,0,.05,.03);box(cooler,0,.42,0,.53,.84,.53,0xc1c5c9,.06);box(cooler,0,.65,.28,.36,.20,.05,0x64798c,.02);const water=new T.MeshStandardMaterial({color:0x5595bc,roughness:.27,metalness:.05});cylinder(cooler,0,1.04,0,.23,.50,0x5595bc,false,water);ell(cooler,0,1.3,0,.23,.09,.23,0x5595bc,water);for(const yy of [.9,1.05,1.2])cylinder(cooler,0,yy,0,.238,.035,0x8dbdd1);
 const characters=[],heads=[],targets=[],selection=[];const hotspots=[sign,shelf,sofa];sign.userData.officeAction='presentation';shelf.userData.officeAction='projecthub';sofa.userData.officeAction='weeklymom';
 function makeHead(p,parent){const h=group(parent,0,1.67,0);h.scale.set(.76,.79,.75);const hair=p.hair,skin=p.skin;
  ell(h,0,0,0,.32,.37,.29,skin);ell(h,0,-.13,.08,.265,.22,.25,skin);
  for(const side of [-1,1]){ell(h,side*.309,-.025,0,.068,.115,.065,skin);ell(h,side*.313,-.025,.041,.038,.064,.028,0xb87762);ell(h,side*.116,.025,.258,.052,.026,.026,0xf5e9da);ell(h,side*.116,.022,.278,.020,.022,.010,0x302823);ell(h,side*.111,.030,.288,.005,.005,.005,0xffffff);const brow=ell(h,side*.12,.115,.252,.068,.018,.025,hair);brow.rotation.z=side*-.10;ell(h,side*.175,-.095,.218,.045,.024,.015,skin);}
  ell(h,0,-.055,.289,.043,.072,.050,skin);ell(h,0,-.161,.264,.066,.009,.011,0x8f5147);ell(h,0,-.174,.261,.057,.012,.012,0xb87566);
  ell(h,0,.18,-.025,.338,.23,.30,hair);
  if(p.id==="naboya"){for(let k=0;k<5;k++){const tuft=ell(h,-.23+k*.10,.29+(k%2)*.03,.10-k*.025,.10,.135,.17,hair);tuft.rotation.z=-.55;}for(const side of [-1,1]){const ring=mesh(new T.TorusGeometry(.084,.013,8,24),mat(0x28252a,.4),h,side*.116,.035,.316);ring.scale.y=.80;}box(h,0,.035,.316,.073,.025,.025,0x25242a,.006);}
  else if(p.id==="yoga"){for(let k=0;k<5;k++){const tuft=ell(h,-.22+k*.09,.24,.16-k*.019,.085,.13,.14,hair);tuft.rotation.z=-.25;}}
  else if(p.id==="livia"){ell(h,0,-.035,-.16,.34,.42,.23,hair);for(const side of [-1,1])for(let k=0;k<3;k++){const wave=ell(h,side*(.27+Math.sin(k)*.024),.06-k*.17,-.03,.10,.18,.14,hair);wave.rotation.z=side*.13;}}
  else {ell(h,0,.31,-.17,.19,.18,.18,hair);ell(h,-.18,.18,.15,.13,.19,.11,hair).rotation.z=-.50;ell(h,.22,.12,.12,.07,.18,.08,hair).rotation.z=.35;}
  return h;
 }
 function desk(p,i){
  const station=group(scene,p.x,.05,p.z),avatar=group(station,0,0,-.28);station.userData.agent=i;
  const selectedM=new T.MeshStandardMaterial({color:0xd3a556,emissive:0xd3a556,emissiveIntensity:.12,roughness:.5});
  const ring=mesh(new T.RingGeometry(1.12,1.16,64),selectedM,station,0,.014,.06);ring.rotation.x=-Math.PI/2;ring.scale.set(1.25,.9,1);ring.visible=i===0;selection.push(ring);
  // Proportionate task chair, woven seat and metal rolling base.
  const chair=group(station,0,0,-.45);
  cylinder(chair,0,.25,0,.055,.39,0x444345,false,steel);
  for(let k=0;k<5;k++){const a=k*Math.PI*2/5;const leg=box(chair,Math.sin(a)*.21,.085,Math.cos(a)*.21,.055,.055,.43,0x444345,.008,steel);leg.rotation.y=a;const wheel=cylinder(chair,Math.sin(a)*.40,.065,Math.cos(a)*.40,.064,.065,0x252525);wheel.rotation.z=Math.PI/2;}
  box(chair,0,.51,0,.70,.105,.66,0x353638,.045,chairFabric);
  const back=box(chair,0,.91,-.30,.65,.74,.105,0x353638,.065,chairFabric);back.rotation.x=-.10;
  box(chair,0,.71,-.235,.53,.15,.07,0x292929,.025);
  for(const side of [-1,1]){box(chair,side*.37,.66,.02,.035,.25,.045,0x444345,.008,steel);box(chair,side*.37,.78,.04,.105,.05,.35,0x303030,.018);}
  // Seated figure with more natural proportions and keyboard posture.
  function limb(parent,a,b,rx,rz,color){const v=new T.Vector3(...a),w=new T.Vector3(...b),dir=w.clone().sub(v),mid=v.clone().add(w).multiplyScalar(.5);const part=ell(parent,mid.x,mid.y,mid.z,rx,dir.length()*.59,rz,color);part.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return part;}
  const pants=i===0?0x25272b:i===2?0x534b43:0x383a3b;
  ell(avatar,0,.64,.02,.255,.16,.18,pants);
  ell(avatar,0,1.02,-.02,.255,.39,.17,p.color);
  ell(avatar,0,1.27,-.01,.285,.15,.16,p.color);
  cylinder(avatar,0,1.45,0,.078,.18,p.skin);
  box(avatar,0,1.24,.145,.10,.28,.018,i===0?0x171a1d:0xe6ded2,.01);
  for(const side of [-1,1]){
    const lapel=box(avatar,side*.085,1.25,.158,.075,.20,.02,i===0?0x383b3f:p.color,.008);lapel.rotation.z=side*-.26;
    limb(avatar,[side*.135,.62,.015],[side*.145,.59,.48],.105,.105,pants);
    limb(avatar,[side*.145,.59,.48],[side*.145,.14,.52],.083,.083,pants);
    ell(avatar,side*.145,.11,.60,.095,.065,.17,0x242424);
  }
  if(i!==0){const l=box(avatar,0,1.11,.166,.023,.23,.012,0x5b5549,.004);l.rotation.z=.12;box(avatar,.018,1.01,.177,.072,.084,.012,0xe7dfd0,.005);}
  const arms=[];
  for(const side of [-1,1]){
    const a=group(avatar,side*.25,1.27,0);
    limb(a,[0,0,0],[side*.022,-.20,.15],.085,.081,p.color);
    limb(a,[side*.022,-.20,.15],[-side*.10,-.19,.51],.062,.065,p.color);
    ell(a,-side*.10,-.19,.54,.062,.041,.061,p.skin);
    for(let n=0;n<4;n++)ell(a,-side*.10-.038+n*.025,-.19,.60,.011,.018,.047,p.skin);
    arms.push(a);
  }
  const head=makeHead(p,avatar);head.rotation.y=.14;heads.push(head);characters.push({avatar,head,arms});targets.push(station);
  const deskZ=.62,deskW=i===0?2.75:2.50;
  for(const s of [-1,1])for(const z of [.16,1.08])box(station,s*(deskW/2-.19),.48,z,.105,.92,.105,0x353c44,.009,steel);
  box(station,0,.98,deskZ,deskW,.085,1.22,0x806047,.023,wood);box(station,0,.88,deskZ,deskW-.23,.055,1.09,0x4a4036,.012);box(station,0,.935,1.23,deskW-.06,.015,.012,gold,.003);
  if(i===0){box(station,0,.81,1.11,deskW-.30,.055,.055,gold,.01,glow);}
  box(station,deskW/2-.36,.46,.72,.46,.75,.82,0x595a58,.045);for(let j=0;j<3;j++){box(station,deskW/2-.36,.24+j*.22,1.143,.40,.18,.035,0x77736b,.018);box(station,deskW/2-.36,.24+j*.22,1.17,.12,.025,.035,gold,.01);}
  // Monitor shifted sideways so the character's face is unobstructed.
  const mon=group(station,.54,1.03,.76);mon.userData.officeAction='planner';mon.rotation.y=-.15;box(mon,0,.036,0,.56,.07,.37,black,.035);box(mon,0,.24,0,.095,.37,.095,0x5d6266,.02);box(mon,0,.53,0,1.03,.65,.045,0x272727,.016);box(mon,0,.53,-.028,.98,.60,.008,0x22313a,.006,new T.MeshStandardMaterial({color:0x344c52,emissive:0x223b3e,emissiveIntensity:.30,roughness:.38}));box(mon,0,.53,.028,.13,.07,.006,gold,.004);
  box(station,0,1.047,.35,.67,.035,.22,0x39414b,.018);for(let a=0;a<3;a++)for(let b=0;b<10;b++)box(station,-.28+b*.061,1.071,.28+a*.057,.045,.009,.039,0x737b84,.002);
  ell(station,.52,1.07,.35,.078,.037,.10,0x353b44);box(station,-.64,1.047,.82,.46,.045,.33,0xe9d9bc,.012);box(station,-.65,1.079,.80,.37,.024,.30,i===0?0x464747:0x8c695e,.012);
  box(station,-.30,1.034,.91,.33,.024,.22,0xeee5d6,.006);box(station,-.31,1.051,.91,.28,.010,.17,0xe2d9c9,.003);cylinder(station,-.93,1.13,.42,.09,.18,i===3?0xa77f72:0x4b4844);cylinder(station,-.93,1.225,.42,.073,.008,0x5c4031);
  cylinder(station,-.98,1.13,.99,.13,.17,0xb2a28a,true);for(let k=0;k<5;k++){const a=k*2.4;const leaf=ell(station,-.98+Math.cos(a)*.10,1.29+(.02*(k%3)),.99+Math.sin(a)*.10,.07,.14,.08,0x577f4d);leaf.rotation.z=-Math.cos(a)*.50;}
 }
 people.forEach(desk);
 const hemi=new T.HemisphereLight(0xf0eee7,0x756454,1.65);scene.add(hemi);
 const sun=new T.DirectionalLight(0xffeee0,2.45);sun.position.set(-6,9,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:.5,far:28});sun.shadow.bias=-.00025;sun.shadow.normalBias=.025;sun.shadow.radius=4;scene.add(sun);
 const fill=new T.DirectionalLight(0xd0dfeb,1.05);fill.position.set(7,6,-4);scene.add(fill);
 const warm=new T.PointLight(0xffcf92,7,6,2);warm.position.set(0,2.35,-3.7);scene.add(warm);
 return {scene,characters,heads,targets,selection,hotspots};
}
const PREMIUM_PORTRAITS=["data:image/webp;base64,UklGRvAEAABXRUJQVlA4IOQEAADQHACdASqAAIAAPulorU8pJiSiKZa76SAdCWUA1Z3NnH1AEcvqu5q/l7fMmr/3PjDXR4RK3/599modrIaZ8DyZLXcUbYduxkD7MpK4RjX9h8TUECFZCv/XY/C2LOMIPZybb1VRjHN2A8lDAQ1scKdErnmOqxbo1luP8fZZ8m3zW6eQhAm4wwXqe35SUN4eaUTLrZlfHEEH8vNf5Dmvcs+BcSqzYlYaRKnFSOc9JW2f2Ie820lV5gsrcX6MfXBuwS3EKRu+v1FOBVHXvUiinU+SSwSwjr0WIBbV5VsrOJ9wL9N8tIz+hsJgQtjvki3ZIAD+7qFhOnbjAOXMaLZSTH2+su0JBokIqQISYgvE+DgR8FURrAjKsL5H+p44yym+XKj1GDZdPwYHZXHx80woe7sBvKXxatxnKpQf8239Kfw1cGtqOJ+e9ereWrNcVUjfkCRWxh1d6Hjd59vTSbFT+RpbipVm/sfT2J4P6dDnkUfyRPVimYqldEBVP2HaFebo1dC4y3r6trPBW/j9l6oUu4hgQp0RCZI5dLdMiMU3AsUvEsUjKUgOTzJvxMnJIT2qL2Sz7hpHNint9e5rcKRYI7+sELPBKnOJfeWOmlGnfFrqkwlDFpdFPKROWbyxw2OqiuLhBdxI0CLke2KDhlT+F006ibhuJxhb7Bn2ETIH0rBewiaeOG536mSR5lk5mPSX7OA839TVyBIgdXmwKWsNQXmmuEYSBOC9lrcAneldIJ5AwM2JYWHG0IcUYn74exiD+X2HPBn/oyB2d2Tx/qLEs4PzNWvIgYdQEpaYKd11ALhiIXrN5IQGSm+qyEZY53DTOeBgTW+CgFCGceIY6Q7tUZImqmbK4nL4Dxi+dggC4BzA3F5U/tL2Dvw/SmeHc+7pMv5IPl73hbLxSIfbkewJrl0rzQhT/Xhse+fm8tnAZbr/tlQOM2iNcCwJURjOC5S874wnzn17OTJ+7J0Ws8eYx9t0PUpUPBeVj8VXDtEcJsJ18oIjGiBZLs4rLbCzZY5QAD7Ly33vBdsXYyFcuR88peFVd9zDmhZXowIrWlKY5nbBcsL9F+tx8QeCwmZuM4BBsu5w/gklJGYfxBnEGVQ5jPGl0rtVz4FdmgIdQfMy0uJ9L5RxbMkNxbdara0Yo91YY9z/NPL9FBYVcXrNHBbnJ7R54KzLmbfavfs44p++X48nA9wl+vfDVmLFkgvuusBfAyMwqZY+NuRbe8nlBxDKfgUs3V77yjLKdlomT+mf6AAxpPCDtpBbbyur9ldxBX2xcWAh0j2aDJDrd+1InIY+9ophxXzbUMRlHiJYYXHzbHKshQYEzh/uTO4/6fOQo6MntG9yianpeQ8utH3sjXyNs3PyEbD8F8JXlMXDo6GVto9VSVqHehxUidklzD4SiagwzCuygj7uryRyBQxcy8z5ASXB9f1xtHRFQSaAj2ijZKjgcsv0ow6YrPnzoY5WEn1ZFqgH4pWt5EPJ/exqF2OTH9Wd9HwigGczkgeUDPWeSBxlukoRd/8HHAD2H12Ncg9tCcVvmBltRra23ZoTlW3WYW76n0p9DVMUpO/EQ4G3oDsLhRSb3yY21JPjSrZG2NRhJuXWDSDEoM/VY/n5EmvJf0eZ/HlzFS0sCe+d11mpODPbTvcvefLDFHy2OTsMkefO0mTIwAAA","data:image/webp;base64,UklGRlwEAABXRUJQVlA4IFAEAACwGwCdASqAAIAAPulwrVCpJqQippTsESAdCWMAzw3qypbgy7QFCLYhm9p8uWv/YlVis93AVbUJQv2ErLHF4igH6PlCf0oO7pVoRIG54J0utTv/3ybYc4IEIuXolqDhtsV419rlQYBY/lC/rBZv7J5gvm7JB56AbFrEWx3Z3fOUXyOxHby2HM6VHMrmOYdxKoYdOAu1zGoNKv1nctyUUBxtn7yA6/dIsF1rg8ndeFRTt5z9191TvwRrJNf3APexha7j8qQWuC5BMDqMfRZjW++A+JSqpk9iEF5sfWCr2V8mL4frZtZvgAD+8N+y2M3hAlw9ZnirkNK7oI8zmR0S22Gv6KDXgCHqUkeydArnYz42rhBu1gkixKoRhoNOzQXzpcF06ts4LPH97tFl9wuBUMtET5aYoQcXgN6jvnGAjkPeadfpRAn2WEfDmLiDSnYaGdWuiToIUwuAGnmBM+g2sme3na/pOOtvQTBwkFbL06LPfQeJ9zYDfM0uKlXtcJoOataXpy2k5nO1y/aj0JZ6PFnlsta/jl9ZbIMuQRqi3mLka5KXB3chAb9mdpo3gp/jVarCVZXIPQO08XSZLm83mGbEarpK/bty8+SJAUvkfjvcKKAMaZ8vzJK0ukC5DvDI/fXaZDnshlpENoVvJxjPdAXyLbgQink0SrzuC/wBEuVrcRuPZGOEtUUDc+loDRqF2vEYfJCdP9wMHNrqNL/XKRfxClRpQpNJvscF1V9lOlXU6fSR9+q02tctWbpD+9Pexri+XwDwL//6QAnwdOMuPSC9mK4sIWXbA5IWxieKxti9hdahKNn/eno89N7d59R/0LiIzzTCJabjop0+3L4cG+tbshsdyAelAERy5pWWSMv2jqssAHkVsZs0x+GyApG6pUwS9BZxvDZg/w7KDUSCSGVD4N8xfUWZI/yZWp6ZFsSBDTYeKxxS3KjWIqYkySCDhrhDRyU3lHuDuVGm6sX0PUSk5i+gfwXX/wQ7ckhJ+3jnWvSCcqqAUYr3FlvqSWKoVZ6oVgQpqDvUwAJFiF8RukHBN1gMq9uZbuNAKcF9+HFW45KECTooFhFABZ6OoBDLzUuDsBGEQkBK5k4N01nAc+ZexxNbxrP0yo8b/1kY9DSDmogMzI6hhGuhrA0AqdXgtcAcbcKUkPy60bkFBdhACLA5m+3ySNc43nDpnPuw+4Ip+FmhR0bHtJgyy2aCobKz6Jxvx551aQ9e32FhnOvXNubOatsO9CWGrljxc/ikVxnHXlIBJr09aYVNxktOquK/xs5yknwkwAuw2o2BXwY9yduJJt5MU+YPKomut/5SlHLCzJaMlN+cTE8dFEBH4q3AVHR6c+biXSz+g+jBkhS6jF0Rdw/oU2I+WPJxLo4Xkcgxz6yvVhAiEQl7jN0/hbw3drUnSewpBjx7L5q+Z7DZtJxLmK1aW1DZM9ez00hUhugReWxFEs3Kw9lh7dmFKx0UAAA=","data:image/webp;base64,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","data:image/webp;base64,UklGRvADAABXRUJQVlA4IOQDAACwGgCdASqAAIAAPulorE8pJiQjLRWKiSAdCWUAzpXLOIh+G7r01BZI4Dvlh6f+ikQimAmvHcwP8OxmyKocIQJpksNa/Rzk50894XFqYQPIdoP5BWhJa2h3M0DIcJnjevHx8rRpfshPtJGmazcIQfaLTz2N1tF0680LMza1uCOKriZaBSj4NMwaf07q1ubommLLLqrz6/lo84jK2G9YkNSL1H57dD7QBi/cE7PSu6LsVWyQYOHAtgvpW2U3DnREj8XTm1xu3bsfm3W3nPjG4kXACGevuIK35R/XBCq7mAAA/smmy0X4UsFqmXnUerpR26UUFyfrJXUEM1WF7d37FOl53RRuDFS+4gyVWPpaRZ/G4NA1plg6XRtLbD1WV6XBHbmVyJOAcUZjsk67lg9dgs4ugwYjH0PAOZiKMnHd96cgjX8T0yVIvpwn7a5tyW5kQooW/TP0lQaWEHibieIa0DCtQRYQTIrTMXf2FYNeGNv6YqwLsBpF9Ol4uZzs+/onwAxievuQ1hoXULxLdpcyuxqGwfHGVGT2KO6WbQhu6uHga3kPUsTviWBj0bIT1zT7eSbQN03p+WhQG/8pOyY9QMJtOm4DxABhFCMyWFgr1K66Q6l2R83p+tKQLfSJ4VkyUpv+Y/L2kgfHLI4sf6LXvTPix2ZzN1SiRO7WayD2nVqrswyMVKbUQq/8Bw2w7d8Smmip2mnY6wxXP8R3SlZOGTS4ZGMfYofMryM+A35jijqXr1kd+XExYDaIXuxB9I7mJIY4E7+ENx58D0sidt3T18BNJRvrma3PaB74sqCDHQxaj+2qHoZo0CPUJXj3yr28g1kKUb+SiN8fZdCmKhOaOCSUmMu+Zu/36vMpq0t0SUZ7zAcM5fczQkw1YsRy/sXQDKtbmGi6cFPDawrNXa2MvkSnmEzFx/SlaT4xWVqZOpjhhOXfBcqyQm7yGxrUk9NZvJO/++0JpdgK8REupXqLCLcy33x0DIPMy4oAwsk0pYnUtLVwQl6xt8ATKfn1mw5i8vc36iFL2PVNSXie5dOlV54N1DulkJCJYR3bL0Kv42Sxvq3hjV20+eTSAn9fF+JKS0kKBTBYnTagRajie0BkCHI6qk/uVfGvkZzmq2DOYCDL55xBg55QJIrmeF2F9dBCvyylWyKpx4GBakWs28Mo4HcFBV/qOzBXKgHiNqXmiartyYAGrcGTxD9RF1Q4kJelc0Q+0LPoVHQjyVXT/e4dSUdUVfJrfcky0hjGo/ivqYEhKdh+AtoVPcPAjjEGmV32mgbx/uzzlLbC1xDcrahJUy2m0f/TvnFO+1CuoTnTVc4yDQK2gAA="];
function runOffice(T,host,people,onDispose,logoImage){
 const root=host.querySelector(".vo-root"),stage=root.querySelector(".vo-stage"),canvas=root.querySelector("canvas"),labels=root.querySelector(".vo-labels"),panel=root.querySelector(".vo-panel"),team=root.querySelector(".vo-team"),state=root.querySelector(".vo-stage-state");
 let selected=0,angle=.16,elevation=11.3,zoom=1,focusX=0,focusZ=0,disposed=false,frame=0,drag=null,rendered=false,renderer=null,model=null,portraits=PREMIUM_PORTRAITS.slice(),ro=null;
 const camera=new T.OrthographicCamera(-8,8,5,-5,.1,100);
 const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
 const mark=root.querySelector(".vo-engine");
 let legacyModel=null,customModel=null,packBusy=false;

 const demoTasks=[],timers=new Set();
 const guide=document.createElement("div");guide.className="vo-object-guide";
 guide.innerHTML='<small>INTERACTIVE OBJECTS</small><button type="button" data-vo="presentation-room">▣ Presentation</button><button type="button" data-route="planner">▤ Workstation</button><button type="button" data-route="weeklymom">◉ Meeting lounge</button><button type="button" data-route="projecthub">▥ Project library</button><button type="button" data-vo="focus">Focus agent</button><button type="button" data-vo="labels" aria-pressed="true">Hide labels</button>';
 root.querySelector(".vo-controls").after(guide);
 const packPanel=document.createElement("details");packPanel.className="vo-object-guide";
 packPanel.innerHTML='<summary>Custom 3D Team · GLB integration</summary><p>Gunakan paket yang sudah disetujui: satu shared office dan empat karakter rigged dengan SeatedIdle serta Typing. Model generik tidak otomatis menggantikan Office HQ.</p><div class="vo-pack-fields"></div><button type="button" data-vo="load-hq-pack">Load custom team</button><button type="button" data-vo="restore-hq-pack">Restore existing office</button><p class="vo-pack-status" role="status">Paket final belum dipasang. Office existing tetap aktif.</p>';
 const fields=packPanel.querySelector(".vo-pack-fields");
 for(const [id,name] of [["environment","Shared office"],...people.map(p=>[p.id,p.name]),["manifest","Custom layout manifest (optional)"]]){const l=document.createElement("label");l.style.cssText="display:block;margin:6px 0";l.textContent=name+" ";const input=document.createElement("input");input.type="file";input.accept=id==="manifest"?".json":".glb";input.dataset.packFile=id;input.style.maxWidth="100%";l.append(input);fields.append(l);}
 guide.after(packPanel);
 const packStatus=packPanel.querySelector(".vo-pack-status"),packButton=packPanel.querySelector('[data-vo="load-hq-pack"]');
 async function loadHQPack(){
  if(packBusy||disposed||!renderer||!legacyModel)return;packBusy=true;packButton.disabled=true;let candidate=null;
  try{
   const module=await import(new URL("./office-v3/hq-adapter.js",document.baseURI).href);
   const inputs=[...fields.querySelectorAll("input")];const overrides={};let manifest;
   for(const input of inputs){const file=input.files[0];if(!file)continue;const id=input.dataset.packFile;if(id==="manifest"){if(file.size>65536)throw Error("Manifest >64 KB");manifest=JSON.parse(await file.text());}else overrides[id]=file;}
   if(!manifest){const response=await fetch(new URL("./office-v3/asset-manifest.json",document.baseURI),{cache:"no-store"});if(!response.ok)throw Error("Manifest unavailable");manifest=await response.json();}
   packStatus.textContent="Memeriksa paket GLB…";
   candidate=await module.prepareHQ({manifest,overrides,onProgress:(n,total,id)=>{if(!disposed)packStatus.textContent=n+"/"+total+" loaded · "+id;}});
   if(disposed){candidate.dispose();return;}
   const previous=customModel;customModel=candidate;model=candidate;candidate=null;
   renderer.shadowMap.autoUpdate=true;renderer.shadowMap.needsUpdate=true;angle=.16;elevation=9;zoom=1;focusX=focusZ=0;
   try{select(selected);resize();}catch(e){customModel=previous;const invalid=model;model=previous||legacyModel;renderer.shadowMap.autoUpdate=!!previous;invalid.dispose();resize();throw e;}
   previous?.dispose();mark.textContent="WebGL · Custom GLB team";packStatus.textContent="Paket berhasil dimuat. Periksa pose, visual, skala dan hotspot; belum berarti disetujui final. File pilihan tetap lokal pada sesi ini.";
  }catch(e){candidate?.dispose();if(!disposed)packStatus.textContent="Paket belum diaktifkan: "+(e.message||String(e))+". Tampilan sebelumnya dipertahankan.";}
  finally{packBusy=false;if(!disposed)packButton.disabled=false;}
 }
 function restoreHQPack(){if(packBusy||!customModel||!legacyModel)return;const previous=customModel;model=legacyModel;customModel=null;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;angle=.16;elevation=11.3;zoom=1;focusX=focusZ=0;previous.dispose();select(selected);resize();mark.textContent="WebGL · Interactive 3D";packStatus.textContent="Office existing kembali aktif.";}

 const liveBox=document.createElement("section");liveBox.className="vo-live-work";
 liveBox.innerHTML='<div class="vo-section-heading"><h3>Live Program Activity</h3><div class="vo-live-actions"><button type="button" data-vo="live-connect">Hubungkan Google</button><button type="button" data-route="planner">Open Planner ↗</button></div></div><p class="vo-live-message" role="status"></p><div class="vo-live-grid"></div><small>Program Planner · Status program tercatat, bukan kehadiran atau aktivitas pribadi karyawan.</small>';
 root.querySelector(".vo-workbench").before(liveBox);
 const auth=window.BO_GOOGLE,live={rows:[],token:"",loading:false,loaded:false};
 function resetLive(message){live.rows=[];live.token="";live.loaded=false;liveBox.querySelector(".vo-live-message").textContent=message;renderLive();}
 function matches(owner,name){return String(owner||"").toLowerCase().split(/[^a-z0-9]+/).includes(name.toLowerCase());}
 function renderLive(){
  if(disposed)return;
  const b=liveBox.querySelector('[data-vo="live-connect"]');b.textContent=auth?.token?"Refresh live":"Hubungkan Google";b.disabled=live.loading;
  const grid=liveBox.querySelector(".vo-live-grid");
  grid.innerHTML=people.map((p,i)=>{
   const rows=live.rows.filter(x=>matches(x.owner,p.name));
   const open=rows.filter(x=>!/^(completed|done|cancelled|canceled|selesai)$/i.test(x.status.trim())).length;
   const label=!live.loaded?"Belum dimuat":rows.length?open+" open program":"Owner tidak cocok";
   const badge=team.querySelectorAll(".vo-member")[i]?.querySelector(".vo-live-owner");if(badge)badge.textContent=label;
   return '<article class="vo-live-person"><button type="button" data-agent="'+i+'"><strong>'+esc(p.name)+'</strong><span>'+esc(label)+'</span></button>'+rows.slice(0,4).map(t=>'<div class="vo-live-task"><b>'+esc(t.title)+'</b><span>'+esc(t.status||"Status belum diisi")+(t.due?' · '+esc(t.due):'')+'</span>'+(t.progress===null?'':'<progress max="100" value="'+t.progress+'"></progress><small>'+t.progress+'%</small>')+'</div>').join("")+(rows.length>4?'<small>+'+(rows.length-4)+' program lain di Planner</small>':'')+'</article>';
  }).join("");
 }
 async function refreshLive(interactive=false){
  if(disposed||live.loading)return;live.loading=true;
  liveBox.querySelector(".vo-live-message").textContent="Memuat Program Planner…";renderLive();
  try{
   if(!auth)throw Error("Google connector belum tersedia. Refresh aplikasi.");
   if(interactive)await auth.connect();
   const token=auth.token;if(!token)throw Error("Hubungkan Google untuk membaca Program Planner.");
   const url="https://sheets.googleapis.com/v4/spreadsheets/"+encodeURIComponent(window.BO_CONFIG.plannerSheetId)+"/values/"+encodeURIComponent("'Programs'!A1:T1000");
   const response=await auth.fetch(url,{headers:{Authorization:"Bearer "+token},cache:"no-store"});
   if(!response.ok)throw Error("Google Sheets HTTP "+response.status);
   const data=await response.json();if(disposed)return;if(auth.token!==token)throw Error("Sesi Google berubah.");
   live.rows=(data.values||[]).slice(1).filter(r=>r[0]&&String(r[18]||"").toLowerCase()!=="true").map(r=>({title:String(r[1]||""),owner:String(r[3]||""),status:String(r[5]||""),due:String(r[7]||""),progress:r[8]!==undefined&&String(r[8]).trim()!==""&&Number.isFinite(Number(r[8]))?Math.max(0,Math.min(100,Number(r[8]))):null}));
   live.token=token;live.loaded=true;liveBox.querySelector(".vo-live-message").textContent="Data terhubung · "+new Date().toLocaleTimeString("id-ID",{timeZone:"Asia/Jakarta",hour:"2-digit",minute:"2-digit"})+" WIB";
  }catch(e){if(!disposed)resetLive(e.message||String(e));}
  finally{live.loading=false;if(!disposed)renderLive();}
 }
 const liveInterval=setInterval(()=>{if(!disposed&&auth?.token&&document.visibilityState==="visible")refreshLive();},120000);
 const authCheck=setInterval(()=>{if(!disposed&&live.loaded&&live.token!==auth?.token)resetLive("Sesi Google berubah atau berakhir. Hubungkan kembali.");if(!disposed&&reportToken&&reportToken!==auth?.token){clearReport();reportStatus.textContent="Sesi Google berakhir. Hubungkan kembali.";reportRetry.hidden=false;}},5000);
 const presentation=document.createElement("dialog");
 presentation.className="vo-presentation-dialog";
 presentation.innerHTML='<div class="vo-presentation-head"><div><strong>Action Plan 2027</strong><small>Interactive presentation · Naboya</small></div><div class="vo-presentation-tools"><a href="https://drive.google.com/file/d/1dI9oFhfUw7dNwUdGW8AEhba_Mc7T50dt/view" target="_blank" rel="noopener noreferrer">HTML source ↗</a><a href="https://drive.google.com/file/d/1OI5MEAbay-u6ODCTVfuWDhYwqq4dhfdE/view?usp=drivesdk" target="_blank" rel="noopener noreferrer">Original PDF ↗</a><button type="button" data-vo="close-presentation" aria-label="Tutup presentasi">✕</button></div></div><div class="vo-presentation-note"><span role="status">Akses mengikuti izin Google Drive.</span> <button type="button" data-vo="retry-presentation" hidden>Muat ulang / Hubungkan Google</button></div><iframe title="TA &amp; TM Rewind interactive report" sandbox="allow-scripts" allow="fullscreen" allowfullscreen hidden></iframe>';
 root.appendChild(presentation);
 const reportFrame=presentation.querySelector("iframe"),reportStatus=presentation.querySelector('[role="status"]'),reportRetry=presentation.querySelector('[data-vo="retry-presentation"]');
 let reportGeneration=0,reportToken="",reportAbort=null;
 function clearReport(){reportGeneration++;reportAbort?.abort();reportAbort=null;reportToken="";reportFrame.hidden=true;reportFrame.removeAttribute("srcdoc");reportRetry.hidden=true;}
 presentation.addEventListener("close",clearReport);
 async function loadReport(){
  clearReport();const generation=reportGeneration;reportStatus.textContent="Memuat presentasi interaktif…";reportRetry.hidden=true;
  try{
   if(!auth)throw Error("Google connector belum tersedia. Refresh Workspace.");
   if(!auth.token)await auth.connect();
   if(disposed||!presentation.open||generation!==reportGeneration)return;
   const token=auth.token;if(!token)throw Error("Hubungkan Google untuk membuka laporan.");
   const controller=new AbortController();reportAbort=controller;
   const response=await auth.fetch("https://www.googleapis.com/drive/v3/files/1dI9oFhfUw7dNwUdGW8AEhba_Mc7T50dt?alt=media",{headers:{Authorization:"Bearer "+token},cache:"no-store",signal:controller.signal});
   if(!response.ok)throw Error(response.status===403||response.status===404?"Akun Google ini belum memiliki akses ke file HTML. Minta akses kepada pemilik.":"Google Drive HTTP "+response.status);
   const html=await response.text();
   if(disposed||!presentation.open||generation!==reportGeneration)return;
   if(auth.token!==token)throw Error("Sesi Google berubah. Hubungkan kembali.");
   if(html.length>2*1024*1024||!html.trimStart().startsWith("<!doctype html>")||!html.includes("TA &amp; TM Rewind 2026"))throw Error("File presentasi bukan HTML yang diharapkan.");
   const {buildBlackGoldReport,validateSnapshots}=await import(new URL("./action-plan-renderer.js?v=27",document.baseURI).href);
   let snapshots={version:1,items:[]},snapshotReady=false;
   try{
    const sr=await auth.fetch("https://www.googleapis.com/drive/v3/files/1LgUdlSQDDvDgHpApsjzxw5cEJrA7ci2E4gXZWnfxhiQ/export?mimeType=text%2Fplain",{headers:{Authorization:"Bearer "+token},cache:"no-store",signal:controller.signal});
    if(!sr.ok)throw Error("Snapshot HTTP "+sr.status);
    const raw=await sr.text();if(raw.length>200000)throw Error("Snapshot terlalu besar.");
    const parsed=JSON.parse(raw.trim());validateSnapshots(parsed);snapshots=parsed;snapshotReady=true;
   }catch(e){if(controller.signal.aborted)throw e;}
   const styledReport=buildBlackGoldReport(html,snapshots);
   if(disposed||!presentation.open||generation!==reportGeneration)return;
   if(auth.token!==token)throw Error("Sesi Google berubah. Hubungkan kembali.");
   reportToken=token;reportFrame.srcdoc=styledReport;reportFrame.hidden=false;reportStatus.textContent=snapshotReady?"Interactive review · Snapshot program · Akses Google Drive":"Interactive review · Snapshot belum dapat diakses · Akses Google Drive";
  }catch(e){if(disposed||!presentation.open||generation!==reportGeneration)return;reportStatus.textContent=e.message||String(e);reportRetry.hidden=false;}
  finally{if(generation===reportGeneration)reportAbort=null;}
 }
 function openPresentation(){if(people[selected].id!=="naboya")return;if(typeof presentation.showModal!=="function"){window.open("https://drive.google.com/file/d/1dI9oFhfUw7dNwUdGW8AEhba_Mc7T50dt/view","_blank","noopener,noreferrer");return;}if(!presentation.open){presentation.showModal();loadReport();}}
 const suggestions=["Buat executive summary mingguan","Rekap outstanding recruitment","Review program dan employer branding","Validasi talent pool"];
 const statusOf=i=>demoTasks.find(t=>t.agent===i&&t.status!=="Demo complete")?.status||"Standby";
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const command=root.querySelector(".vo-command"),history=root.querySelector(".vo-history"),instruction=root.querySelector("#vo-instruction");
 function updateDemo(){
   root.querySelector("#vo-working").textContent=String(people.filter((_,i)=>statusOf(i)!=="Standby").length).padStart(2,"0");
   root.querySelector("#vo-completed").textContent=String(demoTasks.filter(t=>t.status==="Demo complete").length).padStart(2,"0");
   root.querySelector("#vo-agent-name").textContent=people[selected].name;
   root.querySelector("#vo-run").disabled=statusOf(selected)!=="Standby";
   root.querySelector("#vo-selected-status").textContent=statusOf(selected);
   labels.querySelectorAll("button").forEach((b,i)=>{b.classList.toggle("vo-working",statusOf(i)!=="Standby");b.querySelector(".vo-bubble").textContent=statusOf(i);});
   team.querySelectorAll(".vo-member").forEach((b,i)=>{b.querySelector(".vo-teamstatus").textContent=statusOf(i);b.classList.toggle("vo-working",statusOf(i)!=="Standby");});
   const live=panel.querySelector(".vo-current-status");if(live)live.textContent=statusOf(selected);
   history.innerHTML=demoTasks.length?demoTasks.slice().reverse().map(t=>'<article class="vo-event"><div><b>'+people[t.agent].name+'</b><span>'+esc(t.status)+'</span></div><p>'+esc(t.instruction)+'</p><progress max="100" value="'+t.progress+'"></progress><small>'+(t.status==="Demo complete"?"Simulasi selesai. Tidak ada data asli ditarik atau dianalisis.":"Simulasi workflow lokal • tanpa API")+'</small></article>').join(""):'<p class="vo-empty">Belum ada simulasi. Pilih karakter dan jalankan contoh instruksi.</p>';
 }
 function select(i){if(i<0||i>=people.length)return;selected=i;const p=people[i],portrait=portraits[i];
 panel.innerHTML='<div class="vo-paneltop"><span>SELECTED AGENT</span><span class="vo-offline">● Preview mode</span></div><div class="vo-profile"><div class="vo-avatar"><img src="'+portrait+'" alt="" class="vo-portrait"></div><div><h3>'+p.name+'</h3><p>'+p.role+'</p><div class="vo-job">'+p.job+'</div></div></div><h4>Role & responsibilities</h4><p>'+p.scope+'</p>'+(p.id==='naboya'?"<section class=\"vo-presentation\" aria-label=\"Presentation\"><small>STRATEGIC PRESENTATION</small><strong>Action Plan 2027</strong><p>2026 Review &amp; 2027 Roadmap</p><span>Interactive HTML · 6 chapters · Google access</span><button type=\"button\" data-vo=\"presentation\" class=\"vo-primary\">Action Plan 2027</button><a href=\"https://drive.google.com/file/d/1OI5MEAbay-u6ODCTVfuWDhYwqq4dhfdE/view?usp=drivesdk\" target=\"_blank\" rel=\"noopener noreferrer\">Open in Google Drive ↗</a></section>":'')+'<h4>Demo activity</h4><div class="vo-empty vo-current-status">Standby</div><h4>Quick actions</h4><div class="vo-actions"><button type="button" class="vo-primary" data-vo="assign">Assign demo task ↗</button>'+p.links.map(l=>'<button type="button" data-route="'+l[1]+'">'+l[0]+' ↗</button>').join("")+'<button type="button" data-vo="chat">Team Chat ↗</button></div>';
 team.innerHTML=people.map((a,j)=>'<button type="button" data-agent="'+j+'" aria-pressed="'+(i===j)+'" class="vo-member '+(i===j?'active':'')+'"><img class="vo-cardportrait" src="'+portraits[j]+'" alt=""><span class="vo-cardinfo"><b>'+a.name+'</b><small>'+a.role+'</small><em class="vo-teamstatus">Standby</em><small class="vo-live-owner">Belum dimuat</small></span></button>').join("");
 labels.querySelectorAll("button").forEach((b,j)=>{b.classList.toggle("active",i===j);b.setAttribute("aria-pressed",String(i===j));});
 model?.selection.forEach((a,j)=>a.visible=i===j);
 updateDemo();renderLive();
 }
 labels.innerHTML=people.map((p,i)=>'<button type="button" class="vo-pin" data-agent="'+i+'"><strong>'+p.name+'</strong><small>'+p.role+'</small><em class="vo-bubble">Standby</em></button>').join("");
 function schedule(fn,ms){const id=setTimeout(()=>{timers.delete(id);if(!disposed)fn();},ms);timers.add(id);}
 function startDemo(){const value=instruction.value.trim();if(!value){instruction.focus();return;}if(statusOf(selected)!=="Standby")return;
 const task={agent:selected,instruction:value.slice(0,300),status:"Demo queued",progress:10};demoTasks.push(task);if(demoTasks.length>30){const done=demoTasks.findIndex(t=>t.status==="Demo complete");if(done>=0)demoTasks.splice(done,1);}
 instruction.value="";updateDemo();
 schedule(()=>{task.status="Demo working";task.progress=40;updateDemo();},500);
 schedule(()=>{task.status="Demo reviewing";task.progress=75;updateDemo();},2300);
 schedule(()=>{task.status="Demo complete";task.progress=100;updateDemo();},4000);
 }
 select(0);if(auth?.token)refreshLive();else resetLive('Hubungkan Google untuk membaca Program Planner.');
 function fail(message){state.hidden=false;state.textContent=message;mark.textContent="3D unavailable";labels.hidden=true;root.querySelectorAll('[data-vo="left"],[data-vo="right"],[data-vo="minus"],[data-vo="plus"],[data-vo="reset"]').forEach(b=>b.disabled=true);}
 function resize(){if(disposed||!renderer)return;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;const ratio=w/h,halfH=Math.max(5.6,7.5/ratio)/zoom;camera.left=-halfH*ratio;camera.right=halfH*ratio;camera.top=halfH;camera.bottom=-halfH;camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.shadowMap.needsUpdate=true;draw(0);}
 function draw(t){if(!renderer||!model||disposed||!stage.clientWidth)return;camera.position.set(focusX+Math.sin(angle)*16,elevation,focusZ+Math.cos(angle)*16);camera.lookAt(focusX,.65,focusZ);camera.updateMatrixWorld();if(!reduced&&t&&model.tick){model.tick(t,statusOf);}else if(!reduced&&t&&model.characters){model.characters.forEach((a,i)=>{a.head.rotation.y=.14+Math.sin(t*.0008+i)*.035;a.head.rotation.z=Math.sin(t*.0007+i*2)*.015;const working=statusOf(i)==='Demo working';a.arms.forEach((arm,j)=>{arm.rotation.x=working?Math.sin(t*.018+j*2)*.032:0;});});}
 renderer.render(model.scene,camera);const w=stage.clientWidth,h=stage.clientHeight;labels.querySelectorAll("button").forEach((b,i)=>{const p=people[i],v=(model.labelAnchor?model.labelAnchor(i):new T.Vector3(p.x,2.32,p.z-.28)).project(camera);b.style.left=Math.max(55,Math.min(w-55,(v.x+1)*w/2))+"px";b.style.top=Math.max(23,Math.min(h-20,(1-v.y)*h/2))+"px";});
 if(!rendered){rendered=true;state.hidden=true;mark.textContent="WebGL · Interactive 3D";root.dataset.webgl="ready";}
 }
 function animate(t){if(disposed)return;frame=requestAnimationFrame(animate);if(!document.hidden)draw(t);}
 function makePortraits(){const s=new T.Scene();s.background=new T.Color(0x554d41);s.add(new T.HemisphereLight(0xffeedc,0x776455,2.6));const l=new T.DirectionalLight(0xffe2b7,2.8);l.position.set(-2,3,5);s.add(l);const c=new T.PerspectiveCamera(32,1,.1,20);c.position.set(0,.08,2.2);c.lookAt(0,.04,0);renderer.setSize(150,150,false);for(const h of model.heads){const g=h.clone(true);g.position.set(0,0,0);s.add(g);renderer.render(s,c);portraits.push(canvas.toDataURL("image/png"));s.remove(g);}}
 function action(e){const a=e.target.closest("[data-agent]");if(a&&root.contains(a)){select(Number(a.dataset.agent));draw(0);return;}const b=e.target.closest("[data-vo]");if(!b)return;switch(b.dataset.vo){case "load-hq-pack":loadHQPack();return;case "restore-hq-pack":restoreHQPack();return;case "presentation-room":select(0);openPresentation();return;case "live-connect":refreshLive(true);return;case "focus":focusX=(model?.positions?.[selected]||people[selected]).x;focusZ=(model?.positions?.[selected]||people[selected]).z;zoom=1.65;resize();return;case "labels":if(!renderer)return;labels.hidden=!labels.hidden;b.textContent=labels.hidden?"Show labels":"Hide labels";b.setAttribute("aria-pressed",String(!labels.hidden));return;case "presentation":openPresentation();return;case "retry-presentation":loadReport();return;case "close-presentation":if(presentation.open)presentation.close();return;case "assign":command.scrollIntoView({behavior:reduced?"auto":"smooth",block:"center"});instruction.focus({preventScroll:true});return;case "suggest":instruction.value=suggestions[selected];instruction.focus();return;case "run":startDemo();return;case "clear":for(const id of timers)clearTimeout(id);timers.clear();demoTasks.length=0;updateDemo();return;case "left":angle-=.22;break;case "right":angle+=.22;break;case "minus":zoom=Math.max(.65,zoom-.15);break;case "plus":zoom=Math.min(2.2,zoom+.15);break;case "reset":angle=.16;elevation=11.3;zoom=1;focusX=focusZ=0;break;case "chat":document.getElementById("chatLauncher")?.click();return;case "full":if(document.fullscreenElement){document.exitFullscreen?.();}else if(root.requestFullscreen){root.requestFullscreen().catch(()=>{root.classList.toggle("vo-expanded");resize();});}else{root.classList.toggle("vo-expanded");resize();}return;}resize();}
 root.addEventListener("click",action);
 function down(e){if(!renderer||e.button!==0)return;drag={x:e.clientX,y:e.clientY,angle,elevation,moved:false};canvas.setPointerCapture?.(e.pointerId);}
 function move(e){if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5)drag.moved=true;if(drag.moved){angle=drag.angle+dx*.005;elevation=Math.min(24,Math.max(7,drag.elevation+dy*.035));draw(0);}}
 function up(e){if(!drag)return;const moved=drag.moved;drag=null;if(moved||!model)return;const r=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hits=ray.intersectObjects([...model.targets,...model.hotspots],true);if(hits.length){let o=hits[0].object;while(o&&o.userData.agent===undefined&&!o.userData.officeAction)o=o.parent;if(!o)return;if(o.userData.officeAction==="presentation"){select(0);openPresentation();}else if(o.userData.officeAction){root.querySelector('.vo-object-guide [data-route="'+o.userData.officeAction+'"]')?.click();}else select(o.userData.agent);draw(0);}}
 function cancel(){drag=null;}
 function wheel(e){if(!renderer||!e.shiftKey)return;e.preventDefault();zoom=Math.max(.65,Math.min(2.2,zoom*Math.exp(-e.deltaY*.0015)));resize();}
 function lost(e){e.preventDefault();cancelAnimationFrame(frame);fail("Koneksi grafis terputus. Muat ulang halaman untuk mencoba kembali.");}
 canvas.addEventListener("wheel",wheel,{passive:false});canvas.addEventListener("pointerdown",down);canvas.addEventListener("pointermove",move);canvas.addEventListener("pointerup",up);canvas.addEventListener("pointercancel",cancel);canvas.addEventListener("webglcontextlost",lost);
 onDispose(()=>{clearReport();if(presentation.open)presentation.close();clearInterval(liveInterval);clearInterval(authCheck);canvas.removeEventListener('wheel',wheel);for(const id of timers)clearTimeout(id);timers.clear();disposed=true;cancelAnimationFrame(frame);ro?.disconnect();window.removeEventListener("resize",resize);root.removeEventListener("click",action);canvas.removeEventListener("pointerdown",down);canvas.removeEventListener("pointermove",move);canvas.removeEventListener("pointerup",up);canvas.removeEventListener("pointercancel",cancel);canvas.removeEventListener("webglcontextlost",lost);if(customModel){customModel.dispose();customModel=null;}if(legacyModel){const gs=new Set(),ms=new Set(),ts=new Set();legacyModel.scene.traverse(o=>{if(o.geometry)gs.add(o.geometry);if(o.material)ms.add(o.material);if(o.shadow?.map)o.shadow.map.dispose();});for(const m of ms){if(m.map)ts.add(m.map);m.dispose();}for(const g of gs)g.dispose();for(const t of ts)t.dispose();}renderer?.dispose();});
 try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;model=makeScene(T,people,logoImage);legacyModel=model;root.dataset.brandLogo=logoImage?"ready":"fallback";select(selected);if(typeof ResizeObserver!=="undefined"){ro=new ResizeObserver(resize);ro.observe(stage);}else window.addEventListener("resize",resize);resize();if(!reduced)frame=requestAnimationFrame(animate);}
 catch(e){console.error("Office WebGL",e);fail("3D WebGL tidak dapat dijalankan pada perangkat ini. Navigasi dan pemilihan anggota tetap dapat digunakan. Coba aktifkan hardware acceleration di browser.");}
}
// Embedded, downsampled transparent Black Owl logo supplied by the user.
const BO_LOGO_DATA="data:image/png;base64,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";
function loadBrandLogo(){return new Promise(resolve=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>resolve(null);image.src=BO_LOGO_DATA;});}
let cleanup=()=>{};
function mount(host){cleanup();document.body.classList.add("vo-office-active");host.innerHTML="<section class=\"vo-root\"><header class=\"vo-heading\"><div><small>BLACK OWL / DIGITAL WORKFORCE</small><h2>TA &amp; TM Virtual Office</h2><p>Living Workspace · Interactive office &amp; live program activity.</p></div><span class=\"vo-mode\">WORKSPACE READY</span></header><div class=\"vo-metrics\"><div><small>Virtual agents</small><b>04</b></div><div><small>Workspace mode</small><b>Preview</b></div><div><small>Demo working</small><b id=\"vo-working\">00</b></div><div><small>Demo completed</small><b id=\"vo-completed\">00</b></div></div><div class=\"vo-section-heading\"><h3>TA &amp; TM Digital Workforce</h3><small>Select your virtual assistant</small></div><div class=\"vo-team\"></div><div class=\"vo-grid\"><div class=\"vo-room\"><div class=\"vo-roomhead\"><b>OFFICE HQ</b><span class=\"vo-engine\">Loading WebGL…</span></div><div class=\"vo-stage\"><canvas aria-label=\"Kantor 3D interaktif\"></canvas><div class=\"vo-labels\"></div><div class=\"vo-stage-state\" role=\"status\">Loading 3D office…</div></div><div class=\"vo-controls\"><button type=\"button\" data-vo=\"left\" aria-label=\"Putar kiri\">↶</button><button type=\"button\" data-vo=\"right\" aria-label=\"Putar kanan\">↷</button><button type=\"button\" data-vo=\"minus\" aria-label=\"Perkecil\">−</button><button type=\"button\" data-vo=\"plus\" aria-label=\"Perbesar\">+</button><button type=\"button\" data-vo=\"reset\">Reset view</button><button type=\"button\" data-vo=\"full\">Full screen</button><small>Drag to orbit · Shift + scroll to zoom · Click an object</small></div></div><aside class=\"vo-panel\" aria-live=\"polite\"></aside></div><div class=\"vo-workbench\"><section class=\"vo-command\"><div class=\"vo-section-heading\"><h3>Command Center</h3><small>LOCAL DEMO · No live data</small></div><p>Assign to <b id=\"vo-agent-name\">Naboya</b> · <span id=\"vo-selected-status\">Standby</span></p><label for=\"vo-instruction\">Instruksi simulasi (jangan masukkan data rahasia)</label><textarea id=\"vo-instruction\" rows=\"3\" maxlength=\"300\" placeholder=\"Tulis contoh instruksi pekerjaan...\"></textarea><div class=\"vo-command-actions\"><button type=\"button\" data-vo=\"suggest\">Use example</button><button type=\"button\" id=\"vo-run\" data-vo=\"run\" class=\"vo-primary\">Run demo task ↗</button></div><small>Simulasi hanya memperagakan alur dan animasi. Tidak mengakses Asana, EATS atau Gemini. Riwayat hilang saat meninggalkan Office HQ.</small></section><section class=\"vo-log\"><div class=\"vo-section-heading\"><h3>Activity &amp; Task History</h3><button type=\"button\" data-vo=\"clear\">Reset demo</button></div><div class=\"vo-history\" aria-live=\"polite\"></div></section></div><div class=\"vo-shortcuts\"><b>Connected workspace</b><div><button data-route=\"overview\">Main Dashboard ↗</button><button data-route=\"projecthub\">Projects ↗</button><button data-route=\"planner\">Program Planner ↗</button><button data-route=\"weeklymom\">Weekly MoM ↗</button></div></div><p class=\"vo-note\">Avatar ilustratif; gerak idle adalah animasi dekoratif, bukan status kehadiran atau aktivitas AI. Live activity berasal dari Program Planner; integrasi AI, Asana dan EATS belum aktif.</p></section>";let cancelled=false,dispose=()=>{};const root=host.querySelector(".vo-root");const v3=document.createElement("a");v3.href="./office-v3/shared-room.html";v3.textContent="Try Shared Office 3.0 (Preview) ↗";v3.style.cssText="display:inline-block;padding:10px 14px;border:1px solid #b99a64;color:#e8c17e;background:#2c2821;font-size:12px;margin-bottom:4px";root.querySelector(".vo-heading").after(v3);cleanup=()=>{cancelled=true;dispose();document.body.classList.remove("vo-office-active");};Promise.all([import(new URL("./vendor/three.module.min.js",document.baseURI).href),loadBrandLogo()]).then(([T,logoImage])=>{if(!cancelled)runOffice(T,host,people,fn=>dispose=fn,logoImage);}).catch(e=>{if(cancelled)return;console.error("Three.js load",e);root.querySelector(".vo-stage-state").textContent="Library 3D gagal dimuat. Coba refresh; menu Workspace tetap tersedia.";root.querySelector(".vo-engine").textContent="3D unavailable";});}
window.BO_OFFICE={mount,unmount:()=>cleanup()};
})();
