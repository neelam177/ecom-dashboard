"use client";
import { useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

interface ProtectedProps {
    children: ReactNode;
}

export default function Protected({ children }: ProtectedProps) {
    const router = useRouter();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem('user-info')) {
            router.push("/registration");
        } else {
            setIsReady(true);
        }
    }, [router]);

    if (!isReady) return null; // prevent flicker

    return <>{children}</>;
}