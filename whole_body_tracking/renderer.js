// Globals injected by the <script> tags:
const { Pose, FaceMesh, Hands } = window;
const { drawConnectors, drawLandmarks } = window;

const POSE_CONNECTIONS     = window.POSE_CONNECTIONS;
const FACEMESH_TESSELATION = window.FACEMESH_TESSELATION;
const FACEMESH_CONTOURS    = window.FACEMESH_CONTOURS;
const HAND_CONNECTIONS     = window.HAND_CONNECTIONS;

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
  setStatus(`camera started (${canvas.width}×${canvas.height}) – loading models…`);
  startTracking();
});

/* ── Combined models ───────────────────────────────── */
function startTracking () {
  /* Pose */
  const pose = new Pose({
    locateFile: f => `./node_modules/@mediapipe/pose/${f}`
  });
  pose.setOptions({
    modelComplexity : 1,
    smoothLandmarks : true,
    selfieMode      : false
  });

  /* Face mesh */
  const face = new FaceMesh({
    locateFile: f => `./node_modules/@mediapipe/face_mesh/${f}`
  });
  face.setOptions({
    refineLandmarks       : true,
    maxNumFaces           : 1,
    minDetectionConfidence: 0.5,
    minTrackingConfidence : 0.5,
    selfieMode            : false
  });

  /* Hands */
  const hands = new Hands({
    locateFile: f => `./node_modules/@mediapipe/hands/${f}`
  });
  hands.setOptions({
    maxNumHands           : 2,
    modelComplexity       : 1,
    minDetectionConfidence: 0.5,
    minTrackingConfidence : 0.5,
    selfieMode            : false
  });

  /* capture last landmarks from each model */
  let poseLandmarks   = null;
  let faceLandmarks   = null;
  let multiHandLandms = null;

  pose .onResults(({ poseLandmarks: pl })      => poseLandmarks   = pl);
  face .onResults(({ multiFaceLandmarks: fl }) => faceLandmarks   = fl ? fl[0] : null);
  hands.onResults(({ multiHandLandmarks: hl }) => multiHandLandms = hl);

  setStatus('models loaded – tracking…');

  async function loop () {
    if (video.readyState >= 2) {
      const image = video;

      // Run models sequentially (simpler, still ~20‑25 fps on laptop)
      await pose.send({ image });
      await face.send({ image });
      await hands.send({ image });

      drawFrame();
    }
    requestAnimationFrame(loop);
  }
  loop();

  /* ── drawing every frame ─────────────────────────── */
  function drawFrame () {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    if (poseLandmarks) {
      drawConnectors(ctx, poseLandmarks, POSE_CONNECTIONS, { lineWidth: 3 });
      drawLandmarks (ctx, poseLandmarks,                   { radius:   4 });
    }

    if (faceLandmarks) {
      drawConnectors(ctx, faceLandmarks, FACEMESH_TESSELATION, { lineWidth:1 });
      drawConnectors(ctx, faceLandmarks, FACEMESH_CONTOURS,    { lineWidth:2 });
      drawLandmarks (ctx, faceLandmarks,                       { radius:  1 });
    }

    if (multiHandLandms) {
      for (const hand of multiHandLandms) {
        drawConnectors(ctx, hand, HAND_CONNECTIONS, { lineWidth:2 });
        drawLandmarks (ctx, hand,                   { radius:  3 });

        // crude pinch detection (thumb tip ↔ index tip)
        const dist = calcNormDist(hand[4], hand[8]);
        const gesture = dist < 0.04 ? 'pinch' : 'open';
        ctx.save();
          ctx.scale(-1,1);                     // undo canvas mirror for text
          ctx.fillStyle = '#0f0';
          ctx.font = '16px sans-serif';
          ctx.fillText(gesture,
            -(hand[0].x * canvas.width),
             hand[0].y * canvas.height - 10);
        ctx.restore();
      }
    }
  }

  /* helpers */
  const calcNormDist = (a,b) => {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.hypot(dx,dy);
  };
}