<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal" class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop class="w-[390px] m-auto rounded-2xl bg-white transition-all duration-200 ease-[ease] px-6 py-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-18 font-bold mb-8 text-center">
                    Reject Time Off
                </div>
                <form>
                    <div class="mb-12">
                        <label for="reason" class="block text-16 font-medium mb-2">
                            Reason
                        </label>
                        <textarea name="reason" class="w-full h-[110px] p-2 border rounded-lg"></textarea>
                    </div>
                    <button class="btn-main">
                        Reject Time Off
                    </button>
                </form>
            </div>
        </div>
    </Transition>
</template>

<script setup>
const props = defineProps({
    show: Boolean,
})

const emit = defineEmits(['close'])

const closeModal = () => {
    emit('close')
}
</script>