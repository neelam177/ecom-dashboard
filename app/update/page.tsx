"use client";
import Header from "@/sections/Header";
import Protected from "@/sections/Protected";
export default function UpdateProductPage() {
    return (
        <div>
            <Protected>
                <Header />
                <h1>Update Product</h1>
                <p>Update product form will go here</p>
            </Protected>
        </div>
    )
}