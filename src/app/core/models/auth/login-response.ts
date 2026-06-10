export interface LoginResponse {
  status: number;
  message: string;
  data: LoginData;
}

export interface LoginData {
  token: string;
  username: string;
  role: string;
}