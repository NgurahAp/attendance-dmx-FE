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
        <NuxtLink
            to="/member/setting"
            class="w-full h-[72px] py-[16px] pl-[16px] pr-5 mt-[72px] mb-[27px] rounded-2xl border flex items-center gap-4">
            <UserAvatar :first-name="dashboard.user.first_name" :last-name="dashboard.user.last_name"
                :avatar="avatarUrl" />
            <div>
                <div class="text-14 font-medium">
                    {{ dashboard.user.first_name }} {{ dashboard.user.last_name }}
                </div>
                <div class="text-12 text-gray-300">
                    {{ dashboard.organizationMember.position }}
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
        </NuxtLink>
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
                        :class="getButtonColor()" :disabled="attendanceLoading" @click="openCamera">
                        <div class="text-16 font-bold">
                            {{ getLoadingText() }}
                        </div>
                        <div v-if="!attendanceLoading" class="text-16">
                            {{ currentTime }}
                        </div>
                    </div>
                </div>
            </div>

            <div v-if="isWorkFinished"
                class="center size-[159px] rounded-full text-white text-center cursor-pointer bg-gray-400"
                @click="handlePostAttendance">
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

        <div v-if="(working || isWorkFinished) && currentWorkType" class="center flex-col gap-3 mt-11">
            <div v-if="working" class="text-12 font-medium text-gray-300 text-center">
                {{ getRemainingTime() }}
            </div>
            <div class="flex items-center justify-between w-[290px] h-[72px] p-4 border border-gray-100 rounded-xl">
                <div class="flex flex-col gap-3">
                    <div class="text-12 font-medium text-gray-300">
                        Type
                    </div>
                    <div class="flex items-center gap-1">
                        <div class="size-[7px] rounded-full"
                            :class="currentWorkType === 'wfo' ? 'bg-teal' : 'bg-purple'">
                        </div>
                        <div class="text-12 font-medium">
                            {{ currentWorkType === 'wfo' ? 'On-site' : 'Remote' }}
                        </div>
                    </div>
                </div>
                <div class="flex flex-col gap-3 text-center">
                    <div class="text-12 font-medium text-gray-300">
                        In
                    </div>
                    <div class="text-12 font-bold">
                        {{ getClockInTime() }}
                    </div>
                </div>
                <div class="flex flex-col gap-3 text-center">
                    <div class="text-12 font-medium text-gray-300">
                        Out
                    </div>
                    <div class="text-12 font-bold">
                        {{ getClockOutTime() }}
                    </div>
                </div>
                <div class="flex flex-col gap-3 text-center">
                    <div class="text-12 font-medium text-gray-300">
                        Hour
                    </div>
                    <div class="text-12 font-bold">
                        {{ getWorkDuration() }}
                    </div>
                </div>
            </div>
        </div>
        <div class="mx-auto text-16 text-center font-bold mt-5 p-2 w-[100px] border-2 border-red text-red rounded-lg cursor-pointer"
            @click="logout">
            Log Out
        </div>
    </div>

    <!-- Modal Clock Out -->
    <ModalClockOut :show="showClockOutModal" :remaining-time="getRemainingTime()" :loading="attendanceLoading"
        @close="showClockOutModal = false" @confirm="handleConfirmClockOut" />

    <ModalCamera :show="showCamera" @close="showCamera = false" @captured="handleCapturedPhoto" />
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue'
import { useDashboardService } from '~/service/dashboardService';
import { useAttendanceService } from '~/service/attendanceService';

const { base64ToFile } = useBase64ToFile()
const toast = useToast()

const dashboardService = useDashboardService()
const attendanceService = useAttendanceService()

const status = ref('loading')
const message = ref('')
const dashboard = ref(null);
const attendanceLoading = ref(false);
const showClockOutModal = ref(false);
const showCamera = ref(false)
const capturedPhotoData = ref(null) 

const openCamera = () => {
    if (attendanceLoading.value) return
    showCamera.value = true
}

