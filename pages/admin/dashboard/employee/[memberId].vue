<template>
    <div v-if="status === 'loading'" class="p-12 text-center">
        Loading dashboard...
    </div>
    <div v-else-if="status === 'error'" class="p-12 text-center text-red-500">
        {{ message }}
    </div>
    <div v-if="dashboard" class="p-12">
        <div class="flex items-center gap-4 mb-10 text-12 font-medium">
            <NuxtLink to="/admin/dashboard">
                <img src="/public/icons/home-gray.svg">
            </NuxtLink>
            <img src="/public/icons/chevron-right.svg">
            <NuxtLink to="/admin/dashboard/employee">
                Employee
            </NuxtLink>
            <img src="/public/icons/chevron-right.svg">
            <div class="text-gray-300">
                {{ fullName }}
            </div>
        </div>
        <div class="mb-12 flex items-center justify-between">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Employee
                </div>
                <div class="text-12 text-gray-300">
                    Invite new employees and view a complete list of team members
                </div>
            </div>
            <div class="flex gap-4 border border-gray-100 rounded-lg px-6 py-3 cursor-pointer" @click="showModal">
                <img src="/public/icons/delete-user.svg">
                <div class="text-14 font-medium text-red">
                    Delete Employee
                </div>
            </div>
        </div>
        <div v-if="errorMessage" class="text-red text-14 mb-4 p-3">
            {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="text-teal text-14 mb-4 p-3">
            {{ successMessage }}
        </div>
        <form @submit.prevent="onSubmit">
            <div class="mb-12 grid grid-cols-2 gap-6">
                <div class="flex flex-col gap-6 px-6 py-8 border border-gray-100 rounded-2xl">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="text-10 font-medium text-gray-300 text-nowrap">
                            Organization Detail
                        </div>
                        <div class="h-[2px] bg-gray-50 w-full"></div>
                    </div>
                    <div>
                        <label for="id_number" class="form-label">
                            ID Number
                        </label>
                        <InputText :value="form.id_number" name="id_number" type="text" classes="input h-[50px] pl-2" />
                    </div>
                    <div>
                        <label for="position" class="form-label">
                            Position
                        </label>
                        <InputText :value="form.position" name="position" type="text" classes="input h-[50px] pl-2" />
                    </div>
                    <div>
                        <label for="supervisor_name" class="form-label">
                            Supervisor
                        </label>
                        <InputSupervisorSearch :value="form.supervisor_name" name="supervisor_name"
                            classes="input h-[50px] pl-2" :organization-id="organizationId"
                            :organization-member-id="organizationMemberId" :dashboard-service="dashboardService"
                            @supervisor-selected="onSupervisorSelected" @update:value="form.supervisor_id = $event" />
                    </div>
                </div>
                <div class="flex flex-col gap-6 px-6 py-8 border border-gray-100 rounded-2xl">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="text-10 font-medium text-gray-300 text-nowrap">
                            Employee Detail
                        </div>
                        <div class="h-[2px] bg-gray-50 w-full"></div>
                    </div>
                    <div>
                        <label for="name" class="form-label">
                            Name
                        </label>
                        <InputText :value="form.name" name="name" type="text" classes="input h-[50px] pl-2" />
                    </div>
                    <div>
                        <label for="email" class="form-label">
                            Email
                        </label>
                        <InputText :value="form.email" name="email" type="text" classes="input h-[50px] pl-2" />
                    </div>
                    <div>
                        <label for="phone_number" class="form-label">
                            Phone Number
                        </label>
                        <InputText :value="form.phone_number" name="phone_number" type="text"
                            classes="input h-[50px] pl-2" />
                    </div>
                </div>
            </div>
            <div class="flex items-center justify-between">
                <NuxtLink to="/admin/dashboard/employee" class="text-14 font-medium text-blue">
                    Back to Employee
                </NuxtLink>
                <button type="submit" :disabled="isSubmitting"
                    :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }" class="desktop-btn-main px-6">
                    {{ isSubmitting ? 'Updating...' : 'Update Employee Detail' }}
                </button>
            </div>
        </form>
    </div>
    <ModalDeleteEmployee :show="showDeleteModal" :loading="loading" @close="showDeleteModal = false" @confirm="handleDeleteEmployee" />
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useDashboardService } from '~/service/dashboardService';

const dashboardService = useDashboardService()
const route = useRoute()

const showDeleteModal = ref(false)
const loading = ref(false)
const isSubmitting = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const status = ref('loading')
const message = ref('')
const orgData = ref(null)
const dashboard = ref(null)
const selectedSupervisorData = ref(null)
const form = ref({
    id_number: '',
    position: '',
    supervisor_id: '',
    supervisor_name: '',
    name: '',          // masih dipakai untuk input gabungan first+last
    email: '',
    phone_number: ''
})

