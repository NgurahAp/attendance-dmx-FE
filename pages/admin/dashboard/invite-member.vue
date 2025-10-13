<template>
    <div class="h-[54px] w-full flex items-center gap-4 px-8 py-6">
        <div class="bg-gray-75 rounded-2xl px-2 py-1 text-12 font-medium text-gray-300">
            Step 1 / 2
        </div>
        <div class="text-14 font-medium">
            Invite your team
        </div>
    </div>
    <div class="w-full h-1 bg-gray-75 relative mb-20">
        <div class="absolute left-0 top-0 h-1 bg-green w-1/2"></div>
    </div>
    <div class="px-20 lg:px-[150px]">
        <div class="text-24 font-semibold mb-3">
            Invite your team
        </div>
        <div class="text-12 text-gray-300 mb-20">
            Empower your team by sending personalized invites in just a few clicks.
        </div>
        <div v-if="errorMessage" class="text-red text-14 mb-4 p-3">
            {{ errorMessage }}
        </div>
        <div v-if="successMessage" class="text-teal text-14 mb-4 p-3">
            {{ successMessage }}
        </div>
        <form @submit="onSubmit">
            <div class="w-full border-2 border-gray-75 rounded-lg mb-[140px]">
                <div class="bg-gray-75">
                    <div class="text-12 font-semibold text-gray-300 px-[22px] py-4">
                        Send Invites
                    </div>
                </div>
                <div class="flex gap-5 text-12 font-medium text-gray-300 pl-5 py-4 rounded-lg">
                    <div class="w-4/12">
                        Email
                    </div>
                    <div class="w-4/12">
                        Fullname
                    </div>
                    <div class="w-3/12">
                        Position
                    </div>
                    <div class="w-1/12"></div>
                </div>
                <div v-for="(item, index) in members" :key="index"
                    class="flex items-center gap-5 pl-5 py-3 border-t border-t-gray-75">
                    <div class="flex flex-col w-4/12 h-[64px]">
                        <InputText :name="`members[${index}].email`" type="text" classes="input w-full h-[42px] px-4" />
                    </div>
                    <div class="flex flex-col w-4/12 h-[64px]">
                        <InputText :name="`members[${index}].fullname`" type="text" classes="input w-full h-[42px] px-4" />
                    </div>
                    <div class="flex flex-col w-3/12 h-[64px]">
                        <InputText :name="`members[${index}].position`" type="text" classes="input w-full h-[42px] px-4" />
                    </div>
                    <div class="w-1/12">
                        <template v-if="index > 0">
                            <div @click="deleteMember" class="center cursor-pointer border rounded-lg size-[42px]">
                                <img src="/public/icons/plus.svg" class="rotate-45" />
                            </div>
                        </template>
                    </div>
                </div>
                <div class="px-5 py-6 flex gap-[10px] cursor-pointer w-fit" @click="addMember">
                    <img src="/public/icons/plus.svg">
                    <div class="text-14 text-gray-300">
                        Add Email Address
                    </div>
                </div>
            </div>
            <div class="text-14 font-medium flex items-center justify-end gap-3">
                <NuxtLink to="/admin/dashboard/update-organization" class="desktop-btn-second px-6">
                    Skip This Step
                </NuxtLink>
                <button class="desktop-btn-main px-6" type="submit" :disabled="isSubmitting"
                    :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }">
                    {{ isSubmitting ? 'Inviting...' : `Invite ${members.length} People` }}
                </button>
            </div>
        </form>
    </div>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useOrganizationService } from '~/service/organizationService';

const toast = useToast()

const router = useRouter();
const organizationService = useOrganizationService();

const isSubmitting = ref(false);
const errorMessage = ref('');
const successMessage = ref('');
const orgData = ref(null);
const members = ref([
    { email: '', fullname: '', position: '' },
]);

onMounted(() => {
    const stored = localStorage.getItem('organization-data');
    if (!stored) {
        console.warn('No organization data found in localStorage');
        router.push('/admin');
        return;
    }

    try {
        orgData.value = JSON.parse(stored)
    } catch (error) {
        console.error('Failed to parse organization data:', error)
    }
})

const organizationId = computed(() => {
    return orgData.value?.id;
});

const validationSchema = computed(() => {
    return yup.object({
        members: yup.array().of(
            yup.object({
                email: yup.string().email('Invalid email format').required('Email is required'),
                fullname: yup.string().required('Fullname is required').min(2, 'Full name must be at least 2 characters'),
                position: yup.string().required('Position is required').min(2, 'Position must be at least 2 characters'),
            })
        ).min(1, 'At least one member is required')
    });
});

const { handleSubmit, errors, setFieldValue } = useForm({
    validationSchema,
    initialValues: {
        members: members.value,
    }
});

const addMember = () => {
    const newMember = { email: '', fullname: '', position: '' };
    members.value.push(newMember);
    setFieldValue('members', members.value);
};

const deleteMember = () => {
    members.value.pop()
}

const onSubmit = handleSubmit(async (formValues) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = '';
        successMessage.value = '';

        if (!organizationId.value) {
            errorMessage.value = 'Organization ID not found. Please login again.';
            return;
        }

        const validMembers = formValues.members.filter((member) => {
            return member.email.trim() && member.fullname.trim() && member.position.trim();
        });

        if (validMembers.length === 0) {
            errorMessage.value = 'Please fill in at least one member completely.'
            return;
        }

        const transformedMembers = validMembers.map((member) => {
            const [first_name, ...last_name] = member.fullname.trim().split(' ');

            const transformed = {
                email: member.email,
                first_name,
                position: member.position,
            };

            if (last_name.length > 0) {
                transformed.last_name = last_name.join(' ');
            }

            return transformed;
        });

        const inviteData = {
            members: transformedMembers
        }

        const result = await organizationService.inviteMember(organizationId.value, inviteData);

        if (result.success) {
            successMessage.value = result.message || 'Members invited successfully!';
            toast.success({ title: "Members invited successfully" });

            setTimeout(() => {
                router.push('/admin/dashboard/update-organization');
            }, 2000)
        } else {
            errorMessage.value = result.message || 'Failed to invite members. Please try again.';
            toast.error({ title: errorMessage.value });
        }
    } catch (error) {
        console.error('Invite members error:', error);
        errorMessage.value = 'An unexpected error occurred. Please try again.'
        toast.error({ title: errorMessage.value });
    } finally {
        isSubmitting.value = false
    }
})

watch(members, (newMembers) => {
    setFieldValue('members', newMembers)
}, { deep: true })

definePageMeta({
    layout: 'admin',
});
</script>