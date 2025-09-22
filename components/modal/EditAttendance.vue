<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal"
            class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop
                class="w-[496px] m-auto rounded-3xl bg-white transition-all duration-200 ease-[ease] p-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-24 font-semibold mb-8">
                    Edit Attendance
                </div>
                <div class="w-full flex items-center p-6 mb-8 border border-gray-100 rounded-2xl text-14">
                    <UserAvatar 
                        :first-name="employee.first_name" 
                        :last-name="employee.last_name"
                        :size="`text-14 size-10 mr-4`" 
                    />                    
                    <div class="font-medium">
                        <div class="text-16">
                            {{ employee?.first_name }} {{ employee?.last_name }}
                        </div>
                        <div class="text-gray-400">
                            {{ employee?.id_number || 'N/A' }}
                        </div>
                    </div>
                    <div class="ml-auto font-medium">
                        {{ employee?.position || 'N/A' }}
                    </div>
                </div>
                <form @submit.prevent="handleSubmit">
                    <div class="flex justify-between items-center mb-6">
                        <div>
                            <label for="clock_in_time" class="form-label">
                                Clock In
                            </label>
                            <input type="time" id="clock_in_time" v-model="formData.clock_in"
                                class="input !w-[178px] h-[50px] mx-auto text-center">
                        </div>
                        <div class="mt-7">
                            :
                        </div>
                        <div>
                            <label for="clock_out_time" class="form-label">
                                Clock Out
                            </label>
                            <input type="time" id="clock_out_time" v-model="formData.clock_out"
                                class="input !w-[178px] h-[50px] mx-auto text-center">
                        </div>
                    </div>
                    <div class="mb-12">
                        <label for="status" class="form-label">
                            Status
                        </label>
                        <DropdownSelectStatus v-model="formData.status" :initial-value="formData.status">
                        </DropdownSelectStatus>
                    </div>
                    <button type="submit" :disabled="isSubmitting" class="desktop-btn-main w-full mb-10">
                        Edit Attendance
                    </button>
                    <div class="text-blue text-14 font-medium text-center cursor-pointer" @click="closeModal">
                        Cancel Edit
                    </div>
                </form>
            </div>
        </div>
    </Transition>
</template>


<script setup>
const props = defineProps({
    show: {
        type: Boolean,
        default: false
    },
    employee: {
        type: Object,
        default: null
    }
})

const emit = defineEmits(['close', 'save'])

const formData = ref({
    clock_in: '',
    clock_out: '',
    status: 'wfo'
})

const isSubmitting = ref(false)

watch(() => props.employee, (newEmployee) => {
    if (newEmployee) {
        populateForm(newEmployee)
    }
}, { immediate: true, deep: true })

const populateForm = (employee) => {
    if (!employee) return

    const formatTimeForInput = (time) => {
        if (!time) return ''
        if (time.includes(':') && time.split(':').length === 3) {
            return time.substring(0, 5)
        }
        return time
    }

    formData.value = {
        clock_in: formatTimeForInput(employee.attendance?.clock_in?.time) || '',
        clock_out: formatTimeForInput(employee.attendance?.clock_out?.time) || '',
        status: employee.attendance?.clock_in?.type || 'wfo'
    }
}

const closeModal = () => {
    emit('close')
}

const handleSubmit = async () => {
    if (isSubmitting.value) return

    isSubmitting.value = true

    try {
        if (!formData.value.clock_in) {
            alert('Please enter clock in time')
            return
        }

        const formatTimeForAPI = (time) => {
            if (!time) return ''
            if (time.includes(':') && time.split(':').length === 3) {
                return time
            }
            if (time.includes(':') && time.split(':').length === 2) {
                return time + ':00'
            }
            return time
        }

        const submitData = {}

        const clockInTime = formatTimeForAPI(formData.value.clock_in || '')
        if (clockInTime) {
            submitData.clock_in_time = clockInTime
        }

        const clockOutTime = formatTimeForAPI(formData.value.clock_out || '')
        if (clockOutTime) {
            submitData.clock_out_time = clockOutTime
        }

        if (formData.value.status) {
            submitData.type = formData.value.status
        }

        emit('save', submitData)
    } catch (error) {
        console.error('Error submitting form:', error)
        alert('An error occurred while saving attendance')
    } finally {
        isSubmitting.value = false
    }
}

watch(() => props.show, (show) => {
    if (!show) {
        formData.value = {
            clock_in: '',
            clock_out: '',
            status: 'wfo'
        }
        isSubmitting.value = false
    }
})
</script>