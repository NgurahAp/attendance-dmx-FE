<template>
    <div v-if="status === 'loading'" class="center min-h-screen">
        <div class="text-16">Loading time off request...</div>
    </div>
    <div v-else-if="status === 'error'" class="center flex-col min-h-screen">
        <div class="text-16 text-red-500 mb-4">{{ message }}</div>
    </div>
    <div v-else-if="status === 'success'">
        <div class="center min-h-screen flex-col gap-4">
            <div class="text-24 font-bold">
                Time Off Approval
            </div>
            <div class="text-center">
                <span class="font-bold">{{ timeOff.data.organization_member.user.userDetails.first_name }} {{
                    timeOff.data.organization_member.user.userDetails.last_name }}</span> is requesting<br>
                time off for <span class="font-bold">1 days</span>
            </div>
            <div class="w-full border border-gray-100 rounded-2xl">
                <div class="py-4 text-14 text-center font-semibold">
                    {{ formatRangeDates(timeOff.data.range_dates) }}
                </div>
            </div>
            <div class="text-14 text-gray-300">
                {{ timeOff.data.note }}
            </div>
        </div>
        <div class="fixed bottom-[130px] w-[342px] mx-auto">
            <button @click="handleApproveTimeOff" class="mobile-btn-main w-full mb-3">
                Accept Time Off
            </button>
            <div class="mobile-btn-second" @click="handleShowModal">
                Reject
            </div>
        </div>
        <teleport to="body">
            <ModalReject :show="showModal" @close="handleShowModal" />
        </teleport>
    </div>
</template>

<script setup>
import { useTimeOffService } from '~/service/timeoffService'

const route = useRoute()
const router = useRouter()
const timeoffService = useTimeOffService()

const timeOffCode = computed(() => route.params.code)

const status = ref('loading')
const message = ref('')
const timeOff = ref(null)
const showModal = ref(false)

const handleShowModal = () => {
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
    try {
        if (!timeOffCode.value) {
            throw new Error('Time off code is required')
        }

        const orgId = timeOff.value.data.organization_member.organization.id
        const response = await timeoffService.approveTimeOff(orgId, timeOffCode.value)

        if (response.success) {
            alert('Time off approved successfully!')
            router.push('/member')
        } else {
            alert(response.message || 'Failed to approve time off')
        }
    } catch (error) {
        console.error('Approve time off error:', error)
        alert(error.message || 'An error occurred while approving')
    }
}

onMounted(() => {
    fetchRequestTimeOff()
})

definePageMeta({
    layout: 'member'
})
</script>
