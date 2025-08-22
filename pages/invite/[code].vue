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
          <img :src="organizationLogoUrl" :alt="`${invitation.data.organization.name} logo`" class=""
            @error="handleImageError">
        </div>

        <div class="mb-[21px] text-24 font-bold">
          Hello {{ invitation.data.user.first_name }},
        </div>

        <div class="mb-[114px] text-16 w-64 mx-auto">
          You're invited to be <br> {{ invitation.data.organization.name }} <br> Organization Member
        </div>

        <!-- Show expiration info only if not expired -->
        <div v-if="!invitation.data.invitation.is_expired" class="mb-6 text-12 text-gray-300">
          Invitation expired in {{ timeRemaining }}
        </div>

        <!-- Show expired message if expired -->
        <div v-else class="mb-6 text-12 text-red-500">
          This invitation has expired
        </div>

        <!-- Show different content based on invitation status -->
        <div v-if="invitation.data.invitation.status === 'pending'">
          <!-- Join button - only show if invitation is pending and not expired -->
          <button v-if="!invitation.data.invitation.is_expired"
            @click="handleJoinOrganization" :disabled="joiningInProgress"
            class="mobile-btn-main w-full disabled:opacity-50 disabled:cursor-not-allowed">
            {{ joiningInProgress ? 'Joining...' : 'Join' }}
          </button>
        </div>

        <!-- Show message if invitation status is success -->
        <div v-else-if="invitation.data.invitation.status === 'success'" class="text-green-600">
          <div class="text-16">You have already joined this organization</div>
        </div>

        <!-- Show message if invitation status is failed -->
        <div v-else-if="invitation.data.invitation.status === 'failed'" class="text-red-500">
          <div class="text-16">This invitation has failed and is no longer valid</div>
        </div>

        <!-- Unknown status fallback -->
        <div v-else class="text-gray-500">
          <div class="text-16">Unknown invitation status: {{ invitation.data.invitation.status }}</div>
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
const config = useRuntimeConfig()

const invitationCode = computed(() => route.params.code);

// Reactive data - using status system like email verification
const status = ref('loading');
const message = ref('');
const invitation = ref(null);
const joiningInProgress = ref(false);

const organizationLogoUrl = computed(() => {
  if (!invitation.value?.data?.organization?.logo) {
    return '/public/logo.jpeg'; // fallback to default logo
  }
  const baseHost = config.public.apiBase.replace(/\/api$/, '')
  return `${baseHost}/uploads/${invitation.value.data.organization.logo}`;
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
    if (!invitationCode.value) {
      throw new Error('Invitation code is required');
    }

    const response = await organizationService.getInvitation(invitationCode.value);

    if (response.success) {
      console.log(response.data)
      const organization = response.data.data.organization
      localStorage.setItem('organization-data', JSON.stringify(organization));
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

    if (!invitationCode.value) {
      throw new Error('Invitation code is required');
    }

    const response = await organizationService.acceptInvitation(invitationCode.value);

    if (response.success) {
      navigateTo({
        path: '/register',
        query: {
          email: response.data.data.user.email,
          user_id: response.data.data.user.id,
        }
      });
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
  const img = event.target;
  img.src = '/public/logo.png';
};

// Lifecycle
onMounted(() => {
  fetchInvitation();
});
</script>