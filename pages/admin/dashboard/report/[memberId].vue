<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <div v-else-if="dashboard" class="p-12">
        <div class="flex items-center gap-4 mb-10 text-12 font-medium">
            <NuxtLink to="/admin/dashboard">
                <img src="/public/icons/home-gray.svg">
            </NuxtLink>
            <img src="/public/icons/chevron-right.svg">
            <NuxtLink to="/admin/dashboard/report">
                Report
            </NuxtLink>
            <img src="/public/icons/chevron-right.svg">
            <div class="text-gray-300">
                {{ dashboard.user.first_name }} {{ dashboard.user.last_name }}
            </div>
        </div>
        <div class="mb-12 flex items-center">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Report
                </div>
                <div class="text-12 text-gray-300">
                    Generate comprehensive attendance summaries
                </div>
            </div>
            <div class="ml-auto">
                <div class="center border border-gray-100 rounded-lg">
                    <button @click="prevMonth" class="p-[10px]">
                        <img src="/public/icons/angle-right-gray.svg" class="rotate-180">
                    </button>
                    <VueDatePicker v-model="dateRange" :enable-time-picker="false" :clearable="false" :format="datePickerFormat" range month-picker />
                    <button @click="nextMonth" class="p-[10px]">
                        <img src="/public/icons/angle-right-gray.svg">
                    </button>
                </div>
                <div v-if="dateRangeError" class="text-red-500 text-10 mt-2 text-center max-w-64">
                    {{ dateRangeError }}
                </div>
            </div>
        </div>
        <div class="mb-12 flex gap-7">
            <div class="px-6 pt-4 pb-8 border border-gray-100 rounded-2xl min-w-72">
                <div class="flex items-center mb-6 gap-4">
                    <UserAvatar 
                        :first-name="dashboard.user.first_name" 
                        :last-name="dashboard.user.last_name"
                        :size="`text-12 size-8`" 
                    />
                    <div class="font-medium">
                        <div class="mb-1">
                            {{ dashboard.user.first_name }} {{ dashboard.user.last_name }}
                        </div>
                        <div class="text-14 text-gray-200">
                            {{ dashboard.user.position }}
                        </div>
                    </div>
                </div>
                <div class="flex justify-between gap-1 mb-4">
                    <div v-for="n in getMemberProgressBar.onSite" :key="`onsite-${n}`"
                        class="w-[6px] h-5 rounded bg-teal"></div>
                    <div v-for="n in getMemberProgressBar.onSiteLate" :key="`onsite-late-${n}`"
                        class="w-[6px] h-5 rounded bg-teal">
                        <div class="w-full h-1/2 rounded bg-orange"></div>
                    </div>
                    <div v-for="n in getMemberProgressBar.remote" :key="`remote-${n}`"
                        class="w-[6px] h-5 rounded bg-purple"></div>
                    <div v-for="n in getMemberProgressBar.remoteLate" :key="`remote-late-${n}`"
                        class="w-[6px] h-5 rounded bg-purple">
                        <div class="w-full h-1/2 rounded bg-orange"></div>
                    </div>
                    <div v-for="n in getMemberProgressBar.notAttend" :key="`absent-${n}`"
                        class="w-[6px] h-5 rounded bg-gray-100"></div>
                </div>
                <div class="grid grid-cols-2 justify-between gap-4 mb-5">
                    <div>
                        <div class="border border-gray-75 rounded-lg py-2 px-3 mb-3">
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-green rounded-full"></div>
                                <div class="text-8 text-gray-300">
                                    On Site
                                </div>
                            </div>
                            <div class="text-14 font-medium mb-1">
                                {{ getMemberStats.onSiteRate }}%
                            </div>
                            <div class="text-10 text-gray-300">
                                {{ dashboard.user.statusBreakdown.wfo }} Times
                            </div>
                        </div>
                        <div class="border border-gray-75 rounded-lg py-2 px-3">
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-orange rounded-full"></div>
                                <div class="text-8 text-gray-300">
                                    Late
                                </div>
                            </div>
                            <div class="text-14 font-medium mb-1">
                                {{ getMemberStats.lateRate }}%
                            </div>
                            <div class="text-10 text-gray-300">
                                {{ dashboard.user.statusBreakdown.late }} Times
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="border border-gray-75 rounded-lg py-2 px-3 mb-3">
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-purple rounded-full"></div>
                                <div class="text-8 text-gray-300">
                                    Remote
                                </div>
                            </div>
                            <div class="text-14 font-medium mb-1">
                                {{ getMemberStats.remoteRate }}%
                            </div>
                            <div class="text-10 text-gray-300">
                                {{ dashboard.user.statusBreakdown.wfh }} Times
                            </div>
                        </div>
                        <div class="border border-gray-75 rounded-lg py-2 px-3">
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-gray-300 rounded-full"></div>
                                <div class="text-8 text-gray-300">
                                    Not Attend
                                </div>
                            </div>
                            <div class="text-14 font-medium mb-1">
                                {{ getMemberStats.notAttendRate }}%
                            </div>
                            <div class="text-10 text-gray-300">
                                {{ dashboard.user.statusBreakdown.not_attend }} Times
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-center mb-5">
                    <div class="text-18 font-semibold">
                        {{ Math.round(dashboard.user.statusBreakdown.attendance_rate) }}%
                    </div>
                    <div class="text-12 font-medium text-gray-300">
                        Attendance Rate
                    </div>
                </div>
                <div class="flex justify-evenly h-fit mb-10">
                    <div>
                        <div class="text-8 text-gray-300">
                            Time Off
                        </div>
                        <div class="text-14 font-medium">
                            {{ dashboard.user.statusBreakdown.paid_leave }} Day
                        </div>
                    </div>
                    <div class="border-l border-gray-100"></div>
                    <div>
                        <div class="text-8 text-gray-300">
                            Sick Leave
                        </div>
                        <div class="text-14 font-medium">
                            {{ dashboard.user.statusBreakdown.sick_leave }} Days
                        </div>
                    </div>
                </div>
                <div class="center gap-2 cursor-pointer" @click="exportEmployeeReport">
                    <img src="/public/icons/download.svg">
                    <div class="text-12 font-medium text-gray-300">
                        Download Report
                    </div>
                </div>
            </div>
            <div class="flex-1">
                <div class="py-6 mb-6 border border-gray-100 rounded-2xl">
                    <div class="text-12 font-medium text-gray-300 px-6 pb-6 flex">
                        <div class="w-1/4">
                            Date
                        </div>
                        <div class="w-2/4">
                            Clock In - Out
                        </div>
                        <div class="w-1/4 text-center">
                            Status
                        </div>
                    </div>
                    <template v-if="dashboard.daily_reports.length > 0">
                        <div v-for="(item, index) in dashboard.daily_reports" :key="index"
                            class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75"
                            :class="{ 'bg-gray-75': item.status === 'not_attend', 'bg-[#EBECEE]': item.status === 'paid_leave' || item.status === 'sick_leave' }">
                            <div class="w-1/4">
                                {{ formatRangeDates(item.date) }}
                            </div>
                            <div v-if="item.check_in_time" class="w-2/4 flex items-center relative">
                                <div>
                                    {{ formatTime(item.check_in_time) }}
                                </div>
                                <div class="flex items-center relative mx-2">
                                    <div class="w-[121px] border-t border-gray-200"></div>
                                    <div
                                        class="absolute left-1/2 -translate-x-1/2 px-2 text-10 font-medium text-gray-300 text-center whitespace-nowrap"
                                        :class="item.status === 'paid_leave' || item.status === 'sick_leave' ? 'bg-[#EBECEE]' : 'bg-white'">
                                        {{ calculateWorkDuration(item.check_in_time, item.check_out_time) }}
                                    </div>
                                </div>
                                <div>
                                    {{ formatTime(item.check_out_time) }}
                                </div>
                                <div v-if="item.status === 'late'" class="flex items-center gap-1 ml-[18px]">
                                    <div class="size-[6px] bg-orange rounded-full"></div>
                                    <div class="text-8">
                                        Late
                                    </div>
                                </div>
                            </div>
                            <div v-else-if="!item.check_in_time && !item.check_out_time" class="w-2/4 text-center">
                            </div>
                            <div class="w-1/4 center text-center">
                                <div v-if="item.attendance_type === 'wfo'"
                                    class="w-[89px] py-1 rounded-full bg-teal text-white">
                                    On Site
                                </div>
                                <div v-else-if="item.attendance_type === 'wfh'"
                                    class="w-[89px] py-1 rounded-full bg-purple text-white">
                                    Remote
                                </div>
                                <div v-else-if="item.status === 'paid_leave' || item.status === 'sick_leave'"
                                    class="w-[89px] py-1 rounded-full bg-black text-white">
                                    {{ formatTimeOffType(item.status) }}
                                </div>
                                <div v-else-if="item.status === 'not_attend'"
                                    class="px-3 py-1 text-gray-500">
                                    Not Attend
                                </div>
                                <div v-else-if="item.status === 'no_record'"
                                    class="px-3 py-1 text-gray-500">
                                    No Record
                                </div>
                            </div>
                        </div>
                    </template>
                </div>
                <Pagination :current-page="currentPage" :total-pages="totalPages"
                    @change-page="fetchEmployeeDetailReport" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()
