"use client";
import { Navbar, Nav, NavDropdown } from "react-bootstrap";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface User {
    name: string;
    // Add other user properties as needed
}

export default function Header() {
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        const userInfo = localStorage.getItem('user-info');
        console.warn()
        if (userInfo) {
            setUser(JSON.parse(userInfo));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user-info');
        setUser(null);
        router.push('/registration');
    };

    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark">
                <Navbar.Brand href="/home" className="px-4">Navbar</Navbar.Brand>
                <Nav className="me-auto space-x-[20px]">
                    {
                        user ?
                            <>
                                <Link href="/" className="no-underline !no-underline">Product List</Link>
                                <Link href="/add" className="no-underline !no-underline">Add product</Link>
                                <Link href="/update" className="no-underline !no-underline">Update product</Link>
                                {/* <Link href="/delete" className="no-underline">Delete product</Link> */}
                            </>
                            :
                            <>
                                <Link href="/login" className="no-underline !no-underline">Login</Link>
                                <Link href="/registration" className="no-underline !no-underline">Registration</Link>
                            </>
                    }
                </Nav>
                {user && (
                    <Nav className="px-4">
                        <NavDropdown title={user.name || 'User'}>
                            <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                )}
            </Navbar>
        </>
    )
}

// onClick={handleLogout}