<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal"
            class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop
                class="w-fit m-auto rounded-2xl bg-white transition-all duration-200 ease-[ease] p-8 [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-18 font-bold mb-8 text-center">
                    Confirm Delete Employee
                </div>
                <div class="flex gap-3">
                    <button type="button" @click="closeModal"
                        class="flex-1 h-12 px-4 border border-gray-200 rounded-lg text-16 font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                        Cancel
                    </button>
                    <button type="button" @click="confirmDeleteEmployee" :disabled="loading"
                        class="flex-1 h-12 px-4 bg-red text-white rounded-lg text-16 font-medium disabled:opacity-50 disabled:cursor-not-allowed">
                        {{ loading ? 'Processing...' : 'Confirm' }}
                    </button>
                </div>
            </div>
        </div>
    </Transition>
</template>

<script setup>
const props = defineProps({
    show: Boolean,
    loading: {
        type: Boolean,
        default: false
    }
})

const emit = defineEmits(['close', 'confirm'])

const closeModal = () => {
    emit('close')
}

const confirmDeleteEmployee = () => {
    emit('confirm')
}
</script>