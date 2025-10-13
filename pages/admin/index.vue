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
                        <img src="/public/icons/google.png" alt="google" class="h-6" />
                    </div>
                    <div class="text-16 font-semibold">
                        Sign up with google
                    </div>
                </button>
            </div>
            <div class="h-[2px] bg-gray-50 my-6"></div>
            <form @submit="onSubmit" class="flex flex-col gap-6 text-left">
                <div class="h-[104px]">
                    <label for="email" class="form-label">
                        Email
                    </label>
                    <InputText name="email" type="email" classes="input h-[50px] pl-12" />
                </div>
                <div class="h-[104px]">
                    <label for="password" class="form-label">
                        Password
                    </label>
                    <InputText name="password" type="password" classes="input h-[50px] pl-12" />
                </div>
                <div class="text-16 font-semibold text-right">
                    Forget Password?
                </div>
                <div>
                    <button type="submit" class="desktop-btn-main w-full !text-18 !font-bold" :disabled="isSubmitting"
                        :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }">
                        {{ isSubmitting ? 'Signing In...' : 'Sign In' }}
                    </button>
                    <div v-if="errorMessage" class="text-red text-14 mt-3 text-center">
                        {{ errorMessage }}
                    </div>
                </div>
            </form>
            <div class="mt-12">
                Don’t you have an account?
                <NuxtLink to="/admin/register" class="font-semibold">
                    Sign Up
                </NuxtLink>
            </div>
        </div>
    </div>
</template>

<script setup>
    import { useForm } from 'vee-validate';
    import * as yup from 'yup';
    import { useAuthService } from '~/service/authService';

    const toast = useToast()

    const router = useRouter();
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
                const organization = result.data.data.organizations[0];
                const phoneNumber = result.data.data.phone_number;
                localStorage.setItem('organization-data', JSON.stringify(organization));
                localStorage.setItem('phone-number', phoneNumber);

                if (result.data.data.role === 'admin') {
                    const authToken = useCookie('auth-token', { maxAge: 60 * 60 * 24 });
                    const adminToken = useCookie('admin-token', { maxAge: 60 * 60 * 24 });

                    authToken.value = result.data.data.session_key;
                    adminToken.value = result.data.data.session_key;

                    const memberToken = useCookie('member-token');
                    memberToken.value = null;

                    toast.success({ title: 'Login successful!' });

                    if (!organization.start_hours) {
                        await navigateTo('/admin/dashboard/invite-member')
                    } else {
                        await navigateTo('/admin/dashboard')
                    }
                } else {
                    const authToken = useCookie('auth-token', { maxAge: 60 * 60 * 24 });
                    const memberToken = useCookie('member-token', { maxAge: 60 * 60 * 24 });

                    authToken.value = result.data.data.session_key;
                    memberToken.value = result.data.data.session_key;

                    const adminToken = useCookie('admin-token');
                    adminToken.value = null;

                    toast.success({ title: 'Login successful!' });

                    await navigateTo('/member')
                }
            } else {
                console.error(result.error);
                errorMessage.value = result.message;
                toast.error({ title: result.message });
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
