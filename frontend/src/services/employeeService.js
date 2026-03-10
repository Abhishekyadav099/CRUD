import api from "./api";

const employeeService = {
  getAll: async (params) => {
    const response = await api.get("/employees", { params });
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/employees/${id}`);
    return response.data;
  },

  create: async (payload) => {
    const response = await api.post("/employees", payload);
    return response.data;
  },

  update: async (id, payload) => {
    const response = await api.put(`/employees/${id}`, payload);
    return response.data;
  },

  remove: async (id) => {
    await api.delete(`/employees/${id}`);
  }
};

export default employeeService;
