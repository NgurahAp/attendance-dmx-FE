<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <div v-else-if="dashboard" class="p-12">
        <div class="mb-12 flex items-center">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Report
                </div>
                <div class="text-12 text-gray-300">
                    Generate comprehensive attendance summaries
                </div>
            </div>
            <div class="ml-auto mr-12">
                <div class="center border border-gray-100 rounded-lg">
                    <button @click="prevDay" class="p-[10px]">
                        <img src="/public/icons/angle-right-gray.svg" class="rotate-180">
                    </button>
                    <VueDatePicker v-model="dateRange" :enable-time-picker="false" :clearable="false"
                        :format="datePickerFormat" range />
                    <button @click="nextDay" class="p-[10px]">
                        <img src="/public/icons/angle-right-gray.svg">
                    </button>
                </div>
            </div>
            <div class="flex items-center gap-2 cursor-pointer" @click="exportEmployeesReport">
                <img src="/public/icons/download.svg">
                <div class="text-12 font-medium text-gray-300">
                    Download Report
                </div>
            </div>
        </div>
        <div class="mb-6">
            <div class="flex gap-2">
                <div class="relative">
                    <div class="absolute top-[13px] left-3">
                        <img src="/public/icons/search-gray.svg" alt="search">
                    </div>
                    <input type="text" v-model="search" class="form-control w-[300px] !pl-9"
                        placeholder="Search Employee" @input="onSearch">
                    <div class="absolute top-[13px] right-3" v-if="typing">
                        <img src="/public/icons/loading.svg" class="size-[14px]">
                    </div>
                </div>
            </div>
        </div>
        <div class="mb-6 flex flex-col gap-4">
            <template v-if="dashboard?.members_attendance?.length > 0">
                <div class="border border-gray-100 rounded-2xl pl-6 pr-8 py-6"
                    v-for="(item, index) in dashboard.members_attendance" :key="index">
                    <div class="overflow-x-auto 2xl:overflow-visible">
                        <div class="min-w-[900px]">
                            <div class="flex justify-between gap-1">
                                <div class="flex items-center mb-auto gap-4 w-52">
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
                                </div>
                                <div class="flex gap-6 mb-auto">
                                    <div class="center flex-col gap-3 w-64">
                                        <div class="flex w-full justify-between">
                                            <div v-for="n in getMemberProgressBar(item).onSite" :key="`onsite-${n}`"
                                                class="w-[6px] h-5 rounded bg-teal"></div>
                                            <div v-for="n in getMemberProgressBar(item).onSiteLate" :key="`onsite-late-${n}`"
                                                class="w-[6px] h-5 rounded bg-teal">
                                                <div class="w-full h-1/2 rounded bg-orange"></div>
                                            </div>
                                            <div v-for="n in getMemberProgressBar(item).remote" :key="`remote-${n}`"
                                                class="w-[6px] h-5 rounded bg-purple"></div>
                                            <div v-for="n in getMemberProgressBar(item).remoteLate" :key="`remote-late-${n}`"
                                                class="w-[6px] h-5 rounded bg-purple">
                                                <div class="w-full h-1/2 rounded bg-orange"></div>
                                            </div>
                                            <div v-for="n in getMemberProgressBar(item).notAttend" :key="`absent-${n}`"
                                                class="w-[6px] h-5 rounded bg-gray-100"></div>
                                        </div>
                                        <div class="flex w-full justify-between">
                                            <div class="center flex-col">
                                                <div class="flex items-center gap-1">
                                                    <div class="size-[6px] bg-green rounded-full"></div>
                                                    <div class="text-8">
                                                        On Site
                                                    </div>
                                                </div>
                                                <div class="text-16 font-semibold">
                                                    {{ getMemberStats(item).onSiteRate }}%
                                                </div>
                                                <div class="text-8 text-gray-300">
                                                    {{ item.attendance_stats.status_breakdown.wfo }} Times
                                                </div>
                                            </div>
                                            <div class="center flex-col">
                                                <div class="flex items-center gap-1">
                                                    <div class="size-[6px] bg-purple rounded-full"></div>
                                                    <div class="text-8">
                                                        Remote
                                                    </div>
                                                </div>
                                                <div class="text-16 font-semibold">
                                                    {{ getMemberStats(item).remoteRate }}%
                                                </div>
                                                <div class="text-8 text-gray-300">
                                                    {{ item.attendance_stats.status_breakdown.wfh }} Times
                                                </div>
                                            </div>
                                            <div class="center flex-col">
                                                <div class="flex items-center gap-1">
                                                    <div class="size-[6px] bg-orange rounded-full"></div>
                                                    <div class="text-8">
                                                        Late
                                                    </div>
                                                </div>
                                                <div class="text-16 font-semibold">
                                                    {{ getMemberStats(item).lateRate }}%
                                                </div>
                                                <div class="text-8 text-gray-300">
                                                    {{ item.attendance_stats.status_breakdown.late }} Times
                                                </div>
                                            </div>
                                            <div class="center flex-col">
                                                <div class="flex items-center gap-1">
                                                    <div class="size-[6px] bg-gray-300 rounded-full"></div>
                                                    <div class="text-8">
                                                        Not Attend
                                                    </div>
                                                </div>
                                                <div class="text-16 font-semibold">
                                                    {{ getMemberStats(item).notAttendRate }}%
                                                </div>
                                                <div class="text-8 text-gray-300">
                                                    {{ item.attendance_stats.absent_days }} Times
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <div class="text-18 font-semibold">
                                            {{ Math.round(item.attendance_stats.attendance_rate) }}%
                                        </div>
                                        <div class="text-12 font-medium text-gray-300">
                                            Attendance Rate
                                        </div>
                                    </div>
                                </div>
                                <div class="flex gap-8 h-fit">
                                    <div>
                                        <div class="text-8 text-gray-300">
                                            Time Off
                                        </div>
                                        <div class="text-14 font-medium">
                                            {{ item.attendance_stats.paid_leave_count }} Day
                                        </div>
                                    </div>
                                    <div class="border border-gray-100"></div>
                                    <div>
                                        <div class="text-8 text-gray-300">
                                            Sick Leave
                                        </div>
                                        <div class="text-14 font-medium">
                                            {{ item.attendance_stats.sick_leave_count }} Days
                                        </div>
                                    </div>
                                </div>
                                <div class="flex flex-col justify-between">
                                    <NuxtLink :to="`/admin/dashboard/report/${item.member_id}`">
                                        <img src="/public/icons/arrow-right.svg" class="ml-auto">
                                    </NuxtLink>
                                    <div class="flex items-center gap-2 cursor-pointer"
                                        @click="exportEmployeeReport(item.member_id)">
                                        <img src="/public/icons/download.svg">
                                        <div class="text-12 font-medium text-gray-300">
                                            Download Report
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </template>
        </div>
        <Pagination :current-page="currentPage" :total-pages="totalPages" @change-page="fetchReportDashboard" />
    </div>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()

