// Globals injected by the <script> tags
const { FaceMesh } = window;
const { drawConnectors, drawLandmarks } = window;
const FACEMESH_TESSELATION = window.FACEMESH_TESSELATION;
const FACEMESH_CONTOURS    = window.FACEMESH_CONTOURS;   // nice outline

const video  = document.getElementById('video');
const canvas = document.getElementById('output');
const ctx    = canvas.getContext('2d');
const status = document.getElementById('status');
const setStatus = txt => { status.textContent = txt; console.log('[status]', txt); };

/* ── webcam ─────────────────────────────────────────── */
setStatus('requesting camera…');
navigator.mediaDevices.getUserMedia({ video:true, audio:false })
  .then(stream => {
    video.srcObject = stream;
    setStatus('camera stream acquired – waiting for first frame…');
  })
  .catch(err => setStatus(`camera error: ${err.name}`));

video.addEventListener('loadeddata', () => {
  canvas.width  = video.videoWidth  || 640;
  canvas.height = video.videoHeight || 480;
  setStatus(`camera started (${canvas.width}×${canvas.height}) – loading model…`);
  startFaceMesh();
});

/* ── Face Mesh setup ───────────────────────────────── */
function startFaceMesh () {
  const fm = new FaceMesh({
    locateFile: f => `./node_modules/@mediapipe/face_mesh/${f}`
  });

  fm.setOptions({
    maxNumFaces          : 1,
    refineLandmarks      : true,
    minDetectionConfidence: 0.5,
    minTrackingConfidence : 0.5,
    selfieMode           : false            // stays true because we mirrored canvas
  });

  fm.onResults(onResults);

  setStatus('model loaded – tracking…');

  async function loop () {
    if (video.readyState >= 2) await fm.send({ image: video });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ── draw every results packet ─────────────────────── */
function onResults ({ multiFaceLandmarks }) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  if (!multiFaceLandmarks) return;
  for (const landmarks of multiFaceLandmarks) {
    drawConnectors(ctx, landmarks, FACEMESH_TESSELATION, { lineWidth:1 });
    drawConnectors(ctx, landmarks, FACEMESH_CONTOURS,    { lineWidth:2 });
    drawLandmarks (ctx, landmarks,                       { radius:1   });
  }
}