const route = useRoute()

const status = ref('loading')
const message = ref('')
const dateRangeError = ref('')
const orgData = ref(null);
const dashboard = ref(null)
const today = new Date()
const start_date = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const end_date = ref(new Date(today.getFullYear(), today.getMonth() + 1, 0))
const currentPage = ref(1)
const pageSize = ref(5)
const totalPages = ref(1)
const hasUserChangedDate = ref(false)

const organizationMemberId = computed(() => route.params.memberId)

const organizationId = computed(() => {
    return orgData.value?.id;
});

const dateRange = computed({
    get: () => {
        // Convert Date objects to month picker format for display
        if (start_date.value && end_date.value) {
            return [
                { month: start_date.value.getMonth(), year: start_date.value.getFullYear() },
                { month: end_date.value.getMonth(), year: end_date.value.getFullYear() }
            ]
        }
        return [start_date.value, end_date.value]
    },
    set: (val) => {
        if (Array.isArray(val) && val.length === 2) {
            const startVal = val[0]
            const endVal = val[1]

            let startMonth, startYear, endMonth, endYear

            // Extract month and year from the selected values
            if (startVal) {
                if (startVal instanceof Date) {
                    startMonth = startVal.getMonth()
                    startYear = startVal.getFullYear()
                } else if (typeof startVal === 'object' && startVal.month !== undefined && startVal.year !== undefined) {
                    startMonth = startVal.month
                    startYear = startVal.year
                }
            }

            if (endVal) {
                if (endVal instanceof Date) {
                    endMonth = endVal.getMonth()
                    endYear = endVal.getFullYear()
                } else if (typeof endVal === 'object' && endVal.month !== undefined && endVal.year !== undefined) {
                    endMonth = endVal.month
                    endYear = endVal.year
                }
            }

            // Validation: Check if same month and year
            if (startMonth !== undefined && startYear !== undefined && endMonth !== undefined && endYear !== undefined) {
                // Clear previous error
                dateRangeError.value = ''

                if (startYear === endYear && startMonth === endMonth) {
                    dateRangeError.value = 'Start and end month cannot be the same. Please select different months.'
                    return
                }

                // Validation: Check if end month is before start month
                const startDate = new Date(startYear, startMonth)
                const endDate = new Date(endYear, endMonth)

                if (endDate < startDate) {
                    dateRangeError.value = 'End month must be after start month.'
                    return
                }

                const cutOffDate = dashboard.value?.organization?.cut_off_date || 25

                // Set start date to (cutOffDate + 1) of the start month
                const calculatedStartDate = new Date(startYear, startMonth, cutOffDate + 1)

                // Set end date to cutOffDate of the end month  
                const calculatedEndDate = new Date(endYear, endMonth, cutOffDate)

                // Final validation: ensure end_date > start_date
                if (calculatedEndDate <= calculatedStartDate) {
                    dateRangeError.value = 'The selected date range is invalid. Please choose a wider range.'
                    return
                }

                start_date.value = calculatedStartDate
                end_date.value = calculatedEndDate
            }
        }
    }
})


