<template>
    <div class="p-12">
        <div class="flex items-center justify-between mb-12">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Dashboard
                </div>
                <div class="text-12 text-gray-300">
                    Easily monitor your team's activity in one place
                </div>
            </div>
            <div class="px-12 py-4 border rounded-lg">
                <input type="date">
            </div>
        </div>
        <div class="grid grid-cols-2 gap-8">
            <div class="py-6 border border-gray-100 rounded-2xl">
                <div class="flex items-center gap-3 mb-8 px-6">
                    <div class="size-8 border rounded center">
                        <img src="/public/icons/clock-black.svg">
                    </div>
                    <div class="text-16 font-medium">
                        Today's Attendance
                    </div>
                    <div class="text-blue text-12 font-medium ml-auto">
                        See Detail
                    </div>
                </div>
                <div class="flex justify-between mb-4 px-6">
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
                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <div class="flex items-center gap-1">
                                <div class="size-[6px] bg-green rounded-full"></div>
                                <div class="text-8">
                                    On Site
                                </div>
                            </div>
                            <div class="text-16 font-semibold ml-[10px]">
                                3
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
                                1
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
                                4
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
                                1
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-12 font-semibold text-gray-300 mb-4 px-6">
                    Clocked In
                </div>
                <div class="mb-8">
                    <div class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                        <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                        <div class="text-14 font-medium">
                            Fiqri Suminto
                        </div>
                        <div class="text-12 font-medium text-gray-300 ml-auto mr-4">
                            08:03
                        </div>
                        <div class="text-12 font-medium text-white text-center bg-teal w-[65px] py-1 rounded-full">
                            On Site
                        </div>
                    </div>
                    <div class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                        <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                        <div class="text-14 font-medium">
                            Fiqri Suminto
                        </div>
                        <div class="text-12 font-medium text-gray-300 ml-auto mr-4">
                            08:03
                        </div>
                        <div class="text-12 font-medium text-white text-center bg-teal w-[65px] py-1 rounded-full">
                            On Site
                        </div>
                    </div>
                    <div class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                        <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                        <div class="text-14 font-medium">
                            Fiqri Suminto
                        </div>
                        <div class="text-12 font-medium text-gray-300 ml-auto mr-4">
                            08:03
                        </div>
                        <div class="text-12 font-medium text-white text-center bg-purple w-[65px] py-1 rounded-full">
                            Remote
                        </div>
                    </div>
                </div>
                <div class="text-12 font-medium text-gray-300 mb-4 px-6">
                    Not Attend Yet
                </div>
                <div class="opacity-30">
                    <div class="px-6 py-3 border-y border-y-gray-100 flex items-center">
                        <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                        <div class="text-14 font-medium">
                            Fiqri Suminto
                        </div>
                    </div>
                    <div class="px-6 py-3 border-y border-y-gray-100 flex items-center">
                        <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                        <div class="text-14 font-medium">
                            Fiqri Suminto
                        </div>
                    </div>
                    <div class="px-6 py-3 border-y border-y-gray-100 flex items-center">
                        <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                        <div class="text-14 font-medium">
                            Fiqri Suminto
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
                                1
                            </div>
                        </div>
                        <div class="center px-4 py-1 border border-gray-75 rounded">
                            <img src="/public/icons/stethoscope.svg" class="size-3 mr-3">
                            <div class="text-16 font-semibold">
                                1
                            </div>
                        </div>
                        <div class="text-blue text-12 font-medium ml-auto">
                            See Detail
                        </div>
                    </div>
                    <div class="text-12 font-semibold text-gray-300 mb-4 px-6">
                        Time Off
                    </div>
                    <div class="mb-6">
                        <div class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                            <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                            <div class="text-14 font-medium">
                                Fiqri Suminto
                            </div>
                            <div class="ml-auto text-12 font-medium text-gray-300">
                                14-16 July 2025
                            </div>
                        </div>
                    </div>
                    <div class="text-12 font-semibold text-gray-300 mb-4 px-6">
                        Sick Leave
                    </div>
                    <div>
                        <div class="px-6 py-3 border-y border-y-gray-75 flex items-center">
                            <div class="size-8 rounded-full bg-gray-100 mr-3"></div>
                            <div class="text-14 font-medium">
                                Fiqri Suminto
                            </div>
                        </div>
                    </div>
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
definePageMeta({
    layout: 'admin'
})
</script>