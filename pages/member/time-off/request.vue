<template>
    <div class="mt-[57px] w-fit mb-6 cursor-pointer">
        <NuxtLink to="/member/time-off">
            <img src="/public/icons/arrow-left.svg">
        </NuxtLink>
    </div>
    <div class="flex items-center justify-between mb-10">
        <div class="text-24 font-bold">
            Request Time Off
        </div>
        <div class="flex flex-col items-center">
            <div class="text-10 font-medium text-gray-300">
                Off Balance
            </div>
            <div class="flex items-center gap-2">
                <img src="/public/icons/umbrella.svg" class="w-3 h-[11px]" />
                <div class="text-14 font-medium">
                    8
                </div>
            </div>
        </div>
    </div>
    <form class="flex flex-col gap-6 text-left w-full">
        <div>
            <label for="date" class="block text-16 font-medium mb-2">
                Select Dates
            </label>
            <InputDate classes="input"></InputDate>
        </div>
        <div>
            <label for="note" class="block text-16 font-medium mb-2">
                Note
            </label>
            <textarea name="note" class="w-full h-[110px] p-2 border rounded-lg"></textarea>
        </div>
        <div>
            <label for="document" class="block text-16 font-medium mb-2">
                Document<span class="text-12 text-gray-200 ml-2">Optional</span>
            </label>
            <InputFileUpload></InputFileUpload>
        </div>
        <div class="fixed bottom-[130px] w-[342px] mx-auto">
            <div class="btn-main">
                Request Time Off
            </div>
        </div>
    </form>
</template>

<script setup>
definePageMeta({
    layout: 'member'
})
</script>