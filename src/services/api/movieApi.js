import api from './axios';

// Konfigurasi endpoint
const ENDPOINT = '/movies';

export const movieApi = {
  // MENGAMBIL SEMUA DATA (GET)
  getAll: async () => {
    return await api.get(ENDPOINT);
  },

  // MENAMBAH DATA BARU (ADD)
  add: async (newMovie) => {
    return await api.post(ENDPOINT, newMovie);
  },

  // MENGUBAH DATA (UPDATE)
  update: async (id, updatedMovie) => {
    return await api.put(`${ENDPOINT}/${id}`, updatedMovie);
  },

  // MENGHAPUS DATA (DELETE)
  remove: async (id) => {
    return await api.delete(`${ENDPOINT}/${id}`);
  }
};
