"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function OAuthCallbackPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    useEffect(() => {
        const token = searchParams.get("token");
        const error = searchParams.get("error");

        if (token) {
            localStorage.setItem("jwt", token);
            router.push("/profile");
        } else if (error) {
            router.push("/login?error=oauth_failed");
        } else {
            router.push("/login?error=unknown");
        }
    }, [searchParams, router]);

    return (
        <div className="flex items-center justify-center min-h-screen">
            <p>Processing Google login...</p>
        </div>
    );
}