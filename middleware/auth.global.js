export default defineNuxtRouteMiddleware((to) => {
    const token = useCookie('auth-token');
    const role = useCookie('role');

    if (!token.value) {
        return navigateTo('/login');
    }

    if (role.value === 'member' && to.path.startsWith('/admin')) {
        return navigateTo('/member');
    }
});
