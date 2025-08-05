<template>
    <div class="h-[54px] w-full flex items-center gap-4 px-8 py-6">
        <div class="bg-gray-75 rounded-2xl px-2 py-1 text-12 font-medium text-gray-300">
            Step 2 / 2
        </div>
        <div class="text-14 font-medium">
            Work Detail
        </div>
    </div>
    <div class="w-full h-1 bg-gray-75 relative mb-20">
        <div class="absolute left-0 top-0 h-1 bg-green" style="width: 100%;"></div>
    </div>
    <div class="px-20 lg:px-[150px]">
        <div class="text-24 font-semibold mb-3">
            Work Detail
        </div>
        <div class="text-12 text-gray-300 mb-20">
            Enter your organization’s work detail to proceed with setup.
        </div>
        <form>
            <div class="flex justify-between mb-[140px]">
                <div class="flex flex-col gap-6">
                    <div>
                        <label for="" class="form-label">
                            Working Hours
                        </label>
                        <div class="flex items-center gap-5">
                            <input type="text" class="w-[178px] input px-4">
                            <div>:</div>
                            <input type="text" class="w-[178px] input px-4">
                        </div>
                    </div>
                    <div>
                        <label for="" class="form-label">
                            Cut Off Date
                        </label>
                        <input type="text" class="w-[400px] input px-4">
                    </div>
                </div>
                <div class="border-2 border-gray-75 rounded-lg w-[327px] h-fit">
                    <div class="text-12 font-semibold text-gray-300 text-center bg-gray-75 py-4">
                        Organization Detail
                    </div>
                    <div class="p-6 flex items-center gap-6">
                        <div class="size-[70px] center border-2 border-gray-75 rounded-lg">
                            <img src="/public/logo.png" class="h-[10px]">
                        </div>
                        <div>
                            <div class="font-medium">
                                Dreamaxtion
                            </div>
                            <div class="text-12 font-semibold text-gray-300">
                                +628 88300 0093
                            </div>
                        </div>
                    </div>
                </div>
            </div>  
            <div class="flex items-center justify-between">
                <NuxtLink to="/admin/dashboard/invite-member" class="text-blue font-medium">
                    Back to Invite
                </NuxtLink>
                <div class="flex gap-3">
                    <NuxtLink to="/admin/dashboard" class="desktop-btn-second px-6">
                        Skip This Step
                    </NuxtLink>
                    <button class="desktop-btn-main px-6">
                        Update Work Detail
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script setup>

definePageMeta({
    layout: 'admin'
})
</script>