const status = ref('loading')
const message = ref('')
const search = ref('')
const orgData = ref(null)
const debounceTimer = ref(null)
const dashboard = ref(null)
const today = new Date()
const start_date = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const end_date = ref(new Date(today.getFullYear(), today.getMonth() + 1, 0))
const currentPage = ref(1)
const pageSize = ref(5)
const totalPages = ref(1)
const typing = ref(false)
const hasUserChangedDate = ref(false)

const organizationId = computed(() => {
    return orgData.value?.id;
});

const dateRange = computed({
    get: () => [start_date.value, end_date.value],
    set: (val) => {
        if (Array.isArray(val)) {
            start_date.value = val[0] || null
            end_date.value = val[1] || null
        }
    }
})

const prevDay = () => {
    if (start_date.value) {
        const d = new Date(start_date.value)
        d.setDate(d.getDate() - 1)
        start_date.value = d
    }
    if (end_date.value) {
        const d = new Date(end_date.value)
        d.setDate(d.getDate() - 1)
        end_date.value = d
    }
}

const nextDay = () => {
    if (start_date.value) {
        const d = new Date(start_date.value)
        d.setDate(d.getDate() + 1)
        start_date.value = d
    }
    if (end_date.value) {
        const d = new Date(end_date.value)
        d.setDate(d.getDate() + 1)
        end_date.value = d
    }
}

const datePickerFormat = (date) => {
    if (!date) return ''
    if (Array.isArray(date)) {
        const [start, end] = date
        if (!start || !end) return ''
        const options1 = { day: '2-digit', month: 'short' }
        const options2 = { day: '2-digit', month: 'short', year: 'numeric' }
        return `${start.toLocaleDateString('en-GB', options1)} - ${end.toLocaleDateString('en-GB', options2)}`
    }
    return date.toLocaleDateString('en-GB')
}

const getCutOffDateRange = (cutOffDate) => {
    const today = new Date()
    let start = new Date(today.getFullYear(), today.getMonth() - 1, cutOffDate + 1)
    let end = new Date(today.getFullYear(), today.getMonth(), cutOffDate)
    return { start, end }
}

const onSearch = () => {
    typing.value = true
    if (debounceTimer.value) {
        clearTimeout(debounceTimer.value)
    }

    debounceTimer.value = setTimeout(() => {
        currentPage.value = 1
        fetchReportDashboard(1)
    }, 500)
}

const getMemberStats = (member) => {
    const stats = member.attendance_stats
    const totalWorkingDays = stats.total_working_days

    if (totalWorkingDays === 0) {
        return {
            onSiteRate: 0,
            remoteRate: 0,
            lateRate: 0,
            notAttendRate: 0
        }
    }

    return {
        onSiteRate: Math.round((stats.status_breakdown.wfo / totalWorkingDays) * 100),
        remoteRate: Math.round((stats.status_breakdown.wfh / totalWorkingDays) * 100),
        lateRate: Math.round((stats.status_breakdown.late / totalWorkingDays) * 100),
        notAttendRate: Math.round(((stats.absent_days + stats.paid_leave_count + stats.sick_leave_count) / totalWorkingDays) * 100)
    }
}

