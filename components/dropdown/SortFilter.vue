<template>
    <div class="relative">
        <a href="javascript:void(0)" :id="props.id" class="inline-flex items-center justify-center gap-3 h-10 font-medium border border-gray-100 rounded-lg px-4 cursor-pointer w-[155px]"
            :class="show_list ? '!rounded-b-none' : ''" @click="show_list = true">
            <div>
                <img src="/public/icons/sort-gray.svg" alt="list" v-if="props.type == 'sort'">
                <img src="/public/icons/filter-gray.svg" alt="list" v-else-if="props.type == 'filter' || props.type == 'invitation'">
                <div class="size-[10px] rounded-full" v-else></div>
            </div>
            <div>
                {{ active_list.text }}
            </div>
            <div class="ml-auto">
                <img src="/public/icons/caret.svg" alt="caret">
            </div>
        </a>
        <div id="filterDropdown"
            class="w-[155px] bg-white absolute top-15 left-0 flex flex-col z-10 py-2 rounded-b-xl border border-gray-100 -mt-[1px]"
            v-show="show_list">
            <div v-for="list in list" class="py-2 px-3 hover:bg-gray-50 transition-all cursor-pointer"
                @click="selectList(list)">
                {{ list.text }}
            </div>
        </div>
    </div>
</template>

<script setup>

const props = defineProps({
    id: String,
    list: Array,
    type: String,
    modelValue: Object,
})

const emit = defineEmits(["update:modelValue"])

const list = computed(() => {
    if (props.list) {
        return props.list
    } else {
        if (props.type == 'sort') {
            return [
                {
                    name: 'create-desc',
                    text: 'Newest'
                },
                {
                    name: 'create-asc',
                    text: 'Oldest'
                },
                {
                    name: 'name-asc',
                    text: 'Name A-Z'
                },
                {
                    name: 'name-desc',
                    text: 'Name Z-A'
                },
            ]
        } else if (props.type == 'filter') {
            return [
                {
                    name: '',
                    text: 'All'
                },
                {
                    name: 'pending',
                    text: 'Pending'
                },
                {
                    name: 'approved',
                    text: 'Approved'
                },
                {
                    name: 'rejected',
                    text: 'Rejected'
                },
            ]
        } else if (props.type == 'invitation') {
            return [
                {
                    name: '',
                    text: 'All'
                },
                {
                    name: 'pending',
                    text: 'Pending'
                },
                {
                    name: 'success',
                    text: 'Success'
                },
                {
                    name: 'failed',
                    text: 'Failed'
                },
            ]
        } else {
            return [
                {
                    name: 'active',
                    text: 'Active'
                },
            ]
        }
    }
})

const active_list = ref(props.modelValue ?? list.value[0])

const show_list = ref(false)

const selectList = (item) => {
    active_list.value = item
    emit("update:modelValue", item.name)
    show_list.value = false
}

onMounted(() => {
    window.addEventListener('click', function (e) {
        if (document.getElementById(props.id)) {
            if (!document.getElementById(props.id).contains(e.target)) {
                show_list.value = false
            }
        }
    })
})

</script>