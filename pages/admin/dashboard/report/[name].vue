<template>
    <div class="p-12">
        <div class="flex items-center gap-4 mb-10 text-12 font-medium">
            <img src="/public/icons/home-gray.svg">
            <img src="/public/icons/chevron-right.svg">
            <div>
                Report
            </div>
            <img src="/public/icons/chevron-right.svg">
            <div class="text-gray-300">
                Ilham Setiady
            </div>
        </div>
        <div class="mb-12 flex items-center">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Report
                </div>
                <div class="text-12 text-gray-300">
                    Generate comprehensive attendance summaries
                </div>
            </div>
            <div class="ml-auto px-12 py-4 border rounded-lg">
                <input type="date">
            </div>
        </div>
        <div class="mb-12 grid grid-cols-3 gap-7">
            <div class="px-6 pt-4 pb-8 border border-gray-100 rounded-2xl">
                <div class="flex items-center mb-6 gap-4">
                    <div class="size-8 rounded-full bg-black"></div>
                    <div class="font-medium">
                        <div class="mb-1">
                            Ilham Setiady
                        </div>
                        <div class="text-14 text-gray-200">
                            Frontend Developer
                        </div>
                    </div>
                </div>
                <div class="flex justify-between gap-1 mb-4">
                    <div v-for="n in 24" class="w-[6px] h-[33px] rounded bg-teal"></div>
                </div>
                <div class="grid grid-cols-2 justify-between">
                    <div>
                        <div class="border border-gray-75 rounded-lg py-2 px-3">

                        </div>
                        <div></div>
                    </div>
                    <div>

                    </div>
                </div>
            </div>
            <div class="col-span-2 py-6 border border-gray-100 rounded-2xl">

            </div>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'admin'
})
</script>