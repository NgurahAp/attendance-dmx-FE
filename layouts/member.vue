//layouts/member.vue
<template>
    <div>
        <div class="mobile-main-container bg-white">
            <slot></slot>
        </div>
        <div class="fixed inset-x-0 bottom-0 border-t-4 bg-white">
            <div class="mobile-navbar-container">
                <div class="grid grid-cols-3 -mt-[3.5px] w-full text-center text-12 text-gray-300">
                    <NuxtLink to="/member" active-class="mobile-task-active" class="py-5 border-t-4">
                        <img src="/public/icons/clock.svg" class="mx-auto mb-2">
                        Clock In/Out
                    </NuxtLink>
                    <NuxtLink to="/member/time-off"
                        :class="['py-5 border-t-4', { 'mobile-task-active': isTimeOffActive }]">
                        <img src="/public/icons/umbrella.svg" class="mx-auto mb-2">
                        Time Off
                    </NuxtLink>
                    <NuxtLink to="/member/sick-leave"
                        :class="['py-5 border-t-4', { 'mobile-task-active': isSickLeaveActive }]">
                        <img src="/public/icons/stethoscope.svg" class="mx-auto mb-2">
                        Sick Leave
                    </NuxtLink>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const isTimeOffActive = computed(() =>
    route.path.startsWith('/member/time-off')
)

const isSickLeaveActive = computed(() =>
    route.path.startsWith('/member/sick-leave'))
</script>