const getMemberProgressBar = (member) => {
    const totalBars = 24
    const attendanceData = member.attendance_stats || {}
    const totalWorkingDays = attendanceData.total_working_days || 0

    if (totalWorkingDays === 0) {
        return {
            onSite: 0,
            onSiteLate: 0,
            remote: 0,
            remoteLate: 0,
            notAttend: totalBars
        }
    }

    const wfo = attendanceData.status_breakdown?.wfo || 0
    const wfh = attendanceData.status_breakdown?.wfh || 0
    const late = attendanceData.status_breakdown?.late || 0
    const absent = attendanceData.absent_days || 0
    const paidLeave = attendanceData.paid_leave_count || 0
    const sickLeave = attendanceData.sick_leave_count || 0

    let onSiteCount = Math.round((wfo / totalWorkingDays) * totalBars)
    let remoteCount = Math.round((wfh / totalWorkingDays) * totalBars)
    let notAttendCount = Math.round(((absent + paidLeave + sickLeave) / totalWorkingDays) * totalBars)

    let onSiteLateCount = Math.round((wfo > 0 ? (late / wfo) * onSiteCount : 0))
    let remoteLateCount = Math.round((wfh > 0 ? (late / wfh) * remoteCount : 0))

    let totalAssigned = onSiteCount + remoteCount + notAttendCount
    if (totalAssigned > totalBars) {
        const excess = totalAssigned - totalBars
        notAttendCount = Math.max(0, notAttendCount - excess)
    }

    return {
        onSite: Math.max(0, onSiteCount - onSiteLateCount),
        onSiteLate: Math.max(0, onSiteLateCount),
        remote: Math.max(0, remoteCount - remoteLateCount),
        remoteLate: Math.max(0, remoteLateCount),
        notAttend: Math.max(0, notAttendCount)
    }
}

const formatDateLocal = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const fetchReportDashboard = async (page = 1) => {
    try {
        const response = await dashboardService.getReportDashboard(
            organizationId.value,
            page,
            pageSize.value,
            formatDateLocal(start_date.value),
            formatDateLocal(end_date.value),
            search.value
        )

        if (response.success) {
            dashboard.value = response.data.data

            if (!hasUserChangedDate.value && dashboard.value.organization?.cut_off_date) {
                const { start, end } = getCutOffDateRange(dashboard.value.organization.cut_off_date)
                start_date.value = start
                end_date.value = end
            }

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

const exportEmployeesReport = async () => {
    try {
        const response = await dashboardService.exportEmployeesReport(
            organizationId.value,
            currentPage.value,
            pageSize.value,
            formatDateLocal(start_date.value),
            formatDateLocal(end_date.value),
        );

        if (response.success) {
            const blob = new Blob(
                [response.data],
                { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }
            );

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;

            const start = formatDateLocal(start_date.value);
            const end = formatDateLocal(end_date.value);
            link.setAttribute('download', `employee_report_${start}_${end}.xlsx`);

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);
        } else {
            alert(response.message || 'Failed to export report');
        }
    } catch (error) {
        console.error('Download error:', error);
        alert('Failed to export report');
    }
};

const exportEmployeeReport = async (organizationMemberId) => {
    try {
        const response = await dashboardService.exportEmployeeReport(
            organizationId.value,
            organizationMemberId,
            currentPage.value,
            pageSize.value,
            formatDateLocal(start_date.value),
            formatDateLocal(end_date.value),
        );

        if (response.success) {
            const blob = new Blob(
                [response.data],
                { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }
            );

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;

            const start = formatDateLocal(start_date.value);
            const end = formatDateLocal(end_date.value);
            link.setAttribute('download', `employee_report_${start}_${end}.xlsx`);

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(url);
        } else {
            alert(response.message || 'Failed to export report');
        }
    } catch (error) {
        console.error('Download error:', error);
        alert('Failed to export report');
    }
};

watch([start_date, end_date], () => {
    hasUserChangedDate.value = true
    fetchReportDashboard(currentPage.value)
}, { immediate: false })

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

    fetchReportDashboard();
});

definePageMeta({
    layout: 'admin'
})
</script>

<style scoped>
:deep(.dp__input_wrap) {
    display: flex !important;
    align-items: center !important;
    flex-direction: row-reverse !important;
    padding: 16px 14px !important;
    border-radius: 8px !important;
    width: fit-content !important;
    position: static !important;
}

:deep(.dp__input_icons) {
    order: -1 !important;
    position: static !important;
    display: flex !important;
    margin-right: 8px !important;
    margin-left: 0 !important;
    flex-shrink: 0 !important;
    padding: 0 !important;
}

:deep(.dp__input_icon) {
    position: static !important;
    inset: auto !important;
    transform: none !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 16px !important;
    height: 16px !important;
    margin: 0 !important;
}

:deep(.dp__input) {
    text-align: center !important;
    border: none !important;
    outline: none !important;
    padding: 0 !important;
    padding-left: 10px !important;
    margin: 0 !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    font-family: 'Radio Canada' !important;
    width: fit-content !important;
}
</style>