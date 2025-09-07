export class OrganizationService {
  constructor(api) {
    this.api = api;
  }

  async getInvitation(code) {
    try {
      const response = await this.api.get(`/invitations/${code}`);
      return {
        success: true,
        data: response.data,
        message: response.data?.message,
      };
    } catch (error) {
      console.error("Invitation details retrieved error:", error);

      let errorMessage = "Invitation details retrieved failed";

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

  async acceptInvitation(code) {
    try {
      const response = await this.api.post(`/invitations/${code}`);
      return {
        success: true,
        data: response.data,
        message: response.data?.message || "Successfully join organization",
      };
    } catch (error) {
      console.error("Join organization error:", error);

      let errorMessage = "Join Organization failed";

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

  async inviteMember(organizationId, formData) {
    try {
      const response = await this.api.post(`/organizations/${organizationId}/invite`, formData);
      return {
        success: true,
        data: response.data,
        message: 'Invite member successful',
      }
    } catch (error) {
      console.error('Invite member error:', error)

      let errorMessage = 'Invite member failed';

      if (error.response?.data?.errors) {
        errorMessage = error.response.data.errors;
      } else if (error.request) {
        errorMessage = 'Network error. Please check your connection.';
      } else {
        errorMessage = 'An unexpected error occurred'
      }

      return {
        success: false,
        error: error.response?.data || error.message,
        message: errorMessage,
      }
    }
  }

  async getOrganization(page, size) {
    try {
      const response = await this.api.get('/organizations', {
        params: {page, size}
      });
      return {
        success: true,
        data: response.data,
        message: 'Get organization successful'
      }
    } catch (error) {
      console.error('Get organization error', error);

      let errorMessage = 'Get organization failed';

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
      }
    }
  }

  async updateOrganization(organizationId, formData) {
    try {
      const response = await this.api.put(`/organizations/${organizationId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return {
        success: true,
        data: response.data,
        message: 'Update organization succesful'
      }
    } catch (error) {
      console.error('Update organization error', error);

      let errorMessage = 'Update organization failed';

      if (error.response?.data?.errors) {
        errorMessage = error.response.data.errors;
      } else if (error.request) {
        errorMessage = 'Network error. Please check your connection.';
      } else {
        errorMessage = 'An unexpected error occurred';
      }

      return {
        success: true,
        error: error.response?.data || error.message,
        message: errorMessage,
      }
    }
  }
}

export const useOrganizationService = () => {
  const { $api } = useNuxtApp();
  return new OrganizationService($api);
};
