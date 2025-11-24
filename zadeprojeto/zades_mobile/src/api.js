import axios from 'axios';

// URL base da API do backend
// A URL abaixo é a URL pública temporária do backend que está rodando na porta 5000
const API_BASE_URL = 'https://5000-ihesiclcsxywssmj63w53-47fe4498.manusvm.computer';

const api = axios.create({
  baseURL: API_BASE_URL,
  // Configurações adicionais, como headers, podem ser adicionadas aqui
});

export default api;
