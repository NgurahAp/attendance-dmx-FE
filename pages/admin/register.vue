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
            <form @submit="onSubmit" class="flex flex-col gap-3 text-left">
                <div class="h-[104px]">
                    <label for="email" class="form-label">
                        Email
                    </label>
                    <InputText name="email" type="email" classes="input h-[50px] pl-12" />
                </div>
                <div class="h-[104px]">
                    <label for="first_name" class="form-label">
                        First Name
                    </label>
                    <InputText name="first_name" type="text" classes="input h-[50px] px-5" />
                </div>
                <div class="h-[104px]">
                    <label for="last_name" class="form-label">
                        Last Name
                    </label>
                    <InputText name="last_name" type="text" classes="input h-[50px] px-5" />
                </div>
                <div class="h-[104px]">
                    <label for="password" class="form-label">
                        Password
                    </label>
                    <InputText name="password" type="password" classes="input h-[50px] pl-12" />
                </div>
                <div class="h-[104px]">
                    <label for="password_confirmation" class="form-label">
                        Confirm Password
                    </label>
                    <InputText name="password_confirmation" type="password" classes="input h-[50px] pl-12" />
                </div>
                <div class="flex items-center gap-3">
                    <div class="text-10 font-medium text-gray-300 text-nowrap">
                        Organization Detail
                    </div>
                    <div class="h-[2px] bg-gray-50 w-full"></div>
                </div>
                <div class="h-[104px]">
                    <label for="organization_name" class="form-label">
                        Organization Name
                    </label>
                    <InputText name="organization_name" type="text" classes="input h-[50px] px-5" />
                </div>
                <div class="h-[104px]">
                    <label for="phone_number" class="form-label">
                        Phone Number
                    </label>
                    <InputText name="phone_number" type="text" classes="input h-[50px] px-5" />
                </div>
                <div class="h-[104px]">
                    <label for="logo" class="form-label">
                        Logo
                    </label>
                    <InputPhotoUpload name="logo" classes="input h-[50px] px-5" />
                </div>
                <div>
                    <button type="submit" :disabled="isSubmitting" class="desktop-btn-main w-full mt-6"
                        :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }">
                        {{ isSubmitting ? 'Signing Up...' : 'Sign Up' }}
                    </button>

                    <!-- Error Message Display - dibawah tombol signup -->
                    <div v-if="errorMessage" class="text-red text-sm mt-3 text-center">
                        {{ errorMessage }}
                    </div>
                </div>
            </form>
            <div class="mt-12">
                Already have an account?
                <NuxtLink to="/admin/" class="font-semibold">
                    Sign In
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useAuthService } from '~/service/authService';

            toast.success({ title: 'Clock in successful!' });

// State untuk loading dan error handling
const isSubmitting = ref(false);
const errorMessage = ref('');

// Initialize AuthService
const authService = useAuthService();

// Validation schema yang disesuaikan dengan field API
const { handleSubmit, values } = useForm({
    validationSchema: yup.object({
        email: yup.string().email('Invalid email format').required('Email is required'),
        first_name: yup.string().required('First name is required'),
        last_name: yup.string().required('Last name is required'),
        password: yup.string().required('Password is required').min(6, 'Minimum 6 characters'),
        password_confirmation: yup.string()
            .required('Password confirmation is required')
            .oneOf([yup.ref('password')], 'Passwords must match'),
        organization_name: yup.string().required('Organization name is required'),
        phone_number: yup.string().required('Phone number is required'),
        logo: yup.mixed().required('Logo is required')
    })
});

// Submit handler
const onSubmit = handleSubmit(async (formValues) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';

        // Create FormData object
        const formData = new FormData();

        // Append all form fields to FormData
        formData.append('email', formValues.email);
        formData.append('first_name', formValues.first_name);
        formData.append('last_name', formValues.last_name);
        formData.append('password', formValues.password);
        formData.append('organization_name', formValues.organization_name);
        formData.append('phone_number', formValues.phone_number);
        if (formValues.logo) {
            formData.append('logo', formValues.logo);
        }

        const result = await authService.registerAdmin(formData);

        if (result.success) {

            toast.success({ title: 'Registration successful!' });

            await navigateTo('/admin/verify');
        } else {
            console.error('Registration failed:', result.error);
            errorMessage.value = result.message;
            toast.error({ title: result.message });
            
        }

    } catch (error) {
        console.error('Unexpected error:', error);
        errorMessage.value = 'An unexpected error occurred. Please try again.';
        toast.error({ title: errorMessage.value });
        
    } finally {
        isSubmitting.value = false;
    }
});
</script>