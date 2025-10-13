<template>
    <div class="mobile-auth-container bg-white">
        <div class="text-32 font-bold mb-8 text-left">
            Login
        </div>
        <form @submit="onSubmit" class="flex flex-col gap-6 text-left w-full">
            <div class="h-[104px]">
                <label for="email" class="block text-16 font-medium mb-2">
                    Email
                </label>
                <InputText :type="'email'" :name="'email'" classes="input h-[50px] pl-12"></InputText>
            </div>
            <div class="h-[104px]">
                <label for="password" class="block text-16 font-medium mb-2">
                    Password
                </label>
                <InputText :type="'password'" name="password" classes="input h-[50px] pl-12"></InputText>
            </div>
            <div v-if="errorMessage" class="text-red text-14 mt-3 text-center">
                {{ errorMessage }}
            </div>
            <button type="submit" class="mobile-btn-main w-full mt-[265px]" :disabled="isSubmitting"
                :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }">
                {{ isSubmitting ? 'Login...' : 'Login' }}
            </button>
        </form>
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useAuthService } from '~/service/authService';

const toast = useToast()

const isSubmitting = ref(false);
const errorMessage = ref('');

const authService = useAuthService();

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        email: yup.string().email('Invalid email format').required('Email is required'),
        password: yup.string().required('Password is required').min(6, 'Minimum 6 characters'),
    }),
});

const onSubmit = handleSubmit(async (formValues) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';

        const result = await authService.login({
            email: formValues.email,
            password: formValues.password,
        })

        if (result.success) {
            const authToken = useCookie('auth-token', { maxAge: 60 * 60 * 24 });
            const memberToken = useCookie('member-token', { maxAge: 60 * 60 * 24 });

            authToken.value = result.data.data.session_key;
            memberToken.value = result.data.data.session_key;

            const adminToken = useCookie('admin-token');
            adminToken.value = null;

            toast.success({ title: 'Login successful!' });
            await navigateTo('/member')
        } else {
            toast.error({ title: result.message });
            console.error(result.error);
            errorMessage.value = result.message;
        }
    } catch (error) {
        console.error(error);
        errorMessage.value = 'An unexpected error occurred. Please try again.'
        toast.error({ title: errorMessage.value });

    } finally {
        isSubmitting.value = false
    }
})
</script>