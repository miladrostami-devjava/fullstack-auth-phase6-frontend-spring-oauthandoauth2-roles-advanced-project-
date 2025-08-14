"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Container from "@/components/Container";
import PasswordInput from "@/components/PasswordInput";
import { isValidPassword } from "@/utility/validationUtil";

export default function ResetPasswordEmailPage() {
    const [newPassword, setNewPassword] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get("token");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValidPassword(newPassword)) {
            setError("Password does not meet criteria");
            return;
        }
        try {
            const response = await fetch("http://localhost:9090/api/auth/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, newPassword }),
            });
            if (!response.ok) {
                throw new Error(await response.text());
            }
            setMessage("Password changed successfully.");
            setTimeout(() => router.push("/login"), 3000);
        } catch (err: any) {
            setError(err.message || "An error occurred");
        }
    };

    return (
        <Container>
            <div className="max-w-sm mx-auto mt-20 bg-white p-6 rounded shadow">
                <h1 className="text-xl mb-4 font-bold">Reset Password</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <PasswordInput
                        type="password"
                        placeholder="New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        label="New Password"
                        name="newPassword"
                    />
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                    <button className="bg-green-600 text-white w-full p-2 rounded">Reset Password</button>
                </form>
                {message && <p className="text-green-500 mt-2">{message}</p>}
            </div>
        </Container>
    );
}