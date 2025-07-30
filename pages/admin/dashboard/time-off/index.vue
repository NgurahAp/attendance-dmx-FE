<template>
    <div class="p-12">
        <div class="text-24 font-semibold mb-2">
            Time Off
        </div>
        <div class="text-12 text-gray-300">
            View upcoming time off, remaining leave balances, and approval status.
        </div>
    </div>
    <div class="border-b-2 border-gray-50 px-12 mb-8">
        <div class="">
            <div class="flex gap-2">
                <NuxtLink to="/admin/dashboard/time-off" class="p-4"
                    :class="status == 'Time Off Request' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                    @click="status = 'Time Off Request'">
                    Time Off Request
                </NuxtLink>
                <NuxtLink to="/admin/dashboard/time-off/balance" class="p-4"
                    :class="status == 'Balance' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                    @click="status = 'Balance'">
                    Balance
                </NuxtLink>
            </div>
        </div>
    </div>
    <div class="px-12 mb-6">
        <div class="flex gap-2">
            <div class="relative">
                <div class="absolute top-[13px] left-3">
                    <img src="/public/icons/search-gray.svg" alt="search">
                </div>
                <input type="text" class="form-control w-[300px] !pl-9" placeholder="Search Request">
            </div>
            <div class="ml-auto">
                <DropdownSortFilter id="filter" type="filter"></DropdownSortFilter>
            </div>
            <div>
                <DropdownSortFilter id="sort" type="sort"></DropdownSortFilter>
            </div>
        </div>
    </div>
    <div class="px-12">
        <div class="border border-gray-100 rounded-2xl py-6 mb-6">
            <div class="text-12 font-medium text-gray-300 px-6 pb-6 flex">
                <div class="w-1/6">
                    Employee ID
                </div>
                <div class="w-1/6">
                    Name
                </div>
                <div class="w-1/6">
                    Dates
                </div>
                <div class="w-2/6">
                    Notes
                </div>
                <div class="w-1/6 text-center">
                    File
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
                    12-13 July 2025
                </div>
                <div class="w-2/6 text-12 font-normal">
                    Vacation to Bali with Family
                </div>
                <div class="w-1/6 center">
                    <div>
                        <img src="/public/icons/File.svg" >
                    </div>
                </div>
                <div class="w-1/6 center text-center">
                    <div class="w-[89px] py-1 rounded-full bg-teal text-white">
                        Accepted
                    </div>
                </div>
            </div>
        </div>
        <Pagination></Pagination>
    </div>
</template>

<script setup>
const status = ref('Time Off Request')

definePageMeta({
    layout: 'admin'
})
</script>