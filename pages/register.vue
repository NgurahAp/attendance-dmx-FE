<template>
    <div class="mobile-auth-container bg-white text-center">
        <div class="size-[100px] border rounded-2xl center mb-20 mx-auto">
            <img src="/public/logo.png" class="h-[13px]">
        </div>
        <div class="text-24 font-bold mb-12">
            Setting Up Account
        </div>
        <form @submit.prevent="handleSubmit" class="flex flex-col gap-6 text-left w-full">
            <InputText :type="'email'" :name="'email'" classes="input w-full pl-12 bg-gray-25"></InputText>
            <div>
                <label for="password" class="block text-16 font-medium mb-2">
                    Password
                </label>
                <InputText :type="'password'" :name="'password'" classes="input w-full pl-12"></InputText>
            </div>
            <div>
                <label for="password" class="block text-16 font-medium mb-2">
                    Confirm Password
                </label>
                <InputText :type="'password'" name="password_confirmation" classes="input w-full pl-12"></InputText>
            </div>
            <div class="mt-[108px] text-12 text-gray-300 text-center">
                Invitation expired in 2 Days 2 Hours
            </div>
            <NuxtLink to="/login" class="mobile-btn-main w-full">
                Create Account
            </NuxtLink>
        </form>
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';

const userEmail = computed(() => route.query.email || '');
const invitationCode = computed(() => route.query.invitation_code || '');

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        email: yup.string().required('Email is required'),
        password: yup.string().required('Password is required').min(6, 'Minimum 6 characters').typeError('Password is required'),
        password_confirmation: yup.string().required('Password is required').min(6, 'Minimum 6 characters').typeError('Password is required'),
    })
})
</script>