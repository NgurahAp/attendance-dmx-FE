<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal"
            class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop
                class="w-[496px] m-auto rounded-3xl bg-white transition-all duration-200 ease-[ease] p-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="flex mb-8">
                    <div class="text-24 font-semibold">
                        Add Time Off
                    </div>
                </div>
        
                <div v-if="errorMessage" class="text-red text-14 mb-4">
                    {{ errorMessage }}
                </div>
                <div v-if="successMessage" class="text-teal text-14 mb-4">
                    {{ successMessage }}
                </div>

                <Form @submit="onSubmit" :validation-schema="validationSchema" class="flex flex-col gap-6 text-left w-full" v-slot="{ errors, values }">
                    <div>
                        <label for="date" class="form-label">
                            Select Dates
                        </label>
                        <Field name="date" v-slot="{ field, errorMessage }">
                            <VueDatePicker 
                                v-model="field.value" 
                                :name="field.name"
                                :enable-time-picker="false"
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
                        <Field name="note" v-slot="{ field, errorMessage }">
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
                        <label for="status" class="form-label">
                            Status
                        </label>
                        <Field name="status" as="select" class="input h-[50px] px-2 w-full" :class="{ 'border-red': errors.status }">
                            <option value="" disabled>Select Status</option>
                            <option value="approved">Approved</option>
                            <option value="pending">Pending</option>
                            <option value="rejected">Rejected</option>
                        </Field>
                        <div v-if="errors.status" class="text-red text-12 mt-1">
                            {{ errors.status }}
                        </div>
                    </div>

                    <button type="submit" :disabled="isSubmitting" class="desktop-btn-main w-full mb-4">
                        {{ isSubmitting ? 'Processing...' : 'Add Time Off' }}
                    </button>
                </Form>
                <div class="text-blue text-14 font-medium text-center cursor-pointer mt-6" @click="closeModal">
                    Cancel
                </div>
            </div>
        </div>
    </Transition>
</template>

<script setup>
import { useTimeOffService } from '~/service/timeoffService'
import { Form, Field } from 'vee-validate';
import * as yup from 'yup';

const toast = useToast()

const timeoffService = useTimeOffService()

const props = defineProps({
    show: {
        type: Boolean,
        default: false,
    },
    organizationId: {
        type: [String, Number],
        required: true,
    },
    user: {
        type: Object,
        default: null,
    }
})

const emit = defineEmits(['close', 'updated'])

const closeModal = () => {
    emit('close')
}

const isSubmitting = ref(false);
const errorMessage = ref('');
const successMessage = ref('');
const status = ref('loading');
const dashboard = ref(null);

const validationSchema = yup.object({
    date: yup
        .mixed()
        .required('Please select a date'),
    note: yup
        .string()
        .required('Please provide a reason for your time off')
        .min(10, 'Note must be at least 10 characters long')
        .max(500, 'Note must not exceed 500 characters'),
    status: yup
        .string()
        .oneOf(['approved', 'pending', 'rejected'])
        .required('Status is required'),
});

const formatDateLocal = (date) => {
    if (!date) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const onSubmit = async (values) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';
        successMessage.value = '';

        const trimmedDate = formatDateLocal(values.date);

        const result = await timeoffService.requestTimeOff(props.organizationId, {
            type: 'paid_leave',
            range_dates: trimmedDate,
            note: values.note,
            status: values.status,
            user_id: props.user.id
        },
        );

        if (result.success) {
            toast.success({ title: 'Time off added successfully!' });
            emit('updated');
            closeModal();
        } else {
            errorMessage.value = result.message || 'Failed to add time off. Please try again.';
            toast.error({ title: errorMessage.value });
        }
    } catch (error) {
        console.error('Request time off error:', error);
        errorMessage.value = 'An unexpected error occurred. Please try again.';
        toast.error({ title: errorMessage.value });
    } finally {
        isSubmitting.value = false;
    }
};

</script>