const organizationMemberId = computed(() => route.params.memberId)

const organizationId = computed(() => {
    return orgData.value?.id;
});

const fullName = computed(() => {
    const first_name = dashboard.value?.employee?.first_name
    const last_name = dashboard.value?.employee?.last_name
    return `${first_name ?? ''} ${last_name ?? ''}`.trim()
})

const { handleSubmit } = useForm({
    validationSchema: yup.object({
        id_number: yup.string().nullable().transform(value => value === '' ? null : value),
        position: yup.string().nullable().transform(value => value === '' ? null : value),
        supervisor_id: yup.string().nullable().transform(value => value === '' ? null : value),
        name: yup.string().nullable().transform(value => value === '' ? null : value),
        email: yup.string().nullable().transform(value => value === '' ? null : value),
        phone_number: yup.string().nullable().transform(value => value === '' ? null : value)
    })
})

const fetchEmployeeDetailDashboard = async () => {
    try {
        const response = await dashboardService.getEmployeesDetailDashboard(
            organizationId.value,
            organizationMemberId.value,
        )

        if (response.success) {
            dashboard.value = response.data.data
            form.value = {
                id_number: dashboard.value.employee.id_number || '',
                position: dashboard.value.employee.position || '',
                supervisor_id: dashboard.value.employee.supervisor?.supervisor_id || '',
                supervisor_name: dashboard.value.employee.supervisor?.supervisor_name || '',
                name: `${dashboard.value.employee.first_name || ''} ${dashboard.value.employee.last_name || ''}`.trim(),
                email: dashboard.value.employee.email || '',
                phone_number: dashboard.value.employee.phone_number || ''
            }
            status.value = 'success'
        } else {
            status.value = 'error'
            message.value = response.message || 'Failed to load dashboard'
        }
    } catch (error) {
        status.value = 'error'
        message.value = error.message || 'An error occurred while loading the dashboard'
        dashboard.value = null
    }
}

// Handle supervisor selection
const onSupervisorSelected = (supervisor) => {
    selectedSupervisorData.value = supervisor
    if (supervisor) {
        form.value.supervisor_id = supervisor.member_id
        form.value.supervisor_name = supervisor.display_text
    } else {
        form.value.supervisor_id = ''
        form.value.supervisor_name = ''
    }
}

const onSubmit = handleSubmit(async (formValues) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';
        successMessage.value = '';

        if (!organizationId.value) {
            errorMessage.value = 'Organization ID not found. Please login again.';
            return;
        }

        const [first_name, ...last_nameParts] = (formValues.name || '').trim().split(' ')
        const last_name = last_nameParts.join(' ')

        const payload = {
            id_number: formValues.id_number || null,
            first_name: first_name || null,
            last_name: last_name || null,
            position: formValues.position || null,
            email: formValues.email || null,
            phone_number: formValues.phone_number || null,
            supervisor_id: selectedSupervisorData.value?.member_id || formValues.supervisor_id || null,
        }

        // Remove null values from payload
        Object.keys(payload).forEach(key => {
            if (payload[key] === null || payload[key] === '') {
                delete payload[key];
            }
        });

        const result = await dashboardService.updateEmployeeDetail(
            organizationId.value,
            organizationMemberId.value,
            payload
        );

        if (result.success) {
            successMessage.value = result.message || 'Employee updated successfully!';
            await fetchEmployeeDetailDashboard();
        } else {
            errorMessage.value = result.message || 'Failed to update employee.';
        }
    } catch (error) {
        console.error('Update employee error:', error);
        errorMessage.value = error.message || 'Unexpected error occurred.';
    } finally {
        isSubmitting.value = false;
    }
});

const showModal = () => {
    showDeleteModal.value = true
}

const handleDeleteEmployee = async () => {
    try {
        loading.value = true
        errorMessage.value = ''
        successMessage.value = ''

        const result = await dashboardService.deleteEmployee(
            organizationId.value,
            organizationMemberId.value
        )

        if (result.success) {
            successMessage.value = result.message || 'Employee deleted successfully!'
            showDeleteModal.value = false
            await navigateTo('/admin/dashboard/employee')
        } else {
            errorMessage.value = result.message || 'Failed to delete employee.'
        }
    } catch (error) {
        console.error('Delete employee error:', error)
        errorMessage.value = error.message || 'Unexpected error occurred.'
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    const stored = localStorage.getItem('organization-data');

    if (!stored) {
        console.warn('No organization data found in localStorage');
        navigateTo('/admin');
        return;
    }

    try {
        orgData.value = JSON.parse(stored)
    } catch (error) {
        console.error('Failed to parse organization data:', error)
    }

    fetchEmployeeDetailDashboard();
});

definePageMeta({
    layout: 'admin'
})
</script>