"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Header from "@/sections/Header";

export default function RegistrationPage() {
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const router = useRouter();

    useEffect(() => {
        if (localStorage.getItem('user-info')) {
            router.push("/add");
        }
    }, []);  //step 2

    async function signUp() {
        let items = { name, password, email };
        // console.warn(items);

        let result = await fetch('http://localhost:8000/api/register', {
            method: 'POST',
            body: JSON.stringify(items),
            headers: {
                "Content-Type": "application/json",
                "Accept": 'application/json'
            }
        });
        result = await result.json();
        localStorage.setItem("user-info", JSON.stringify(result));  //step 1
        // console.warn("result", result);
        router.push('/add');
    }

    return (
        <>
            <Header />
            <div className="col-sm-6 offset-sm-3">
                <h1 className="text-center text-black">Registration</h1>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Enter Name"
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                />
                <br />
                <input
                    type="password"
                    className="form-control"
                    placeholder="Enter Password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                />
                <br />
                <input
                    type="email"
                    className="form-control"
                    placeholder="Enter Email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                />
                <br />
                <button onClick={signUp} className="btn btn-primary">Sign Up</button>
            </div>
        </>
    );
}