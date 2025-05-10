// globals from Mediapipe scripts:
const { Pose } = window;                // constructor
const { drawConnectors, drawLandmarks } = window;

const POSE_CONNECTIONS = window.POSE_CONNECTIONS;

const video  = document.getElementById('video');
const canvas = document.getElementById('output');
const ctx    = canvas.getContext('2d');
const status = document.getElementById('status');
const setStatus = txt => { status.textContent = txt; console.log('[status]', txt); };

/* ── webcam ─────────────────────────────────────────── */
setStatus('requesting camera…');
navigator.mediaDevices.getUserMedia({ video: true, audio: false })
  .then(stream => {
    video.srcObject = stream;
    setStatus('camera stream acquired – waiting for first frame…');
  })
  .catch(err => setStatus(`camera error: ${err.name}`));

/* ── once video metadata ready ─────────────────────── */
video.addEventListener('loadeddata', () => {
  canvas.width  = video.videoWidth  || 640;
  canvas.height = video.videoHeight || 480;
  setStatus(`camera started (${canvas.width}×${canvas.height}) – loading model…`);
  startPose();
});

/* ── pose setup ─────────────────────────────────────── */
function startPose () {
  const pose = new Pose({
    locateFile: f => `./node_modules/@mediapipe/pose/${f}`
  });

  pose.setOptions({
    modelComplexity : 1,
    smoothLandmarks : true,
    selfieMode      : false
  });

  pose.onResults(onResults);

  setStatus('model loaded – tracking…');

  async function loop () {
    if (video.readyState >= 2) await pose.send({ image: video });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ── draw every results packet ─────────────────────── */
function onResults ({ poseLandmarks }) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  if (poseLandmarks) {
    drawConnectors(ctx, poseLandmarks, POSE_CONNECTIONS, { lineWidth: 3 });
    drawLandmarks (ctx, poseLandmarks,                   { radius:    4 });
  }
}
