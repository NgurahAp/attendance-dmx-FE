export default defineNuxtRouteMiddleware((to) => {
    const token = useCookie('auth-token');
    const memberToken = useCookie('member-token');
    const adminToken = useCookie('admin-token');

    if (!token.value) {
        if (to.path === '/admin' || to.path === '/login') {
            return;
        } else if (to.path.startsWith('/admin/dashboard')) {
            return navigateTo('/admin');
        } else if (to.path.startsWith('/member')) {
            return navigateTo('/login');
        }
        return;
    }

    if (token.value && adminToken.value) {
        if (to.path === '/admin') {
            return navigateTo('/admin/dashboard');
        } else if (to.path === '/login') {
            return navigateTo('/member');
        }
        return;
    } else if (token.value && memberToken.value) {
        if (to.path === '/login') {
            return navigateTo('/member');
        } else if (to.path.startsWith('/admin')) {
            return navigateTo('/member');
        }
        return;
    }

    return;
});
