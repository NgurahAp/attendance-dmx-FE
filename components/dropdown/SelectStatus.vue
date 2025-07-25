<template>
    <div class="relative text-14">
        <div class="flex items-center w-[244px] h-[50px] p-4 rounded-lg border border-gray-200 cursor-pointer"
            :class="showList ? '!rounded-b-none' : ''" @click="toggleDropdown">
            <div class="size-[10px] rounded-full mr-3" :class="activeList.color"></div>
            <div>
                {{ activeList.value }}
            </div>
            <div class="ml-auto">
                <img src="/public/icons/caret.svg" class="transition-all" :class="showList ? 'rotate-180' : ''">
            </div>
        </div>
        <div class="w-[244px] bg-white absolute top-15 left-0 flex flex-col z-10 py-2 rounded-b-xl border border-gray-200 -mt-[1px]" v-if="showList">
            <div v-for="item in list" :key="item.value" @click="handleList(item)"
                class="flex items-center py-2 px-3 hover:bg-gray-50 transition-all cursor-pointer">
                <div class="size-[10px] rounded-full mr-3" :class="item.color"></div>
                <div>
                    {{ item.value }}
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
const props = defineProps({
    id: String,
})

const list = computed(() => {
    return [{
        color: 'bg-teal text-white',
        value: 'On Site',
    },
    {
        color: 'bg-purple text-white',
        value: 'Remote',
    },
    {
        color: 'bg-orange text-white',
        value: 'Late',
    },
    {
        color: 'bg-gray-100 text-gray-300',
        value: 'Not Attend',
    },
    {
        color: 'bg-black text-white',
        value: 'Sick Leave'
    }]
})

const activeList = ref(list.value[0])

const showList = ref(false);

const handleList = (selectedItem) => {
    activeList.value = selectedItem
    showList.value = false
}

const toggleDropdown = () => {
    showList.value = !showList.value
}
</script>