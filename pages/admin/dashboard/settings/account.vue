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
        <div class="flex gap-2">
            <NuxtLink to="/admin/dashboard/settings" class="p-4" :class="tab === 'Organization Detail'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Organization Detail'">
                Organization Detail
            </NuxtLink>
            <NuxtLink to="/admin/dashboard/settings/time-off" class="p-4" :class="tab === 'Time Off Policies'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Time Off Policies'">
                Time Off Policies
            </NuxtLink>
            <NuxtLink to="/admin/dashboard/settings/admin" class="p-4" :class="tab === 'Admin'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Admin'">
                Admin
            </NuxtLink>
            <NuxtLink to="/admin/dashboard/settings/account" class="p-4" :class="tab === 'Account'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Account'">
                Account
            </NuxtLink>
        </div>
    </div>
</template>

<script setup>
const tab = ref('Account')

definePageMeta({
    layout: 'admin'
})
</script>