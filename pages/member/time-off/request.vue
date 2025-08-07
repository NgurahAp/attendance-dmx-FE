<template>
    <div v-if="status === 'loading'" class="flex items-center justify-center min-h-screen">
        <div class="text-16">
            Loading ...
        </div>
    </div>

    <div v-else-if="status === 'error'" class="flex flex-col items-center justify-center min-h-screen">
        <div class="text-16 text-red mb-4">
            {{ errorMessage }}
        </div>
    </div>

    <div v-else-if="status === 'success'">
        <div class="mt-[57px] w-fit mb-6 cursor-pointer">
            <NuxtLink to="/member/time-off">
                <img src="/public/icons/arrow-left.svg" />
            </NuxtLink>
        </div>
        <div class="flex items-center justify-between mb-10">
            <div class="text-24 font-bold">
                Request Time Off
            </div>
            <div class="flex flex-col items-center">
                <div class="text-10 font-medium text-gray-300">
                    Off Balance
                </div>
                <div class="flex items-center gap-2">
                    <img src="/public/icons/umbrella.svg" class="w-3 h-[11px]" />
                    <div class="text-14 font-medium">
                        {{ dashboard.off_balance }}
                    </div>
                </div>
            </div>
        </div>
        
        <div v-if="errorMessage" class="text-red text-14 mb-4">
            {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="text-teal text-14 mb-4">
            {{ successMessage }}
        </div>

        <Form @submit="onSubmit" class="flex flex-col gap-6 text-left w-full" v-slot="{ errors, values }">
            <div>
                <label for="date" class="form-label">
                    Select Dates
                </label>
                <Field name="date" :rules="validateDate" v-slot="{ field, errorMessage }">
                    <VueDatePicker 
                        v-model="field.value" 
                        :name="field.name"
                        :enable-time-picker="false" 
                        utc
                        @update:model-value="field.onChange"
                    />
                    <div v-if="errorMessage" class="text-red text-12 mt-1">
                        {{ errorMessage }}
                    </div>
                </Field>
            </div>

            <div>
                <label for="note" class="form-label">
                    Note
                </label>
                <Field name="note" :rules="validateNote" v-slot="{ field, errorMessage }">
                    <textarea 
                        v-model="field.value"
                        :name="field.name"
                        class="w-full h-[110px] p-2 border rounded-lg"
                        :class="{ 'border-red': errorMessage }"
                        placeholder="Enter your time off reason..."
                        @input="field.onChange"
                    />
                    <div v-if="errorMessage" class="text-red text-12 mt-1">
                        {{ errorMessage }}
                    </div>
                </Field>
            </div>

            <div>
                <label for="document" class="form-label">
                    Document<span class="text-12 text-gray-200 ml-2">Optional</span>
                </label>
                <Field name="document" :rules="validateDocument" v-slot="{ field, errorMessage }">
                    <InputFileUpload 
                        :name="field.name"
                        @update:model-value="field.onChange"
                        :class="{ 'border-red': errorMessage }"
                    />
                    <div v-if="errorMessage" class="text-red text-12 mt-1">
                        {{ errorMessage }}
                    </div>
                </Field>
            </div>

            <button 
                type="submit" 
                :disabled="isSubmitting || Object.keys(errors).length > 0" 
                class="fixed bottom-[130px] w-[342px] mx-auto"
                :class="{ 
                    'opacity-50 cursor-not-allowed': isSubmitting || Object.keys(errors).length > 0 
                }"
            >
                <div class="mobile-btn-main">
                    {{ isSubmitting ? 'Requesting...' : 'Request Time Off' }}
                </div>
            </button>
        </Form>
    </div>
</template>

<script setup>
import { Form, Field } from 'vee-validate';
import * as yup from 'yup';
import { useDashboardService } from '~/service/dashboardService';
import { useTimeOffService } from '~/service/timeoffService';

const dashboardService = useDashboardService();
const timeoffService = useTimeOffService();

const isSubmitting = ref(false);
const errorMessage = ref('');
const successMessage = ref('');
const status = ref('loading');
const dashboard = ref(null);

const validateDate = (value) => {
    if (!value) {
        return 'Please select a date';
    }
    
    const selectedDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDate < today) {
        return 'Please select a future date';
    }
    
    return true;
};

const validateNote = (value) => {
    if (!value || value.trim().length === 0) {
        return 'Please provide a reason for your time off';
    }
    
    if (value.trim().length < 10) {
        return 'Note must be at least 10 characters long';
    }
    
    if (value.trim().length > 500) {
        return 'Note must not exceed 500 characters';
    }
    
    return true;
};

const validateDocument = (value) => {
    if (!value) {
        return true;
    }
    
    const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    if (value instanceof File) {
        if (!allowedTypes.includes(value.type)) {
            return 'Please upload a valid file (PDF, JPG, PNG)';
        }
        
        if (value.size > maxSize) {
            return 'File size must not exceed 5MB';
        }
    }
    
    return true;
};

const validationSchema = yup.object({
    date: yup
        .mixed()
        .required('Please select a date')
        .test('future-date', 'Please select a future date', function(value) {
            if (!value) return false;
            const selectedDate = new Date(value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            return selectedDate >= today;
        }),
    note: yup
        .string()
        .required('Please provide a reason for your time off')
        .min(10, 'Note must be at least 10 characters long')
        .max(500, 'Note must not exceed 500 characters'),
    document: yup
        .mixed()
        .optional()
        .test('file-type', 'Please upload a valid file (PDF, JPG, PNG)', function(value) {
            if (!value) return true;
            const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
            return value instanceof File ? allowedTypes.includes(value.type) : true;
        })
        .test('file-size', 'File size must not exceed 5MB', function(value) {
            if (!value) return true;
            const maxSize = 5 * 1024 * 1024;
            return value instanceof File ? value.size <= maxSize : true;
        })
});

const getTrimmedDate = (value) => {
    if (!value) return null;

    if (typeof value === 'string') {
        return value.split('T')[0];
    }

    if (value instanceof Date) {
        return value.toISOString().split('T')[0];
    }

    return null;
};

const onSubmit = async (values) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';
        successMessage.value = '';

        const trimmedDate = getTrimmedDate(values.date);

        const result = await timeoffService.requestTimeOff(dashboard.value.organization.id, {
            type: 'paid_leave',
            range_dates: trimmedDate,
            note: values.note,
            document: values.document,
        });

        if (result.success) {
            console.log(result.data);
            successMessage.value = result.message || 'Request time off success!';
        } else {
            errorMessage.value = result.message || 'Failed to request time off. Please try again.';
        }
    } catch (error) {
        console.error('Request time off error:', error);
        errorMessage.value = 'An unexpected error occurred. Please try again.';
    } finally {
        isSubmitting.value = false;
    }
};

const fetchMemberDashboard = async () => {
    try {
        const response = await dashboardService.getMemberDashboard();
        if (response.success) {
            dashboard.value = response.data.data;
            status.value = 'success';
        } else {
            status.value = 'error';
            errorMessage.value = response.message || 'Failed to load dashboard';
        }
    } catch (error) {
        console.error('Error fetching dashboard:', error);
        status.value = 'error';
        errorMessage.value = error.message || 'An error occurred while loading the dashboard';
    }
};

onMounted(() => {
    fetchMemberDashboard();
});

definePageMeta({
    layout: 'member',
});
</script>