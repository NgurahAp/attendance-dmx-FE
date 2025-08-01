export class AuthService {
  constructor(api) {
    this.api = api;
  }

  async registerAdmin(formData) {
    try {
      const response = await this.api.post("/admin/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      return {
        success: true,
        data: response.data,
        message: "Registration successful",
      };
    } catch (error) {
      console.error("Registration error:", error);

      // Handle different types of errors
      let errorMessage = "Registration failed";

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

  async verifyEmail(token) {
    try {
      const response = await this.api.post(`/verify-email/${token}`);
      return {
        success: true,
        data: response.data,
        message: response.data?.message || "Email verified successfully",
      };
    } catch (error) {
      console.error("Email verification error:", error);

      let errorMessage = "Email verification failed";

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

  async resendVerification(email) {
    try {
      const response = await this.api.post("/resend-verification", { email });
      return {
        success: true,
        data: response.data,
        message:
          response.data?.message || "Verification email sent successfully",
      };
    } catch (error) {
      console.error("Resend verification error:", error);

      let errorMessage = "Failed to resend verification email";

      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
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

  async createPassword(userId, password) {
      try {
      const response = await this.api.post(`/updatePassword/${userId}`, password);
      return {
        success: true,
        data: response.data,
        message: "Create Password successful",
      };
    } catch (error) {
      console.error("Create Password error:", error);

      let errorMessage = "Create Password failed";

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

  async login(credentials) {
    try {
      const response = await this.api.post("/login", credentials);
      
      const token = useCookie('auth-token', {maxAge: 60 * 60 * 24});
      token.value = response.data.data.session_key;

      return {
        success: true,
        data: response.data,
        message: "Login successful",
      };
    } catch (error) {
      console.error("Login error:", error);

      let errorMessage = "Login failed";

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

export const useAuthService = () => {
  const { $api } = useNuxtApp();
  return new AuthService($api);
};
