/********************************************************************
  Avatar driver – rest-pose aware + “Reset Avatar” button
********************************************************************/
const { ipcRenderer } = window.require('electron');

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

/* ------------ scene boilerplate ------------ */
const canvas   = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:true });
renderer.setPixelRatio(window.devicePixelRatio || 1);

const scene  = new THREE.Scene();
scene.background = new THREE.Color(0x222222);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, 1.3));

function onResize(){
  const {clientWidth:w,clientHeight:h}=canvas.parentElement;
  renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.updateProjectionMatrix();
}
window.addEventListener('resize',onResize);onResize();

/* ------------ helpers ------------ */
function lmVec(lm){
  return new THREE.Vector3((lm.x-.5)*2, -(lm.y-.5)*2, -lm.z);
}

const tmpV=new THREE.Vector3(), tmpQ=new THREE.Quaternion();
function retarget(bone, rest, worldTarget, maxDeg=130, damp=.6){
  if(!bone) return;
  bone.parent.worldToLocal(tmpV.copy(worldTarget)).normalize();
  const ang = rest.dir.angleTo(tmpV);
  const maxR = THREE.MathUtils.degToRad(maxDeg);
  if(ang>maxR) tmpV.lerp(rest.dir,(ang-maxR)/ang);        // clamp
  const delta = new THREE.Quaternion().setFromUnitVectors(rest.dir,tmpV);
  const desired = rest.quat.clone().multiply(delta);
  bone.quaternion.slerp(desired,damp);
}

/* ------------ load GLB ------------ */
let avatar, skeleton;
const bones={}, rest={}, RESET = ()=>{};   // RESET filled later
let smoothYaw=0;

new GLTFLoader().load('./68779a215cf6b831d3d1f8c5.glb', gltf=>{
  avatar = gltf.scene; scene.add(avatar);

  /* centre model */
  const box=new THREE.Box3().setFromObject(avatar);
  const ctr=box.getCenter(new THREE.Vector3());
  const size=box.getSize(new THREE.Vector3());
  avatar.position.sub(ctr); avatar.scale.setScalar(1.2);

  /* camera framing */
  const dist = (Math.max(size.x,size.y,size.z)*.6) /
               Math.tan(THREE.MathUtils.degToRad(camera.fov*.5));
  camera.position.set(0,0,dist); camera.lookAt(0,0,0);

  /* skeleton + map bones */
  avatar.traverse(o=>{if(o.isSkinnedMesh) skeleton=o.skeleton;});
  bones.LArm =skeleton.getBoneByName('LeftArm');
  bones.LFore=skeleton.getBoneByName('LeftForeArm');
  bones.RArm =skeleton.getBoneByName('RightArm');
  bones.RFore=skeleton.getBoneByName('RightForeArm');
  bones.Head =skeleton.getBoneByName('Head');

  /* store rest pose */
  Object.entries(bones).forEach(([k,b])=>{
    if(!b) return;
    const dir=b.children[0]?.position.clone().normalize()||new THREE.Vector3(0,1,0);
    rest[k]={quat:b.quaternion.clone(),dir};
  });

  /* define reset routine now that we have rest data */
  Object.assign(RESET, {
    run:()=>{
      smoothYaw=0;
      avatar.rotation.set(0,0,0);
      Object.entries(bones).forEach(([k,b])=>{
        if(b && rest[k]) b.quaternion.copy(rest[k].quat);
      });
      skeleton.boneMatricesNeedUpdate=true;
    }
  });
}, console.error);

/* ------------ reset button ------------ */
document.getElementById('resetBtn').addEventListener('click',()=>RESET.run?.());

/* ------------ landmarks → motion ------------ */
ipcRenderer.on('pose-data',(_e,lm)=>{
  if(!avatar||!skeleton) return;

  /* root yaw */
  const L=lm[11],R=lm[12];
  const yaw=Math.atan2(L.x-R.x,R.z-L.z);
  smoothYaw+= (yaw-smoothYaw)*.25;
  avatar.rotation.set(0,smoothYaw,0);

  /* world targets */
  const v={
    Le: lmVec(lm[13]).applyMatrix4(avatar.matrixWorld),
    Lw: lmVec(lm[15]).applyMatrix4(avatar.matrixWorld),
    Re: lmVec(lm[14]).applyMatrix4(avatar.matrixWorld),
    Rw: lmVec(lm[16]).applyMatrix4(avatar.matrixWorld),
    Hd: lmVec(lm[8] ).applyMatrix4(avatar.matrixWorld)
  };

  /* drive limbs */
  retarget(bones.LArm ,rest.LArm ,v.Le);
  retarget(bones.LFore,rest.LFore,v.Lw,150);
  retarget(bones.RArm ,rest.RArm ,v.Re);
  retarget(bones.RFore,rest.RFore,v.Rw,150);
  retarget(bones.Head ,rest.Head ,v.Hd,60,.4);

  skeleton.boneMatricesNeedUpdate=true;
});

/* ------------ render loop ------------ */
(function animate(){requestAnimationFrame(animate);renderer.render(scene,camera);})();
