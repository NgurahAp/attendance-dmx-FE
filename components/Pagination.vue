<template>
    <div class="flex gap-2">
        <!-- Prev -->
        <button class="size-8 rounded-lg hover:bg-gray-50 text-gray-400 flex items-center justify-center font-medium"
            :disabled="currentPage === 1" @click="$emit('change-page', currentPage - 1)">
            <img src="/public/icons/angle-left-gray.svg" alt="angle left">
        </button>

        <!-- Numbered Pages -->
        <button v-for="page in totalPages" :key="page"
            class="size-8 rounded-lg flex items-center justify-center font-medium"
            :class="page === currentPage ? 'bg-blue text-white' : 'hover:bg-gray-50 text-gray-400'"
            @click="$emit('change-page', page)">
            {{ page }}
        </button>

        <!-- Next -->
        <button class="size-8 rounded-lg hover:bg-gray-50 text-gray-400 flex items-center justify-center font-medium"
            :disabled="currentPage === totalPages" @click="$emit('change-page', currentPage + 1)">
            <img src="/public/icons/angle-right-gray.svg" alt="angle right">
        </button>
    </div>
</template>

<script setup>
defineProps({
    currentPage: { type: Number, required: true },
    totalPages: { type: Number, required: true }
})
</script>
