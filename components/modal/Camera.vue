<template>
  <div v-if="show" class="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
    <div class="bg-white p-4 rounded-lg w-[90%] max-w-md relative">
      <!-- Kamera -->
      <video
        v-if="!capturedPhoto"
        ref="videoRef"
        autoplay
        playsinline
        class="w-full rounded-lg"
      ></video>

      <!-- Preview Foto -->
      <img
        v-else
        :src="capturedPhoto"
        alt="Captured photo"
        class="w-full rounded-lg"
      />

      <!-- Tombol -->
      <div class="flex justify-between mt-4">
        <!-- Kalau belum foto -->
        <template v-if="!capturedPhoto">
          <button
            @click="capturePhoto"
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

        <!-- Kalau sudah foto -->
        <template v-else>
          <button
            @click="retakePhoto"
            class="px-4 py-2 bg-yellow-500 text-white rounded-lg font-bold"
          >
            Retake
          </button>
          <button
            @click="confirmPhoto"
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
import { ref, watch, onBeforeUnmount } from "vue";

const props = defineProps({
  show: Boolean,
});

const emit = defineEmits(["close", "captured"]);

const videoRef = ref(null);
let stream = null;
const capturedPhoto = ref(null);

// Start/stop camera
watch(
  () => props.show,
  async (val) => {
    if (val) {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.value) {
          videoRef.value.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera access error:", err);
      }
    } else {
      stopStream();
      capturedPhoto.value = null;
    }
  }
);

const capturePhoto = () => {
  if (!videoRef.value) return;
  const video = videoRef.value;
  const canvas = document.createElement("canvas");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0);
  capturedPhoto.value = canvas.toDataURL("image/png");
  stopStream();
};

const retakePhoto = async () => {
  capturedPhoto.value = null;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true });
    if (videoRef.value) {
      videoRef.value.srcObject = stream;
    }
  } catch (err) {
    console.error("Retake camera error:", err);
  }
};

const confirmPhoto = () => {
  if (capturedPhoto.value) {
    emit("captured", capturedPhoto.value);
  }
  handleClose();
};

const handleClose = () => {
  emit("close");
  capturedPhoto.value = null;
  stopStream();
};

const stopStream = () => {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
  }
};

onBeforeUnmount(() => {
  stopStream();
});
</script>
