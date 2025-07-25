<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div class="text-center">
        <h2 class="mt-6 text-3xl font-extrabold text-gray-900">
          Email Verification
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Please wait while we verify your email address
        </p>
      </div>

      <!-- Loading State -->
      <div v-if="status === 'loading'" class="text-center">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p class="mt-4 text-gray-600">Verifying your email...</p>
      </div>

      <!-- Success State -->
      <div v-else-if="status === 'success'" class="text-center">
        <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
          <svg class="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 class="mt-4 text-lg font-medium text-gray-900">Email Verified Successfully!</h3>
        <p class="mt-2 text-sm text-gray-600">{{ message }}</p>
        <p class="mt-2 text-sm text-gray-500">Redirecting to login page...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="status === 'error'" class="text-center">
        <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
          <svg class="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </div>
        <h3 class="mt-4 text-lg font-medium text-gray-900">Verification Failed</h3>
        <p class="mt-2 text-sm text-gray-600">{{ message }}</p>
        <button @click="goToLogin"
          class="mt-4 w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          Go to Login
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthService } from '~/service/authService'

const route = useRoute()
const router = useRouter()

// Reactive state
const status = ref('loading')
const message = ref('')

// Get token from route path - ambil dari URL path langsung
const getTokenFromPath = () => {
  const path = route.path
  // Extract token from /verify-email/TOKEN_HERE
  const parts = path.split('/')
  return parts[parts.length - 1] // Ambil bagian terakhir dari URL
}

const token = getTokenFromPath()

// Verify email on component mount
onMounted(async () => {
  if (!token || token === 'verify-email') {
    status.value = 'error'
    message.value = 'Invalid verification token'
    return
  }

  await verifyEmail(token)
})

// Function to verify email
const verifyEmail = async (token) => {
  try {
    const authService = useAuthService()

    const result = await authService.verifyEmail(token)

    if (result.success) {
      status.value = 'success'
      message.value = result.message

      // Redirect to login after 3 seconds
      setTimeout(() => {
        router.push('/login')
      }, 3000)
    } else {
      status.value = 'error'
      message.value = result.message
    }

  } catch (error) {
    console.error('Email verification error:', error)
    status.value = 'error'
    message.value = 'An error occurred during verification. Please try again.'
  }
}

// Function to manually go to login
const goToLogin = () => {
  router.push('/login')
}

// SEO Meta
useHead({
  title: 'Verify Email',
  meta: [
    { name: 'description', content: 'Email verification page' },
    { name: 'robots', content: 'noindex, nofollow' }
  ]
})
</script>