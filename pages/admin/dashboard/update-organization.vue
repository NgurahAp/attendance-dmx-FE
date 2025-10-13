<template>
    <div class="h-[54px] w-full flex items-center gap-4 px-8 py-6">
        <div class="bg-gray-75 rounded-2xl px-2 py-1 text-12 font-medium text-gray-300">
            Step 2 / 2
        </div>
        <div class="text-14 font-medium">
            Work Detail
        </div>
    </div>
    <div class="w-full h-1 bg-gray-75 relative mb-20">
        <div class="absolute left-0 top-0 h-1 bg-green w-full"></div>
    </div>
    <div class="px-20 lg:px-[150px]">
        <div class="text-24 font-semibold mb-3">
            Work Detail
        </div>
        <div class="text-12 text-gray-300 mb-20">
            Enter your organization’s work detail to proceed with setup.
        </div>
        <div v-if="errorMessage" class="text-red text-14 mb-4 p-3">
            {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="text-teal text-14 mb-4 p-3">
            {{ successMessage }}
        </div>
        <form @submit="onSubmit">
            <div class="flex justify-between mb-[140px]">
                <div class="flex flex-col gap-6">
                    <div>
                        <label for="start_hours" class="form-label">
                            Working Hours
                        </label>
                        <div class="flex items-center gap-5">
                            <div class="h-[72px] flex items-center">
                                <InputTime name="start_hours" classes="!w-[178px] h-[50px] input px-4" />
                            </div>
                            <div class="h-[72px] flex items-center text-20">:</div>
                            <div class="h-[72px] flex items-center">
                                <InputTime name="end_hours" classes="!w-[178px] h-[50px] input px-4" />
                            </div>
                        </div>

                    </div>
                    <div>
                        <label for="cut_off_date" class="form-label">
                            Cut Off Date
                        </label>
                        <InputText type="number" name="cut_off_date" classes="w-[400px] h-[50px] input px-4" />
                    </div>
                </div>
                <div class="border-2 border-gray-75 rounded-lg w-[327px] h-fit">
                    <div class="text-12 font-semibold text-gray-300 text-center bg-gray-75 py-4">
                        Organization Detail
                    </div>
                    <div class="p-6 flex items-center gap-6">
                        <div class="size-[70px] center border-2 border-gray-75 rounded-lg">
                            <img :src="organizationInfo.logoUrl" class="h-[10px]">
                        </div>
                        <div>
                            <div class="font-medium">
                                {{ organizationInfo.name }}
                            </div>
                            <div class="text-12 font-semibold text-gray-300">
                                {{ organizationNumber }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="flex items-center justify-between">
                <NuxtLink to="/admin/dashboard/invite-member" class="text-blue font-medium">
                    Back to Invite
                </NuxtLink>
                <div class="flex gap-3">
                    <NuxtLink to="/admin/dashboard" class="desktop-btn-second px-6">
                        Skip This Step
                    </NuxtLink>
                    <button class="desktop-btn-main px-6" :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }"
                        type="submit" :disabled="isSubmitting">
                        {{ isSubmitting ? 'Updating...' : 'Update Work Detail' }}
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useOrganizationService } from '~/service/organizationService';

const toast = useToast()

const organizationService = useOrganizationService();
const router = useRouter();
const config = useRuntimeConfig()

const isSubmitting = ref(false);
const errorMessage = ref('');
const successMessage = ref('');
const orgData = ref(null);
const phoneNumber = ref(null)

onMounted(() => {
    const stored = localStorage.getItem('organization-data');
    if (!stored) {
        console.warn('No organization data found in localStorage');
        router.push('/admin');
        return;
    }

    try {
        orgData.value = JSON.parse(stored)
    } catch (error) {
        console.error('Failed to parse organization data:', error)
    }

    try {
        const number = localStorage.getItem('phone-number');
        phoneNumber.value = number;
    } catch (error) {
        console.error('Failed to get phone number from localStorage:', error);
        phoneNumber.value = null;
    }
})

const organizationId = computed(() => {
    return orgData.value?.id;
});

const organizationInfo = computed(() => {
    const baseHost = config.public.apiBase.replace(/\/api$/, '')
    return {
        logoUrl: orgData.value?.logo
            ? `${baseHost}/uploads/${orgData.value.logo}`
            : '/logo.png',
        name: orgData.value?.name || 'Loading...'
    };
});

const organizationNumber = computed(() => phoneNumber.value || 'N/A');

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        start_hours: yup.string().required('Start hour is required'),
        end_hours: yup.string().required('End hour is required'),
        cut_off_date: yup.number().typeError('Cut off date must be a number')
            .required('Cut off date is required')
            .integer('Cut off date must be an integer')
            .min(1, 'Cut off date must be at least 1')
            .max(31, 'Cut off date cannot be more than 31')
    })
})

const onSubmit = handleSubmit(async (formValues) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';
        successMessage.value = '';

        if (!organizationId.value) {
            errorMessage.value = 'Organization ID not found. Please login again.';
            return;
        }

        const formatTime = (time) => {
            return time.length === 5 ? `${time}:00` : time;
        };

        const result = await organizationService.updateOrganization(organizationId.value, {
            start_hours: formatTime(formValues.start_hours),
            end_hours: formatTime(formValues.end_hours),
            cut_off_date: formValues.cut_off_date,
        });

        if (result.success) {
            successMessage.value = result.message || 'Organization updated successfully!';
            toast.success({ title: "Organization updated successfully" });
            setTimeout(() => {
                router.push('/admin/dashboard');
            }, 2000);
        } else {
            errorMessage.value = result.message || 'Failed to update organization. Please try again.';
            toast.error({ title: errorMessage.value });
        }
    } catch (error) {
        console.error('Update organization error:', error)
        errorMessage.value = 'An unexpected error occurred. Please try again.';
        toast.error({ title: errorMessage.value });
    } finally {
        isSubmitting.value = false;
    }
});

definePageMeta({
    layout: 'admin'
})
</script>