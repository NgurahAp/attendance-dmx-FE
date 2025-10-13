<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <div class="p-12" v-if="dashboard">
        <div class="flex items-center justify-between gap-5 mb-12">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Dashboard
                </div>
                <div class="text-12 text-gray-300">
                    Easily monitor your team's activity in one place
                </div>
            </div>
            <div>
                <VueDatePicker v-model="date" :enable-time-picker="false" :clearable="false" :format="datePickerFormat"
                    readonly utc />
            </div>
        </div>
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div class="py-6 border border-gray-100 rounded-2xl">
                <div class="flex items-center gap-3 mb-8 px-6">
                    <div class="size-8 border rounded center">
                        <img src="/public/icons/clock-black.svg">
                    </div>
                    <div class="text-16 font-medium">
                        Today's Attendance
                    </div>
                    <NuxtLink to="/admin/dashboard/attendances" class="text-blue text-12 font-medium ml-auto">
                        See Detail
                    </NuxtLink>
                </div>
                <div class="flex justify-between mb-4 px-6">
                    <div>
                        <div class="flex items-center gap-5">
                            <div class="text-32 font-semibold">
                                {{ getCurrentTime }}
                            </div>
                            <div class="text-12 font-medium text-gray-300 bg-gray-75 px-2 py-1 rounded-2xl">
                                {{ handleWorkStatus }}
                            </div>
                        </div>
                        <div class="text-12 font-medium text-gray-300">
                            {{ getRemainingTime }}
                        </div>
                    </div>
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-green rounded-full"></div>
                                <div class="text-8">
                                    On Site
                                </div>
                            </div>
                            <div class="text-16 font-semibold ml-[10px]">
                                {{ onSiteCount }}
                            </div>
                        </div>
                        <div>
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-purple rounded-full"></div>
                                <div class="text-8">
                                    Remote
                                </div>
                            </div>
                            <div class="text-16 font-semibold ml-[10px]">
                                {{ remoteCount }}
                            </div>
                        </div>
                        <div>
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-gray-300 rounded-full"></div>
                                <div class="text-8">
                                    Not Attend
                                </div>
                            </div>
                            <div class="text-16 font-semibold ml-[10px]">
                                {{ notAttendCount }}
                            </div>
                        </div>
                        <div>
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-orange rounded-full"></div>
                                <div class="text-8">
                                    Late
                                </div>
                            </div>
                            <div class="text-16 font-semibold ml-[10px]">
                                {{ lateCount }}
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-12 font-semibold text-gray-300 mb-4 px-6">
                    Clocked In
                </div>
                <div class="mb-8">
                    <div v-for="(item, index) in dashboard?.todays_attendance?.clocked_in" :key="index"
                        class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                        <UserAvatar 
                            :first-name="item.first_name" 
                            :last-name="item.last_name"
                            :size="`text-10 size-6 mr-2`" 
                        />
                        <div class="text-14 font-medium">
                            {{ item.first_name }} {{ item.last_name }}
                        </div>
                        <div v-if="item.attendance.status === 'late'" class="ml-auto mr-4 flex items-center gap-1">
                            <div class="size-2 rounded-full bg-orange"></div>
                            <div class="text-14 text-orange font-medium">
                                Late
                            </div>
                        </div>
                        <div class="text-12 font-medium text-gray-300 mr-4"
                            :class="{ 'ml-auto': item.attendance.status !== 'late' }">
                            {{ getClockInTime(item.latest_checkin) }}
                        </div>
                        <div v-if="item.attendance.type === 'wfo'"
                            class="text-12 font-medium text-white text-center bg-teal w-[65px] py-1 rounded-full">
                            On Site
                        </div>
                        <div v-else-if="item.attendance.type === 'wfh'"
                            class="text-12 font-medium text-white text-center bg-purple w-[65px] py-1 rounded-full">
                            Remote
                        </div>
                    </div>
                </div>
                <div class="text-12 font-medium text-gray-300 mb-4 px-6">
                    Not Attend Yet
                </div>
                <div class="opacity-30">
                    <div v-for="(item, index) in dashboard?.todays_attendance?.not_attendance" :key="index"
                        class="px-6 py-3 border-y border-y-gray-100 flex items-center">
                        <UserAvatar 
                            :first-name="item.first_name" 
                            :last-name="item.last_name"
                            :size="`text-10 size-6 mr-2`" 
                        />
                        <div class="text-14 font-medium">
                            {{ item.first_name }} {{ item.last_name }}
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div class="py-6 mb-8 border border-gray-100 rounded-2xl">
                    <div class="flex items-center mb-10 px-6">
                        <div class="size-8 border rounded center mr-3">
                            <img src="/public/icons/stethoscope-black.svg">
                        </div>
                        <div class="text-16 font-medium mr-[22px]">
                            Today's Off
                        </div>
                        <div class="center px-4 py-1 border border-gray-75 rounded mr-2">
                            <img src="/public/icons/umbrella.svg" class="size-3 mr-3">
                            <div class="text-16 font-semibold">
                                {{ dashboard?.todays_off?.paid_leave?.count }}
                            </div>
                        </div>
                        <div class="center px-4 py-1 border border-gray-75 rounded">
                            <img src="/public/icons/stethoscope.svg" class="size-3 mr-3">
                            <div class="text-16 font-semibold">
                                {{ dashboard?.todays_off?.sick_leave?.count }}
                            </div>
                        </div>
                        <NuxtLink to="/admin/dashboard/time-off" class="text-blue text-12 font-medium ml-auto">
                            See Detail
                        </NuxtLink>
                    </div>
                    <template v-if="dashboard.todays_off.total === 0">
                        <div class="text-14 font-medium text-center">
                            There are no time off requests at the moment.
                        </div>
                    </template>
                    <template v-else>
                        <div>
                            <div class="text-12 font-semibold text-gray-300 mb-4 px-6">
                                Time Off
                            </div>
                            <div class="mb-6">
                                <div v-for="(item, index) in dashboard?.todays_off?.paid_leave?.members" :key="index"
                                    class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                                    <UserAvatar 
                                        :first-name="item.first_name" 
                                        :last-name="item.last_name"
                                        :size="`text-10 size-6 mr-2`" 
                                    />
                                    <div class="text-14 font-medium">
                                        {{ item.first_name }} {{ item.last_name }}
                                    </div>
                                    <div class="ml-auto text-12 font-medium text-gray-300">
                                        {{ formatRangeDates(item.date, false) }}
                                    </div>
                                </div>
                            </div>
                            <div class="text-12 font-semibold text-gray-300 mb-4 px-6">
                                Sick Leave
                            </div>
                            <div>
                                <div v-for="(item, index) in dashboard?.todays_off?.sick_leave?.members" :key="index"
                                    class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                                    <UserAvatar 
                                        :first-name="item.first_name" 
                                        :last-name="item.last_name"
                                        :size="`text-10 size-6 mr-2`" 
                                    />
                                    <div class="text-14 font-medium">
                                        {{ item.first_name }} {{ item.last_name }}
                                    </div>
                                    <div class="ml-auto text-12 font-medium text-gray-300">
                                        {{ formatRangeDates(item.date, false) }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </template>
                </div>
                <div class="py-6 border border-gray-100 rounded-2xl">
                    <div class="flex items-center mb-8 px-6">
                        <div class="size-8 border rounded center mr-3">
                            <img src="/public/icons/umbrella-black.svg">
                        </div>
                        <div class="text-16 font-medium mr-[22px]">
                            Holidays
                        </div>
                        <div class="text-blue text-12 font-medium ml-auto">
                            Open Calendar
                        </div>
                    </div>
                    <div class="text-14">
                        <div class="px-6 py-3 border-y border-y-gray-75 flex items-center font-medium">
                            <div class="text-red w-1/4">
                                Sat, 17 Aug 25
                            </div>
                            <div class="w-2/4">
                                Indonesian independence
                            </div>
                            <div class="text-gray-300 text-12 ml-auto">
                                in 30 Days
                            </div>
                        </div>
                        <div class="px-6 py-3 border-y border-y-gray-75 flex items-center font-medium">
                            <div class="text-red w-1/4">
                                Fri, 5 Sept 25
                            </div>
                            <div class="w-2/4">
                                Maulid Nabi
                            </div>
                            <div class="text-gray-300 text-12 ml-auto">
                                in 40 Days
                            </div>
                        </div>
                        <div class="px-6 py-3 border-y border-y-gray-75 flex items-center font-medium">
                            <div class="text-red w-1/4">
                                Tue, 10 Oct 25
                            </div>
                            <div class="w-2/4">
                                Diwali
                            </div>
                            <div class="text-gray-300 text-12 ml-auto">
                                in 40 Days
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()

const status = ref('loading')
const message = ref('')
const dashboard = ref(null)
const date = ref(new Date())

let intervalId;


const onSiteCount = computed(() =>
    dashboard.value?.todays_attendance?.clocked_in?.filter(item => item.attendance.type === 'wfo').length || 0
);

const remoteCount = computed(() =>
    dashboard.value?.todays_attendance?.clocked_in?.filter(item => item.attendance.type === 'wfh').length || 0
);

const lateCount = computed(() =>
    dashboard.value?.todays_attendance?.clocked_in?.filter(item => item.attendance.status === 'late').length || 0
)

const notAttendCount = computed(() =>
    dashboard.value?.attendance_summary?.not_attend_yet
)

const getCurrentTime = computed(() =>
    date.value.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
);

const getRemainingTime = computed(() => {
    if (!dashboard.value?.organization?.end_hours) {
        return 'Remaining time not available';
    }

    try {
        const [endHour, endMinute] = dashboard.value.organization.end_hours.split(':').map(Number);
        const endTime = new Date(date.value);
        endTime.setHours(endHour, endMinute, 0, 0);

        const remaining = endTime - date.value;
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
    if (!date) return '';
    const options = { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
};

const getClockInTime = (clock_in) => {
    if (!clock_in) return '-';
    const [hours, minutes] = clock_in.split(':');
    return `${hours}:${minutes}`;
};

const fetchAdminDashboard = async () => {
    try {
        const response = await dashboardService.getAdminDashboard()
        if (response.success) {
            dashboard.value = response.data.data
            status.value = 'success'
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

onMounted(() => {
    intervalId = setInterval(() => {
        date.value = new Date();
    }, 1000);

    fetchAdminDashboard();
});

onUnmounted(() => {
    clearInterval(intervalId);
});

definePageMeta({
    layout: 'admin'
})
</script>

<style scoped>
:deep(.dp__input_wrap) {
    display: inline-flex !important;
    align-items: center !important;
    flex-direction: row-reverse !important;
    border: 1px solid #D9DFE3 !important;
    padding: 16px 20px !important;
    border-radius: 8px !important;
    width: auto !important;
    min-width: 270px !important;
    position: static !important;
    box-sizing: border-box !important;
}

:deep(.dp__input_icons) {
    order: -1 !important;
    position: static !important;
    display: flex !important;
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
    margin-right: 10px !important;
}

:deep(.dp__input) {
    text-align: center !important;
    border: none !important;
    outline: none !important;
    padding: 0 !important;
    margin: 0 !important;
    font-size: 16px !important;
    font-weight: 600 !important;
    font-family: 'Radio Canada' !important;
    width: 100% !important;
    min-width: max-content !important;
    box-sizing: border-box !important;
}
</style>