<template>
    <div class="p-12">
        <div class="text-24 font-semibold mb-2">
            Setting
        </div>
        <div class="text-12 text-gray-300">
            Invite new employees and view a complete list of team members
        </div>
    </div>
    <div class="border-b-2 border-gray-50 px-12 mb-8">
        <div class="flex gap-2">
            <NuxtLink to="/admin/dashboard/settings" class="p-4" :class="tab === 'Organization Detail'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Organization Detail'">
                Organization Detail
            </NuxtLink>
            <NuxtLink to="/admin/dashboard/settings/time-off" class="p-4" :class="tab === 'Time Off Policies'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Time Off Policies'">
                Time Off Policies
            </NuxtLink>
            <NuxtLink to="/admin/dashboard/settings/admin" class="p-4" :class="tab === 'Admin'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Admin'">
                Admin
            </NuxtLink>
            <NuxtLink to="/admin/dashboard/settings/account" class="p-4" :class="tab === 'Account'
                ? '-mb-[2px] border-b-2 border-b-blue text-blue font-semibold'
                : 'border-transparent text-gray-400'" @click="tab = 'Account'">
                Account
            </NuxtLink>
        </div>
    </div>
    <div class="px-6 md:px-12 pb-12 max-w-3xl w-full mx-auto" v-if="status === 'success'">
        <div v-if="errorMessage" class="text-red text-14 mb-4 p-3">
            {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="text-green text-14 mb-4 p-3">
            {{ successMessage }}
        </div>
        <form @submit.prevent="onSubmitTimeOff" class="flex flex-col gap-6">
            <div>
                <label class="form-label">
                    Type
                </label>
                <DropdownTimeOff name="type" classes="input h-[50px] px-5" />
            </div>
            <div>
                <label class="form-label">
                    Annual Quota
                </label>
                <InputText name="annual_quota" type="number" classes="input h-[50px] px-5" />
            </div>
            <div>
                <label class="form-label">
                    Carry Over Days
                </label>
                <InputText name="carry_over_days" type="number" classes="input h-[50px] px-5" />
            </div>
            <button type="submit" :disabled="isSubmittingTimeOff"
                :class="{ 'opacity-50 cursor-not-allowed': isSubmittingTimeOff }"
                class="desktop-btn-main w-fit px-6 mt-4 mx-auto">
                {{ isSubmittingTimeOff ? 'Processing...' : 'Create Time Off Policies' }}
            </button>
        </form>
    </div>
    <div v-else-if="status === 'loading'" class="p-12 text-center">
        Loading organization...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red">
        {{ message }}
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate';
import { useTimeOffService } from '~/service/timeoffService';
import * as yup from 'yup'

const timeoffService = useTimeOffService()

const toast = useToast()

const tab = ref('Time Off Policies')
const status = ref('loading')
const successMessage = ref('')
const errorMessage = ref('')
const message = ref('')
const orgData = ref(null)
const isSubmittingTimeOff = ref(false)

const organizationId = computed(() => orgData.value?.id)

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        type: yup.string().nullable(),
        annual_quota: yup.number().nullable(),
        carry_over_days: yup.number().nullable(),
    }),
    initialValues: {
        type: 'sick_leave',
        annual_quota: 0,
        carry_over_days: 0,
    },
})

const onSubmitTimeOff = handleSubmit(async (formValues) => {
    try {
        isSubmittingTimeOff.value = true
        errorMessage.value = ''
        successMessage.value = ''

        if (!organizationId.value) {
            errorMessage.value = 'Organization ID not found. Please login again.'
            return
        }

        const payload = {
            type: formValues.type,
            annual_quota: Number(formValues.annual_quota),
            carry_over_days: Number(formValues.carry_over_days),
        }

        const result = await timeoffService.createTimeOffPolicies(
            organizationId.value,
            payload
        )

        if (result.success) {
            successMessage.value = 'Time Off Policies created successfully!'
            toast.success({ title: 'Time Off Policies created successfully!' })
        } else {
            errorMessage.value = result.message || 'Failed to create time off policies.'
            toast.error({ title: errorMessage.value })
        }
    } catch (error) {
        errorMessage.value = error.message || 'Unexpected error occurred.'
        toast.error({ title: 'An unexpected error occurred. Please try again.' })
    } finally {
        isSubmittingTimeOff.value = false
    }
})

onMounted(() => {
    const stored = localStorage.getItem('organization-data')
    if (!stored) {
        console.warn('No organization data found in localStorage')
        navigateTo('/admin')
        return
    }
    try {
        orgData.value = JSON.parse(stored)
        status.value = 'success'
    } catch (error) {
        console.error('Failed to parse organization data:', error)
        status.value = 'error'
    }
})

definePageMeta({
    layout: 'admin'
})
</script>