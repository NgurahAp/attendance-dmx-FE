<template>
  <div class="min-h-screen mobile-main-container bg-white">
    <!-- Header -->
    <div class="relative flex items-center py-6 border-b border-gray-100">
      <!-- Back Button -->
      <NuxtLink class="absolute left-4" to="/member">
        <img src="/public/icons/chevron-right.svg" alt="Back" class="w-2 rotate-180">
      </NuxtLink>

      <!-- Title -->
      <h1 class="text-18 font-medium text-black flex-1 text-center">Settings</h1>
    </div>

    <!-- Menu Items -->
    <div class="py-4">
      <!-- Personal Info -->
      <div class="flex items-center px-6 py-4 cursor-pointer"
        @click="navigateToPersonalInfo">
        <div class="w-5 h-5 mr-4 flex-shrink-0">
          <img src="/public/icons/users.svg" alt="Personal Info">
        </div>
        <span class="text-14 text-gray-600">Personal Information</span>
      </div>

      <!-- Change Password -->
      <div class="flex items-center px-6 py-4 cursor-pointer"
        @click="navigateToChangePassword">
        <div class="w-5 h-5 mr-4 flex-shrink-0">
            <img src="/public/icons/eye.svg" alt="Password">
        </div>
        <span class="text-14 text-gray-600">Change Password</span>
      </div>
    </div>

    <!-- Sign Out -->
    <div class="flex items-center absolute bottom-12 px-6 cursor-pointer"
      @click="handleLogout">
      <div class="w-5 h-5 mr-4 flex-shrink-0">
          <img src="/public/icons/sign-out.svg" alt="Sign Out">
      </div>
      <span class="text-14 text-gray-600">Sign Out</span>
    </div>
  </div>
</template>

<script setup>
const navigateToPersonalInfo = () => {
  console.log('Navigate to Personal Info')
}

const navigateToChangePassword = () => {
  console.log('Navigate to Change Password')
}

const handleLogout = () => {
  console.log('Logging out...')
  const token = useCookie('auth-token');
  const memberToken = useCookie('member-token')
  token.value = null;
  memberToken.value = null;
}
</script>