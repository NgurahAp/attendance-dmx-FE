export class timeOffService {
    constructor(api) {
        this.api = api;
    }

    async requestTimeOff(organizationId, formData) {
        try {
            const response = await this.api.post(`/organizations/${organizationId}/time-off`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            return {
                success: true,
                data: response.data,
                message: 'Request time off successful',
            };
        } catch (error) {
            console.error('Request time off error:', error);

            let errorMessage = 'Request time off failed';

            if (error.response?.data?.errors) {
                errorMessage = error.response.data.errors;
            } else if (error.request) {
                errorMessage = 'Network error. Please check your connection.';
            } else {
                errorMessage = 'An unexpected error occurred';
            }

            return {
                success: false,
                error: error.response?.data || error.message,
                message: errorMessage,
            };
        }
    }

    async updateTimeOff(timeOffId, formData) {
        try {
            const response = await this.api.patch(`/time-off/${timeOffId}/status`, formData)
            return {
                success: true,
                data: response.data,
                message: 'Update time off successful',
            };
        } catch (error) {
            console.error('Update time off error:', error);

            let errorMessage = 'Update time off failed';

            if (error.response?.data?.errors) {
                errorMessage = error.response.data.errors;
            } else if (error.request) {
                errorMessage = 'Network error. Please check your connection.';
            } else {
                errorMessage = 'An unexpected error occurred';
            }

            return {
                success: false,
                error: error.response?.data || error.message,
                message: errorMessage,
            };
        }
    }

    async getRequestTimeOff(timeOffId) {
        try {
            const response = await this.api.get(`/time-off/${timeOffId}`);
            return {
                success: true,
                data: response.data,
                message: 'Retrieved request time off successful',
            };
        } catch (error) {
            console.error('Retrieved request time off error:', error);

            let errorMessage = 'Retrieved request time off failed';

            if (error.response?.data?.errors) {
                errorMessage = error.response.data.errors;
            } else if (error.request) {
                errorMessage = 'Network error. Please check your connection.';
            } else {
                errorMessage = 'An unexpected error occurred';
            }

            return {
                success: false,
                error: error.response?.data || error.message,
                message: errorMessage,
            };
        }
    }

    async retrievedTimeOff(organizationId, type) {
        try {
            const response = await this.api.get(`/organizations/${organizationId}/time-off`, {
                params: {
                    type: type,
                },
            });
            return {
                success: true,
                data: response.data,
                message: 'Retrieved time off successful',
            };
        } catch (error) {
            console.error('Request time off error:', error);

            let errorMessage = 'Retrieved time off failed';

            if (error.response?.data?.errors) {
                errorMessage = error.response.data.errors;
            } else if (error.request) {
                errorMessage = 'Network error. Please check your connection.';
            } else {
                errorMessage = 'An unexpected error occurred';
            }

            return {
                success: false,
                error: error.response?.data || error.message,
                message: errorMessage,
            };
        }
    }

    async createTimeOffPolicies(organizationId, formData) {
        try {
            const response = await this.api.post(`/organizations/${organizationId}/time-off-policies`, formData);
            return {
                success: true,
                data: response.data,
                message: 'Retrieved time off successful',
            };
        } catch (error) {
            console.error('Request time off error:', error);

            let errorMessage = 'Retrieved time off failed';

            if (error.response?.data?.errors) {
                errorMessage = error.response.data.errors;
            } else if (error.request) {
                errorMessage = 'Network error. Please check your connection.';
            } else {
                errorMessage = 'An unexpected error occurred';
            }

            return {
                success: false,
                error: error.response?.data || error.message,
                message: errorMessage,
            };
        }
    }
}

export const useTimeOffService = () => {
    const { $api } = useNuxtApp();
    return new timeOffService($api);
};
