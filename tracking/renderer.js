
const video = document.getElementById('video')
const canvas = document.getElementById('output')
const ctx = canvas.getContext('2d')
const panel = document.getElementById('panel')
let lastTime = performance.now(), fps = 0

function resizeCanvas () {
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
}

function onResults (results) {
  const now = performance.now()
  fps = Math.round(1000 / (now - lastTime))
  lastTime = now
  panel.textContent = `FPS: ${fps}`

  ctx.save()
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Draw the video frame behind landmarks for easy debugging
  ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height)

  if (results.poseLandmarks) {
    window.drawConnectors(ctx, results.poseLandmarks, window.Pose.POSE_CONNECTIONS)
    window.drawLandmarks(ctx, results.poseLandmarks, { radius: 2 })
  }
  if (results.multiFaceLandmarks) {
    for (const landmarks of results.multiFaceLandmarks) {
      window.drawConnectors(ctx, landmarks, window.FaceMesh.FACEMESH_TESSELATION)
      window.drawLandmarks(ctx, landmarks, { radius: 1 })
    }
  }
  ctx.restore()
}

async function init () {
  const pose = new window.Pose({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`
  })
  pose.setOptions({ modelComplexity: 1, smoothLandmarks: true, enableSegmentation: false, selfieMode: true })
  pose.onResults(onResults)

  const faceMesh = new window.FaceMesh({
    locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
  })
  faceMesh.setOptions({ maxNumFaces: 1, refineLandmarks: true, selfieMode: true })
  faceMesh.onResults(onResults)

  // Use MediaPipe Camera util for synced frame capture
  const camera = new window.Camera(video, {
    onFrame: async () => {
      if (canvas.width !== video.videoWidth) {
        resizeCanvas()
      }
      await pose.send({ image: video })
      await faceMesh.send({ image: video })
    },
    width: 1280,
    height: 720
  })
  camera.start()
}

init().catch(console.error)
