<template>
    <!-- Loading State -->
    <div v-if="status === 'loading'" class="flex items-center justify-center min-h-screen">
        <div class="text-16">Loading ...</div>
    </div>

    <!-- Error State -->
    <div v-else-if="status === 'error'" class="flex flex-col items-center justify-center min-h-screen">
        <div class="text-16 text-red-500 mb-4">{{ message }}</div>
    </div>

    <!-- Success State -->
    <div v-else-if="status === 'success'">
        <div
            class="w-full h-[72px] py-[16px] pl-[16px] pr-5 mt-[72px] mb-[27px] rounded-2xl border flex items-center gap-4">
            <div class="rounded-full size-10 overflow-hidden center">
                <img v-if="avatarUrl" :src="avatarUrl" alt="avatar" class="object-cover w-full h-full rounded-full" />
                <div v-else class="bg-black w-full h-full flex items-center justify-center rounded-full">
                    <div class="text-12 text-white font-bold">
                        {{ acronym(dashboard.user.first_name, dashboard.user.last_name) }}
                    </div>
                </div>
            </div>
            <div>
                <div class="text-14 font-medium">
                    {{ dashboard.user.first_name }} {{ dashboard.user.last_name }}
                </div>
                <div class="text-12 text-gray-300">
                    {{ dashboard.organization.member_position }}
                </div>
            </div>
            <div class="ml-auto flex flex-col items-center">
                <div class="text-10 font-medium text-gray-300">
                    Off Balance
                </div>
                <div class="flex items-center gap-2">
                    <img src="/public/icons/umbrella.svg" class="w-3 h-[11px]" />
                    <div class="text-14 font-medium">
                        {{ dashboard.off_balance }}
                    </div>
                </div>
            </div>
        </div>
        <div class="text-center text-gray-300 text-12 mb-[35px]">
            <div class="font-medium">
                Work Hour
            </div>
            <div class="font-bold">
                {{ formatWorkHours }}
            </div>
        </div>
        <div class="text-16 font-bold text-center mb-[26px]">
            {{ getCurrentDate() }}
        </div>
        <div class="center">
            <div v-if="!isWorkFinished" class="center size-[259px] rounded-full border-4 border-opacity-[0.09]"
                :class="getRingColor()">
                <div class="center size-[213px] rounded-full border-4 border-opacity-[0.09]" :class="getRingColor()">
                    <div class="center flex-col size-[159px] rounded-full text-white text-center cursor-pointer"
                        :class="getButtonColor()" @click="handleClockToggle">
                        <div class="text-16 font-bold">
                            {{ getButtonText() }}
                        </div>
                        <div class="text-16">
                            {{ currentTime }}
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="isWorkFinished"
                class="center size-[159px] rounded-full text-white text-center cursor-pointer bg-gray-400"
                @click="handleClockToggle">
                <div class="text-16 font-bold">
                    CLOCKED OUT
                </div>
            </div>
        </div>

        <div v-if="!working && !isWorkFinished"
            class="flex gap-2 w-[224px] h-[57px] p-2 mt-16 mb-10 bg-gray-50 rounded-lg mx-auto text-16 font-bold">
            <div class="w-[100px] h-10 center rounded cursor-pointer"
                :class="workType === 'wfo' ? 'bg-black text-white' : 'text-black'" @click="workType = 'wfo'">
                On-site
            </div>
            <div class="w-[100px] h-10 center rounded cursor-pointer"
                :class="workType === 'wfh' ? 'bg-black text-white' : 'text-black'" @click="workType = 'wfh'">
                Remote
            </div>
        </div>

        <div v-if="(working || isWorkFinished) && workType" class="center flex-col gap-3 mt-11">
            <div v-if="working" class="text-12 font-medium text-gray-300 text-center">
                Remaining 1h 17m
            </div>
            <div class="flex items-center justify-between w-[290px] h-[72px] p-4 border border-gray-100 rounded-xl">
                <div class="flex flex-col gap-3">
                    <div class="text-12 font-medium text-gray-300">
                        Type
                    </div>
                    <div class="flex items-center gap-1">
                        <div class="size-[7px] rounded-full" :class="workType === 'wfo' ? 'bg-teal' : 'bg-purple'">
                        </div>
                        <div class="text-12 font-medium">
                            {{ workType === 'wfo' ? 'On-site' : 'Remote' }}
                        </div>
                    </div>
                </div>
                <div class="flex flex-col gap-3 text-center">
                    <div class="text-12 font-medium text-gray-300">
                        In
                    </div>
                    <div class="text-12 font-bold">
                        08:13
                    </div>
                </div>
                <div class="flex flex-col gap-3 text-center">
                    <div class="text-12 font-medium text-gray-300">
                        Out
                    </div>
                    <div class="text-12 font-bold">
                        {{ isWorkFinished ? '17:35' : '--:--' }}
                    </div>
                </div>
                <div class="flex flex-col gap-3 text-center">
                    <div class="text-12 font-medium text-gray-300">
                        Hour
                    </div>
                    <div class="text-12 font-bold">
                        {{ isWorkFinished ? '9h 22m' : '--h --m' }}
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()

