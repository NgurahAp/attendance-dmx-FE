<template>
    <div>
        <div class="w-full h-[72px] py-[16px] pl-[16px] pr-5 mt-[72px] mb-[33px] rounded-2xl border flex items-center gap-4">
            <div class="bg-black rounded-full size-10 center">
                <div class="text-12 text-white font-bold">
                    AM
                </div>
            </div>
            <div>
                <div class="text-14 font-medium">
                    Adil Maulana
                </div>
                <div class="text-12 text-gray-300">
                    Frontend Developer
                </div>
            </div>
            <div class="ml-auto flex flex-col items-center">
                <div class="text-10 font-medium text-gray-300">
                    Off Balance
                </div>
                <div class="flex items-center gap-2">
                    <img src="/public/icons/umbrella.svg" class="w-3 h-[11px]" />
                    <div class="text-14 font-medium">
                        8
                    </div>
                </div>
            </div>
        </div>
        <div class="text-14 font-semibold mb-[21px]">
            Time Off History
        </div>
        <div v-for="(item, index) in timeOffHistory" :key="index" @click="handleCardClick(item)"
            class="w-full border-b border-b-gray-100 pt-4 pb-6"
            :class="{ 'cursor-pointer': item.status === 'rejected' }">
            <div class="flex justify-between mb-[10px]">
                <div class="text-14 font-semibold">
                    {{ item.date }}
                </div>
                <div class="text-14 font-semibold" :class="getStatusClass(item.status)">
                    {{ item.status.charAt(0).toUpperCase() + item.status.slice(1) }}
                </div>
            </div>
            <div class="text-12 text-gray-300 mb-6">
                {{ item.description }}
            </div>
            <div class="flex items-center gap-8">
                <div>
                    <div class="text-10 font-medium text-gray-300">
                        Requested
                    </div>
                    <div class="text-12">
                        {{ item.requestedDate }}
                    </div>
                </div>
                <div v-if="item.status !== 'pending'">
                    <div class="text-10 font-medium text-gray-300">
                        {{ item.status.charAt(0).toUpperCase() + item.status.slice(1) }}
                    </div>
                    <div class="text-12">
                        {{ item.processedDate }}
                    </div>
                </div>
                <div class="flex gap-2 ml-auto self-end">
                    <div class="bg-black rounded-full size-4 center">
                        <div class="text-4 text-white font-bold">
                            {{ item.processorInitials }}
                        </div>
                    </div>
                    <div class="text-12">
                        {{ item.processorName }}
                    </div>
                </div>
            </div>
        </div>
        <div class="fixed bottom-[130px] w-[342px] mx-auto">
            <NuxtLink to="/member/time-off/request" class="btn-second">
                Request Time Off
            </NuxtLink>
        </div>
    </div>
    <teleport to="body">
        <ModalRejectDetail :show="showModal" :selectedItem="selectedItem" @close="closeModal" />
    </teleport>
</template>

<script setup>
const showModal = ref(false)
const selectedItem = ref(null)

const timeOffHistory = ref([
    {
        date: 'Thu, 17 July 2025',
        status: 'rejected',
        description: 'Go Vacation with family',
        requestedDate: '18 June 2025',
        processedDate: '19 June 2025',
        processorInitials: 'AM',
        processorName: 'Victor Osman',
        rejectionReason: 'Another dev will be out for this date too, so I need so of you still in the office'
    },
    {
        date: 'Thu, 17 July 2025',
        status: 'accepted',
        description: 'Passport extension',
        requestedDate: '18 June 2025',
        processedDate: '19 June 2025',
        processorInitials: 'AM',
        processorName: 'Victor Osman'
    },
    {
        date: 'Thu, 17 July 2025',
        status: 'pending',
        description: 'Passport collect',
        requestedDate: '18 June 2025',
        processorInitials: 'AM',
        processorName: 'Victor Osman'
    }
])

const handleCardClick = (item) => {
    if (item.status === 'rejected') {
        selectedItem.value = item
        showModal.value = true
    }
}

const closeModal = () => {
    showModal.value = false
    selectedItem.value = null
}

const getStatusClass = (status) => {
    switch (status) {
        case 'rejected':
            return 'text-red'
        case 'accepted':
            return 'text-teal'
        case 'pending':
            return 'text-gray-200'
        default:
            return ''
    }
}

definePageMeta({
    layout: 'member'
})
</script>