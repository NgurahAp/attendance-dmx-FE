<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <template v-else-if="dashboard">
        <div class="p-12">
            <div class="flex items-center gap-4 mb-10 text-12 font-medium">
                <NuxtLink to="/admin/dashboard">
                    <img src="/public/icons/home-gray.svg">
                </NuxtLink>
                <img src="/public/icons/chevron-right.svg">
                <NuxtLink to="/admin/dashboard/time-off">
                    Time Off
                </NuxtLink>
                <img src="/public/icons/chevron-right.svg">
                <NuxtLink to="/admin/dashboard/time-off/balance">
                    Balance
                </NuxtLink>
                <img src="/public/icons/chevron-right.svg">
                <div class="text-gray-300">
                    {{ dashboard?.user?.first_name + ' ' + dashboard?.user?.last_name || 'Not yet assigned' }}
                </div>
            </div>
            <div class="mb-12">
                <div class="text-24 font-semibold mb-2">
                    Time Off
                </div>
                <div class="text-12 text-gray-300">
                    View upcoming time off, remaining leave balances, and approval status.
                </div>
            </div>
            <div class="flex items-center border border-gray-100 rounded-2xl pl-6 mb-6">
                <UserAvatar 
                    :first-name="dashboard.user.first_name" 
                    :last-name="dashboard.user.last_name"
                    :size="`text-14 size-10 mr-4`" 
                />                
                <div class="font-medium">
                    <div>
                        {{ dashboard?.user?.first_name + ' ' + dashboard?.user?.last_name || 'Not yet assigned' }}
                    </div>
                    <div class="text-gray-200">
                        {{ dashboard?.user?.position }}
                    </div>
                </div>
                <UserAvatar 
                    :first-name="dashboard?.user?.supervisor?.first_name || ''" 
                    :last-name="dashboard?.user?.supervisor?.last_name || ''"
                    :size="`text-14 size-10 mr-4 ml-auto`" 
                />                 
                <div class="font-medium mr-10">
                    <div class="text-gray-200">
                        Supervisor
                    </div>
                    <div>
                        {{ dashboard?.user?.supervisor?.first_name && dashboard?.user?.supervisor?.last_name
                            ? dashboard.user.supervisor.first_name + ' ' + dashboard.user.supervisor.last_name
                            : 'Not yet assigned' }}
                    </div>
                </div>
                <div class="flex text-14 font-medium h-full">
                    <div class="center flex-col gap-1 border-x border-gray-100 py-4 px-[56px]">
                        <div class="text-gray-200">
                            Balance
                        </div>
                        <div>
                            {{ dashboard?.user?.offBalance }}/{{ dashboard?.user?.annualQuota }}
                        </div>
                    </div>
                    <div class="center flex-col gap-1 h-full py-4 px-[56px]">
                        <div class="text-gray-200">
                            Pending
                        </div>
                        <div>
                            {{ dashboard?.user?.pendingPaidLeave }}
                        </div>
                    </div>
                </div>
            </div>
            <div class="mb-6 flex">
                <DropdownSortFilter id="filter" type="filter" v-model="selectedFilter" />
                <button type="submit" class="desktop-btn-main w-full sm:w-fit px-6 text-sm !h-10 ml-auto" @click="openModal">Add Time Off</button>
            </div>
            <div class="border border-gray-100 rounded-2xl py-6 mb-6">
                <div class="overflow-x-auto 2xl:overflow-visible">
                    <div class="min-w-[900px]">
                        <div class="text-12 font-medium text-gray-300 px-6 pb-6 flex gap-2">
                            <div class="flex-[1]">
                                Employee ID
                            </div>
                            <div class="flex-[2]">
                                Name
                            </div>
                            <div class="flex-[2]">
                                Dates
                            </div>
                            <div class="flex-[2]">
                                Notes
                            </div>
                            <div class="flex-[1] text-center">
                                File
                            </div>
                            <div class="flex-[1] text-center">
                                Status
                            </div>
                        </div>
                        <template v-if="dashboard?.time_offs?.length > 0">
                            <div v-for="(item, index) in dashboard.time_offs" :key="index"
                                class="px-6 py-3 flex gap-2 items-center text-14 font-medium border-y border-y-gray-75">
                                <div class="flex-[1]">
                                    {{ item.id_number || "N/A"}}
                                </div>
                                <div class="flex-[2] flex gap-3 items-center">
                                    <UserAvatar 
                                        :first-name="dashboard.user.first_name" 
                                        :last-name="dashboard.user.last_name"
                                        :size="`text-10 size-6`" 
                                    />
                                    <div>
                                        {{ item.name }}
                                    </div>
                                </div>
                                <div class="flex-[2]">
                                    {{ formatRangeDates(item.range_dates, false) }}
                                </div>
                                <div class="flex-[2] text-12 font-normal">
                                    {{ item.note }}
                                </div>
                                <div class="flex-[1] center">
                                    <div v-if="item.document">
                                        <NuxtLink :to="getDocumentUrl(item.document)" target="_blank"
                                            rel="noopener noreferrer">
                                            <img src="/public/icons/file.svg">
                                        </NuxtLink>
                                    </div>
                                </div>
                                <div class="flex-[1] center text-center">
                                    <div v-if="item.status === 'pending'"
                                        class="w-[89px] py-1 rounded-full text-gray-300 bg-gray-75">
                                        Pending
                                    </div>
                                    <div v-if="item.status === 'approved'"
                                        class="w-[89px] py-1 rounded-full text-white bg-teal">
                                        Approved
                                    </div>
                                    <div v-if="item.status === 'rejected'"
                                        class="w-[89px] py-1 rounded-full text-white bg-black">
                                        Rejected
                                    </div>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
            </div>
            <Pagination :current-page="currentPage" :total-pages="totalPages" @change-page="fetchDetailTimeOff" />
        </div>
        <ModalAddTimeOff :user="dashboard?.user" :organization-id="organizationId" :show="showModal" @close="closeModal" @updated="fetchDetailTimeOff" />
    </template>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService'
