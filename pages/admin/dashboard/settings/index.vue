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

    <div class="px-12 pb-12" v-if="status === 'success'">
        <div v-if="errorMessage" class="text-red text-14 mb-4 p-3">
            {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="text-green text-14 mb-4 p-3">
            {{ successMessage }}
        </div>

        <div class="mb-12 grid grid-cols-2 gap-6">
            <form @submit.prevent="onSubmitOrganization"
                class="flex flex-col gap-6 px-6 py-8 border border-gray-100 rounded-2xl">
                <div class="flex items-center gap-3 mb-2">
                    <div class="text-10 font-medium text-gray-300 text-nowrap">
                        Organization Detail
                    </div>
                    <div class="h-[2px] bg-gray-50 w-full"></div>
                </div>
                <div>
                    <label class="form-label">
                        Organization Name
                    </label>
                    <InputText name="name" type="text" classes="input h-[50px] px-5" />
                </div>
                <div>
                    <label class="form-label">
                        Longitude
                    </label>
                    <InputText name="longitude" type="text" classes="input h-[50px] px-5" />
                </div>
                <div>
                    <label class="form-label">
                        Latitude
                    </label>
                    <InputText name="latitude" type="text" classes="input h-[50px] px-5" />
                </div>
                <div>
                    <label class="form-label">
                        Working Hours
                    </label>
                    <div class="flex items-center gap-5">
                        <InputTime name="start_hours" classes="h-[50px] input px-5 flex-1" />
                        <div>:</div>
                        <InputTime name="end_hours" classes="h-[50px] input px-5 flex-1" />
                    </div>
                </div>
                <div>
                    <label class="form-label">
                        Cut Off Date
                    </label>
                    <InputText name="cut_off_date" type="number" classes="input h-[50px] px-5" />
                </div>
                <div>
                    <label class="form-label">
                        Logo
                    </label>
                    <InputPhotoUpload name="logo" classes="input h-[50px] px-5" />
                </div>
                <button type="submit" :disabled="isSubmittingOrg"
                    :class="{ 'opacity-50 cursor-not-allowed': isSubmittingOrg }" class="desktop-btn-main w-fit px-6 mt-4 mx-auto">
                    {{ isSubmittingOrg ? 'Updating...' : 'Update Organization' }}
                </button>
            </form>

            <form @submit.prevent="onSubmitTimeOff"
                class="flex flex-col gap-6 px-6 py-8 border border-gray-100 rounded-2xl">
                <div class="flex items-center gap-3 mb-2">
                    <div class="text-10 font-medium text-gray-300 text-nowrap">
                        Time Off Policies
                    </div>
                    <div class="h-[2px] bg-gray-50 w-full"></div>
                </div>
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
    </div>
    <div v-else-if="status === 'loading'" class="p-12 text-center">
        Loading organization...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red">
        {{ message }}
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate'
import * as yup from 'yup'
import { useOrganizationService } from '~/service/organizationService'
import { useTimeOffService } from '~/service/timeoffService'

const organizationService = useOrganizationService()
const timeoffService = useTimeOffService()

const tab = ref('Organization Detail')
const status = ref('loading')
const successMessage = ref('')
const errorMessage = ref('')
const message = ref('')
const orgData = ref(null)
const isSubmittingOrg = ref(false)
const isSubmittingTimeOff = ref(false)

const organizationId = computed(() => orgData.value?.id)

const { handleSubmit, setValues } = useForm({
    validationSchema: yup.object({
        name: yup.string().nullable(),
        longitude: yup.string().nullable(),
        latitude: yup.string().nullable(),
        start_hours: yup.string().nullable(),
        end_hours: yup.string().nullable(),
        cut_off_date: yup.number().nullable(),
        logo: yup.mixed().nullable(),
        type: yup.string().nullable(),
        annual_quota: yup.number().nullable(),
        carry_over_days: yup.number().nullable(),
    }),
    initialValues: {
        name: '',
        longitude: '',
        latitude: '',
        start_hours: '',
        end_hours: '',
        cut_off_date: 0,
        logo: null,
        type: 'sick_leave',
        annual_quota: 0,
        carry_over_days: 0,
    },
})

const fetchOrganizationData = async () => {
    try {
        const response = await organizationService.getOrganization(1, 1)
        if (response.success) {
            const orgs = response.data.data.data.organizations
            if (!orgs || orgs.length === 0) {
                status.value = 'error'
                message.value = 'No organizations found'
                return
            }
            const org = orgs[0]
            orgData.value = org
            setValues({
                name: org.name || '',
                longitude: org.long || '',
                latitude: org.lat || '',
                start_hours: org.start_hours || '',
                end_hours: org.end_hours || '',
                cut_off_date: org.cut_off_date || 0,
                type: 'sick_leave',
                annual_quota: 0,
                carry_over_days: 0,
            })
            status.value = 'success'
        } else {
            status.value = 'error'
            message.value = response.message || 'Failed to load organization'
        }
    } catch (error) {
        status.value = 'error'
        message.value = error.message || 'Error loading organization'
        orgData.value = null
    }
}

const onSubmitOrganization = handleSubmit(async (formValues) => {
    try {
        isSubmittingOrg.value = true
        errorMessage.value = ''
        successMessage.value = ''

        if (!organizationId.value) {
            errorMessage.value = 'Organization ID not found. Please login again.'
            return
        }

        const formData = new FormData()
        formData.append('name', formValues.name)
        formData.append('long', formValues.longitude)
        formData.append('lat', formValues.latitude)
        formData.append('start_hours', formValues.start_hours)
        formData.append('end_hours', formValues.end_hours)
        formData.append('cut_off_date', formValues.cut_off_date)
        if (formValues.logo) {
            formData.append('logo', formValues.logo)
        }

        const result = await organizationService.updateOrganization(
            organizationId.value,
            formData
        )

        if (result.success) {
            successMessage.value = 'Organization updated successfully!'
            await fetchOrganizationData()
        } else {
            errorMessage.value = result.message || 'Failed to update organization.'
        }
    } catch (error) {
        errorMessage.value = error.message || 'Unexpected error occurred.'
    } finally {
        isSubmittingOrg.value = false
    }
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
            await fetchOrganizationData()
        } else {
            errorMessage.value = result.message || 'Failed to create time off policies.'
        }
    } catch (error) {
        errorMessage.value = error.message || 'Unexpected error occurred.'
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
    } catch (error) {
        console.error('Failed to parse organization data:', error)
    }
    fetchOrganizationData()
})

definePageMeta({
    layout: 'admin',
})
</script>