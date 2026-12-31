import { apiClient } from "../lib/apiClient";
import type { LoginData, RegisterData, User } from "../types/user";

export function register(data: RegisterData){
    return apiClient<User>('/register', {method: 'POST', body: data})
}

export function login(data: LoginData){
    return apiClient<{ user: User; token: string }>('/login', {method: 'POST', body: data})
}