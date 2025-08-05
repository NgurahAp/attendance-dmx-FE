<template>
    <div>
        <input type="time" v-model="value" class="outline-none focus:border-2 focus:border-black mx-auto text-center" :class="classes" :id="id">
        <div class="text-red mt-1 text-12" v-if="errorMessage">
            {{ errorMessage }}
        </div>
    </div>
</template>

<script setup>
import { useField } from 'vee-validate'

const props = defineProps({
    name: String,
    value: String,
    classes: String,
})

const { value, errorMessage } = useField(() => {
    return props.name
})
const id = 'input-text-' + Math.random().toString(36).substring(2) + Date.now().toString(36)
</script>