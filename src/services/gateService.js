// src/services/gateService.js
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/gates";

export const getGates = () => axios.get(API_BASE_URL);
