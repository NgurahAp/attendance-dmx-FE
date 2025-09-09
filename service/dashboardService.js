export class DashboardService {
    constructor(api) {
        this.api = api;
    }

    async getMemberDashboard() {
        try {
            const response = await this.api.get('/attendance/dashboard');
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get member dashboard successfully',
            };
        } catch (error) {
            console.error('Get member dashboard error:', error);

            let errorMessage = 'Get member dashboard failed';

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

    async getAttendanceDashboard(organizationId, page = 1, size = 5, date) {
        try {
            const response = await this.api.get(`/admin/attendance/${organizationId}`, {
                params: { page, size, date },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get attendance dashboard successfully',
            };
        } catch (error) {
            console.error('Get attendance dashboard error:', error);

            let errorMessage = 'Get attendance dashboard failed';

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

    async getAdminDashboard() {
        try {
            const response = await this.api.get('/admin/dashboard');
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get admin dashboard successfully',
            };
        } catch (error) {
            console.error('Get admin dashboard error:', error);

            let errorMessage = 'Get admin dashboard failed';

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

    async getTimeOffDashboard(organizationId, page = 1, size = 3, type, q) {
        try {
            const response = await this.api.get(`/admin/time-offs/${organizationId}`, {
                params: { page, size, type, q },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get time off dashboard successfully',
            };
        } catch (error) {
            console.error('Get time off dashboard error:', error);

            let errorMessage = 'Get time off dashboard failed';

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

    async getBalanceDashboard(organizationId, page = 1, size = 3, q) {
        try {
            const response = await this.api.get(`/admin/time-off-balances/${organizationId}`, {
                params: { page, size, q },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get balance dashboard successfully',
            };
        } catch (error) {
            console.error('Get balance dashboard error:', error);

            let errorMessage = 'Get balance dashboard failed';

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

    async getDetailTimeOff(organizationId, organizationMemberId) {
        try {
            const response = await this.api.get(`/admin/time-offs/${organizationId}/${organizationMemberId}`);
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get detail time off success',
            };
        } catch (error) {
            console.error('Get detail time off error:', error);

            let errorMessage = 'Get detail time off failed';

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

    async getReportDashboard(organizationId, page = 1, size = 3, start_date, end_date) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}/report`, {
                params: { page, size, start_date, end_date },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get report dashboard successfull',
            };
        } catch (error) {
            console.error('Get report dashboard error:', error);

            let errorMessage = 'Get report dashboard failed';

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

    async getDetailEmployeeReportDashboard(organizationId, organizationMemberId, page = 1, size = 3, start_date, end_date) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}/report/${organizationMemberId}`, {
                params: { page, size, start_date, end_date },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get report dashboard successfull',
            };
        } catch (error) {
            console.error('Get report dashboard error:', error);

            let errorMessage = 'Get report dashboard failed';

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

    async getEmployeesDashboard(organizationId, page = 1, size = 3) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}`, {
                params: { page, size },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get employee successfull',
            };
        } catch (error) {
            console.error('Get employee error:', error);

            let errorMessage = 'Get employee failed';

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

    async getEmployeesDashboard(organizationId, page = 1, size = 3) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}`, {
                params: { page, size },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get employee successfull',
            };
        } catch (error) {
            console.error('Get employee error:', error);

            let errorMessage = 'Get employee failed';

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

    async getEmployeesInvitationDashboard(organizationId, page = 1, size = 3) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}/invitations`, {
                params: { page, size },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get employee invitations successfull',
            };
        } catch (error) {
            console.error('Get employee invitations error:', error);

            let errorMessage = 'Get employee invitations failed';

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

    async getEmployeesDetailDashboard(organizationId, organizationMemberId) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}/${organizationMemberId}`);
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Get employee detail successfull',
            };
        } catch (error) {
            console.error('Get employee detail error:', error);

            let errorMessage = 'Get employee detail failed';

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

    async updateEmployeeDetail(organizationId, organizationMemberId, formData) {
        try {
            const response = await this.api.put(`/admin/employee/${organizationId}/${organizationMemberId}`, formData);
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Update employee detail successfull',
            };
        } catch (error) {
            console.error('Update employee detail error:', error);

            let errorMessage = 'Update employee detail failed';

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

    async exportEmployeesReport(organizationId, page, size, start_date, end_date) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}/report/export`, {
                params: { page, size, start_date, end_date },
                responseType: 'blob',
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Export employee report successfull',
            };
        } catch (error) {
            console.error('Export employee report error:', error);

            let errorMessage = 'Export employee report failed';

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

    async exportEmployeeReport(organizationId, organizationMemberId, page, size, start_date, end_date) {
        try {
            const response = await this.api.get(`/admin/employee/${organizationId}/report/${organizationMemberId}/export`, {
                params: { page, size, start_date, end_date },
                responseType: 'blob',
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Export employee report successfull',
            };
        } catch (error) {
            console.error('Export employee report error:', error);

            let errorMessage = 'Export employee report failed';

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

    async searchSupervisor(organizationId, organizationMemberId, q) {
        try {
            const response = await this.api.get(`/admin/search/supervisor/${organizationId}/${organizationMemberId}`, {
                params: { q },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Search supervisor successfull',
            };
        } catch (error) {
            console.error('Search supervisor error:', error);

            let errorMessage = 'Search supervisor failed';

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

    async deleteEmployee(organizationId, organizationMemberId) {
        try {
            const response = await this.api.delete(`/admin/employee/${organizationId}/${organizationMemberId}`);
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Delete Employee successfull',
            };
        } catch (error) {
            console.error('Delete Employee error:', error);

            let errorMessage = 'Delete Employee failed';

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

    async searchTimeOff(organizationId, organizationMemberId, q) {
        try {
            const response = await this.api.get(`/admin/search/time-off/${organizationId}/${organizationMemberId}`, {
                params: { q },
            });
            return {
                success: true,
                data: response.data,
                message: response.data?.message || 'Search supervisor successfull',
            };
        } catch (error) {
            console.error('Search supervisor error:', error);

            let errorMessage = 'Search supervisor failed';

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

export const useDashboardService = () => {
    const { $api } = useNuxtApp();
    return new DashboardService($api);
};
