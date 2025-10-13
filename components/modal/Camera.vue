<template>
  <div v-if="show" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
    <div class="bg-white p-4 rounded-lg w-[90%] max-w-md relative">

      <video
        v-if="!capturedPhoto"
        ref="videoRef"
        autoplay
        playsinline
        class="w-full rounded-lg"
      ></video>

      <img
        v-else
        :src="capturedPhoto"
        alt="Captured photo"
        class="w-full rounded-lg"
      />

      <div class="flex justify-between mt-4">
        <template v-if="!capturedPhoto">
          <button
            @click="handleCapture"
            class="px-4 py-2 bg-teal-600 text-black rounded-lg font-bold"
          >
            Capture
          </button>
          <button
            @click="handleClose"
            class="px-4 py-2 border border-gray-400 text-gray-600 rounded-lg"
          >
            Cancel
          </button>
        </template>

        <template v-else>
          <button
            @click="retakePhoto"
            class="px-4 py-2 bg-red text-white rounded-lg font-bold"
          >
            Retake
          </button>
          <button
            @click="handleConfirm"
            class="px-4 py-2 bg-teal-600 text-black rounded-lg font-bold"
          >
            Confirm
          </button>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { watch } from 'vue'
import { useCamera } from '~/composables/useCamera'

const props = defineProps({
  show: Boolean,
})

const emit = defineEmits(['close', 'captured'])

const {
  videoRef,
  capturedPhoto,
  startCamera,
  capturePhoto,
  retakePhoto,
  resetCamera
} = useCamera()

watch(
  () => props.show,
  async (val) => {
    if (val) {
      await startCamera()
    } else {
      resetCamera()
    }
  }
)

const handleCapture = () => {
  capturePhoto()
}

const handleConfirm = () => {
  if (capturedPhoto.value) {
    emit('captured', capturedPhoto.value)
  }
  handleClose()
}

const handleClose = () => {
  emit('close')
  resetCamera()
}
</script>