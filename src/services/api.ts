import axios from 'axios';

// Instância base do axios para a API externa pública (sem backend próprio).
export const api = axios.create({
  baseURL: 'https://api.sampleapis.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});
