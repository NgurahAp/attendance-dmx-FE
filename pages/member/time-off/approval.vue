<template>
    <div class="center min-h-screen flex-col gap-4">
        <div class="text-24 font-bold">
            Time Off Approval
        </div>
        <div class="text-center">
            <span class="font-bold">Adil Maulana</span> is requesting<br>
            time off for <span class="font-bold">2 days</span>
        </div>
        <div class="w-full border border-gray-100 rounded-2xl">
            <div class="py-4 text-14 text-center font-semibold">
                Wed, 25 July 2025
            </div>
            <div class="py-4 text-14 text-center border-t border-gray-100 font-semibold">
                Wed, 25 July 2025
            </div>
        </div>
        <div class="text-14 text-gray-300">
            for Passport extension
        </div>
    </div>
    <div class="fixed bottom-[130px] w-[342px] mx-auto">
        <div class="mobile-btn-main mb-3">
            Accept Time Off
        </div>
        <div class="mobile-btn-second" @click="handleShowModal">
            Reject
        </div>
    </div>
    <teleport to="body">
        <ModalReject :show="showModal" @close="handleShowModal" />
    </teleport>
</template>

<script setup>
const showModal = ref(false)

const handleShowModal = () => {
    showModal.value = !showModal.value
}

definePageMeta({
    layout: 'member'
})
</script>