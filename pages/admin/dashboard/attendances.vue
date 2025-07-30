<template>
    <div class="p-12">
        <div class="flex items-center justify-between mb-12">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Attendances
                </div>
                <div class="text-12 text-gray-300">
                    View and manage daily check-ins, absences, and working hours
                </div>
            </div>
            <div class="px-12 py-4 border rounded-lg">
                <input type="date">
            </div>
        </div>
        <div class="grid grid-cols-3 gap-6 mb-6">
            <div class="col-span-2 p-6 border border-gray-100 rounded-2xl">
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
                                08:46
                            </div>
                            <div class="text-12 font-medium text-gray-300 bg-gray-75 px-2 py-1 rounded-2xl">
                                On Work
                            </div>
                        </div>
                        <div class="text-12 font-medium text-gray-300">
                            -8h 14m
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
                            1
                        </div>
                    </div>
                    <div class="flex justify-between border-y border-y-gray-75 px-6 py-4">
                        <div class="font-medium">
                            Sick Leave
                        </div>
                        <div class="font-semibold">
                            2
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="border border-gray-100 rounded-2xl py-6 mb-6">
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
const showModal = ref(false)

const closeModal = () => {
    showModal.value = false
}

definePageMeta({
    layout: 'admin'
})
</script>