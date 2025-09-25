export class AttendanceService {
  constructor(api) {
    this.api = api;
  }

  async postAttendance(organizationMemberId, request) {
    try {
      const response = await this.api.post(
        `/attendance/${organizationMemberId}`,
        request,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      return {
        success: true,
        data: response.data,
        message: "Post Attendance successful",
      };
    } catch (error) {
      console.error("Post Attendance error:", error);

      let errorMessage = "Post Attendance failed";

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

  async updateAttendance(organizationMemberId, formData) {
    try {
      const response = await this.api.put(
        `/admin/attendance/${organizationMemberId}`,
        formData
      );
      return {
        success: true,
        data: response.data,
        message: "Update Attendance successful",
      };
    } catch (error) {
      console.error("Update Attendance error:", error);

      let errorMessage = "Update Attendance failed";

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

export const useAttendanceService = () => {
  const { $api } = useNuxtApp();
  return new AttendanceService($api);
};
