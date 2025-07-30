<template>
    <div class="p-12">
        <div class="flex items-center gap-4 mb-10 text-12 font-medium">
            <img src="/public/icons/home-gray.svg">
            <img src="/public/icons/chevron-right.svg">
            <div>
                Time Off
            </div>
            <img src="/public/icons/chevron-right.svg">
            <div>
                Balance
            </div>
            <img src="/public/icons/chevron-right.svg">
            <div class="text-gray-300">
                Ilham Setiady
            </div>
        </div>
        <div class="mb-12">
            <div class="text-24 font-semibold mb-2">
                Time Off
            </div>
            <div class="text-12 text-gray-300">
                View upcoming time off, remaining leave balances, and approval status.
            </div>
        </div>
        <div class="flex items-center border border-gray-100 rounded-2xl pl-6 mb-6">
            <div class="size-8 rounded-full bg-black mr-4"></div>
            <div class="font-medium">
                <div>
                    Ilham Setiady
                </div>
                <div class="text-gray-200">
                    Frontend Developer
                </div>
            </div>
            <div class="size-8 rounded-full bg-black mr-4 ml-auto"></div>
            <div class="font-medium mr-10">
                <div class="text-gray-200">
                    Supervisor
                </div>
                <div>
                    Victor Osman
                </div>
            </div>
            <div class="flex text-14 font-medium h-full">
                <div class="center flex-col gap-1 border-x border-gray-100 py-4 px-[56px]">
                    <div class="text-gray-200">
                        Balance
                    </div>
                    <div>
                        10/14
                    </div>
                </div>
                <div class="center flex-col gap-1 h-full py-4 px-[56px]">
                    <div class="text-gray-200">
                        Pending
                    </div>
                    <div>
                        2
                    </div>
                </div>
            </div>
        </div>
        <div class="mb-6">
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