"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/sections/Header";

export default function LoginPage() {
    const router = useRouter();
    useEffect(() => {
        if (localStorage.getItem('user-info')) {
            router.push("/add");
        }
    }, []);
    return (
        <div>
            <Header />
            <h1>Login Page</h1>
            <p>Login form will go here</p>
        </div>
    )
}