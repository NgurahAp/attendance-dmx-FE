<template>
    <!-- Empty template since this page always redirects -->
</template>

<script setup>
    import { useRouter } from 'vue-router';

    const router = useRouter();
    router.replace('/login');
</script>
