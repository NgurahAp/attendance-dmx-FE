<template>
    <div class="p-12">
        <div class="flex items-center gap-4 mb-10 text-12 font-medium">
            <NuxtLink to="/admin/dashboard">
                <img src="/public/icons/home-gray.svg">
            </NuxtLink>
            <img src="/public/icons/chevron-right.svg">
            <NuxtLink to="/admin/dashboard/employee">
                Employee
            </NuxtLink>
            <img src="/public/icons/chevron-right.svg">
            <div class="text-gray-300">
                Ilham Setiady
            </div>
        </div>
        <div class="mb-12 flex items-center justify-between">
            <div>
                <div class="text-24 font-semibold mb-2">
                    Employee
                </div>
                <div class="text-12 text-gray-300">
                    Invite new employees and view a complete list of team members
                </div>
            </div>
            <div class="flex gap-4 border border-gray-100 rounded-lg px-6 py-3 cursor-pointer">
                <img src="/public/icons/delete-user.svg">
                <div class="text-14 font-medium text-red">
                    Delete Employee
                </div>
            </div>
        </div>
        <form>
            <div class="mb-12 grid grid-cols-2 gap-6">
                <div class="flex flex-col gap-6 px-6 py-8 border border-gray-100 rounded-2xl">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="text-10 font-medium text-gray-300 text-nowrap">
                            Organization Detail
                        </div>
                        <div class="h-[2px] bg-gray-50 w-full"></div>
                    </div>
                    <div>
                        <label for="id_number" class="form-label">
                            ID Number
                        </label>
                        <InputText name="id_number" type="text" classes="input h-[50px] pl-12" />
                    </div>
                    <div>
                        <label for="position" class="form-label">
                            Position
                        </label>
                        <InputText name="position" type="text" classes="input h-[50px] pl-2" />
                    </div>
                    <div>
                        <label for="supervisor" class="form-label">
                            Supervisor
                        </label>
                        <InputText name="supervisor" type="text" classes="input h-[50px] pl-2" />
                    </div>
                </div>
                <div class="flex flex-col gap-6 px-6 py-8 border border-gray-100 rounded-2xl">
                    <div class="flex items-center gap-3 mb-2">
                        <div class="text-10 font-medium text-gray-300 text-nowrap">
                            Employee Detail
                        </div>
                        <div class="h-[2px] bg-gray-50 w-full"></div>
                    </div>
                    <div>
                        <label for="name" class="form-label">
                            Name
                        </label>
                        <InputText name="name" type="text" classes="input h-[50px] pl-12" />
                    </div>
                    <div>
                        <label for="email" class="form-label">
                            Email
                        </label>
                        <InputText name="email" type="text" classes="input h-[50px] pl-2" />
                    </div>
                    <div>
                        <label for="phone_number" class="form-label">
                            Phone Number
                        </label>
                        <InputText name="phone_number" type="text" classes="input h-[50px] pl-2" />
                    </div>
                </div>
            </div>
        </form>
        <div class="flex items-center justify-between">
            <div class="text-14 font-medium text-blue">
                Back to Employee
            </div>
            <div class="desktop-btn-main px-6">
                Update Employee Detail
            </div>
        </div>
    </div>
</template>

<script setup>
definePageMeta({
    layout: 'admin'
})
</script>