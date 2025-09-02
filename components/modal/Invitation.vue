<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal"
            class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop
                class="m-auto rounded-3xl bg-white transition-all duration-200 ease-[ease] p-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110 max-h-[80vh] w-[800px] overflow-y-auto">
                <div class="text-24 font-semibold mb-12">
                    Add Invitation
                </div>
                <div v-if="errorMessage" class="text-red text-14 mb-4 p-3">
                    {{ errorMessage }}
                </div>
                <div v-if="successMessage" class="text-teal text-14 mb-4 p-3">
                    {{ successMessage }}
                </div>
                <form @submit="onSubmit">
                    <div class="w-full border-2 border-gray-75 rounded-lg mb-12">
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
                            <div class="flex flex-col w-4/12 h-16">
                                <InputText :name="`members[${index}].email`" type="text" classes="input w-full h-[42px] px-4" />
                            </div>
                            <div class="flex flex-col w-4/12 h-16">
                                <InputText :name="`members[${index}].fullname`" type="text" classes="input w-full h-[42px] px-4" />
                            </div>
                            <div class="flex flex-col w-3/12 h-16">
                                <InputText :name="`members[${index}].position`" type="text" classes="input w-full h-[42px] px-4" />
                            </div>
                            <div class="w-1/12 h-16">
                                <template v-if="index > 0">
                                    <div @click="deleteMember"
                                        class="center cursor-pointer border rounded-lg size-[42px]">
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
                    <div class="text-14 font-medium flex items-center justify-between">
                        <button class="text-14 font-medium text-blue" @click="closeModal">
                            Cancel Invitation
                        </button>
                        <button class="desktop-btn-main px-6" :class="{ 'opacity-50 cursor-not-allowed': isSubmitting }"
                            :disabled="isSubmitting">
                            {{ isSubmitting ? "Inviting..." : `Invite ${members.length} People` }}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </Transition>
</template>

<script setup>
import { useForm } from 'vee-validate';
import * as yup from 'yup';
import { useOrganizationService } from "~/service/organizationService";

const organizationService = useOrganizationService();

const props = defineProps({
    show: Boolean,
})

const emit = defineEmits(["close", "invited"]);

const closeModal = () => {
    emit('close')
}

const members = ref([
    { email: '', fullname: '', position: '' },
]);
const isSubmitting = ref(false);
const errorMessage = ref("");
const successMessage = ref("");
const orgData = ref(null);

const organizationId = computed(() => orgData.value?.id);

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

const { handleSubmit, setFieldValue } = useForm({
    validationSchema,
    initialValues: {
        members: members.value,
    },
});

const addMember = () => {
    const newMember = { email: '', fullname: '', position: '' };
    members.value.push(newMember);
    setFieldValue('members', members.value);
};

const deleteMember = (index) => {
    members.value.splice(index, 1);
    setFieldValue("members", members.value);
};

const onSubmit = handleSubmit(async (formValues) => {
    try {
        isSubmitting.value = true;
        errorMessage.value = "";
        successMessage.value = "";

        if (!organizationId.value) {
            errorMessage.value = "Organization ID not found.";
            return;
        }

        const validMembers = formValues.members.filter(
            (m) => m.email && m.fullname && m.position
        );

        if (validMembers.length === 0) {
            errorMessage.value = "Please fill in at least one member completely.";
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

        const result = await organizationService.inviteMember(
            organizationId.value,
            { members: transformedMembers }
        );

        if (result.success) {
            successMessage.value = result.message || "Members invited successfully!";
            emit("invited");
            setTimeout(() => {
                closeModal();
            }, 1500);
        } else {
            errorMessage.value = result.message || "Failed to invite members.";
        }
    } catch (err) {
        console.error("Invite error:", err);
        errorMessage.value = "Unexpected error occurred.";
    } finally {
        isSubmitting.value = false;
    }
});

watch(
    members,
    (newMembers) => {
        setFieldValue("members", newMembers);
    },
    { deep: true }
);

onMounted(() => {
    const stored = localStorage.getItem("organization-data");
    if (stored) {
        try {
            orgData.value = JSON.parse(stored);
        } catch (error) {
            console.error("Failed to parse org data", error);
        }
    }
});
</script>