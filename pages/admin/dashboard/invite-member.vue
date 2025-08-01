<template>
    <div class="h-[54px] w-full flex items-center gap-4 px-8 py-6">
        <div class="bg-gray-75 rounded-2xl px-2 py-1 text-12 font-medium text-gray-300">
            Step 1 / 2
        </div>
        <div class="text-14 font-medium">
            Invite your team
        </div>
    </div>
    <div class="w-full h-1 bg-gray-75 relative mb-20">
        <div class="absolute left-0 top-0 h-1 bg-green" style="width: 50%;"></div>
    </div>
    <div class="px-20 lg:px-[150px]">
        <div class="text-24 font-semibold mb-3">
            Invite your team
        </div>
        <div class="text-12 text-gray-300 mb-20">
            Empower your team by sending personalized invites in just a few clicks.
        </div>
        <form @submit.prevent="handleSubmit">
            <div class="w-full border-2 border-gray-75 rounded-lg mb-[140px]">
                <div class="bg-gray-75">
                    <div class="text-12 font-semibold text-gray-300 px-[22px] py-4">
                        Send Invites
                    </div>
                </div>
                <div class="grid grid-cols-3 gap-5 text-12 font-medium text-gray-300 px-5 py-4 rounded-lg">
                    <div>
                        Email
                    </div>
                    <div>
                        Fullname
                    </div>
                    <div>
                        Position
                    </div>
                </div>
                <div v-for="(item, index) in formData" :key="index" class="grid grid-cols-3 gap-5 px-5 py-3 border-t border-t-gray-75">
                    <input v-model="item.email" type="text" class="input !h-[42px] px-4">
                    <input v-model="item.fullname" type="text" class="input !h-[42px] px-4">
                    <input v-model="item.position" type="text" class="input !h-[42px] px-4">
                </div>
                <div class="px-5 py-6 flex gap-[10px] cursor-pointer w-fit" @click="addInput">
                    <img src="/public/icons/plus.svg">
                    <div class="text-14 text-gray-300">
                        Add Email Address
                    </div>
                </div>
            </div>
            <div class="text-14 font-medium flex items-center justify-end gap-3">
                <button class="desktop-btn-second px-6">
                    Skip This Step
                </button>
                <button class="desktop-btn-main px-6" type="submit">
                    Invite {{ count }} People
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
const count = ref(2)

const formData = ref(
    Array.from({ length: count.value }, () => ({
        email: '',
        fullname: '',
        position: '',
    }))
)

const addInput = () => {
    count.value++
    formData.value.push({
        email: '',
        fullname: '',
        position: '',
    })
}

const handleSubmit = () => {
    console.log('Form data: ', formData.value)
}

definePageMeta({
    layout: 'admin',
})
</script>