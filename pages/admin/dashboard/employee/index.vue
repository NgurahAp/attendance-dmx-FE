<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <template v-if="dashboard">
        <div class="p-12">
            <div class="text-24 font-semibold mb-2">
                Employee
            </div>
            <div class="text-12 text-gray-300">
                Invite new employees and view a complete list of team members
            </div>
        </div>
        <div class="border-b-2 border-gray-50 px-12 mb-8">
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
        <div class="px-12 mb-6">
            <div class="flex gap-2">
                <div class="relative">
                    <div class="absolute top-[13px] left-3">
                        <img src="/public/icons/search-gray.svg" alt="search">
                    </div>
                    <input type="text" v-model="search" class="form-control w-[300px] !pl-9" placeholder="Search Employee" @input="onSearch">
                    <div class="absolute top-[13px] right-3" v-if="typing">
                        <img src="/public/icons/loading.svg" class="size-[14px]">
                    </div>
                </div>
            </div>
        </div>

        <EmptyStateMember 
            v-if="dashboard.members && dashboard.members.length === 0" 
            icon-src="/icons/users-black.svg"
            icon-class="opacity-30 w-9 h-9"
            title="No Employees Found" 
            description="There are no employees to display at the moment." 
        />

        <div v-else>
            <div class="px-12 mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="(item, index) in dashboard.members" :key="index" class="border border-gray-100 rounded-2xl w-full">
                    <div class="flex items-center gap-4 px-6 py-4 border-b border-b-gray-75">
                        <UserAvatar 
                            :first-name="item.first_name" 
                            :last-name="item.last_name"
                            :size="`text-12 size-8`" 
                        />
                        <div class="font-medium">
                            <div>
                                {{ item.first_name }} {{ item.last_name }}
                            </div>
                            <div class="text-14 text-gray-200">
                                {{ item.position }}
                            </div>
                        </div>
                        <div class="ml-auto">
                            <NuxtLink :to="`/admin/dashboard/employee/${item.id}`">
                                <img src="/public/icons/arrow-right.svg" class="ml-auto">
                            </NuxtLink>
                        </div>
                    </div>
                    <div class="flex text-14 font-medium px-6 py-3">
                        <div class="flex flex-col w-1/2">
                            <div class="text-gray-200">
                                ID Number
                            </div>
                            <div>
                                {{ item.id_number || "N/A"}}
                            </div>
                        </div>
                        <div class="flex flex-col ml-auto w-1/2">
                            <div class="text-gray-200">
                                Phone
                            </div>
                            <div>
                                {{ item.phone_number || "N/A"}}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="px-12">
                <Pagination :current-page="currentPage" :total-pages="totalPages" @change-page="fetchEmployeesDashboard" />
            </div>
        </div>
    </template>
</template>

<script setup>
    import { useDashboardService } from '~/service/dashboardService';

    const dashboardService = useDashboardService()

    const tab = ref('Active')
    const status = ref('loading')
    const message = ref('')
    const search = ref('')
    const orgData = ref(null)
    const debounceTimer = ref(null)
    const dashboard = ref(null)
    const currentPage = ref(1)
    const pageSize = ref(6)
    const totalPages = ref(1)
    const typing = ref(false)

    const organizationId = computed(() => {
        return orgData.value?.id;
    });

    const fetchEmployeesDashboard = async (page = 1) => {
        try {
            const response = await dashboardService.getEmployeesDashboard(
                organizationId.value,
                page,
                pageSize.value,
                search.value
            )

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
            fetchEmployeesDashboard(1)
        }, 500)
    }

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

        fetchEmployeesDashboard();
    });

    definePageMeta({
        layout: 'admin'
    })
</script>