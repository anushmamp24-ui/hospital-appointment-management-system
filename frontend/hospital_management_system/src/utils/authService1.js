import axios from "axios"; // ✅ REQUIRED

const API_URL = "http://localhost:8080/auth";

export const registerPatient = (patientData) => {
  return axios.post(`${API_URL}/register/patient`, patientData);
};