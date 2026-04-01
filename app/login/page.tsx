"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/sections/Header";


export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (localStorage.getItem('user-info')) {
            router.push("/add");
        }
    }, []);

    async function handleLogin() {
        let items = { email, password }
        // console.warn(email, password)
        let response = await fetch("http://localhost:8000/api/login", {
            method: 'POST',
            body: JSON.stringify(items),
            headers: {
                "content-type": "application/json",
                "Accept": "application/json"
            }
        });
        let result = await response.json();

        if (response.ok) {
            // Login successful
            localStorage.setItem("user-info", JSON.stringify(result));
            router.push("/add");
        } else {
            // Login failed - show error in red box
            setError(result.message || "Login failed");
        }
    }
    return (
        <div>
            <Header />


            <div className="col-sm-6 offset-sm-3">
                <h1 className="text-center">Login Page</h1>
                {error && <div className="alert alert-danger">{error}</div>}
                <input type="text" name="email" placeholder="Email" className="form-control" onChange={(e) => setEmail(e.target.value)} />
                <br />
                <input type="password" name="password" placeholder="Password" className="form-control" onChange={(e) => setPassword(e.target.value)} />
                <br />
                <button className="btn btn-primary" onClick={handleLogin}>Login</button>
            </div>

        </div>
    )
}