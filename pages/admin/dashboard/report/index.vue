<template>
    <div class="p-12">
        <div class="mb-12 flex items-center">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Report
                </div>
                <div class="text-12 text-gray-300">
                    Generate comprehensive attendance summaries
                </div>
            </div>
            <div class="ml-auto mr-12 border rounded-lg">
                <div class="center border border-gray-100 rounded-lg">
                    <button @click="prevDay" class="p-[10px]">
                        <img src="/public/icons/angle-right-gray.svg" class="rotate-180">
                    </button>
                    <VueDatePicker v-model="date" :enable-time-picker="false" :clearable="false" :format="datePickerFormat" utc />
                    <button @click="nextDay" class="p-[10px]">
                        <img src="/public/icons/angle-right-gray.svg">
                    </button>
                </div>
            </div>
            <div class="flex items-center gap-2 cursor-pointer">
                <img src="/public/icons/download.svg">
                <div class="text-12 font-medium text-gray-300">
                    Download Report
                </div>
            </div>
        </div>
        <div class="mb-6">
            <div class="flex gap-2">
                <div class="relative">
                    <div class="absolute top-[13px] left-3">
                        <img src="/public/icons/search-gray.svg" alt="search">
                    </div>
                    <input type="text" class="form-control w-[300px] !pl-9" placeholder="Search Request">
                </div>
                <div class="ml-auto">
                    <DropdownSortFilter id="filter" type="filter"></DropdownSortFilter>
                </div>
                <div>
                    <DropdownSortFilter id="sort" type="sort"></DropdownSortFilter>
                </div>
            </div>
        </div>
        <div class="mb-6 flex flex-col gap-4">
            <div class="border border-gray-100 rounded-2xl pl-6 pr-8 py-6" v-for="n in 3">
                <div class="flex justify-between gap-1">
                    <div class="flex items-center mb-auto gap-4">
                        <div class="size-8 rounded-full bg-black"></div>
                        <div class="font-medium">
                            <div>
                                Ilham Setiady
                            </div>
                            <div class="text-14 text-gray-200">
                                Frontend Developer
                            </div>
                        </div>
                    </div>
                    <div class="center flex-col gap-3">
                        <div class="flex gap-1">
                            <div v-for="n in 35" class="w-[6px] h-5 rounded bg-teal"></div>
                        </div>
                        <div class="flex gap-8">
                            <div class="center flex-col">
                                <div class="flex items-center gap-1">
                                    <div class="size-[6px] bg-green rounded-full"></div>
                                    <div class="text-8">
                                        On Site
                                    </div>
                                </div>
                                <div class="text-16 font-semibold">
                                    80%
                                </div>
                                <div class="text-8 text-gray-300">
                                    19 Times
                                </div>
                            </div>
                            <div class="center flex-col">
                                <div class="flex items-center gap-1">
                                    <div class="size-[6px] bg-purple rounded-full"></div>
                                    <div class="text-8">
                                        Remote
                                    </div>
                                </div>
                                <div class="text-16 font-semibold">
                                    10%
                                </div>
                                <div class="text-8 text-gray-300">
                                    19 Times
                                </div>
                            </div>
                            <div class="center flex-col">
                                <div class="flex items-center gap-1">
                                    <div class="size-[6px] bg-gray-300 rounded-full"></div>
                                    <div class="text-8">
                                        Not Attend
                                    </div>
                                </div>
                                <div class="text-16 font-semibold">
                                    10%
                                </div>
                                <div class="text-8 text-gray-300">
                                    19 Times
                                </div>
                            </div>
                            <div class="center flex-col">
                                <div class="flex items-center gap-1">
                                    <div class="size-[6px] bg-orange rounded-full"></div>
                                    <div class="text-8">
                                        Late
                                    </div>
                                </div>
                                <div class="text-16 font-semibold">
                                    20%
                                </div>
                                <div class="text-8 text-gray-300">
                                    19 Times
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mb-auto">
                        <div class="text-18 font-semibold">
                            92%
                        </div>
                        <div class="text-12 font-medium text-gray-300">
                            Attendance Rate
                        </div>
                    </div>
                    <div class="flex gap-8 h-fit">
                        <div>
                            <div class="text-8 text-gray-300">
                                Time Off
                            </div>
                            <div class="text-14 font-medium">
                                1 Day
                            </div>
                        </div>
                        <div class="border border-gray-100"></div>
                        <div>
                            <div class="text-8 text-gray-300">
                                Sick Leave
                            </div>
                            <div class="text-14 font-medium">
                                2 Days
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-col justify-between">
                        <img src="/public/icons/arrow-right.svg" class="ml-auto">
                        <div class="flex items-center gap-2 cursor-pointer">
                            <img src="/public/icons/download.svg">
                            <div class="text-12 font-medium text-gray-300">
                                Download Report
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <Pagination></Pagination>
    </div>
</template>

<script setup>
const date = ref(new Date())

const prevDay = () => {
    const d = new Date(date.value);
    d.setDate(d.getDate() - 1);
    date.value = d;
};

const nextDay = () => {
    const d = new Date(date.value);
    d.setDate(d.getDate() + 1);
    date.value = d;
};

const datePickerFormat = (date) => {
    if (!date) return '';
    const options = { weekday: 'long', day: '2-digit', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-GB', options);
};

definePageMeta({
    layout: 'admin'
})
</script>

<style scoped>
:deep(.dp__input) {
    border: 0px !important;
    padding: 16px 0px 16px 24px;
    text-align: center;
}

:deep(.dp__input_icons) {
    padding: 6px 12px;
}
</style>