const getMemberStats = computed(() => {
    const stats = dashboard.value.user.statusBreakdown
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
        onSiteRate: Math.round((stats.wfo / totalWorkingDays) * 100),
        remoteRate: Math.round((stats.wfh / totalWorkingDays) * 100),
        lateRate: Math.round((stats.late / totalWorkingDays) * 100),
        notAttendRate: Math.round(((stats.not_attend + stats.paid_leave + stats.sick_leave) / totalWorkingDays) * 100)
    }
})

const getMemberProgressBar = computed(() => {
    const totalBars = 24
    const stats = dashboard.value?.user?.statusBreakdown || {}
    const totalWorkingDays = stats.total_working_days || 0

    if (totalWorkingDays === 0) {
        return {
            onSite: 0,
            onSiteLate: 0,
            remote: 0,
            remoteLate: 0,
            notAttend: totalBars
        }
    }

    const wfo = stats.wfo || 0
    const wfh = stats.wfh || 0
    const late = stats.late || 0
    const notAttend = stats.not_attend || 0
    const paidLeave = stats.paid_leave || 0
    const sickLeave = stats.sick_leave || 0
    const totalDays = stats.total_working_days || 0

    let onSiteBars = Math.round((wfo / totalDays) * totalBars)
    let remoteBars = Math.round((wfh / totalDays) * totalBars)
    let notAttendBars = Math.round(((notAttend + paidLeave + sickLeave) / totalDays) * totalBars)

    let onSiteLateBars = wfo > 0
        ? Math.round((late / wfo) * onSiteBars)
        : 0

    let remoteLateBars = wfh > 0
        ? Math.round((late / wfh) * remoteBars)
        : 0

    const calculatedTotal = onSiteBars + remoteBars + notAttendBars
    let adjustedNotAttendBars = notAttendBars

    if (calculatedTotal < totalBars) {
        adjustedNotAttendBars += (totalBars - calculatedTotal)
    } else if (calculatedTotal > totalBars) {
        const excess = calculatedTotal - totalBars
        adjustedNotAttendBars = Math.max(0, notAttendBars - excess)
    }

    return {
        onSite: Math.max(0, onSiteBars - onSiteLateBars),
        onSiteLate: Math.max(0, onSiteLateBars),
        remote: Math.max(0, remoteBars - remoteLateBars),
        remoteLate: Math.max(0, remoteLateBars),
        notAttend: Math.max(0, adjustedNotAttendBars)
    }
})

