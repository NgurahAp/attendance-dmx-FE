<template>
    <div v-if="status === 'loading'" class="center min-h-screen">
        <div class="text-16">Loading time off request...</div>
    </div>
    <div v-else-if="status === 'error'" class="center flex-col min-h-screen">
        <div class="text-16 text-red-500 mb-4">{{ message }}</div>
    </div>
    <div v-else-if="status === 'success'">
        <div class="center min-h-screen flex-col gap-5">
            <div class="text-24 font-bold">
                Time Off Approval
            </div>
            <div class="text-center">
                <span class="font-bold">{{ fullName }}</span> is requesting<br>
                time off for <span class="font-bold">{{ timeOffDays }} days</span>
            </div>
            <div class="w-full border border-gray-100 rounded-2xl">
                <div class="py-4 text-14 text-center font-semibold">
                    {{ formatRangeDates(timeOff.data.range_dates) }}
                </div>
            </div>
            <div class="text-14 text-gray-300">
                {{ timeOff.data.note }}
            </div>
            <template v-if="timeOff.data.document">
                <NuxtLink :to="getDocumentUrl(timeOff.data.document)" target="_blank" rel="noopener noreferrer">
                    <div class="center flex-col px-2 py-4 border border-gray-100 rounded-xl gap-2 text-12 text-gray-300">
                        <img src="/public/icons/file-black.svg">
                        <div>
                            See Document
                        </div>
                    </div>
                </NuxtLink>
            </template>
        </div>
        <div class="fixed bottom-[130px] w-[342px] mx-auto">
            <button @click="handleApproveTimeOff" :disabled="isProcessing" class="mobile-btn-main w-full mb-3">
                {{ isProcessing ? 'Processing...' : 'Accept Time Off' }}
            </button>
            <div class="mobile-btn-second" @click="handleShowModal">
                Reject
            </div>
        </div>
        <teleport to="body">
            <ModalReject :show="showModal" @close="handleShowModal" @submit="handleRejectTimeOff"/>
        </teleport>
    </div>
</template>

<script setup>
import { useTimeOffService } from '~/service/timeoffService'

const route = useRoute()
const router = useRouter()
const timeoffService = useTimeOffService()
const config = useRuntimeConfig()

const timeOffCode = computed(() => route.params.code)

const status = ref('loading')
const message = ref('')
const timeOff = ref(null)
const showModal = ref(false)
const isProcessing = ref(false)

const fullName = computed(() => {
    const first_name = timeOff.value.data.organization_member.user.userDetails.first_name
    const last_name = timeOff.value.data.organization_member.user.userDetails.last_name

    return `${first_name} ${last_name}`
})

const timeOffDays = computed(() => {
    if (!timeOff.value?.data?.range_dates) return 0
    
    const dates = timeOff.value.data.range_dates
    return Array.isArray(dates) ? dates.length : 1
})

const getDocumentUrl = (doc) => {
    if (!doc) return null
    const baseHost = config.public.apiBase.replace(/\/api$/, '')
    return `${baseHost}/uploads/${doc}`
}

const handleShowModal = () => {
    if (isProcessing.value) return
    showModal.value = !showModal.value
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

const fetchRequestTimeOff = async () => {
    try {
        if (!timeOffCode.value) {
            throw new Error('Time off code is required')
        }

        const response = await timeoffService.getRequestTimeOff(timeOffCode.value);

        if (response.success) {
            console.log(response.data)
            timeOff.value = response.data
            status.value = 'success'
        } else {
            status.value = 'error'
            message.value = response.message || 'Failed to load time off request'
        }
    } catch (error) {
        console.error('Error fetching time off request:', error)
        status.value = 'error'
        message.value = error.message || 'An error occurred while loading the request'
    }
}

const handleApproveTimeOff = async () => {
    if (isProcessing.value) return
    
    try {
        isProcessing.value = true
        
        if (!timeOffCode.value) {
            throw new Error('Time off code is required')
        }

        const response = await timeoffService.updateTimeOff(timeOffCode.value, {
            action: 'approved'
        })

        if (response.success) {
            alert('Time off approved successfully!')
            router.push('/member')
        } else {
            alert(response.message || 'Failed to approve time off')
        }
    } catch (error) {
        console.error('Approve time off error:', error)
        alert(error.message || 'An error occurred while approving')
    } finally {
        isProcessing.value = false
    }
}

const handleRejectTimeOff = async (rejectData) => {
    if (isProcessing.value) return
    
    try {
        isProcessing.value = true
        
        if (!timeOffCode.value) {
            throw new Error('Time off code is required')
        }

        const response = await timeoffService.updateTimeOff(timeOffCode.value, {
            action: 'rejected',
            reason: rejectData.reason
        })

        if (response.success) {
            alert('Time off rejected successfully!')
            showModal.value = false
            router.push('/member')
        } else {
            alert(response.message || 'Failed to reject time off')
        }
    } catch (error) {
        console.error('Reject time off error:', error)
        alert(error.message || 'An error occurred while rejecting')
    } finally {
        isProcessing.value = false
    }
}

onMounted(() => {
    fetchRequestTimeOff()
})

definePageMeta({
    layout: 'member'
})
</script>
