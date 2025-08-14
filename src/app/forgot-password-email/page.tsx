"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/Container";
import { isValidEmail } from "@/utility/validationUtil";

export default function ForgotPasswordEmailPage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValidEmail(email)) {
            setError("Invalid email format");
            return;
        }
        try {
            const response = await fetch("http://localhost:9090/api/auth/forgot-password-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            if (!response.ok) {
                throw new Error(await response.text());
            }
            setMessage("Reset link sent to your email.");
            setTimeout(() => router.push("/login"), 3000);
        } catch (err: any) {
            setError(err.message || "An error occurred");
        }
    };

    return (
        <Container>
            <div className="max-w-sm mx-auto mt-20 bg-white p-6 rounded shadow">
                <h1 className="text-xl mb-4 font-bold">Reset Password via Email</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full p-2 border rounded"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <button className="bg-blue-600 text-white w-full p-2 rounded">Send Reset Link</button>
                </form>
                {message && <p className="text-green-500 mt-2">{message}</p>}
            </div>
        </Container>
    );
}