const handleCapturedPhoto = (photoData) => {
    console.log("Captured photo:", photoData)
    console.log("Photo data length:", photoData ? photoData.length : 'null')
    
    if (!photoData || !photoData.startsWith('data:image/')) {
        console.error('Invalid photo data received')
        toast.error({ title: 'Invalid photo data. Please try again.' })
        return
    }
    
    capturedPhotoData.value = photoData
    showCamera.value = false
    
    handlePostAttendance()
}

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
const currentTime = ref('');
let intervalId;

// Computed attendance properties
const todayAttendance = computed(() => {
    return dashboard.value?.today_attendance || [];
});

const clockInRecord = computed(() => {
    return todayAttendance.value.find(record => record.in_out === 'in');
});

const clockOutRecord = computed(() => {
    return todayAttendance.value.find(record => record.in_out === 'out');
});

const working = computed(() => {
    return clockInRecord.value && !clockOutRecord.value;
});

const isWorkFinished = computed(() => {
    return clockInRecord.value && clockOutRecord.value;
});

const currentWorkType = computed(() => {
    if (clockInRecord.value) {
        return clockInRecord.value.type;
    }
    return workType.value;
});

// Check if current time is before end hours
const isBeforeEndHours = computed(() => {
    if (!dashboard.value?.organization?.end_hours) {
        return false;
    }

    const now = new Date();
    const today = new Date();
    const [endHour, endMinute] = dashboard.value.organization.end_hours.split(':');

    const endTime = new Date(today);
    endTime.setHours(parseInt(endHour), parseInt(endMinute), 0, 0);

    return now < endTime;
});

const getCurrentDate = () => {
    const date = new Date();
    const options = { weekday: 'short', day: '2-digit', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
};

const getRingColor = () => {
    if (working.value) {
        return 'border-black';
    } else if (currentWorkType.value === 'wfo') {
        return 'border-teal';
    } else {
        return 'border-purple';
    }
};

const getButtonColor = () => {
    if (working.value) {
        return 'bg-black';
    } else if (currentWorkType.value === 'wfo') {
        return 'bg-teal';
    } else {
        return 'bg-purple';
    }
};

const getButtonText = () => {
    return working.value ? 'CLOCK OUT' : 'CLOCK IN';
};

const getLoadingText = () => {
    if (attendanceLoading.value) return 'LOADING...';
    return getButtonText();
};

const getClockInTime = () => {
    if (clockInRecord.value) {
        const [hours, minutes] = clockInRecord.value.time.split(':');
        return `${hours}:${minutes}`
    }
    return '--:--';
};

const getClockOutTime = () => {
    if (clockOutRecord.value) {
        const [hours, minutes] = clockOutRecord.value.time.split(':');
        return `${hours}:${minutes}`
    }
    return '--:--';
};

const toDateTime = (dateInput, timeStr) => {
    const dateObj = new Date(dateInput);
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    return new Date(`${yyyy}-${mm}-${dd}T${timeStr}`);
};

const getWorkDuration = () => {
    if (clockInRecord.value && clockOutRecord.value) {
        const clockIn = toDateTime(clockInRecord.value.date, clockInRecord.value.time);
        const clockOut = toDateTime(clockOutRecord.value.date, clockOutRecord.value.time);

        const diff = clockOut - clockIn;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

        return `${hours}h ${minutes}m`;
    }
    return '--h --m';
};

const getRemainingTime = () => {
    if (!clockInRecord.value || !dashboard.value?.organization?.end_hours) {
        return 'Remaining time not available';
    }

    const clockIn = new Date(clockInRecord.value.time);
    const today = new Date();
    const [endHour, endMinute] = dashboard.value.organization.end_hours.split(':');

    const endTime = new Date(today);
    endTime.setHours(parseInt(endHour), parseInt(endMinute), 0, 0);

    const now = new Date();
    const remaining = endTime - now;

    if (remaining <= 0) {
        return 'Overtime';
    }

    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));

    return `${hours}h ${minutes}m`;
};

