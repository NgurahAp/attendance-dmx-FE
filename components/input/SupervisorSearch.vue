<template>
    <div class="relative">
        <input 
            v-model="displayValue"
            @input="onInput"
            @focus="onFocus"
            @blur="onBlur"
            :class="classes"
            type="text"
            autocomplete="off"
        />
        
        <!-- Search Results Dropdown -->
        <div 
            v-if="showDropdown && searchQuery.length >= 2"
            class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
            <!-- Loading State -->
            <div v-if="isSearching" class="p-3 text-center text-gray-500 text-14">
                Searching...
            </div>
            
            <!-- Search Results -->
            <div v-else-if="searchResults.length > 0">
                <div 
                    v-for="supervisor in searchResults" 
                    :key="supervisor.member_id"
                    @mousedown="selectSupervisor(supervisor)"
                    class="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                >
                    <div class="text-14 font-medium text-gray-800">
                        {{ supervisor.display_text }}
                    </div>
                    <div class="text-12 text-gray-500">
                        {{ supervisor.email }}
                    </div>
                </div>
            </div>
            
            <!-- No Results -->
            <div v-else class="p-3 text-center text-gray-500 text-14">
                No supervisors found
            </div>
        </div>
    </div>
    
    <div class="text-red mt-1 text-12" v-if="errorMessage">
        {{ errorMessage }}
    </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useField } from 'vee-validate'

const props = defineProps({
    name: String,
    value: String,
    classes: String,
    organizationId: String,
    organizationMemberId: String,
    dashboardService: Object
})

const emit = defineEmits(['supervisor-selected'])

const { value, errorMessage } = useField(() => props.name, undefined, {
    initialValue: props.value
})

const displayValue = ref(props.value || '')
const searchQuery = ref('')
const searchResults = ref([])
const showDropdown = ref(false)
const isSearching = ref(false)
const searchTimeout = ref(null)

// Watch for external value changes (when form is populated from API)
watch(() => props.value, (newValue) => {
    displayValue.value = newValue || ''
    searchQuery.value = ''
})

// Update the hidden form value
watch(displayValue, (newValue) => {
    value.value = newValue
})

const onInput = (event) => {
    searchQuery.value = event.target.value
    showDropdown.value = true
    
    // Clear previous timeout
    if (searchTimeout.value) {
        clearTimeout(searchTimeout.value)
    }
    
    // Only search if user typed at least 2 characters
    if (searchQuery.value.trim().length >= 2) {
        searchTimeout.value = setTimeout(() => {
            performSearch()
        }, 300)
    } else {
        searchResults.value = []
        isSearching.value = false
        showDropdown.value = false
    }
}

const onFocus = () => {
    // Don't show dropdown on focus unless user is actively searching
    if (searchQuery.value.length >= 2) {
        showDropdown.value = true
    }
}

const onBlur = () => {
    // Delay hiding dropdown to allow click events on dropdown items
    setTimeout(() => {
        showDropdown.value = false
        searchQuery.value = '' // Reset search query
    }, 150)
}

const performSearch = async () => {
    if (!props.dashboardService || !props.organizationId || !props.organizationMemberId) {
        console.warn('Missing required props for supervisor search')
        return
    }
    
    try {
        isSearching.value = true
        const response = await props.dashboardService.searchSupervisor(
            props.organizationId,
            props.organizationMemberId,
            searchQuery.value.trim()
        )
        
        if (response.success) {
            searchResults.value = response.data.data.results || []
        } else {
            console.error('Search supervisor failed:', response.message)
            searchResults.value = []
        }
    } catch (error) {
        console.error('Search supervisor error:', error)
        searchResults.value = []
    } finally {
        isSearching.value = false
    }
}

const selectSupervisor = (supervisor) => {
    displayValue.value = supervisor.display_text
    showDropdown.value = false
    searchQuery.value = ''
    
    // Emit the selected supervisor data
    emit('supervisor-selected', supervisor)
}
</script>