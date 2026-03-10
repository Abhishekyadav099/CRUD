import api from "./api";

const departmentService = {
  getAll: async () => {
    const response = await api.get("/departments");
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/departments/${id}`);
    return response.data;
  },

  create: async (payload) => {
    const response = await api.post("/departments", payload);
    return response.data;
  },

  update: async (id, payload) => {
    const response = await api.put(`/departments/${id}`, payload);
    return response.data;
  },

  remove: async (id) => {
    await api.delete(`/departments/${id}`);
  }
};

export default departmentService;
