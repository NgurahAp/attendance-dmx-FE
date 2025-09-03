<template>
    <div class="relative text-14 w-full">
        <div class="flex items-center w-full h-[50px] p-4 rounded-lg border border-gray-200 cursor-pointer"
            :class="showList ? '!rounded-b-none' : ''" @click="toggleDropdown">
            <div class="size-[10px] rounded-full mr-3" :class="activeList.color"></div>
            <div>
                {{ activeList.text }}
            </div>
            <div class="ml-auto">
                <img src="/public/icons/caret.svg" class="transition-all" :class="showList ? 'rotate-180' : ''">
            </div>
        </div>
        <div class="w-full bg-white absolute top-15 left-0 flex flex-col z-10 py-2 rounded-b-xl border border-gray-200 -mt-[1px]"
            v-if="showList">
            <div v-for="item in list" :key="item.value" @click="handleList(item)"
                class="flex items-center py-2 px-3 hover:bg-gray-50 transition-all cursor-pointer">
                <div class="size-[10px] rounded-full mr-3" :class="item.color"></div>
                <div>{{ item.text }}</div>
            </div>
        </div>
        <div v-if="errorMessage" class="text-red text-12 mt-1">
            {{ errorMessage }}
        </div>
    </div>
</template>

<script setup>
import { useField } from "vee-validate"

const props = defineProps({
    name: { type: String, required: true },
    initialValue: { type: String, default: "paid_leave" },
})

const { value, errorMessage } = useField(() => props.name, undefined, {
    initialValue: props.initialValue,
})

const list = computed(() => [
    { color: "bg-teal", value: "sick_leave", text: "Sick Leave" },
    { color: "bg-purple", value: "paid_leave", text: "Paid Leave" },
])

const showList = ref(false)
const activeList = computed(() => {
    return list.value.find(item => item.value === value.value) || list.value[0]
})

const handleList = (selectedItem) => {
    value.value = selectedItem.value
    showList.value = false
}

const toggleDropdown = () => {
    showList.value = !showList.value
}
</script>
