<template>
    <label class="block cursor-pointer">
        <input type="file" :accept="accept" @change="onFileChange" class="hidden" />
        <div class="w-full border border-gray-200 hover:border-gray-300 rounded-md p-5 text-center cursor-pointer">
            <div class="flex flex-col items-center text-gray-400">
                <img class="w-5 h-6 mb-4" src="/public/icons/file-upload.svg" />
                <p class="mb-1 text-xs font-medium" :class="localValue ? 'text-black' : 'text-gray-400'">
                    {{ localValue ? localValue.name : "Drag & drop or click to choose file" }}
                </p>
                <p class="text-xs">Max file size: 1 MB</p>
            </div>
        </div>
    </label>

    <!-- Error Message -->
    <div v-if="errorMessage" class="text-red mt-1 text-12">
        {{ errorMessage }}
    </div>
</template>

<script setup>
import { useField } from "vee-validate";

const props = defineProps({
    name: String,
    accept: {
        type: String,
        default: "*/*",
    },
    value: {
        type: File,
        default: null,
    },
    showLabel: {
        type: Boolean,
        default: false,
    },
});

const emit = defineEmits(["update:value"]);

// Local value for v-model (similar to InputText)
const localValue = ref(props.value || null);

// VeeValidate integration (if name is provided)
const { value: fieldValue, errorMessage } = props.name
    ? useField(() => props.name, undefined, {
        initialValue: props.value,
    })
    : { value: ref(null), errorMessage: ref(null) };

// Handle file changes
const onFileChange = (event) => {
    const file = event.target.files[0];
    localValue.value = file || null;

    // Emit to parent (similar to InputText)
    emit("update:value", localValue.value);

    // Update VeeValidate field if name is provided
    if (props.name && fieldValue) {
        fieldValue.value = localValue.value;
    }

    // Clear input so it can pick the same file again
    event.target.value = "";
};

// Watch for prop changes (similar to InputText)
watch(
    () => props.value,
    (newValue) => {
        if (newValue !== localValue.value) {
            localValue.value = newValue || null;
        }
    }
);

// Initialize value
if (props.value) {
    localValue.value = props.value;
    if (props.name && fieldValue) {
        fieldValue.value = props.value;
    }
}
</script>
