<template>
    <div class="desktop-auth-container text-center">
        <div class="text-32 font-semibold">
            Create Account
        </div>
        <div class="text-16 text-gray-400 mt-2">
            Create account to access your dashboard.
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
                    <label for="name" class="form-label">
                        Name
                    </label>
                    <InputText name="name" type="text" classes="input w-full pl-2" />
                </div>
                <div>
                    <label for="password" class="form-label">
                        Password
                    </label>
                    <InputText name="password" type="password" classes="input w-full pl-12" />
                </div>
                <div>
                    <label for="password_confirmation" class="form-label">
                        Confirm Password
                    </label>
                    <InputText name="password_confirmation" type="password" classes="input w-full pl-12" />
                </div>
                <div class="flex items-center gap-3">
                    <div class="text-10 font-medium text-gray-300 text-nowrap">
                        Organization Detail
                    </div>
                    <div class="h-[2px] bg-gray-50 w-[292px]"></div>
                </div>
                <div>
                    <label for="company_name" class="form-label">
                        Company Name
                    </label>
                    <InputText name="company_name" type="text" classes="input w-full pl-2" />
                </div>
                <div>
                    <label for="phone_number" class="form-label">
                        Phone Number
                    </label>
                    <InputText name="phone_number" type="text" classes="input w-full pl-2" />
                </div>
                <div>
                    <label for="logo" class="form-label">
                        Logo
                    </label>
                    <InputText name="logo" type="text" classes="input w-full pl-2" />
                </div>
                <div>
                    <button class="desktop-btn-main w-full mt-6">
                        Sign Up
                    </button>
                </div>
            </form>
            <div class="mt-12">
                Already have an account?
                <NuxtLink to="/" class="font-semibold">
                    Sign In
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