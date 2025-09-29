import api from "./client"; // or wherever your api instance is

export const fetchPendingStaff = () => api.get("/auth/pending-staff");
export const approveStaff = (id) => api.post(`/auth/approve-staff/${id}`);
