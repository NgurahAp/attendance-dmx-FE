<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal" class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop class="w-[390px] m-auto rounded-2xl bg-white transition-all duration-200 ease-[ease] px-6 py-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-18 font-bold mb-8 text-center">
                    Reject Time Off
                </div>
                <form @submit.prevent="handleSubmit">
                    <div class="mb-12">
                        <label for="reason" class="form-label">
                            Reason
                        </label>
                        <textarea v-model="formData.reason" name="reason" class="w-full h-[110px] p-2 border rounded-lg"></textarea>
                    </div>
                    <button type="submit" :disabled="isSubmitting" class="mobile-btn-main w-full">
                        {{ isSubmitting ? 'Processing...' : 'Reject Time Off' }}
                    </button>
                </form>
            </div>
        </div>
    </Transition>
</template>

<script setup>
const props = defineProps({
    show: {
        type: Boolean,
        default: false
    }
})

const formData = ref({
    reason: ''
})

const isSubmitting = ref(false)

const emit = defineEmits(['close', 'submit'])

const closeModal = () => {
    if (isSubmitting.value) return
    formData.value.reason = ''
    emit('close')
}

const handleSubmit = async () => {
    if (isSubmitting.value) return

    isSubmitting.value = true

    try {
        if (!formData.value.reason) {
            alert('Please input rejection reason')
            return
        }

        const submitData = {
            action: 'rejected',
            reason: formData.value.reason.trim()
        }

        emit('submit', submitData)
    } catch (error) {
        console.error('Error submitting form:', error)
        alert('An error occurred while saving attendance')
    } finally {
        isSubmitting.value = false
    }
}

watch(() => props.show, (newVal) => {
    if (!newVal) {
        formData.value.reason = ''
        isSubmitting.value = false
    }
})
</script>