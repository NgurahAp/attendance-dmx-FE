<template>
  <Transition name="modal">
    <div v-if="show" @click="closeModal"
      class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
      <div @click.stop
        class="w-[390px] m-auto rounded-2xl bg-white transition-all duration-200 ease-[ease] px-6 py-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
        <div class="text-18 font-bold mb-8 text-center">
          Early Clock Out
        </div>
        <div class="text-center mb-8">
          <div class="text-14 text-gray-600 ">
            You still have {{ remainingTime }} left in your work hours.
          </div>
          <div class="text-14 text-gray-600">
            Are you sure you want to clock out early?
          </div>
        </div>
        <div class="flex gap-3">
          <button type="button" @click="closeModal"
            class="flex-1 h-12 px-4 border border-gray-200 rounded-lg text-16 font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button type="button" @click="confirmClockOut" :disabled="loading"
            class="flex-1 h-12 px-4 bg-black text-white rounded-lg text-16 font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            {{ loading ? 'Processing...' : 'Clock Out' }}
          </button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  show: Boolean,
  remainingTime: String,
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['close', 'confirm'])

const closeModal = () => {
  emit('close')
}

const confirmClockOut = () => {
  emit('confirm')
}
</script>