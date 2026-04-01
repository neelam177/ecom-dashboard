"use client";
import Header from "@/sections/Header";
import Protected from "@/sections/Protected";
import { useState } from "react";

export default function AddProductPage() {
    const [name, setName] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");

    async function addProduct() {
        console.warn(name, file, price, description);
        const formData = new FormData();
        formData.append('name', name);  //1st is the key name and 2nd is the state name always remember

        if (file) {
            formData.append('file', file);
        }
        formData.append('price', price);
        formData.append('description', description);

        let result = await fetch('http://localhost:8000/api/addProduct', {
            method: 'POST',
            body: formData
        });

        if (result.ok) {
            alert("Data has been saved");
            // // Reset form
            setName("");
            setFile(null);
            setPrice("");
            setDescription("");
        }
        else {
            alert("Error saving data");
        }
    }

    return (
        <div>
            <Protected>
                <Header />
                <div className="col-sm-6 offset-sm-3">
                    <br />
                    <input type="text" className="form-control" placeholder="Name" onChange={(e) => setName(e.target.value)} value={name} />
                    <br />
                    <input type="file" className="form-control" placeholder="file" onChange={(e) => setFile(e.target.files![0])} />
                    <br />
                    <input type="text" className="form-control" placeholder="price" onChange={(e) => setPrice(e.target.value)} value={price} />
                    <br />
                    <input type="text" className="form-control" placeholder="description" onChange={(e) => setDescription(e.target.value)} value={description} />
                    <br />
                    <div className="items-center text-center">
                        <button className="btn btn-primary" onClick={addProduct}>Add Products</button>
                    </div>
                </div>
            </Protected>
        </div>
    )
}