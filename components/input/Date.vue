<template>
    <div class="relative">
        <img src="/public/icons/calendar.svg" class="absolute inset-y-[19px] left-4" />
        <input type="date" :class="classes + ' custom-date-input'" />
    </div>
</template>

<script setup>
const props = defineProps({
    classes: String
})
</script>

<style scoped>
/* Chrome, Safari, Edge, Opera */
.custom-date-input::-webkit-calendar-picker-indicator {
    opacity: 0;
    display: none;
}

/* Firefox */
.custom-date-input[type="date"]::-moz-calendar-picker-indicator {
    opacity: 0;
    display: none;
}

/* Remove background in Firefox */
.custom-date-input[type="date"] {
    background: none;
}
</style>
