"use client";

import React, { useState, useEffect } from "react";
import { login } from "@/services/api";
import { useRouter, useSearchParams } from "next/navigation";
import Container from "@/components/Container";
import { isValidPassword } from "@/utility/validationUtil";
import PasswordInput from "@/components/PasswordInput";
import GoogleAuthButton from "@/components/GoogleAuthButton";

type FormErrors = { username?: string; password?: string };

export default function LoginPage() {
    const [form, setForm] = useState({ username: "", password: "" });
    const [errors, setErrors] = useState<FormErrors>({});
    const [oauthError, setOauthError] = useState("");
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (searchParams.get("error") === "oauth_failed") {
            setOauthError("Google authentication failed. Please try again.");
        }
    }, [searchParams]);

    const validationForm = () => {
        const newError: FormErrors = {};
        if (!form.username.trim()) newError.username = "Username is required";
        if (!form.password) newError.password = "Password is required";
        else if (!isValidPassword(form.password)) newError.password = "Password does not meet criteria";
        setErrors(newError);
        return Object.keys(newError).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validationForm()) return;
        try {
            const response = await login(form);
            const token = response.data.token;
            localStorage.setItem("jwt", token);
            router.push("/profile");
        } catch (error) {
            console.error("Login failed:", error);
        }
    };

    return (
        <Container>
            <div className="max-w-sm mx-auto mt-20 bg-white p-6 rounded shadow">
                <h1 className="text-xl mb-4 font-bold">Login</h1>
                {oauthError && <p className="text-red-500 text-sm mb-4">{oauthError}</p>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        placeholder="Username"
                        className="w-full p-2 border rounded"
                        value={form.username}
                        onChange={(e) => setForm({ ...form, username: e.target.value })}
                    />
                    {errors.username && <p className="text-red-500 text-sm">{errors.username}</p>}
                    <PasswordInput
                        type="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        label="Password"
                        name="password"
                    />
                    {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
                    <button className="bg-green-600 text-white w-full p-2 rounded">Login</button>
                </form>
                <GoogleAuthButton type="login" />
                <p className="text-center mt-4">
                    <a href="/forgot-password" className="text-blue-600">Forgot your password?</a>
                </p>
                <p className="text-center mt-2">
                    <a href="/forgot-password-email" className="text-blue-600">Reset password via Email</a>
                </p>
            </div>
        </Container>
    );
}