<template>
    <div class="relative text-14">
        <div class="flex items-center w-[244px] h-[50px] p-4 rounded-lg border border-gray-200 cursor-pointer"
            :class="showList ? '!rounded-b-none' : ''" @click="toggleDropdown">
            <div class="size-[10px] rounded-full mr-3" :class="activeList.color"></div>
            <div>
                {{ activeList.text }}
            </div>
            <div class="ml-auto">
                <img src="/public/icons/caret.svg" class="transition-all" :class="showList ? 'rotate-180' : ''">
            </div>
        </div>
        <div class="w-[244px] bg-white absolute top-15 left-0 flex flex-col z-10 py-2 rounded-b-xl border border-gray-200 -mt-[1px]"
            v-if="showList">
            <div v-for="item in list" :key="item.value" @click="handleList(item)"
                class="flex items-center py-2 px-3 hover:bg-gray-50 transition-all cursor-pointer">
                <div class="size-[10px] rounded-full mr-3" :class="item.color"></div>
                <div>
                    {{ item.text }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    modelValue: {
        type: String,
        default: 'wfo'
    },
    initialValue: {
        type: String,
        default: 'wfo'
    }
})

const emit = defineEmits(['update:modelValue'])

const list = computed(() => {
    return [
        {
            color: 'bg-teal text-white',
            value: 'wfo',
            text: 'On Site',
        },
        {
            color: 'bg-purple text-white',
            value: 'wfh',
            text: 'Remote',
        }
    ]
})

const showList = ref(false)

const activeList = ref(
    list.value.find(item => item.value === (props.modelValue || props.initialValue)) || list.value[0]
)

watch(() => props.modelValue, (newValue) => {
    if (newValue) {
        const foundItem = list.value.find(item => item.value === newValue)
        if (foundItem) {
            activeList.value = foundItem
        }
    }
})

watch(() => props.initialValue, (newValue) => {
    if (newValue && !props.modelValue) {
        const foundItem = list.value.find(item => item.value === newValue)
        if (foundItem) {
            activeList.value = foundItem
            emit('update:modelValue', newValue)
        }
    }
}, { immediate: true })

const handleList = (selectedItem) => {
    activeList.value = selectedItem
    showList.value = false
    emit('update:modelValue', selectedItem.value)
}

const toggleDropdown = () => {
    showList.value = !showList.value
}
</script>