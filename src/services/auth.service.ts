import API from "../api/axios";
import {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
} from "../types/auth.types";

// Login API
export const loginUser = async (
  data: LoginPayload
): Promise<AuthResponse> => {
  const res = await API.post("/auth/login", data);
  return res.data;
};

// Register API
export const registerUser = async (
  data: RegisterPayload
): Promise<AuthResponse> => {
  const res = await API.post("/auth/register", data);
  return res.data;
};