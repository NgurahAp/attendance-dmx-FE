<template>
    <div class="p-12">
        <div class="text-24 font-semibold mb-2">
            Setting
        </div>
        <div class="text-12 text-gray-300">
            Invite new employees and view a complete list of team members
        </div>
    </div>
    <div class="border-b-2 border-gray-50 px-12 mb-8">
        <div class="">
            <div class="flex gap-2">
                <NuxtLink to="/admin/dashboard/settings" class="p-4"
                    :class="status == 'Organization Detail' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                    @click="status = 'Organization Detail'">
                    Organization Detail
                </NuxtLink>
                <NuxtLink to="/admin/dashboard/settings/admin" class="p-4"
                    :class="status == 'Admin' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                    @click="status = 'Admin'">
                    Admin
                </NuxtLink>
                <NuxtLink to="/admin/dashboard/settings/account" class="p-4"
                    :class="status == 'Account' ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold' : 'border-transparent text-gray-400'"
                    @click="status = 'Account'">
                    Account
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
const status = ref('Organization Detail')

definePageMeta({
    layout: 'admin'
})
</script>