const status = ref('loading')
const message = ref('')
const dashboard = ref(null);

const assetBaseUrl = import.meta.env.API_ASSETS_URL;

const avatarUrl = computed(() => {
    if (!dashboard.value || !dashboard.value.user) return null;
    return dashboard.value.user.avatar
        ? `${assetBaseUrl}${dashboard.value.user.avatar}`
        : null;
});

// Computed property untuk format work hours
const formatWorkHours = computed(() => {
    if (!dashboard.value || !dashboard.value.organization) {
        return '08-30 - 17-30 (GMT +7)'; // fallback default
    }

    const startHours = dashboard.value.organization.start_hours;
    const endHours = dashboard.value.organization.end_hours;

    // Function untuk convert "08:00:00" menjadi "08-00"
    const formatTime = (timeString) => {
        if (!timeString) return '00-00';
        const [hours, minutes] = timeString.split(':');
        return `${hours}-${minutes}`;
    };

    const formattedStart = formatTime(startHours);
    const formattedEnd = formatTime(endHours);

    return `${formattedStart} - ${formattedEnd} (GMT +7)`;
});

const workType = ref("wfo");
const working = ref(false);
const isWorkFinished = ref(false);
const currentTime = ref('');
let intervalId;

const acronym = (firstName, lastName) => {
    return (firstName.charAt(0) + lastName.charAt(0)).toUpperCase();
};

const getCurrentDate = () => {
    const date = new Date();
    const options = { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
};

const getRingColor = () => {
    if (working.value) {
        return 'border-black';
    } else if (workType.value === 'wfo') {
        return 'border-teal';
    } else {
        return 'border-purple';
    }
};

const getButtonColor = () => {
    if (working.value) {
        return 'bg-black';
    } else if (workType.value === 'wfo') {
        return 'bg-teal';
    } else {
        return 'bg-purple';
    }
};

const getButtonText = () => {
    return working.value ? 'CLOCK OUT' : 'CLOCK IN';
};

const handleClockToggle = () => {
    if (isWorkFinished.value) {
        working.value = false;
        isWorkFinished.value = false;
        workType.value = 'wfo';
    } else if (working.value) {
        working.value = false;
        isWorkFinished.value = true;
    } else {
        working.value = true;
    }
};

const fetchMemberDashboard = async () => {
    try {
        const response = await dashboardService.getMemberDashboard()
        if (response.success) {
            dashboard.value = response.data.data;
            status.value = 'success';
        } else {
            status.value = 'error';
            message.value = response.message || 'Failed to load dashboard';
        }
    } catch (err) {
        console.error('Error fetching dashboard:', err);
        status.value = 'error';
        message.value = err.message || 'An error occurred while loading the dashboard';
    }
}

onMounted(() => {
    const updateClock = () => {
        const date = new Date();
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        currentTime.value = `${hours}:${minutes}`;
    };

    updateClock();
    intervalId = setInterval(updateClock, 1000);

    fetchMemberDashboard()
});

onBeforeUnmount(() => {
    clearInterval(intervalId);
});

definePageMeta({
    layout: "member",
});
</script>