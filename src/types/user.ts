export interface User {
    id: number,
    role?: 'admin'|'manager'|'staff'|'customer',
    name: string,
    email: string,
    email_verified_at?: string | null,
    created_at: string,
    updated_at: string
}

export interface RegisterData {
    name: string,
    email: string,
    password:string
}

export interface LoginData {
    email: string,
    password: string
}

