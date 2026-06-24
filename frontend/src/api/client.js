import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    if (!config.headers) {
      config.headers = {};
    }
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

client.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export const auth = {
  register: (name, email, password) =>
    client.post('/auth/register', { name, email, password }),
  login: (email, password) =>
    client.post('/auth/login', { email, password }),
};

export const meetings = {
  getAll: () => client.get('/meetings'),
  getById: (id) => client.get(`/meetings/${id}`),
  create: (title, transcript, summary, actionItems, decisions, followUpEmail) =>
    client.post('/meetings', {
      title,
      transcript,
      summary,
      actionItems,
      decisions,
      followUpEmail,
    }),
  delete: (id) => client.delete(`/meetings/${id}`),
};

export const ai = {
  summarize: (transcript) =>
    client.post('/ai/summarize', { transcript }),
};

export default client;
