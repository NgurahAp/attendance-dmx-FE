<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <template v-if="dashboard">
        <div class="p-12 flex items-center justify-between">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Employee
                </div>
                <div class="text-12 text-gray-300">
                    Invite new employees and view a complete list of team members
                </div>
            </div>
            <div class="flex gap-4 border border-gray-100 rounded-lg px-6 py-3 cursor-pointer" @click="showModal = true">
                <img src="/public/icons/add-user.svg">
                <div class="text-14 font-medium text-blue">
                    Add Invitation
                </div>
            </div>
        </div>
        <div class="border-b-2 border-gray-50 px-12 mb-8">
            <div class="">
                <div class="flex gap-2">
                    <NuxtLink to="/admin/dashboard/employee" class="p-4"
                        :class="tab == 'Active' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                        @click="tab = 'Active'">
                        Active
                    </NuxtLink>
                    <NuxtLink to="/admin/dashboard/employee/invitation" class="p-4"
                        :class="tab == 'Invitation' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                        @click="tab = 'Invitation'">
                        Invitation
                    </NuxtLink>
                </div>
            </div>
        </div>
        <div class="px-12 mb-6">
            <div class="flex gap-2">
                <div class="relative">
                    <div class="absolute top-[13px] left-3">
                        <img src="/public/icons/search-gray.svg" alt="search">
                    </div>
                    <input type="text" v-model="search" class="form-control w-[300px] !pl-9" placeholder="Search Invitation" @input="onSearch">
                    <div class="absolute top-[13px] right-3" v-if="typing">
                        <img src="/public/icons/loading.svg" class="size-[14px]">
                    </div>
                </div>
                <div class="ml-auto">
                    <DropdownSortFilter id="filter" type="invitation" v-model="selectedFilter" />
                </div>
            </div>
        </div>

        <EmptyStateMember 
            v-if="dashboard.invitations && dashboard.invitations.length === 0" 
            icon-src="/icons/mail.svg"
            title="No Invitations Sent" 
            description="You haven't sent any invitations yet. Click 'Add Invitation' to invite new employees to join your team." 
        />

        <div v-else class="px-12 mb-6">
            <div class="border border-gray-100 rounded-2xl py-6 mb-6">
                <div class="text-12 font-medium text-gray-300 px-6 pb-6 flex">
                    <div class="w-2/6">
                        Email
                    </div>
                    <div class="w-1/6">
                        Name
                    </div>
                    <div class="w-1/6">
                        Position
                    </div>
                    <div class="w-1/6 text-center">
                        Link
                    </div>
                    <div class="w-1/6 text-center">
                        Expired Date
                    </div>
                    <div class="w-1/6 text-center">
                        Status
                    </div>
                </div>
                <div v-for="(item, index) in dashboard.invitations" :key="index"
                    class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                    <div class="w-2/6">
                        {{ item.email }}
                    </div>
                    <div class="w-1/6">
                        {{ item.first_name }} {{ item.last_name }}
                    </div>
                    <div class="w-1/6">
                        {{ item.position }}
                    </div>
                    <div class="w-1/6 text-center text-blue cursor-pointer" @click="copyLink(item.link)">
                        Copy
                    </div>
                    <div class="w-1/6 text-center">
                        {{ formatRangeDates(item.expired_date, false) }}
                    </div>
                    <div class="w-1/6 center text-center">
                        <div v-if="item.status === 'pending'" class="w-[89px] py-1 rounded-full bg-purple text-white capitalize">
                            Pending
                        </div>
                        <div v-else-if="item.status === 'success'" class="w-[89px] py-1 rounded-full bg-teal text-white capitalize">
                            Succes
                        </div>
                    </div>
                </div>
            </div>
            <Pagination :current-page="currentPage" :total-pages="totalPages"
                @change-page="fetchEmployeeInvitationDashboard" />
        </div>
        
        <ModalInvitation :show="showModal" @close="closeModal" @invited="fetchEmployeeInvitationDashboard" />
    </template>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()

const status = ref('loading')
const tab = ref('Invitation')
const search = ref('')
const message = ref('')
const orgData = ref(null)
const debounceTimer = ref(null)
const dashboard = ref(null)
const selectedFilter = ref(null)
const currentPage = ref(1)
const pageSize = ref(6)
const totalPages = ref(1)
const showModal = ref(false)
const typing = ref(false)

const organizationId = computed(() => {
    return orgData.value?.id;
});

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

const closeModal = () => {
    showModal.value = false
}

const copyLink = (item) => {
    navigator.clipboard.writeText(item).then().catch((error) => console.error('Failed to copy: ', error))
}

const fetchEmployeeInvitationDashboard = async (page = 1) => {
    try {
        const response = await dashboardService.getEmployeesInvitationDashboard(
            organizationId.value,
            page,
            pageSize.value,
            search.value,
            selectedFilter.value,
        )

        if (response.success) {
            console.log(response.data)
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
        status.value = 'error'
        message.value = error.message || 'An error occurred while loading the dashboard'
        dashboard.value = null
    }
}

const onSearch = () => {
    typing.value = true
    if (debounceTimer.value) {
        clearTimeout(debounceTimer.value)
    }

    debounceTimer.value = setTimeout(() => {
        currentPage.value = 1
        fetchEmployeeInvitationDashboard(1)
    }, 500)
}

watch(selectedFilter, () => {
    currentPage.value = 1
    fetchEmployeeInvitationDashboard(1)
})

onMounted(() => {
    const stored = localStorage.getItem('organization-data');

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

    fetchEmployeeInvitationDashboard();
});

definePageMeta({
    layout: 'admin'
})
</script>