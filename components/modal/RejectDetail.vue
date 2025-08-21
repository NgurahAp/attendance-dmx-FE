<template>
    <Transition name="modal">
        <div v-if="show" @click="closeModal" class="flex fixed z-10 top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.5)] transition-opacity duration-200 ease-[ease] [&.modal-enter-from]:opacity-0 [&.modal-leave-to]:opacity-0">
            <div @click.stop class="w-[390px] m-auto rounded-2xl bg-white transition-all duration-200 ease-[ease] px-6 py-12 modal-container [.modal-enter-from_&]:scale-110 [.modal-leave-to_&]:scale-110">
                <div class="text-14 font-semibold flex justify-between mb-3">
                    <div>
                        {{ formatRangeDates(selectedItem?.range_dates) }}
                    </div>
                    <div class="text-red">
                        {{ selectedItem?.status.charAt(0).toUpperCase() + selectedItem?.status.slice(1) }}
                    </div>
                </div>
                <div class="text-12 text-gray-300 mb-8">
                    {{ selectedItem?.note }}
                </div>
                <div class="text-14 font-semibold mb-2">
                    Reason
                </div>
                <div class="text-14 p-4 rounded-lg bg-gray-25 mb-6">
                    {{ selectedItem?.time_off_logs[0]?.reason }}
                </div>
                <div class="flex items-center justify-between">
                    <div>
                        <div class="text-10 font-medium text-gray-300">
                            Requested
                        </div>
                        <div class="text-12">
                            {{ formatRangeDates(selectedItem?.created_at, false) }}
                        </div>
                    </div>
                    <div>
                        <div class="text-10 font-medium text-gray-300">
                            Rejected
                        </div>
                        <div class="text-12">
                            {{ formatRangeDates(selectedItem?.updated_at, false) }}
                        </div>
                    </div>
                    <div class="flex gap-2 self-end">
                        <div class="bg-black rounded-full size-4 center">
                            <div class="text-4 text-white font-bold">
                                {{ acronym(selectedItem?.time_off_logs[0]?.creator?.userDetails?.first_name, selectedItem?.time_off_logs[0]?.creator?.userDetails?.last_name) }}
                            </div>
                        </div>
                        <div class="text-12">
                            {{ selectedItem?.time_off_logs[0]?.creator?.userDetails?.first_name }} {{ selectedItem?.time_off_logs[0]?.creator?.userDetails?.last_name }}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </Transition>
</template>

<script setup>
const props = defineProps({
    show: Boolean,
    selectedItem: Object,
})

const acronym = (firstName, lastName) => {
    return (firstName.charAt(0) + lastName.charAt(0)).toUpperCase();
};

const formatRangeDates = (dates, withWeekday = true) => {
    const options = { day: '2-digit', month: 'long', year: 'numeric' };
    if (withWeekday) options.weekday = 'short';

    if (!dates || dates.length === 0) return '-';

    if (typeof dates === 'string') {
        dates = [dates];
    }

    if (dates.length === 1) {
        const dateObj = new Date(dates[0]);
        return dateObj.toLocaleDateString('en-GB', options);
    }

    const startDate = new Date(dates[0]);
    const endDate = new Date(dates[dates.length - 1]);
    return `${startDate.toLocaleDateString('en-GB', options)} to ${endDate.toLocaleDateString('en-GB', options)}`;
};

const emit = defineEmits(['close'])

const closeModal = () => {
    emit('close')
}
</script>