<!-- components/UserAvatar.vue -->
<template>
  <div class="rounded-full overflow-hidden center" :class="size">
    <img 
      v-if="avatar" 
      :src="avatar" 
      :alt="altText" 
      class="object-cover w-full h-full rounded-full" 
    />
    <div 
      v-else 
      class="bg-black text-white w-full h-full flex items-center justify-center rounded-full"
    >
      <div class="font-bold">
        {{ getAcronym() }}
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  firstName: {
    type: String,
    default: ''
  },
  lastName: {
    type: String,
    default: ''
  },
  avatar: {
    type: String,
    default: null
  },
  size: {
    type: String,
    default: 'size-10 text-12'
  }
})

const altText = computed(() => {
  return `${props.firstName} ${props.lastName}`.trim() || 'User avatar'
})

const getAcronym = () => {
  const first = props.firstName?.charAt(0) || '';
  const last = props.lastName?.charAt(0) || '';
  const result = (first + last).toUpperCase();
  return result.length > 0 ? result : 'U';
}
</script>