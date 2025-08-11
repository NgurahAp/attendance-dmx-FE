export class DashboardService {
  constructor(api) {
    this.api = api;
  }

  async getMemberDashboard() {
    try {
      const response = await this.api.get("/attendance/dashboard");
      return {
        success: true,
        data: response.data,
        message: response.data?.message || "Get member dashboard successfully",
      };
    } catch (error) {
      console.error("Get member dashboard error:", error);

      let errorMessage = "Get member dashboard failed";

      if (error.response?.data?.errors) {
        errorMessage = error.response.data.errors;
      } else if (error.request) {
        errorMessage = "Network error. Please check your connection.";
      } else {
        errorMessage = "An unexpected error occurred";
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
      const response = await this.api.get("/attendance/dashboard/admin");
      return {
        success: true,
        data: response.data,
        message: response.data?.message || "Get admin dashboard successfully",
      };
    } catch (error) {
      console.error("Get admin dashboard error:", error);

      let errorMessage = "Get admin dashboard failed";

      if (error.response?.data?.errors) {
        errorMessage = error.response.data.errors;
      } else if (error.request) {
        errorMessage = "Network error. Please check your connection.";
      } else {
        errorMessage = "An unexpected error occurred";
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
