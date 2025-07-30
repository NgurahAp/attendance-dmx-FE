<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal"
            class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop
                class="m-auto rounded-3xl bg-white transition-all duration-200 ease-[ease] p-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-24 font-semibold mb-12">
                    Add Invitation
                </div>
                <form>
                    <div class="w-full border-2 border-gray-75 rounded-lg mb-12">
                        <div class="bg-gray-75">
                            <div class="text-12 font-semibold text-gray-300 px-[22px] py-4">
                                Send Invites
                            </div>
                        </div>
                        <div class="grid grid-cols-3 gap-5 text-12 font-medium text-gray-300 px-5 py-4 rounded-lg">
                            <div>
                                Email
                            </div>
                            <div>
                                Fullname
                            </div>
                            <div>
                                Position
                            </div>
                        </div>
                        <div class="grid grid-cols-3 gap-5 px-5 py-3 border-t border-t-gray-75">
                            <input type="text" class="input !h-[42px] px-4">
                            <input type="text" class="input !h-[42px] px-4">
                            <input type="text" class="input !h-[42px] px-4">
                        </div>
                        <div class="grid grid-cols-3 gap-5 px-5 py-3 border-t border-t-gray-75">
                            <input type="text" class="input !h-[42px] px-4">
                            <input type="text" class="input !h-[42px] px-4">
                            <input type="text" class="input !h-[42px] px-4">
                        </div>
                        <div class="px-5 py-6 flex gap-[10px] cursor-pointer w-fit">
                            <img src="/public/icons/plus.svg">
                            <div class="text-14 text-gray-300">
                                Add Email Address
                            </div>
                        </div>
                    </div>
                    <div class="text-14 font-medium flex items-center justify-between">
                        <button class="text-14 font-medium text-blue" @click="closeModal">
                            Cancel Invitation
                        </button>
                        <button class="desktop-btn-main px-6">
                            Invite 2 People
                        </button>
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