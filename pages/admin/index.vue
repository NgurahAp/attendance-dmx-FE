<template>
    <div class="desktop-auth-container text-center">
        <div class="text-32 font-semibold">
            Welcome Back!
        </div>
        <div class="text-16 text-gray-400 mt-2">
            Sign in to access your dashboard.
        </div>
        <div class="mt-12">
            <div class="flex relative">
                <button
                    class="center gap-3 w-full h-[50px] font-medium border border-gray-200 rounded-lg px-4 cursor-pointer">
                    <div>
                        <img src="/public/icons/google.png" alt="google" class="h-6">
                    </div>
                    <div class="text-16 font-semibold">
                        Sign up with google
                    </div>
                </button>
            </div>
            <div class="h-[2px] bg-gray-50 my-6"></div>
            <form @submit="onSubmit" class="flex flex-col gap-6 text-left">
                <div>
                    <label for="email" class="form-label">
                        Email
                    </label>
                    <InputText name="email" type="email" classes="input w-full pl-12" />
                </div>
                <div>
                    <label for="password" class="form-label">
                        Password
                    </label>
                    <InputText name="password" type="password" classes="input w-full pl-12" />
                </div>
                <div class="text-16 font-semibold text-right">
                    Forget Password?
                </div>
                <div>
                    <button class="desktop-btn-main w-full">
                        Sign In
                    </button>
                </div>
            </form>
            <div class="mt-12">
                Don’t you have an account?
                <NuxtLink to="/" class="font-semibold">
                    Sign Up
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>

import { useForm } from 'vee-validate';
import * as yup from 'yup';

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        username: yup.string().required('Username is required'),
        password: yup.string().required('Password is required').min(6, 'Minimum 6 characters').typeError('Password is required'),
        password_confirmation: yup.string().required('Password is required').min(6, 'Minimum 6 characters').typeError('Password must match'),
    })
})

</script>