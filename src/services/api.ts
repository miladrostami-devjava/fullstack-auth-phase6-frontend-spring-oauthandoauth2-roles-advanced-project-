/*
import axios from "axios";


const API = axios.create(
    {baseURL :"http://localhost:9090/api"},
);

export const register = async (data:{username:string;password:string})=>{
    return API.post("/auth/register",data);
}

export const login = async (data:{username:string;password:string})=>{
    return API.post("/auth/login",data);
}
export const getProfile = async (token: string) => {
    return API.get("/user/profile", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
};*/


import axios, { AxiosResponse } from "axios";

const API = axios.create({
    baseURL: "http://localhost:9090/api",
});

// ثبت‌نام
export const register = async (data: { username: string; password: string }): Promise<AxiosResponse<any>> => {
    return API.post("/auth/register", data);
}

// ورود
export const login = async (data: { username: string; password: string }): Promise<AxiosResponse<any>> => {
    return API.post("/auth/login", data);
}

// دریافت پروفایل با استفاده از JWT ذخیره شده
export const getProfile = async (): Promise<AxiosResponse<any>> => {
    const token = typeof window !== "undefined" ? localStorage.getItem("jwt") : null;
    return API.get("/user/profile", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
};
