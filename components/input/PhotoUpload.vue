<template>
    <div class="w-full">
        <!-- Hidden file input -->
        <input ref="fileInput" type="file" accept="image/*" @change="handleFileChange" class="hidden" />

        <!-- Display input yang keliatan kayak text input biasa -->
        <div @click="triggerFileInput" class="w-full px-3 py-[0.7rem] font-normal  border rounded-md cursor-pointer"
            :class="{
                'text-gray-400': !selectedFile,
                'text-main': selectedFile,
                'border-red-500': errorMessage,
                'border-gray-200': !errorMessage,
            }">
            {{ displayText }}
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="text-red mt-1 text-12">
            {{ errorMessage }}
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useField } from "vee-validate";

const props = defineProps({
    name: {
        type: String,
        required: true,
    },
    placeholder: {
        type: String,
        default: "Choose photo...",
    },
});

const { value, errorMessage } = useField(() => props.name);

const fileInput = ref(null);

// Shown file name
const displayText = computed(() => {
    if (value.value) {
        return value.value.name;
    }
    return props.placeholder;
});

const triggerFileInput = () => {
    fileInput.value?.click();
};

const handleFileChange = (event) => {
    const file = event.target.files[0];
    value.value = file || null;

    // Clear input so it can pick the same pict
    event.target.value = "";
};
</script>
