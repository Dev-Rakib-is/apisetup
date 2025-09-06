import api from "../apisetup/api";

// Login user (patient or doctor)
export const loginUser = async ({ email, password, role }) => {
  const res = await api.post("/auth/login", { email, password, role });
  return res.data; // { token, user }
};

// Register patient
export const registerPatient = async ({ name, email, password, photo_url }) => {
  const res = await api.post("/auth/register/patient", { name, email, password, photo_url });
  return res.data;
};

// Register doctor
export const registerDoctor = async ({ name, email, password, specialization, photo_url }) => {
  const res = await api.post("/auth/register/doctor", { name, email, password, specialization, photo_url });
  return res.data;
};

// Fetch doctors list
export const getDoctors = async ({ page = 1, limit = 10, search = "", specialization = "" }) => {
  const res = await api.get("/doctors", { params: { page, limit, search, specialization } });
  return res.data; // { doctors: [...], totalPages, currentPage }
};

// Fetch specializations
export const getSpecializations = async () => {
  const res = await api.get("/specializations");
  return res.data; // ["Cardiologist", "Dentist", ...]
};

// Book appointment
export const bookAppointment = async ({ doctorId, date }) => {
  const res = await api.post("/appointments", { doctorId, date });
  return res.data;
};
