"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/sections/Header";

export default function Protected() {
    const router = useRouter();
    useEffect(() => {
        if (localStorage.getItem('user-info')) {
            router.push("/add");
        }
    }, []);
    return (
        <div>
           
        </div>
    )
}