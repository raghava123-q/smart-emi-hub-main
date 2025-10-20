const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Helper function to get auth token
const getAuthToken = () => localStorage.getItem('token');

// Helper function for API calls
async function apiCall(endpoint: string, options: RequestInit = {}) {
  const token = getAuthToken();
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || 'Request failed');
  }

  return response.json();
}

// Auth API
export const authAPI = {
  async login(email: string, password: string) {
    const data = await apiCall('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return data;
  },

  async register(name: string, email: string, password: string) {
    const data = await apiCall('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    
    if (data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return data;
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // Also clear any other auth-related data
    localStorage.clear(); // Optional: clears all localStorage
  },

  async getCurrentUser() {
    return apiCall('/api/auth/me');
  },
};

// Loans API
export const loansAPI = {
  async getAll() {
    const data = await apiCall('/api/loans');
    return data.loans || [];
  },

  async getOne(id: string) {
    const data = await apiCall(`/api/loans/${id}`);
    return data.loan;
  },

  async create(loanData: {
    loan_name: string;
    principal_amount: number;
    interest_rate: number;
    tenure_months: number;
    start_date: string;
    emi_amount: number;
  }) {
    const data = await apiCall('/api/loans', {
      method: 'POST',
      body: JSON.stringify(loanData),
    });
    return data.loan;
  },

  async update(id: string, loanData: { loan_name?: string; status?: string }) {
    return apiCall(`/api/loans/${id}`, {
      method: 'PUT',
      body: JSON.stringify(loanData),
    });
  },

  async delete(id: string) {
    return apiCall(`/api/loans/${id}`, {
      method: 'DELETE',
    });
  },
};