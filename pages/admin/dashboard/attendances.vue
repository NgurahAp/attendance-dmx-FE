<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <div v-else-if="dashboard" class="p-12">
        <div class="flex items-center justify-between mb-12">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Attendances
                </div>
                <div class="text-12 text-gray-300">
                    View and manage daily check-ins, absences, and working hours
                </div>
            </div>
            <div class="center border border-gray-100 rounded-lg">
                <button @click="prevDay" class="p-[10px]">
                    <img src="/public/icons/angle-right-gray.svg" class="rotate-180">
                </button>
                <VueDatePicker v-model="date" :enable-time-picker="false" :clearable="false" :format="datePickerFormat"
                    utc class="flex-1 min-w-[200px] text-center" />
                <button @click="nextDay" class="p-[10px]">
                    <img src="/public/icons/angle-right-gray.svg">
                </button>
            </div>
        </div>
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
            <div class="xl:col-span-2 p-6 border border-gray-100 rounded-2xl">
                <div class="flex items-center gap-3 mb-8">
                    <div class="size-8 border rounded center">
                        <img src="/public/icons/clock-black.svg">
                    </div>
                    <div class="text-16 font-medium">
                        Today's Attendance
                    </div>
                </div>
                <div class="flex flex-wrap justify-between gap-2 lg:flex-nowrap">
                    <div>
                        <div class="flex items-center gap-2">
                            <div class="text-32 font-semibold">
                                {{ getCurrentTime }}
                            </div>
                            <div
                                class="text-12 text-center text-nowrap font-medium text-gray-300 bg-gray-75 px-2 py-1 rounded-2xl">
                                {{ handleWorkStatus }}
                            </div>
                        </div>
                        <div class="text-12 font-medium text-gray-300">
                            {{ getRemainingTime }}
                        </div>
                    </div>
                    <div class="center flex-col gap-3">
                        <div class="flex gap-1">
                            <div v-for="n in progressBarCounts.onSite" :key="`onsite-${n}`"
                                class="w-[6px] h-[49px] rounded bg-teal relative">
                                <div v-if="n <= progressBarCounts.onSiteLate"
                                    class="absolute top-0 w-full h-1/2 bg-orange rounded"></div>
                            </div>
                            <div v-for="n in progressBarCounts.remote" :key="`remote-${n}`"
                                class="w-[6px] h-[49px] rounded bg-purple relative">
                                <div v-if="n <= progressBarCounts.remoteLate"
                                    class="absolute top-0 w-full h-1/2 bg-orange rounded"></div>
                            </div>
                            <div v-for="n in progressBarCounts.notAttend" :key="`not-attend-${n}`"
                                class="w-[6px] h-[49px] rounded bg-gray-100"></div>
                        </div>
                        <div class="flex gap-8">
                            <div class="center flex-col">
                                <div class="flex items-center gap-1">
                                    <div class="size-[6px] bg-green rounded-full"></div>
                                    <div class="text-8">
                                        On Site
                                    </div>
                                </div>
                                <div class="text-16 font-semibold">
                                    {{ attendanceStats.onSiteRate }}%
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
                                    {{ attendanceStats.remoteRate }}%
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
                                    {{ attendanceStats.notAttendRate }}%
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
                                    {{ attendanceStats.lateRate }}%
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="text-18 font-bold">
                            {{ attendanceStats.attendanceRate }}%
                        </div>
                        <div class="text-12 font-medium text-gray-300">
                            Attendance Rate
                        </div>
                    </div>
                </div>
            </div>
            <div class="py-6 border border-gray-100 rounded-2xl text-16">
                <div class="px-6 flex items-center gap-3 mb-8">
                    <div class="size-8 border rounded center">
                        <img src="/public/icons/stethoscope-black.svg">
                    </div>
                    <div class="font-medium">
                        Today's Off
                    </div>
                </div>
                <div>
                    <div class="flex justify-between border-y border-y-gray-75 px-6 py-4">
                        <div class="font-medium">
                            Time Off
                        </div>
                        <div class="font-semibold">
                            {{ dashboard?.summary?.paid_leave }}
                        </div>
                    </div>
                    <div class="flex justify-between border-y border-y-gray-75 px-6 py-4">
                        <div class="font-medium">
                            Sick Leave
                        </div>
                        <div class="font-semibold">
                            {{ dashboard?.summary?.sick_leave }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="border border-gray-100 rounded-2xl py-6 mb-6">
            <div class="overflow-x-auto 2xl:overflow-visible">
                <div class="min-w-[900px]">
                    <div class="text-12 font-medium text-gray-300 px-6 pb-6 flex">
                        <div class="w-1/5">
                            Employee ID
                        </div>
                        <div class="w-1/5">
                            Name
                        </div>
                        <div class="w-1/5">
                            Position
                        </div>
                        <div class="w-1/5">
                            Clock In - Out
                        </div>
                        <div class="w-1/5 text-center">
                            Status
                        </div>
                    </div>
                    <template v-if="dashboard?.attendance_data?.length > 0">
                        <div v-for="(item, index) in dashboard.attendance_data" :key="index"
                            class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75"
                            :class="{ 'opacity-30': !item.attendance?.clock_in && !item.time_off }">
                            <div class="w-1/5">
                                {{ item.id_number || 'N/A' }}
                            </div>
                            <div class="w-1/5 flex gap-3 items-center cursor-pointer" @click="openModal(item)">
                                <UserAvatar 
                                    :first-name="item.first_name" 
                                    :last-name="item.last_name"
                                    :size="`text-10 size-6 mr-2`" 
                                />
                                <div>
                                    {{ item.first_name }} {{ item.last_name }}
                                </div>
                            </div>
                            <div class="w-1/5">
                                {{ item.position || '-' }}
                            </div>
                            <div class="w-1/5 flex items-center relative">
                                <template v-if="item.attendance?.clock_in?.time">
                                    <div :class="item.attendance?.clock_in?.status === 'late' ? 'text-orange' : ''">
                                        {{ getClockInTime(item.attendance?.clock_in?.time) }}
                                    </div>
                                    <div class="flex items-center relative mx-2 flex-1">
                                        <div class="border-t border-gray-200 w-full"></div>
                                        <div v-if="item.attendance?.clock_in?.time && item.attendance?.clock_out?.time"
                                            class="absolute left-1/2 -translate-x-1/2 bg-white px-2 text-10 font-medium text-gray-300 text-center whitespace-nowrap">
                                            {{ calculateWorkDuration(item.attendance.clock_in.time,
                                            item.attendance.clock_out.time) }}
                                        </div>
                                    </div>
                                    <div>
                                        {{ getClockInTime(item.attendance?.clock_out?.time) }}
                                    </div>
                                    <div v-if="item?.attendance?.clock_in?.status === 'late'"
                                        class="flex items-center gap-1 ml-[18px]">
                                        <div class="size-[6px] bg-orange rounded-full"></div>
                                        <div class="text-8">
                                            Late
                                        </div>
                                    </div>
                                </template>
                            </div>
                            <div class="w-1/5 center text-center">
                                <div v-if="item.attendance?.clock_in?.type === 'wfo'"
                                    class="w-[89px] py-1 rounded-full bg-teal text-white">
                                    On Site
                                </div>
                                <div v-else-if="item.attendance?.clock_in?.type === 'wfh'"
                                    class="w-[89px] py-1 rounded-full bg-purple text-white">
                                    Remote
                                </div>
                                <div v-else-if="!item.attendance.clock_in && item.time_off"
                                    class="w-[89px] py-1 rounded-full bg-black text-white !opacity-100">
                                    {{ formatTimeOffType(item.time_off.type) }}
                                </div>
                                <div v-else-if="!item.attendance.clock_in"
                                    class="w-[89px] py-1 rounded-full bg-gray-100 text-gray-500">
                                    Not Attend
                                </div>
                            </div>
                        </div>
                    </template>
                </div>
            </div>
        </div>
        <Pagination :current-page="currentPage" :total-pages="totalPages" @change-page="fetchAttendanceDashboard" />
    </div>
    <teleport to="body">
        <ModalEditAttendance :show="showModal" :employee="selectedEmployee" @close="closeModal"
            @save="handleSaveAttendance" />
    </teleport>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';
import { useAttendanceService } from '~/service/attendanceService';

const dashboardService = useDashboardService()
const attendanceService = useAttendanceService()

const showModal = ref(false)
const selectedEmployee = ref(null)
const status = ref('loading')
const message = ref('')
const orgData = ref(null);
const dashboard = ref(null)
const date = ref(new Date())
const currentTime = ref(new Date());
const currentPage = ref(1)
const pageSize = ref(5)
const totalPages = ref(1)

let intervalId;

const prevDay = () => {
    const d = new Date(date.value);
    d.setDate(d.getDate() - 1);
    date.value = d;
};

const nextDay = () => {
    const d = new Date(date.value);
    d.setDate(d.getDate() + 1);
    date.value = d;
};

const datePickerFormat = (date) => {
    if (!date) return '';
    const options = { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
};

const organizationId = computed(() => {
    return orgData.value?.id;
});

const getCurrentTime = computed(() =>
    currentTime.value.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
);

const getRemainingTime = computed(() => {
    if (!dashboard.value?.organization?.end_hours) {
        return 'Remaining time not available';
    }

    try {
        const [endHour, endMinute] = dashboard.value.organization.end_hours.split(':').map(Number);
        const endTime = new Date(currentTime.value);
        endTime.setHours(endHour, endMinute, 0, 0);

        const remaining = endTime - currentTime.value;
        if (remaining <= 0) return 'Work hours ended';

        const hours = Math.floor(remaining / (1000 * 60 * 60));
        const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

        return `-${hours}h ${minutes}m`;
    } catch (error) {
        console.error('Error calculating remaining time:', error)
        return 'Time calculation error'
    }
});

const handleWorkStatus = computed(() => {
    if (getRemainingTime.value === 'Work hours ended') {
        return 'Off Work'
    } else if (getRemainingTime.value === 'Remaining time not available') {
        return 'Holiday'
    } else {
        return 'On Work'
    }
})

const attendanceStats = computed(() => {
    const summary = dashboard.value?.summary || {}

    const onSite = summary.on_site || 0
    const remote = summary.remote || 0
    const late = summary.late || 0
    const notAttend = summary.not_attended || 0
    const totalMembers = summary.total_members || 0
    const totalAttendance = onSite + remote

    return {
        attendanceRate: totalMembers > 0
            ? Math.round((totalAttendance / totalMembers) * 100)
            : 0,
        onSiteRate: totalMembers > 0
            ? Math.round((onSite / totalMembers) * 100)
            : 0,
        remoteRate: totalMembers > 0
            ? Math.round((remote / totalMembers) * 100)
            : 0,
        lateRate: totalAttendance > 0
            ? Math.round((late / totalAttendance) * 100)
            : 0,
        notAttendRate: totalMembers > 0
            ? Math.round((notAttend / totalMembers) * 100)
            : 0,
    }
})

const progressBarCounts = computed(() => {
    const totalBars = 35
    const summary = dashboard.value?.summary || {}

    const onSite = summary.on_site || 0
    const onSiteLate = summary.on_site_late || 0
    const remote = summary.remote || 0
    const remoteLate = summary.remote_late || 0
    const absent = summary.not_attended || 0
    const paidLeave = summary.paid_leave || 0
    const sickLeave = summary.sick_leave || 0
    const totalMembers = summary.total_members || 0

    let onSiteBars = Math.round((onSite / totalMembers) * totalBars)
    let remoteBars = Math.round((remote / totalMembers) * totalBars)
    let notAttendBars = Math.round(((absent + paidLeave + sickLeave) / totalMembers) * totalBars)

    let onSiteLateBars = onSiteBars > 0
        ? Math.round((onSiteLate / onSite) * onSiteBars)
        : 0

    let remoteLateBars = remoteBars > 0
        ? Math.round((remoteLate / remote) * remoteBars)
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
        onSite: onSiteBars,
        onSiteLate: onSiteLateBars,
        remote: remoteBars,
        remoteLate: remoteLateBars,
        notAttend: adjustedNotAttendBars
    }
})

const calculateWorkDuration = (start, end) => {
    if (!start || !end) return '0h 0m';
    const [startH, startM] = start.split(':').map(Number);
    const [endH, endM] = end.split(':').map(Number);
    const durationMinutes = (endH * 60 + endM) - (startH * 60 + startM);
    const hours = Math.floor(durationMinutes / 60);
    const minutes = durationMinutes % 60;
    return `${hours}h ${minutes}m`;
};

const formatTimeOffType = (type) => {
    if (!type) return '-';
    return type.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
};

const getClockInTime = (clock_in) => {
    if (!clock_in) return '00:00';
    const [hours, minutes] = clock_in.split(':');
    return `${hours}:${minutes}`;
};

const openModal = (employee) => {
    selectedEmployee.value = employee
    showModal.value = true
}

const closeModal = () => {
    showModal.value = false
    selectedEmployee.value = null
}

const formatDateLocal = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const fetchAttendanceDashboard = async (page = 1) => {
    try {
        const response = await dashboardService.getAttendanceDashboard(
            organizationId.value,
            page,
            pageSize.value,
            formatDateLocal(date.value)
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
        status.value = 'error'
        message.value = error.message || 'An error occurred while loading the dashboard'
        dashboard.value = null
    }
}

const handleSaveAttendance = async (formData) => {
    if (!selectedEmployee.value?.member_id) {
        console.error('No organization member ID found');
        return;
    }

    try {
        const requestData = {
            date: dashboard.value.date,
            ...formData
        }

        const response = await attendanceService.updateAttendance(
            selectedEmployee.value.member_id,
            requestData
        );

        if (response.success) {
            await fetchAttendanceDashboard();
            closeModal();
        } else {
            console.error('Failed to update attendance:', response.message);
        }
    } catch (error) {
        console.error('Error updating attendance:', error);
    }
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

    intervalId = setInterval(() => {
        currentTime.value = new Date();
    }, 1000);

    fetchAttendanceDashboard();
});

onUnmounted(() => {
    clearInterval(intervalId);
});

watch(date, () => {
    fetchAttendanceDashboard()
})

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
    min-width: 200px !important;
    max-width: 100% !important;
    text-align: center !important;
    border: none !important;
    outline: none !important;
    padding: 0 !important;
    margin-left: 10px !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    font-family: 'Radio Canada' !important;
    width: fit-content !important;
}
</style>