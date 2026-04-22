import { createApiClient } from '@best-academy/api-client';

// We mock the token getters for now or grab from localStorage
export const apiClient = createApiClient('http://localhost:3001/api');

// In a real app we'd call configureAuth here or in a dedicated provider
