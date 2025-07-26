<template>
  <div class="mobile-auth-container bg-white text-center">
    <!-- Loading State -->
    <div v-if="status === 'loading'" class="flex items-center justify-center min-h-screen">
      <div class="text-16">Loading invitation...</div>
    </div>

    <!-- Error State -->
    <div v-else-if="status === 'error'" class="flex flex-col items-center justify-center min-h-screen">
      <div class="text-16 text-red-500 mb-4">{{ message }}</div>
    </div>

    <!-- Success State -->
    <div v-else-if="status === 'success'">
      <div v-if="invitation">
        <div class="size-[100px] border rounded-2xl center mb-5 mx-auto">
          <img :src="organizationLogoUrl" :alt="`${invitation.data.organization.name} logo`" class="h-[13px]"
            @error="handleImageError">
        </div>

        <div class="mb-[21px] text-24 font-bold">
          Hello {{ invitation.data.user.first_name }},
        </div>

        <div class="mb-[114px] text-16 w-64 mx-auto">
          You're invited to be {{ invitation.data.organization.name }} Organization Member
        </div>

        <!-- Show expiration info only if not expired -->
        <div v-if="!invitation.data.invitation.is_expired" class="mb-6 text-12 text-gray-300">
          Invitation expired in {{ timeRemaining }}
        </div>

        <!-- Show expired message if expired -->
        <div v-else class="mb-6 text-12 text-red-500">
          This invitation has expired
        </div>

        <!-- Join button - only show if invitation is valid and not expired -->
        <button v-if="invitation.data.invitation.is_valid && !invitation.data.invitation.is_expired"
          @click="handleJoinOrganization" :disabled="joiningInProgress"
          class="mobile-btn-main w-full disabled:opacity-50 disabled:cursor-not-allowed">
          {{ joiningInProgress ? 'Joining...' : 'Join' }}
        </button>

        <!-- Show message if invitation is not valid -->
        <div v-else-if="!invitation.data.invitation.is_valid" class="text-red-500">
          This invitation is no longer valid
        </div>
      </div>

      <!-- Fallback if no invitation data -->
      <div v-else class="flex items-center justify-center min-h-screen">
        <div class="text-16">No invitation data found</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useOrganizationService } from '~/service/organizationService';

const route = useRoute();
const organizationService = useOrganizationService();

// Reactive data - using status system like email verification
const status = ref('loading');
const message = ref('');
const invitation = ref(null);
const joiningInProgress = ref(false);

const organizationLogoUrl = computed(() => {
  if (!invitation.value?.data?.organization?.logo) {
    return '/public/logo.png'; // fallback to default logo
  }
  return `http://localhost:5005/uploads/${invitation.value.data.organization.logo}`;
});

const timeRemaining = computed(() => {
  if (!invitation.value?.data?.invitation?.expired_date) return '';

  const expiredDate = new Date(invitation.value.data.invitation.expired_date);
  const now = new Date();
  const diff = expiredDate.getTime() - now.getTime();

  if (diff <= 0) return 'Expired';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) {
    return `${days} Days ${hours} Hours`;
  } else if (hours > 0) {
    return `${hours} Hours ${minutes} Minutes`;
  } else {
    return `${minutes} Minutes`;
  }
});

// Methods
const fetchInvitation = async () => {
  try {
    status.value = 'loading';
    message.value = '';

    const code = route.params.code;
    if (!code) {
      throw new Error('Invitation code is required');
    }

    const response = await organizationService.getInvitation(code);

    if (response.success) {
      invitation.value = response.data;
      status.value = 'success';
    } else {
      status.value = 'error';
      message.value = response.message || 'Failed to load invitation';
    }
  } catch (err) {
    console.error('Error fetching invitation:', err);
    status.value = 'error';
    message.value = err.message || 'An error occurred while loading the invitation';
  }
};

const handleJoinOrganization = async () => {
  try {
    joiningInProgress.value = true;

    const code = route.params.code;
    const response = await organizationService.acceptInvitation(code);

    if (response.success) {
      // Show success message or redirect
      alert(response.message || 'Successfully joined the organization!');
      // You can redirect to dashboard or another page
      // router.push('/dashboard');
    } else {
      alert(response.message || 'Failed to join organization');
    }
  } catch (err) {
    console.error('Error joining organization:', err);
    alert('An error occurred while joining the organization');
  } finally {
    joiningInProgress.value = false;
  }
};

const handleImageError = () => {
  // Fallback to default logo if organization logo fails to load
  const img = event.target;
  img.src = '/public/logo.png';
};

// Lifecycle
onMounted(() => {
  fetchInvitation();
});

// Watch for route changes (in case code parameter changes)
watch(() => route.params.code, (newCode) => {
  if (newCode) {
    fetchInvitation();
  }
});
</script>