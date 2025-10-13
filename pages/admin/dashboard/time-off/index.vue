<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <template v-else-if="dashboard">
        <div class="p-12">
            <div class="text-24 font-semibold mb-2">
                Time Off
            </div>
            <div class="text-12 text-gray-300">
                View upcoming time off, remaining leave balances, and approval status.
            </div>
        </div>
        <div class="border-b-2 border-gray-50 px-12 mb-8">
            <div class="">
                <div class="flex gap-2">
                    <NuxtLink to="/admin/dashboard/time-off" class="p-4"
                        :class="tab == 'Time Off Request' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                        @click="tab = 'Time Off Request'">
                        Time Off Request
                    </NuxtLink>
                    <NuxtLink to="/admin/dashboard/time-off/balance" class="p-4"
                        :class="tab == 'Balance' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                        @click="tab = 'Balance'">
                        Balance
                    </NuxtLink>
                </div>
            </div>
        </div>
        <div class="px-12 mb-6">
            <div class="flex gap-2">
                <div class="relative">
                    <div class="absolute top-[13px] left-3">
                        <img src="/public/icons/search-gray.svg">
                    </div>
                    <input type="text" v-model="search" class="form-control w-[300px] !pl-9"
                        placeholder="Search Request" @input="onSearch">
                    <div class="absolute top-[13px] right-3" v-if="typing">
                        <img src="/public/icons/loading.svg" class="size-[14px]">
                    </div>
                </div>
                <div class="ml-auto">
                    <DropdownSortFilter id="filter" type="filter" v-model="selectedFilter" />
                </div>
            </div>
        </div>

        <EmptyStateMember 
            v-if="dashboard.time_offs && dashboard.time_offs.length === 0" 
            icon-src="/icons/umbrella.svg"
            title="No Time Off Request" 
            description="There are no time off requests at the moment." 
        />

        <div v-else>
            <div class="px-12">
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
                            <div v-for="(item, index) in dashboard.time_offs" :key="index"
                                class="px-6 py-3 flex gap-2 items-center text-14 font-medium border-y border-y-gray-75">
                                <div class="flex-[1]">
                                    {{ item.organization_member.id_number || 'N/A' }}
                                </div>
                                <div class="flex-[2] flex gap-3 items-center">
                                    <UserAvatar 
                                        :first-name="item.organization_member.user.userDetails.first_name" 
                                        :last-name="item.organization_member.user.userDetails.last_name"
                                        :size="`text-10 size-6`" 
                                    />
                                    <div @click="openModal(item)" class="cursor-pointer">
                                        {{ item.organization_member.user.userDetails.first_name }} {{
                                            item.organization_member.user.userDetails.last_name }}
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
                                        <NuxtLink :to="getDocumentUrl(item.document)" target="_blank" rel="noopener noreferrer">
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
                                        Accepted
                                    </div>
                                    <div v-if="item.status === 'rejected'"
                                        class="w-[89px] py-1 rounded-full text-white bg-black">
                                        Rejected
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Pagination :current-page="currentPage" :total-pages="totalPages"
                    @change-page="fetchTimeOffDashboard" />
            </div>
        </div>

    </template>
    <ModalEditTimeOff :show="showModal" :employee="selectedEmployee" @close="closeModal"
        @updated="fetchTimeOffDashboard" />
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()
const config = useRuntimeConfig()

const tab = ref('Time Off Request')
const status = ref('loading')
const message = ref('')
const search = ref('')
const selectedEmployee = ref(null)
const debounceTimer = ref(null)
const orgData = ref(null)
const dashboard = ref(null)
const selectedFilter = ref(null)
const currentPage = ref(1)
const pageSize = ref(5)
const totalPages = ref(1)
const typing = ref(false)
const showModal = ref(false)

const organizationId = computed(() => {
    return orgData.value?.id
})

const getDocumentUrl = (doc) => {
    if (!doc) return null
    const baseHost = config.public.apiBase.replace(/\/api$/, '')
    return `${baseHost}/uploads/${doc}`
}

const openModal = (employee) => {
    selectedEmployee.value = employee
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    selectedEmployee.value = null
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

const fetchTimeOffDashboard = async (page = 1, type = 'paid_leave') => {
    try {
        const response = await dashboardService.getTimeOffDashboard(organizationId.value, page, pageSize.value, type, search.value, selectedFilter.value)

        if (response.success) {
            dashboard.value = response.data.data
            totalPages.value = response.data.data.paging.total_pages
            currentPage.value = response.data.data.paging.page
            status.value = 'success'
            typing.value = false
        } else {
            status.value = 'error'
            message.value = response.message || 'Failed to load dashboard'
        }
    } catch (error) {
        console.error('Error fetching dashboard:', error);
        status.value = 'error';
        message.value = error.message || 'An error occurred while loading the dashboard';
    }
}

const onSearch = () => {
    typing.value = true
    if (debounceTimer.value) {
        clearTimeout(debounceTimer.value)
    }

    debounceTimer.value = setTimeout(() => {
        currentPage.value = 1
        fetchTimeOffDashboard(1)
    }, 500)
}

watch(selectedFilter, () => {
    currentPage.value = 1
    fetchTimeOffDashboard(1)
})

onMounted(() => {
    const stored = localStorage.getItem('organization-data')

    if (!stored) {
        console.warn('No organization data found in localStorage');
        navigateTo('/admin');
        return;
    }

    try {
        orgData.value = JSON.parse(stored)
    } catch (error) {
        console.error('Failed to parse organization data:', error)
    }

    fetchTimeOffDashboard()
})

definePageMeta({
    layout: 'admin'
})
</script>