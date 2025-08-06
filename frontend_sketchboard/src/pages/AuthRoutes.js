import React, { useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import useAuth from "@/hooks/useAuth";
import { message } from "antd";
import { CgNametag } from "react-icons/cg";

export const AuthRoute = () => {
    const { token, apiurl, isAuthLoading } = useAuth();
    const [isLoading, setIsLoading] = useState(true);
    const [isValidToken, setIsValidToken] = useState(null);
    const navigate = useNavigate();

    const verifyToken = async (token) => {
        try {
            const response = await fetch(`${apiurl}/verify-token/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ token }),
            });

            if (!response.ok) throw new Error("Failed to verify token");

            const data = await response.json();
            return data.valid;
        } catch (error) {
            if (
                error.name === "AbortError" ||
                error.message === "Failed to fetch" ||
                error.message.includes("NetworkError")
            ) {
                message.error("Server is down. Try again later.");
                return "server-down";
            } else {
                return false;
            }
        }
    };

    useEffect(() => {
        const checkTokenValidity = async () => {
            if (!isAuthLoading) {
                if (token && token !== "undefined" && token !== "null") {
                    const result = await verifyToken(token);
                    if (result === "server-down") {
                        navigate("/server-down");
                        return;
                    }
                    setIsValidToken(result);
                } else {
                    setIsValidToken(false);
                }
                setIsLoading(false);
            }
        };

        checkTokenValidity();
    }, [token, isAuthLoading]);



    if (isLoading || isValidToken === null) return null;

    if (!isValidToken) {
        console.log("Redirecting to login because token is invalid");
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;

};