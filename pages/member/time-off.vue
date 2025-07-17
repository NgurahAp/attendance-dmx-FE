<template>
    <div>
        <div class="w-full h-[72px] py-[16px] pl-[16px] pr-5 mt-[72px] mb-[33px] rounded-2xl border flex items-center gap-4">
            <div class="bg-black rounded-full size-10 center">
                <div class="text-12 text-white font-bold">
                    AM
                </div>
            </div>
            <div>
                <div class="text-14 font-medium">
                    Adil Maulana
                </div>
                <div class="text-12 text-gray-300">
                    Frontend Developer
                </div>
            </div>
            <div class="ml-auto flex flex-col items-center">
                <div class="text-10 font-medium text-gray-300">
                    Off Balance
                </div>
                <div class="flex items-center gap-2">
                    <img src="/public/icons/umbrella.svg" class="w-3 h-[11px]" />
                    <div class="text-14 font-medium">
                        8
                    </div>
                </div>
            </div>
        </div>
        <div class="text-14 font-semibold mb-[21px]">
            Time Off History
        </div>
        <div class="w-full border-b border-b-gray-100 pt-4 pb-6">
            <div class="flex justify-between mb-[10px]">
                <div class="text-14 font-semibold">
                    Thu, 17 July 2025
                </div>
                <div class="text-14 font-semibold text-red">
                    Rejected
                </div>
            </div>
            <div class="text-12 text-gray-300 mb-6">
                Go Vacation with family
            </div>
            <div class="flex items-center gap-8">
                <div>
                    <div class="text-10 font-medium text-gray-300">
                        Requested
                    </div>
                    <div class="text-12">
                        18 June 2025
                    </div>
                </div>
                <div>
                    <div class="text-10 font-medium text-gray-300">
                        Rejected
                    </div>
                    <div class="text-12">
                        19 June 2025
                    </div>
                </div>
                <div class="flex gap-2 ml-auto self-end">
                    <div class="bg-black rounded-full size-4 center">
                        <div class="text-4 text-white font-bold">
                            AM
                        </div>
                    </div>
                    <div class="text-12">
                        Victor Osman
                    </div>
                </div>
            </div>
        </div>
        <div class="w-full border-b border-b-gray-100 pt-4 pb-6">
            <div class="flex justify-between mb-[10px]">
                <div class="text-14 font-semibold">
                    Thu, 17 July 2025
                </div>
                <div class="text-14 font-semibold text-teal">
                    Accepted
                </div>
            </div>
            <div class="text-12 text-gray-300 mb-6">
                Passport extension
            </div>
            <div class="flex items-center gap-8">
                <div>
                    <div class="text-10 font-medium text-gray-300">
                        Requested
                    </div>
                    <div class="text-12">
                        18 June 2025
                    </div>
                </div>
                <div>
                    <div class="text-10 font-medium text-gray-300">
                        Accepted
                    </div>
                    <div class="text-12">
                        19 June 2025
                    </div>
                </div>
                <div class="flex gap-2 ml-auto self-end">
                    <div class="bg-black rounded-full size-4 center">
                        <div class="text-4 text-white font-bold">
                            AM
                        </div>
                    </div>
                    <div class="text-12">
                        Victor Osman
                    </div>
                </div>
            </div>
        </div>
        <div class="w-full border-b border-b-gray-100 pt-4 pb-6">
            <div class="flex justify-between mb-[10px]">
                <div class="text-14 font-semibold">
                    Thu, 17 July 2025
                </div>
                <div class="text-14 font-semibold text-gray-200">
                    Pending
                </div>
            </div>
            <div class="text-12 text-gray-300 mb-6">
                Passport collect
            </div>
            <div class="flex items-center gap-8">
                <div>
                    <div class="text-10 font-medium text-gray-300">
                        Requested
                    </div>
                    <div class="text-12">
                        18 June 2025
                    </div>
                </div>
                <div class="flex gap-2 ml-auto self-end">
                    <div class="bg-black rounded-full size-4 center">
                        <div class="text-4 text-white font-bold">
                            AM
                        </div>
                    </div>
                    <div class="text-12">
                        Victor Osman
                    </div>
                </div>
            </div>
        </div>
        <div class="btn-second">
            Request Time Off
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'member'
})
</script>