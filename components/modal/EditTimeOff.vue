<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal"
            class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop
                class="w-[496px] m-auto rounded-3xl bg-white transition-all duration-200 ease-[ease] p-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-24 font-semibold mb-8">
                    Edit Time Off
                </div>
                <div class="w-full flex items-center p-6 mb-8 border border-gray-100 rounded-2xl text-14">
                    <UserAvatar 
                        :first-name="employee.organization_member.user.userDetails.first_name" 
                        :last-name="employee.organization_member.user.userDetails.last_name"
                        :size="`text-14 size-10 mr-4`" 
                    />
                    <div class="font-medium">
                        <div class="text-16">
                            {{ employee.organization_member.user.userDetails.first_name }}
                            {{ employee.organization_member.user.userDetails.last_name }}
                        </div>
                        <div class="text-gray-400">
                            {{ employee.organization_member.id_number || 'N/A' }}
                        </div>
                    </div>
                    <div class="ml-auto font-medium">
                        {{ employee.organization_member.position || 'N/A' }}
                    </div>
                </div>
                <div>
                    <button type="button" :disabled="isProcessing" class="desktop-btn-main w-full mb-4"
                        @click="handleApproveTimeOff">
                        {{ isProcessing ? 'Processing...' : 'Accept Time Off' }}
                    </button>
                    <div class="w-full">
                        <button type="button" class="desktop-btn-second w-full mb-3" @click="toggleReject">
                            {{ showTextArea ? 'Cancel Reject' : 'Reject Time Off' }}
                        </button>
                        <div v-if="showTextArea" class="animate-fadeIn flex flex-col gap-3 mt-2">
                            <textarea v-model="reason"
                                class="w-full min-h-[100px] p-3 border border-gray-200 rounded-lg text-14 focus:outline-none resize-none"
                                placeholder="Enter rejection reason..." />
                            <button type="button" :disabled="isProcessing"
                                class="desktop-btn-second w-full !text-red"
                                @click="handleRejectTimeOff">
                                {{ isProcessing ? 'Processing...' : 'Confirm Reject' }}
                            </button>
                        </div>
                    </div>
                </div>
                <div class="text-blue text-14 font-medium text-center cursor-pointer mt-6" @click="closeModal">
                    Cancel Edit
                </div>
            </div>
        </div>
    </Transition>
</template>

<script setup>
import { useTimeOffService } from '~/service/timeoffService'

const toast = useToast()

const timeoffService = useTimeOffService()

const props = defineProps({
    show: {
        type: Boolean,
        default: false,
    },
    employee: {
        type: Object,
        default: null,
    },
})

const isProcessing = ref(false)
const showTextArea = ref(false)
const reason = ref('')

const emit = defineEmits(['close', 'updated'])

const closeModal = () => {
    emit('close')
}

const toggleReject = () => {
    showTextArea.value = !showTextArea.value
    if (showTextArea.value) {
        return reason.value = ''
    }
}

const handleApproveTimeOff = async () => {
    await handleAction('approved')
}

const handleRejectTimeOff = async () => {
    if (!reason.value.trim()) {
        alert('Please provide a rejection reason')
        return
    }
    await handleAction('rejected', reason.value.trim())
}

const handleAction = async (action, reason = null) => {
    if (isProcessing.value) return
    if (!props.employee?.id) return

    try {
        isProcessing.value = true
        const payload = { action }
        if (reason) payload.reason = reason

        const response = await timeoffService.updateTimeOff(props.employee.id, payload)

        if (response.success) {
            toast.success({ title: `Time off ${action} successfully!` })
            emit('updated')
            closeModal()
        } else {
            toast.error({ title: response.message || `Failed to ${action} time off` })
        }
    } catch (error) {
        console.error(`${action} time off error:`, error)
        toast.error({ title: 'An unexpected error occurred. Please try again.' })
    } finally {
        isProcessing.value = false
    }
}
</script>
