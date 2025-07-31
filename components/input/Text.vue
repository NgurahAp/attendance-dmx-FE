<template>
    <div class="relative">
        <img src="/public/icons/mail.svg" class="absolute inset-y-[19px] left-4" v-if="props.type === 'email'" />
        <img src="/public/icons/key.svg" class="absolute inset-y-[19px] left-4" v-if="props.type === 'password'" />
        <input v-model="value" :type="inputType" class="outline-none focus:border-2 focus:border-black" :class="[classes, { 'cursor-not-allowed': disabled }]" :id="id"
            :disabled="disabled" />
        <div v-if="props.type === 'password'" @click="togglePassword" class="absolute inset-y-[19px] right-4 text-gray-400 cursor-pointer">
            <img src="/public/icons/eye.svg">
        </div>
    </div>
    <div class="text-red mt-1 text-12" v-if="errorMessage">
        {{ errorMessage }}
    </div>
</template>

<script setup>
import { useField } from 'vee-validate'
import { ref, computed } from 'vue'

const props = defineProps({
    name: String,
    type: String,
    value: String,
    classes: String,
    disabled: {
        type: Boolean,
        default: false
    }
})

const { value, errorMessage } = useField(() => props.name)

const id = 'input-text-' + Math.random().toString(36).substring(2) + Date.now().toString(36)

const showPassword = ref(false)

const inputType = computed(() => {
    if (props.type === 'password') {
        return showPassword.value ? 'text' : 'password'
    }
    return props.type
})

function togglePassword() {
    showPassword.value = !showPassword.value
}
</script>