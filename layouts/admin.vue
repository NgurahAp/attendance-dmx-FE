<template>
    <div class="w-screen h-screen p-5 flex gap-[15px] bg-gray-75">
        <div class="w-[264px] h-full flex flex-col bg-white rounded-lg shrink-0">
            <div class="border-b-2 border-gray-75 center h-[174px] p-8 shrink-0">
                <img :src="orgLogo">
            </div>
            <div class="my-8 px-4 h-full">
                <div class="flex flex-col h-full">
                    <div class="flex flex-col gap-2 flex-grow">
                        <template v-for="link in sidebarLinks">
                            <template v-if="link.to != 'break'">
                                <NuxtLink :to="link.to" :class="[
                                    'flex items-center gap-4 py-3 px-4 rounded-lg',
                                    isActive(link.to) ? 'desktop-task-active' : ''
                                ]">
                                    <img :src="images[link.icon]" class="size-4">
                                    <div class="text-14">
                                        {{ link.name }}
                                    </div>
                                </NuxtLink>
                            </template>
                        </template>
                    </div>
                    <button class="flex items-center gap-4 px-4 rounded-lg" @click="logout">
                        <img src="/public/icons/logout.svg" class="size-4">
                        <div class="text-14">
                            Log out
                        </div>
                    </button>
                </div>
            </div>
        </div>
        <div class="w-full h-full bg-white rounded-lg overflow-y-auto">
            <slot></slot>
        </div>
    </div>
</template>

<script setup>
import { filename } from 'pathe/utils'

const route = useRoute()
const config = useRuntimeConfig()

const orgData = ref(null)

onMounted(() => {
    const loadOrgData = () => {
        try {
            const stored = localStorage.getItem('organization-data')
            if (stored) {
                orgData.value = JSON.parse(stored)
            }
        } catch (e) {
            console.error('Failed to parse organization data:', e)
        }
    }

    loadOrgData()

    window.addEventListener('storage', loadOrgData)
    
    onUnmounted(() => {
        window.removeEventListener('storage', loadOrgData)
    })
})

const orgLogo = computed(() => {
    const baseHost = config.public.apiBase.replace(/\/api$/, '')
    return orgData.value?.logo
        ? `${baseHost}/uploads/${orgData.value.logo}`
        : ''
})

const isActive = (to) => {
    if (to === '/admin/dashboard') {
        return route.path === to
    }
    return route.path.startsWith(to)
}

const glob = import.meta.glob('@/public/icons/*', { eager: true })

const images = Object.fromEntries(
    Object.entries(glob).map(([key, value]) => [filename(key), value.default])
)

const sidebarLinks = [
    {
        to: '/admin/dashboard',
        icon: 'home',
        name: 'Dashboard'
    },
    {
        to: '/admin/dashboard/attendances',
        icon: 'clock-black',
        name: 'Attendances'
    },
    {
        to: '/admin/dashboard/time-off',
        icon: 'umbrella-black',
        name: 'Time Off'
    },
    {
        to: '/admin/dashboard/sick-leave',
        icon: 'stethoscope-black',
        name: 'Sick Leave'
    },
    {
        to: '/admin/dashboard/report',
        icon: 'file-black',
        name: 'Report'
    },
    {
        to: '/admin/dashboard/employee',
        icon: 'users-black',
        name: 'Employee'
    },
    {
        to: '/admin/dashboard/settings',
        icon: 'gear-black',
        name: 'Settings'
    },
    {
        to: 'break'
    }
]

const logout = () => {
    const token = useCookie('auth-token');
    const adminToken = useCookie('admin-token')
    token.value = null;
    adminToken.value = null;

    localStorage.removeItem('organization-data')
    localStorage.removeItem('phone-number')

    return navigateTo('/admin');
}

</script>