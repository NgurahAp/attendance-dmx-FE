export default defineNuxtRouteMiddleware((to) => {
    const token = useCookie('auth-token');

    if (!token.value) {
        if (to.path === '/admin' || to.path === '/login') {
            return;
        }

        if (to.path.startsWith('/admin/dashboard')) {
            return navigateTo('/admin');
        }

        if (to.path.startsWith('/member')) {
            return navigateTo('/login');
        }
    }
});
