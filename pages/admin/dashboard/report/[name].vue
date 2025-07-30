<template>
    <div class="p-12">
        <div class="flex items-center gap-4 mb-10 text-12 font-medium">
            <img src="/public/icons/home-gray.svg">
            <img src="/public/icons/chevron-right.svg">
            <div>
                Report
            </div>
            <img src="/public/icons/chevron-right.svg">
            <div class="text-gray-300">
                Ilham Setiady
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
            <div class="ml-auto px-12 py-4 border rounded-lg">
                <input type="date">
            </div>
        </div>
        <div class="mb-12 grid grid-cols-4 gap-7">
            <div class="px-6 pt-4 pb-8 border border-gray-100 rounded-2xl">
                <div class="flex items-center mb-6 gap-4">
                    <div class="size-8 rounded-full bg-black"></div>
                    <div class="font-medium">
                        <div class="mb-1">
                            Ilham Setiady
                        </div>
                        <div class="text-14 text-gray-200">
                            Frontend Developer
                        </div>
                    </div>
                </div>
                <div class="flex justify-between gap-1 mb-4">
                    <div v-for="n in 24" class="w-[6px] h-[33px] rounded bg-teal"></div>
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
                                80%
                            </div>
                            <div class="text-10 text-gray-300">
                                19 Times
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
                                16%
                            </div>
                            <div class="text-10 text-gray-300">
                                4 Times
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
                                12%
                            </div>
                            <div class="text-10 text-gray-300">
                                3 Times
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
                                8%
                            </div>
                            <div class="text-10 text-gray-300">
                                2 Times
                            </div>
                        </div>
                    </div>
                </div>
                <div class="text-center mb-5">
                    <div class="text-18 font-semibold">
                        92%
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
                            1 Day
                        </div>
                    </div>
                    <div class="border-l border-gray-100"></div>
                    <div>
                        <div class="text-8 text-gray-300">
                            Sick Leave
                        </div>
                        <div class="text-14 font-medium">
                            2 Days
                        </div>
                    </div>
                </div>
                <div class="center gap-2">
                    <img src="/public/icons/download.svg">
                    <div class="text-12 font-medium text-gray-300">
                        Download Report
                    </div>
                </div>
            </div>
            <div class="col-span-3">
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
                    <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                        <div class="w-1/4">
                            Mon, 26 June 2025
                        </div>
                        <div class="w-2/4 flex items-center relative">
                            <div>
                                08:13
                            </div>
                            <div class="flex items-center relative mx-2">
                                <div class="w-[121px] border-t border-gray-200"></div>
                                <div
                                    class="absolute left-1/2 -translate-x-1/2 bg-white px-2 text-10 font-medium text-gray-300 text-center whitespace-nowrap">
                                    9h 27m
                                </div>
                            </div>
                            <div>
                                17:30
                            </div>
                        </div>
                        <div class="w-1/4 center text-center">
                            <div class="w-[89px] py-1 rounded-full bg-teal text-white">
                                On Site
                            </div>
                        </div>
                    </div>
                    <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                        <div class="w-1/4">
                            Tue, 27 June 2025
                        </div>
                        <div class="w-2/4 flex items-center relative">
                            <div class="text-orange">
                                09:00
                            </div>
                            <div class="flex items-center relative mx-2">
                                <div class="w-[121px] border-t border-gray-200"></div>
                                <div
                                    class="absolute left-1/2 -translate-x-1/2 bg-white px-2 text-10 font-medium text-gray-300 text-center whitespace-nowrap">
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
                        <div class="w-1/4 center text-center">
                            <div class="w-[89px] py-1 rounded-full bg-purple text-white">
                                Remote
                            </div>
                        </div>
                    </div>
                    <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75 bg-gray-75">
                        <div class="w-1/4">
                            Wed, 28 June 2025
                        </div>
                        <div class="w-2/4 flex items-center">
                        </div>
                        <div class="w-1/4 center text-center">
                            <div class="w-[89px] py-1 rounded-full text-gray-300">
                                Not Attend
                            </div>
                        </div>
                    </div>
                    <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75 bg-gray-300 bg-opacity-15">
                        <div class="w-1/4">
                            Tue, 27 June 2025
                        </div>
                        <div class="w-2/4 flex items-center">
                        </div>
                        <div class="w-1/4 center text-center">
                            <div class="w-[89px] py-1 rounded-full bg-black text-white">
                                Sick Leave
                            </div>
                        </div>
                    </div>
                    <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                        <div class="w-1/4">
                            Mon, 30 June 2025
                        </div>
                        <div class="w-3/4 text-center text-12 font-medium text-gray-300">
                            No Record
                        </div>
                    </div>
                </div>
                <Pagination></Pagination>
            </div>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'admin'
})
</script>