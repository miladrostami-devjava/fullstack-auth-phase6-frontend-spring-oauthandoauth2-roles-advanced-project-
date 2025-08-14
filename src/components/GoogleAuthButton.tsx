"use client";

import React from "react";

interface GoogleAuthButtonProps {
    type: "login" | "register"; // برای تمایز بین لاگین و ثبت‌نام
}

const GoogleAuthButton: React.FC<GoogleAuthButtonProps> = ({ type }) => {
    const handleClick = () => {
        window.location.href = "http://localhost:9090/oauth2/authorization/google"; // مسیر OAuth2 در بک‌اند
    };

    return (
        <button
            onClick={handleClick}
            className="bg-blue-600 text-white w-full p-2 rounded mt-4"
        >
            {type === "login" ? "Login with Google" : "Register with Google"}
        </button>
    );
};

export default GoogleAuthButton;
