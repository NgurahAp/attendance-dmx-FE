<template>
    <div class="flex flex-col items-center justify-center py-16 px-4">

      <div class="w-20 h-20 mb-6 bg-gray-50 rounded-full flex items-center justify-center">
            <img :src="iconSrc" :class="iconClass" />
        </div>
        
        <h3 class="text-16 font-semibold text-gray-800 mb-2 text-center">
            {{ title }}
        </h3>
        
        <p class="text-14 text-gray-400 text-center mb-8 max-w-[280px]">
            {{ description }}
        </p>
    </div>
</template>

<script setup>
const props = defineProps({

    iconSrc: {
        type: String,
        required: true
    },
    iconClass: {
        type: String,
        default: 'w-8 h-8 '
    }, 
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    
})
</script>