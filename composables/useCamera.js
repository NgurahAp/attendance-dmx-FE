import { ref, onBeforeUnmount } from 'vue'

export const useCamera = () => {
  const videoRef = ref(null)
  const capturedPhoto = ref(null)
  let stream = null

  const startCamera = async () => {
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.value) {
        videoRef.value.srcObject = stream
      }
      return true
    } catch (err) {
      console.error('Camera access error:', err)
      return false
    }
  }

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      stream = null
    }
  }

  const capturePhoto = () => {
    if (!videoRef.value) return null
    
    const video = videoRef.value
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0)
    
    const photoData = canvas.toDataURL('image/png')
    capturedPhoto.value = photoData
    stopStream()
    
    return photoData
  }

  const retakePhoto = async () => {
    capturedPhoto.value = null
    await startCamera()
  }

  const resetCamera = () => {
    capturedPhoto.value = null
    stopStream()
  }

  // Cleanup
  onBeforeUnmount(() => {
    stopStream()
  })

  return {
    videoRef,
    capturedPhoto,
    startCamera,
    stopStream,
    capturePhoto,
    retakePhoto,
    resetCamera
  }
}