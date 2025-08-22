<template>
    <div class="mobile-auth-container bg-white text-center">
        <div class="size-[100px] border rounded-2xl center mb-20 mx-auto">
            <img :src="organizationLogoUrl" class="h-[13px]">
        </div>
        <div class="text-24 font-bold mb-12">
            Setting Up Account
        </div>
        <form @submit="onSubmit" class="flex flex-col gap-2 text-left w-full">
            <div class="h-[104px]">
                <label for="email" class="block text-16 font-medium mb-2">
                    Email
                </label>
                <InputText :type="'email'" :name="'email'" :value="userEmail" classes="input h-[50px] pl-12 bg-gray-25"
                    :disabled="true" />
            </div>
            <div class="h-[104px]">
                <label for="password" class="block text-16 font-medium mb-2">
                    Password
                </label>
                <InputText :type="'password'" :name="'password'" classes="input h-[50px] pl-12"></InputText>
            </div>
            <div class="h-[104px]">
                <label for="password_confirmation" class="block text-16 font-medium mb-2">
                    Confirm Password
                </label>
                <InputText :type="'password'" name="password_confirmation" classes="input h-[50px] pl-12"></InputText>
            </div>
            <div class="mt-[108px] text-12 text-gray-300 text-center">
                Invitation expired in 2 Days 2 Hours
            </div>
            <button type="submit" :disabled="isSubmitting" class="mobile-btn-main w-full"
                :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }">
                {{ isSubmitting ? 'Creating Account...' : 'Create Account' }}
            </button>
            <!-- Error Message Display - dibawah tombol create account -->
            <div v-if="errorMessage" class="text-red text-sm mt-1 text-center">
                {{ errorMessage }}
            </div>
        </form>
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useAuthService } from '~/service/authService'

const route = useRoute();
const authService = useAuthService();
const config = useRuntimeConfig()

// State untuk loading dan error handling (simplified)
const isSubmitting = ref(false);
const errorMessage = ref('');
const orgData = ref(null);

const userEmail = computed(() => route.query.email || '');
const userId = computed(() => route.query.user_id || '');

const organizationLogoUrl = computed(() => {
    if (!orgData.value) {
        return '/public/logo.jpeg'; // fallback to default logo
    }
    const baseHost = config.public.apiBase.replace(/\/api$/, '')
    return `${baseHost}/uploads/${orgData.value.logo}`;
});

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        password: yup.string().required('Password is required').min(6, 'Minimum 6 characters').typeError('Password is required'),
        password_confirmation: yup.string()
            .required('Password confirmation is required')
            .min(6, 'Minimum 6 characters')
            .oneOf([yup.ref('password')], 'Passwords must match'),
    }),
    initialValues: {
        email: userEmail.value
    },
});

// Function to create password/account (simplified)
const onSubmit = handleSubmit(async (formData) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';

        if (!userId.value) {
            throw new Error('User ID is required');
        }

        const passwordData = {
            password: formData.password
        };

        const result = await authService.createPassword(userId.value, passwordData);

        if (result.success) {
            // Success handling - langsung redirect tanpa delay
            console.log('Account created successfully:', result.data);
            await navigateTo('/login');
        } else {
            // Error handling - menampilkan error message dari API
            console.error('Account creation failed:', result.error);
            errorMessage.value = result.message;
        }

    } catch (error) {
        console.error('Account creation error:', error);
        errorMessage.value = 'An error occurred during account creation. Please try again.';
    } finally {
        isSubmitting.value = false;
    }
});

onMounted(() => {
    const stored = localStorage.getItem('organization-data');
    orgData.value = JSON.parse(stored)
})
</script>