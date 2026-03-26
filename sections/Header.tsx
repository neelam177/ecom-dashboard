"use client";
import { Navbar, Nav } from "react-bootstrap";
import Link from "next/link";
export default function Header() {
    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark">
                <Navbar.Brand href="#home" className="px-4">Navbar</Navbar.Brand>
                <Nav className="me-auto space-x-[20px]">
                    {
                        localStorage.getItem('user-info') ?
                            <>
                                <Link href="/add" className="no-underline !no-underline">Add product</Link>
                                <Link href="/update" className="no-underline !no-underline">Update product</Link>
                                {/* <Link href="/delete" className="no-underline !no-underline">Delete product</Link> */}
                            </>
                            :
                            <>
                                <Link href="/login" className="no-underline !no-underline">Login</Link>
                                <Link href="/registration" className="no-underline !no-underline">Registration</Link>
                            </>
                    }
                </Nav>
            </Navbar>
        </>
    )
}
