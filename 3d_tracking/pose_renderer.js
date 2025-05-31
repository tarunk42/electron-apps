const { Pose } = window;
const { drawConnectors, drawLandmarks } = window;
const POSE_CONNECTIONS = window.POSE_CONNECTIONS;

const video  = document.getElementById('video');
const canvas = document.getElementById('output');
const ctx    = canvas.getContext('2d');
const status = document.getElementById('status');
const setStatus = t => status.textContent = t;

// camera
setStatus('requesting cam…');
navigator.mediaDevices.getUserMedia({ video: true })
  .then(s => { video.srcObject = s; })
  .catch(err => setStatus('cam error: '+err.name));

video.addEventListener('loadeddata', () => {
  canvas.width = video.videoWidth;  canvas.height = video.videoHeight;
  setStatus('loading model…');
  startPose();
});

function startPose () {
  const pose = new Pose({ locateFile: f => `./node_modules/@mediapipe/pose/${f}` });
  pose.setOptions({ modelComplexity:1, smoothLandmarks:true, selfieMode:false });
  pose.onResults(onResults);
  async function loop () {
    if (video.readyState >= 2) await pose.send({ image: video });
    requestAnimationFrame(loop);
  }
  loop();  setStatus('tracking…');
}

function onResults ({ poseLandmarks }) {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(video,0,0,canvas.width,canvas.height);

  if (!poseLandmarks) return;
  drawConnectors(ctx, poseLandmarks, POSE_CONNECTIONS,{lineWidth:3});
  drawLandmarks (ctx, poseLandmarks,{radius:4});

  // send landmarks to 3-D window
  window.require('electron').ipcRenderer.send('pose-data', poseLandmarks);
}