import { useRoute } from 'vue-router'

const dashboardService = useDashboardService()
const config = useRuntimeConfig()
const route = useRoute()

const organizationMemberId = computed(() => route.params.memberId)

const status = ref('loading')
const message = ref('')
const orgData = ref(null)
const dashboard = ref(null)
const selectedFilter = ref(null)
const currentPage = ref(1)
const pageSize = ref(5)
const totalPages = ref(1)
const showModal = ref(false)

const organizationId = computed(() => orgData.value?.id)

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

const getDocumentUrl = (doc) => {
    if (!doc) return null
    const baseHost = 'https://dreampeople.id/uploads'
    return `${baseHost}/${doc}`
}

const fetchDetailTimeOff = async (page = 1) => {
    try {
        const response = await dashboardService.getDetailTimeOff(
            organizationId.value,
            organizationMemberId.value,
            page,
            pageSize.value,
            selectedFilter.value
        )

        if (response.success) {
            dashboard.value = response.data.data
            totalPages.value = response.data.data.paging.total_pages
            currentPage.value = response.data.data.paging.page
            status.value = 'success'
        } else {
            status.value = 'error'
            message.value = response.message || 'Failed to load dashboard'
        }
    } catch (error) {
        console.error('Error fetching detail:', error)
        status.value = 'error'
        message.value = error.message || 'An error occurred while loading the dashboard'
    }
}

const openModal = (employee) => {
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
}

onMounted(() => {
    const stored = localStorage.getItem('organization-data')
    if (!stored) {
        navigateTo('/admin')
        return
    }

    try {
        orgData.value = JSON.parse(stored)
    } catch (error) {
        console.error('Failed to parse organization data:', error)
    }

    fetchDetailTimeOff()
})

watch(selectedFilter, () => {
    currentPage.value = 1
    fetchDetailTimeOff(1)
})

definePageMeta({
    layout: 'admin',
})
</script>
