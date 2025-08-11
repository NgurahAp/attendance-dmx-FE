<template>
    <div class="p-12" v-if="dashboard">
        <div class="flex items-center justify-between mb-12">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Attendances
                </div>
                <div class="text-12 text-gray-300">
                    View and manage daily check-ins, absences, and working hours
                </div>
            </div>
            <div>
                <VueDatePicker v-model="date" :enable-time-picker="false" utc />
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
                <div class="flex justify-between gap-1">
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
                    <div class="center flex-col gap-3">
                        <div class="flex gap-1">
                            <div v-for="n in 35" class="w-[6px] h-[49px] rounded bg-teal"></div>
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
                                    80%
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
                                    10%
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
                                    10%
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
                                    20%
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="text-18 font-bold">
                            90%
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
                            {{ dashboard.todays_off.paid_leave.count }}
                        </div>
                    </div>
                    <div class="flex justify-between border-y border-y-gray-75 px-6 py-4">
                        <div class="font-medium">
                            Sick Leave
                        </div>
                        <div class="font-semibold">
                            {{ dashboard.todays_off.sick_leave.count }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="border border-gray-100 rounded-2xl py-6 mb-6 overflow-x-auto">
            <div class="text-12 font-medium text-gray-300 px-6 pb-6 flex">
                <div class="w-1/6">
                    Employee ID
                </div>
                <div class="w-1/6">
                    Name
                </div>
                <div class="w-1/6">
                    Position
                </div>
                <div class="w-2/6">
                    Clock In - Out
                </div>
                <div class="w-1/6 text-center">
                    Status
                </div>
            </div>
            <div v-for="(item, index) in dashboard.todays_attendance.clocked_in" :key="index" class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                <div class="w-1/6">
                    {{ index }}
                </div>
                <div class="w-1/6 flex gap-3 items-center">
                    <div class="size-8 rounded-full bg-gray-100"></div>
                    <div>
                        {{ item.first_name }} {{ item.last_name }}
                    </div>
                </div>
                <div class="w-1/6">
                    {{ item.position }}
                </div>
                <div class="w-2/6 flex items-center relative">
                    <div>
                        {{ getClockInTime(item.attendance.time) }}
                    </div>
                    <div class="flex items-center relative mx-2">
                        <div class="w-[121px] border-t border-gray-200"></div>
                        <div class="absolute left-1/2 -translate-x-1/2 bg-white px-2 text-10 font-medium text-gray-300 text-center whitespace-nowrap">
                            9h 27m
                        </div>
                    </div>
                    <div>
                        17:30
                    </div>
                </div>
                <div class="w-1/6 center text-center">
                    <div class="w-[89px] py-1 rounded-full bg-teal text-white">
                        On Site
                    </div>
                </div>
            </div>
            <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                <div class="w-1/6">
                    1440003222
                </div>
                <div class="w-1/6 flex gap-3 items-center">
                    <div class="size-8 rounded-full bg-gray-100"></div>
                    <div>
                        Rais Marasabesy
                    </div>
                </div>
                <div class="w-1/6">
                    Devops Engineer
                </div>
                <div class="w-2/6 flex items-center relative">
                    <div>
                        08:13
                    </div>
                    <div class="flex items-center relative mx-2">
                        <div class="w-[121px] border-t border-gray-200"></div>
                        <div class="absolute left-1/2 -translate-x-1/2 bg-white px-2 text-10 font-medium text-gray-300 text-center whitespace-nowrap">
                            9h 27m
                        </div>
                    </div>
                    <div>
                        17:30
                    </div>
                </div>
                <div class="w-1/6 center text-center">
                    <div class="w-[89px] py-1 rounded-full bg-teal text-white">
                        On Site
                    </div>
                </div>
            </div>
            <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                <div class="w-1/6">
                    1440003233
                </div>
                <div class="w-1/6 flex gap-3 items-center">
                    <div class="size-8 rounded-full bg-gray-100"></div>
                    <div>
                        Ilham Setiady
                    </div>
                </div>
                <div class="w-1/6">
                    Digital Marketing
                </div>
                <div class="w-2/6 flex items-center relative">
                    <div class="text-orange">
                        09:00
                    </div>
                    <div class="flex items-center relative mx-2">
                        <div class="w-[121px] border-t border-gray-200"></div>
                        <div class="absolute left-1/2 -translate-x-1/2 bg-white px-2 text-10 font-medium text-gray-300 text-center whitespace-nowrap">
                            9h 27m
                        </div>
                    </div>
                    <div>
                        17:30
                    </div>
                    <div class="flex items-center gap-1 ml-[18px]">
                        <div class="size-[6px] bg-orange rounded-full"></div>
                        <div class="text-8">
                            Late
                        </div>
                    </div>
                </div>
                <div class="w-1/6 center text-center">
                    <div class="w-[89px] py-1 rounded-full bg-purple text-white">
                        Remote
                    </div>
                </div>
            </div>
            <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75 opacity-30" @click="showModal = true">
                <div class="w-1/6">
                    1440003234
                </div>
                <div class="w-1/6 flex gap-3 items-center">
                    <div class="size-8 rounded-full bg-gray-100"></div>
                    <div>
                        Gunawan
                    </div>
                </div>
                <div class="w-1/6">
                    Digital Marketing
                </div>
                <div class="w-2/6 flex items-center relative"></div>
                <div class="w-1/6 center text-center">
                    <div class="w-[89px] py-1 rounded-full bg-gray-75 text-gray-300">
                        Not Attend
                    </div>
                </div>
            </div>
            <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                <div class="w-1/6">
                    1440003220
                </div>
                <div class="w-1/6 flex gap-3 items-center">
                    <div class="size-8 rounded-full bg-gray-100"></div>
                    <div>
                        Fiqri Suminto
                    </div>
                </div>
                <div class="w-1/6">
                    Frontend Developer
                </div>
                <div class="w-2/6 flex items-center relative"></div>
                <div class="w-1/6 center text-center">
                    <div class="w-[89px] py-1 rounded-full bg-black text-white">
                        Sick Leave
                    </div>
                </div>
            </div>
        </div>
        <Pagination></Pagination>
    </div>
    <teleport to="body">
        <ModalEditAttendance :show="showModal" @close="closeModal"></ModalEditAttendance>
    </teleport>
</template>

<script setup>
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()

const showModal = ref(false)
const status = ref('loading')
const message = ref('')
const dashboard = ref(null)
const date = ref(new Date())

let intervalId;

const getCurrentTime = computed(() =>
    date.value.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
);

const getRemainingTime = computed(() => {
    if (!dashboard.value?.organization?.end_hours) {
        return 'Remaining time not available';
    }

    const [endHour, endMinute] = dashboard.value.organization.end_hours.split(':');
    const endTime = new Date(date.value);
    endTime.setHours(parseInt(endHour), parseInt(endMinute), 0, 0);

    const remaining = endTime - date.value;
    if (remaining <= 0) return 'Work hours ended';

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

    return `-${hours}h ${minutes}m`;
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

const formatRangeDates = computed(() => (dates, withWeekday = true) => {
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
});

const getClockInTime = (clock_in) => {
    if (!clock_in) return '-';
    const [hours, minutes] = clock_in.split(':');
    return `${hours}:${minutes}`;
};

const closeModal = () => {
    showModal.value = false
}

const fetchAdminDashboard = async () => {
    try {
        const response = await dashboardService.getAdminDashboard()
        if (response.success) {
            console.log(response.data)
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