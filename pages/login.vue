<template>
    <div class="bg-gray-50">
        <div class="auth-container bg-white">
            <div class="text-32 font-bold mb-8 text-left">
                Login
            </div>
            <form @submit.prevent="handleSubmit" class="flex flex-col gap-6 text-left w-full">
                <div>
                    <label for="email" class="block text-16 font-medium mb-2">
                        Email
                    </label>
                    <InputText :type="'email'" :name="'email'" classes="input"></InputText>
                </div>
                <div>
                    <label for="password" class="block text-16 font-medium mb-2">
                        Password
                    </label>
                    <InputText :type="'password'" name="password" classes="input"></InputText>
                </div>
                <NuxtLink to="/member" class="btn-main mt-[265px]">
                    Login
                </NuxtLink>
            </form>
        </div>
    </div>
</template>

<script setup>

import { useForm } from 'vee-validate';
import * as yup from 'yup';

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        email: yup.string().required('Email is required'),
        password: yup.string().required('Password is required').min(6, 'Minimum 6 characters').typeError('Password is required'),
    })
})

</script>