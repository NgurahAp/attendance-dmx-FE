<template>
    <div class="bg-gray-50">
        <div class="auth-container bg-white text-center">
            <div class="size-[100px] border rounded-2xl flex items-center justify-center mb-5 mx-auto">
                <img src="/public/logo.png" class="h-[13px]">
            </div>
            <div class="mb-[21px] text-24 font-bold">
                Hello Adil,
            </div>
            <div class="mb-[114px] text-16 w-64 mx-auto">
                You’re invited to be Dreamaxtion Organization Member
            </div>
            <div class="mb-6 text-12 text-gray-300">
                Invitation expired in 2 Days 2 Hours
            </div>
            <NuxtLink to="/register" class="btn-main">
                Join
            </NuxtLink>
        </div>
    </div>
</template>

<script setup>
import { NuxtLink } from '#components';


</script>