const getCurrentLocation = () => {
    return new Promise((resolve) => {

        // if geolocation not supported, resolve with nulls
        if (!navigator.geolocation) {
            resolve({ lat: null, long: null });
            return;
        }

        // Get current position
        navigator.geolocation.getCurrentPosition(
            (position) => {
                resolve({
                    lat: position.coords.latitude,
                    long: position.coords.longitude
                });
            },
            (error) => {
                console.warn('Geolocation error:', error.message);
                resolve({ lat: null, long: null });
            },
            {
                timeout: 5000,
                enableHighAccuracy: false
            }
        );
    });
};

const clockIn = async () => {
    if (!dashboard.value?.organizationMember?.id) {
        console.error('Organization member ID not found');
        return;
    }

    if (!capturedPhotoData.value) {
        console.error('No photo captured');
        toast.error({ title: 'Photo is required for attendance' });
        return;
    }

    try {
        attendanceLoading.value = true;

        const location = await getCurrentLocation();

        const imageFile = base64ToFile(capturedPhotoData.value);
        if (!imageFile) {
            toast.error({ title: 'Failed to process photo. Please try again.' });
            return;
        }

        const formData = new FormData();
        formData.append('type', workType.value);
        formData.append('in_out', 'in');
        if (location.lat && location.long) {
            formData.append('lat', location.lat.toString());
            formData.append('long', location.long.toString());
        }        
        formData.append('image', imageFile, 'attendance_photo.png');

        const response = await attendanceService.postAttendance(
            dashboard.value.organizationMember.id,
            formData
        );

        if (response.success) {
            await fetchMemberDashboard();
            toast.success({ title: 'Clock in successful!' });
            capturedPhotoData.value = null; // Clear captured photo
        } else {
            toast.error({ title: 'Clock in failed' });
        }
    } catch (error) {
        console.error('Clock in error:', error);
        toast.error({ title: 'An error occurred during clock in' });
    } finally {
        attendanceLoading.value = false;
    }
};

const clockOut = async () => {
    if (!dashboard.value?.organizationMember?.id) {
        console.error('Organization member ID not found');
        return;
    }

    if (!capturedPhotoData.value) {
        console.error('No photo captured');
        toast.error({ title: 'Photo is required for attendance' });
        return;
    }

    try {
        attendanceLoading.value = true;

        const location = await getCurrentLocation();
        
        const imageFile = base64ToFile(capturedPhotoData.value);
        if (!imageFile) {
            toast.error({ title: 'Failed to process photo. Please try again.' });
            return;
        }

        const formData = new FormData();        
        formData.append('type', currentWorkType.value);
        formData.append('in_out', 'out');
        if (location.lat && location.long) {
            formData.append('lat', location.lat.toString());
            formData.append('long', location.long.toString());
        }
        formData.append('image', imageFile, 'attendance_photo.png');

        const response = await attendanceService.postAttendance(
            dashboard.value.organizationMember.id,
            formData
        );

        if (response.success) {
            await fetchMemberDashboard();
            toast.success({ title: 'Clock out successful!' });
            showClockOutModal.value = false;
            capturedPhotoData.value = null; 
        } else {
            console.error('Clock out failed:', response.message);
            toast.error({ title: 'Clock out failed' });
        }
    } catch (error) {
        console.error('Clock out error:', error);
        toast.error({ title: 'An error occurred during clock out' });
    } finally {
        attendanceLoading.value = false;
    }
};

const handlePostAttendance = () => {
    if (isWorkFinished.value) {
        return;
    }
    if (attendanceLoading.value) {
        return;
    }
    
    // If no photo is captured, don't proceed
    if (!capturedPhotoData.value) {
        return;
    }
    
    if (working.value) {
        // Check if it's before end hours
        if (isBeforeEndHours.value) {
            showClockOutModal.value = true;
        } else {
            clockOut();
        }
    } else {
        clockIn();
    }
};

const handleConfirmClockOut = () => {
    clockOut();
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

const logout = () => {
    const token = useCookie('auth-token');
    const memberToken = useCookie('member-token')
    token.value = null;
    memberToken.value = null;

    return navigateTo('/login');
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