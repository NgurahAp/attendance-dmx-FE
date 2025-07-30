<template>
    <div class="p-12">
        <div class="text-24 font-semibold mb-2">
            Employee
        </div>
        <div class="text-12 text-gray-300">
            Invite new employees and view a complete list of team members
        </div>
    </div>
    <div class="border-b-2 border-gray-50 px-12 mb-8">
        <div class="">
            <div class="flex gap-2">
                <NuxtLink to="/admin/dashboard/employee" class="p-4"
                    :class="status == 'Active' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                    @click="status = 'Active'">
                    Active
                </NuxtLink>
                <NuxtLink to="/admin/dashboard/employee/invitation" class="p-4"
                    :class="status == 'Invitation' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                    @click="status = 'Invitation'">
                    Invitation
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
                <input type="text" class="form-control w-[300px] !pl-9" placeholder="Search Employee">
            </div>
            <div class="ml-auto">
                <DropdownSortFilter id="filter" type="filter"></DropdownSortFilter>
            </div>
            <div>
                <DropdownSortFilter id="sort" type="sort"></DropdownSortFilter>
            </div>
        </div>
    </div>
    <div class="px-12 mb-6 flex justify-between flex-wrap gap-6">
        <template v-for="n in 12">
            <div class="border border-gray-100 rounded-2xl w-[326px]">
                <div class="flex items-center gap-4 px-6 py-4 border-b border-b-gray-75">
                    <div class="size-8 rounded-full bg-black"></div>
                    <div class="font-medium">
                        <div>
                            Ilham Setiady
                        </div>
                        <div class="text-14 text-gray-200">
                            Frontend Developer
                        </div>
                    </div>
                    <img src="/public/icons/arrow-right.svg" class="ml-auto">
                </div>
                <div class="flex text-14 font-medium">
                    <div class="flex flex-col m-auto py-3">
                        <div class="text-gray-200">
                            ID Number
                        </div>
                        <div>
                            1440003220
                        </div>
                    </div>
                    <div class="flex flex-col m-auto">
                        <div class="text-gray-200">
                            Phone
                        </div>
                        <div>
                            +62 81380005858
                        </div>
                    </div>
                </div>
            </div>
        </template>
    </div>
    <div class="px-12">
        <Pagination></Pagination>
    </div>
</template>

<script setup>
const status = ref('Active')

definePageMeta({
    layout: 'admin'
})
</script>