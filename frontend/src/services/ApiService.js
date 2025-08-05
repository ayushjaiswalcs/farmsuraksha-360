const API_BASE_URL = 'http://localhost:3000/api';

class ApiService {
  async registerUser(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/register-user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to register user');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error registering user:', error);
      throw error;
    }
  }

  async getPlans() {
    try {
      const response = await fetch(`${API_BASE_URL}/plans`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch plans');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching plans:', error);
      throw error;
    }
  }

  async selectPlan(planData) {
    try {
      const response = await fetch(`${API_BASE_URL}/select-plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(planData),
      });
      
      if (!response.ok) {
        throw new Error('Failed to select plan');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error selecting plan:', error);
      throw error;
    }
  }

  async getLegacyKitPreview() {
    try {
      const response = await fetch(`${API_BASE_URL}/legacy-kit-preview`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch legacy kit preview');
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching legacy kit preview:', error);
      throw error;
    }
  }
}

export default new ApiService();