const prevMonth = () => {
    if (start_date.value && end_date.value) {
        dateRangeError.value = '' // Clear error
        const cutOffDate = dashboard.value?.organization?.cut_off_date || 25

        const startD = new Date(start_date.value)
        const endD = new Date(end_date.value)

        startD.setMonth(startD.getMonth() - 1)
        endD.setMonth(endD.getMonth() - 1)

        // Apply cut-off date logic
        start_date.value = new Date(startD.getFullYear(), startD.getMonth(), cutOffDate + 1)
        end_date.value = new Date(endD.getFullYear(), endD.getMonth(), cutOffDate)
    }
}

const nextMonth = () => {
    if (start_date.value && end_date.value) {
        dateRangeError.value = '' // Clear error
        const cutOffDate = dashboard.value?.organization?.cut_off_date || 25

        const startD = new Date(start_date.value)
        const endD = new Date(end_date.value)

        startD.setMonth(startD.getMonth() + 1)
        endD.setMonth(endD.getMonth() + 1)

        // Apply cut-off date logic
        start_date.value = new Date(startD.getFullYear(), startD.getMonth(), cutOffDate + 1)
        end_date.value = new Date(endD.getFullYear(), endD.getMonth(), cutOffDate)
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

const datePickerFormat = (date) => {
    if (!date) return ''
    if (Array.isArray(date)) {
        const [start, end] = date
        if (!start || !end) return ''

        // Handle month picker object format
        let startMonth, startYear, endMonth, endYear

        if (typeof start === 'object' && start.month !== undefined) {
            startMonth = start.month
            startYear = start.year
        } else if (start instanceof Date) {
            startMonth = start.getMonth()
            startYear = start.getFullYear()
        } else {
            return ''
        }

        if (typeof end === 'object' && end.month !== undefined) {
            endMonth = end.month
            endYear = end.year
        } else if (end instanceof Date) {
            endMonth = end.getMonth()
            endYear = end.getFullYear()
        } else {
            return ''
        }

        const formatMonthYear = (month, year) => {
            const date = new Date(year, month, 1);
            return date.toLocaleString('en', { month: 'short', year: 'numeric' });
        };

        return `${formatMonthYear(startMonth, startYear)} - ${formatMonthYear(endMonth, endYear)}`;
    }
    return date.toLocaleDateString('en-GB')
}

const getCutOffDateRange = (cutOffDate) => {
    const today = new Date()
    let start, end

    if (cutOffDate <= today.getDate()) {
        // Current month period: cutoff of current month to cutoff of next month
        start = new Date(today.getFullYear(), today.getMonth(), cutOffDate + 1)
        end = new Date(today.getFullYear(), today.getMonth() + 1, cutOffDate)
    } else {
        // Previous month period: cutoff of previous month to cutoff of current month
        start = new Date(today.getFullYear(), today.getMonth() - 1, cutOffDate + 1)
        end = new Date(today.getFullYear(), today.getMonth(), cutOffDate)
    }

    return { start, end }
}

const formatTimeOffType = (type) => {
    if (!type) return '-';
    return type.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
};

const formatTime = (timeString) => {
    if (!timeString) return '';
    const [hours, minutes] = timeString.split(':');
    return `${hours}:${minutes}`;
};

const formatDateLocal = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const calculateWorkDuration = (start, end) => {
    if (!start || !end) return '0h 0m';
    const [startH, startM] = start.split(':').map(Number)
    const [endH, endM] = end.split(':').map(Number)
    const durationMinutes = (endH * 60 + endM) - (startH * 60 + startM)
    const hours = Math.floor(durationMinutes / 60)
    const minutes = durationMinutes % 60
    return `${hours}h ${minutes}m`
}

const fetchEmployeeDetailReport = async (page = 1) => {
    try {
        const response = await dashboardService.getDetailEmployeeReportDashboard(
            organizationId.value,
            organizationMemberId.value,
            page,
            pageSize.value,
            formatDateLocal(start_date.value),
            formatDateLocal(end_date.value),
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

const exportEmployeeReport = async () => {
    try {
        const response = await dashboardService.exportEmployeeReport(
            organizationId.value,
            organizationMemberId.value,
            currentPage.value,
            pageSize.value,
            start_date.value,
            end_date.value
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
    fetchEmployeeDetailReport(currentPage.value)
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

    fetchEmployeeDetailReport();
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