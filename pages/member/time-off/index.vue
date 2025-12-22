<template>
    <!-- Loading State -->
    <div v-if="status === 'loading'" class="flex items-center justify-center min-h-screen">
        <div class="text-16">Loading ...</div>
    </div>

    <!-- Error State -->
    <div v-else-if="status === 'error'" class="flex flex-col items-center justify-center min-h-screen">
        <div class="text-16 text-red-500 mb-4">{{ message }}</div>
    </div>

    <div v-else-if="status === 'success'">
        <NuxtLink
            to="/member/setting"
            class="w-full h-[72px] py-[16px] pl-[16px] pr-5 mt-[72px] mb-[27px] rounded-2xl border flex items-center gap-4">
            <UserAvatar :first-name="dashboard.user.first_name" :last-name="dashboard.user.last_name"
                :avatar="avatarUrl" />
            <div>
                <div class="text-14 font-medium">
                    {{ dashboard.user.first_name }} {{ dashboard.user.last_name }}
                </div>
                <div class="text-12 text-gray-300">
                    {{ dashboard.organizationMember.position }}
                </div>
            </div>
            <div class="ml-auto flex flex-col items-center">
                <div class="text-10 font-medium text-gray-300">
                    Off Balance
                </div>
                <div class="flex items-center gap-2">
                    <img src="/public/icons/umbrella.svg" class="w-3 h-[11px]" />
                    <div class="text-14 font-medium">
                        {{ dashboard.off_balance }}
                    </div>
                </div>
            </div>
        </NuxtLink>

        <div class="text-14 font-semibold mb-[21px]">
            Time Off History
        </div>

        <EmptyStateMember 
            v-if="timeOffHistory.data && timeOffHistory.data.length === 0"
            icon-src="/icons/umbrella.svg"
            title="No Time Off History"
            description="You haven't requested any time off yet. Start by creating your first time off request."
        />

        <div v-else>
            <div v-for="(item, index) in timeOffHistory.data" :key="index" @click="handleCardClick(item)"
                class="w-full border-b border-b-gray-100 pt-4 pb-6"
                :class="{ 'cursor-pointer': item.status === 'rejected' }">
                <div class="flex justify-between mb-[10px]">
                    <div class="text-14 font-semibold">
                        {{ formatRangeDates(item.range_dates) }}
                    </div>
                    <div class="text-14 font-semibold capitalize" :class="getStatusClass(item.status)">
                        {{ item.status }}
                    </div>
                </div>
                <div class="text-12 text-gray-300 mb-6">
                    {{ item.note }}
                </div>
                <div class="flex items-center justify-between">
                    <div>
                        <div class="text-10 font-medium text-gray-300">
                            Requested
                        </div>
                        <div class="text-12">
                            {{ formatRangeDates(item.created_at, false) }}
                        </div>
                    </div>
                    <div v-if="item.status !== 'pending'">
                        <div class="text-10 font-medium text-gray-300 capitalize">
                            {{ item.status }}
                        </div>
                        <div class="text-12">
                            {{ formatRangeDates(item.updated_at, false) }}
                        </div>
                    </div>
                    <div class="flex gap-2 self-end" v-if="item.status !== 'pending'">
                        <UserAvatar
                            :first-name="item.time_off_logs[0].creator.userDetails.first_name"
                            :last-name="item.time_off_logs[0].creator.userDetails.last_name"
                            :size="'size-4 text-8'"    
                        />
                        <div class="text-12">
                            {{ item.time_off_logs[0].creator.userDetails.first_name }} {{
                                item.time_off_logs[0].creator.userDetails.last_name }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="fixed bottom-[130px] w-[342px] mx-auto">
            <NuxtLink to="/member/time-off/request" class="mobile-btn-second" v-if="dashboard.off_balance > 0">
                Request Time Off
            </NuxtLink>
            <div class="mobile-btn-second opacity-50 cursor-not-allowed" v-else>
                No Available Off Balance
            </div>
        </div>
    </div>

    <teleport to="body">
        <ModalRejectDetail :show="showModal" :selectedItem="selectedItem" @close="closeModal" />
    </teleport>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';
import { useTimeOffService } from '~/service/timeoffService';

const dashboardService = useDashboardService()
const timeOffService = useTimeOffService()

const status = ref('loading')
const message = ref('')
const dashboard = ref(null)
const showModal = ref(false)
const selectedItem = ref(null)
const timeOffHistory = ref([])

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

const handleCardClick = (item) => {
    if (item.status === 'rejected') {
        selectedItem.value = item
        showModal.value = true
    }
}

const avatarUrl = computed(() => {
    if (!dashboard.value || !dashboard.value.user) return null;
    return dashboard.value.user.avatar
        ? `${assetBaseUrl}${dashboard.value.user.avatar}`
        : null;
});

const closeModal = () => {
    showModal.value = false
    selectedItem.value = null
}

const getStatusClass = (status) => {
    switch (status) {
        case 'rejected':
            return 'text-red'
        case 'approved':
            return 'text-teal'
        case 'pending':
            return 'text-gray-200'
        default:
            return ''
    }
}

const fetchMemberDashboard = async () => {
    try {
        const response = await dashboardService.getMemberDashboard()
        if (response.success) {
            dashboard.value = response.data.data;
            status.value = 'success'
        } else {
            status.value = 'error'
            message.value = response.message || 'Failed to load dashboard'
        }
    } catch (error) {
        console.error('Error fetching dashboard:', error)
        status.value = 'error'
        message.value = error.message || 'An error occurred while loading the dashboard'
    }
}

const fetchTimeOffHistory = async () => {
    try {
        const response = await timeOffService.retrievedTimeOff(dashboard.value.organization.id, 'paid_leave')
        if (response.success) {
            timeOffHistory.value = response.data;
            status.value = 'success'
        } else {
            status.value = 'error'
            message.value = response.message || 'Failed to retrieved time off'
        }
    } catch (error) {
        console.error('Error retrieved time off:', error)
        status.value = 'error'
        message.value = error.message || 'An error occurred while loading the dashboard'
    }
}

onMounted(async () => {
    await fetchMemberDashboard()
    await fetchTimeOffHistory()
})

definePageMeta({
    layout: 'member'
})
</script>