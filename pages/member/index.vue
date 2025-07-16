<template>
    <div>
        <div class="w-full h-[72px] py-[16px] pl-[16px] pr-5 mt-[72px] mb-[27px] rounded-2xl border flex items-center gap-4">
            <div class="bg-black rounded-full size-10 center">
                <div class="text-12 text-white font-bold">AM</div>
            </div>
            <div>
                <div class="text-14 font-medium">Adil Maulana</div>
                <div class="text-12 text-gray-300">Frontend Developer</div>
            </div>
            <div class="ml-auto flex flex-col items-center">
                <div class="text-10 font-medium text-gray-300">Off Balance</div>
                <div class="flex items-center gap-2">
                    <img src="/public/icons/umbrella.svg" class="w-3 h-[11px]" />
                    <div class="text-14 font-medium">8</div>
                </div>
            </div>
        </div>
        <div class="text-center text-gray-300 text-12 mb-[35px]">
            <div class="font-medium">Work Hour</div>
            <div class="font-bold">08-30 - 17-30 (GMT +7)</div>
        </div>
        <div class="text-16 font-bold text-center mb-[26px]">Wed, 16 July 2025</div>
        <div class="center mb-16">
            <div
                class="center size-[259px] rounded-full border-4 border-opacity-[0.09]"
                :class="workType === 'onsite' ? 'border-teal' : 'border-purple'"
            >
                <div
                    class="center size-[213px] rounded-full border-4 border-opacity-[0.09]"
                    :class="workType === 'onsite' ? 'border-teal' : 'border-purple'"
                >
                    <div
                        class="center flex-col size-[159px] rounded-full px-[41px] py-[58px] text-white text-center cursor-pointer"
                        :class="workType === 'onsite' ? 'bg-teal' : 'bg-purple'"
                    >
                        <di class="text-16 font-bold">CLOCK IN</di>
                        <di class="text-16">08:13</di>
                    </div>
                </div>
            </div>
        </div>
        <div class="flex gap-2 w-[224px] h-[57px] p-2 mb-10 bg-gray-50 rounded-lg mx-auto text-16 font-bold">
            <div
                class="w-[100px] h-10 center rounded cursor-pointer"
                :class="workType === 'onsite' ? 'bg-black text-white' : 'text-black'"
                @click="workType = 'onsite'"
            >
                On-site
            </div>
            <div
                class="w-[100px] h-10 center rounded cursor-pointer"
                :class="workType === 'remote' ? 'bg-black text-white' : 'text-black'"
                @click="workType = 'remote'"
            >
                Remote
            </div>
        </div>
    </div>
</template>

<script setup>
    import { ref } from "vue";
    const workType = ref("onsite");

    definePageMeta({
        layout: "member",
    });
</script>
