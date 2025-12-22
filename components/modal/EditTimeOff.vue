<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal"
            class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop
                class="w-[496px] m-auto rounded-3xl bg-white transition-all duration-200 ease-[ease] p-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="flex mb-8">
                    <div class="text-24 font-semibold">
                        {{ employee.status == 'pending' ? 'Edit Time Off' : 'Time Off Detail' }}
                    </div>
                    <div class="text-center ml-auto">
                        <div v-if="employee.status === 'pending'"
                            class="w-[89px] py-1 rounded-full text-gray-300 bg-gray-75">
                            Pending
                        </div>
                        <div v-if="employee.status === 'approved'"
                            class="w-[89px] py-1 rounded-full text-white bg-teal">
                            Approved
                        </div>
                        <div v-if="employee.status === 'rejected'"
                            class="w-[89px] py-1 rounded-full text-white bg-black">
                            Rejected
                        </div>
                    </div>
                </div>
                <div class="w-full flex items-center p-6 mb-6 border border-gray-100 rounded-2xl text-14">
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
                <div class="text-10 font-medium text-gray-300">
                    Note
                </div>
                <div class="text-12 mb-6">
                    {{ employee.note }}
                </div>
                <div class="flex items-center justify-between mb-6">
                    <div>
                        <div class="text-10 font-medium text-gray-300">
                            Requested
                        </div>
                        <div class="text-12">
                            {{ formatRangeDates(employee.created_at, false) }}
                        </div>
                    </div>
                    <div v-if="employee.status !== 'pending'">
                        <div class="text-10 font-medium text-gray-300 capitalize">
                            {{ employee.status }}
                        </div>
                        <div class="text-12">
                            {{ formatRangeDates(employee.updated_at, false) }}
                        </div>
                    </div>
                    <div class="flex gap-2 self-end" v-if="employee.status !== 'pending'">
                        <UserAvatar
                            :first-name="employee.time_off_logs[0].creator.userDetails.first_name"
                            :last-name="employee.time_off_logs[0].creator.userDetails.last_name"
                            :size="'size-4 text-8'"    
                        />
                        <div class="text-12">
                            {{ employee.time_off_logs[0].creator.userDetails.first_name }} {{
                                employee.time_off_logs[0].creator.userDetails.last_name }}
                        </div>
                    </div>
                </div>
                <div v-if="employee.status == 'pending'">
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
                <div class="text-blue text-14 font-medium text-center cursor-pointer mt-12" @click="closeModal">
                    {{ employee.status == 'pending' ? 'Cancel Edit' : 'Close' }}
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

const formatRangeDates = (dates, withWeekday = true) => {
    const options = { day: '2-digit', month: 'long', year: 'numeric' };
    if (withWeekday) options.weekday = 'short';

    if (!dates || dates.length === 0) return '-';

    if (typeof dates === 'string') {
        dates = [dates];
    }

    if (dates.length === 1) {
        const dateObj = new Date(dates[0]);
        return dateObj.toLocaleDateString('en-GB', options);
    }

    const startDate = new Date(dates[0]);
    const endDate = new Date(dates[dates.length - 1]);
    return `${startDate.toLocaleDateString('en-GB', options)} to ${endDate.toLocaleDateString('en-GB', options)}`;
};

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
