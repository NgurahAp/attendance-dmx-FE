export class AuthService {
    constructor(api) {
        this.$api = api;
    }

    async registerAdmin(formData) {
        try {
            const response = await this.$api.post("/admin/register", formData, {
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

    async login(credentials) {
        try {
            const response = await this.$api.post("/admin/login", credentials);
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
