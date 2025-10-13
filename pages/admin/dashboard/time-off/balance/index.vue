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
        <div class="px-12 mb-6">
            <div class="flex gap-2">
                <div class="relative">
                    <div class="absolute top-[13px] left-3">
                        <img src="/public/icons/search-gray.svg">
                    </div>
                    <input type="text" v-model="search" class="form-control w-[300px] !pl-9" placeholder="Search Employee" @input="onSearch">
                    <div class="absolute top-[13px] right-3" v-if="typing">
                        <img src="/public/icons/loading.svg" class="size-[14px]">
                    </div>
                </div>
            </div>
        </div>
    
        <EmptyStateMember 
            v-if="dashboard?.members && dashboard.members.length === 0" 
            icon-src="/icons/users-black.svg"
            icon-class="opacity-30 w-9 h-9"
            title="No Employees Found" 
            description="There are no employees with time off balances at the moment." 
        />
    
        <div v-else>
            <div class="px-12 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <template v-if="dashboard?.members?.length > 0">
                    <div v-for="(item, index) in dashboard.members" :key="index" class="border border-gray-100 rounded-2xl w-full">
                        <NuxtLink :to="`/admin/dashboard/time-off/balance/${item.id}`">
                            <div class="flex items-center gap-4 px-6 py-4 border-b border-b-gray-75">
                                <UserAvatar 
                                    :first-name="item.user.first_name" 
                                    :last-name="item.user.last_name"
                                    :size="`text-12 size-8`" 
                                />
                                <div class="font-medium">
                                    <div>
                                        {{ item.user.first_name }} {{ item.user.last_name }}
                                    </div>
                                    <div class="text-14 text-gray-200">
                                        {{ item.position }}
                                    </div>
                                </div>
                                <img src="/public/icons/arrow-right.svg" class="ml-auto">
                            </div>
                        </NuxtLink>
                        <div class="flex text-14 font-medium">
                            <div class="center flex-col m-auto py-3">
                                <div class="text-gray-200">
                                    Balance
                                </div>
                                <div>
                                    {{ item.time_off_balance.remaining_balance }}/{{ item.time_off_balance.annual_quota }}
                                </div>
                            </div>
                            <div class="border border-gray-75 h-auto py-3"></div>
                            <div class="center flex-col m-auto">
                                <div class="text-gray-200">
                                    Pending
                                </div>
                                <div>
                                    {{ item.time_off_balance.pending_paid_leave }}
                                </div>
                            </div>
                        </div>
                    </div>
                </template>
            </div>
            <div class="px-12">
                <Pagination :current-page="currentPage" :total-pages="totalPages" @change-page="fetchBalanceDashboard"></Pagination>
            </div>
        </div>
    </template>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()

const tab = ref('Balance')
const status = ref('loading')
const message = ref('')
const search = ref('')
const orgData = ref(null)
const debounceTimer = ref(null)
const dashboard = ref(null)
const currentPage = ref(1)
const pageSize = ref(5)
const totalPages = ref(1)
const typing = ref(false)

const organizationId = computed(() => {
    return orgData.value?.id
})

const fetchBalanceDashboard = async (page = 1) => {
    try {
        const response = await dashboardService.getBalanceDashboard(organizationId.value, page, pageSize.value, search.value)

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
        fetchBalanceDashboard(1)
    }, 500)
}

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

    fetchBalanceDashboard()
})

definePageMeta({
    layout: 'admin'
})
</script>