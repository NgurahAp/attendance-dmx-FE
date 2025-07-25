<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal" class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop class="w-[496px] m-auto rounded-3xl bg-white transition-all duration-200 ease-[ease] p-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-24 font-semibold mb-8">
                    Edit Attendance
                </div>
                <div class="w-full flex items-center p-6 mb-8 border border-gray-100 rounded-2xl text-14">
                    <div class="size-8 bg-black rounded-full mr-4"></div>
                    <div class="font-medium">
                        <div class="text-16">
                            Ilham Setiady
                        </div>
                        <div class="text-gray-400">
                            1440003233
                        </div>
                    </div>
                    <div class="ml-auto font-medium">
                        Digital Marketing
                    </div>
                </div>
                <form>
                    <div class="flex justify-between items-center mb-6">
                        <div>
                            <label for="clock_in" class="form-label">
                                Clock In
                            </label>
                            <input type="text" class="input w-[178px]">
                        </div>
                        <div class="mt-7">
                            :
                        </div>
                        <div>
                            <label for="clock_out" class="form-label">
                                Clock Out
                            </label>
                            <input type="text" class="input w-[178px]">
                        </div>
                    </div>
                    <div class="mb-12">
                        <label for="status" class="form-label">
                            Status
                        </label>
                        <DropdownSelectStatus></DropdownSelectStatus>
                    </div>
                    <button class="desktop-btn-main w-full mb-10">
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
    show: Boolean,
})

const emit = defineEmits(['close'])

const closeModal = () => {
    emit('close')
}
</script>