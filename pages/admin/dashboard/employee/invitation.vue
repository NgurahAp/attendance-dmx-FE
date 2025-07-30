<template>
    <div class="p-12 flex items-center justify-between">
        <div>
            <div class="text-24 font-semibold mb-2">
                Employee
            </div>
            <div class="text-12 text-gray-300">
                Invite new employees and view a complete list of team members
            </div>
        </div>
        <div class="flex gap-4 border border-gray-100 rounded-lg px-6 py-3 cursor-pointer" @click="showModal = true">
            <img src="/public/icons/add-user.svg" >
            <div class="text-14 font-medium text-blue">
                Add Invitation
            </div>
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
    <div class="px-12 mb-6">
        <div class="border border-gray-100 rounded-2xl py-6 mb-6">
            <div class="text-12 font-medium text-gray-300 px-6 pb-6 flex">
                <div class="w-1/6">
                    Email
                </div>
                <div class="w-1/6">
                    Name
                </div>
                <div class="w-1/6">
                    Position
                </div>
                <div class="w-1/6 text-center">
                    Link
                </div>
                <div class="w-1/6 text-center">
                    Expired Date
                </div>
                <div class="w-1/6 text-center">
                    Status
                </div>
            </div>
            <div class="px-6 py-3 flex items-center text-14 font-medium border-y border-y-gray-75">
                <div class="w-1/6">
                    fiqri@mail.com
                </div>
                <div class="w-1/6">
                    Fiqri Suminto
                </div>
                <div class="w-1/6">
                    Frontend Developer
                </div>
                <div class="w-1/6 text-center text-blue">
                    Copy
                </div>
                <div class="w-1/6 text-center">
                    31 Jul 2025
                </div>
                <div class="w-1/6 center text-center">
                    <div class="w-[89px] py-1 rounded-full bg-teal text-white">
                        Sent
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="px-12">
        <Pagination></Pagination>
    </div>
    <ModalInvitation :show="showModal" @close="closeModal"></ModalInvitation>
</template>

<script setup>
const status = ref('Invitation')
const showModal = ref(false)

const closeModal = () => {
    showModal.value = false
}

definePageMeta({
    layout: 'admin'
})
</script>