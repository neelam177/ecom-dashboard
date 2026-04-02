// "use client"
import React from 'react'
import Header from "@/sections/Header";
import { useState, useEffect } from 'react';
import { Table } from 'react-bootstrap';
import Image from 'next/image';
interface Product {
    id: number;
    name: string;
    price: string;
    description: string;
    file_path?: string;
}

const ProdctList = () => {
    const [data, setData] = useState<Product[]>([]);

    useEffect(() => {
        async function fetchData() {
            // try {
            let response = await fetch("http://localhost:8000/api/list");
            let result = await response.json();
            setData(result);
            // console.warn(result);
            // } catch (error) {
            //     console.error("Error fetching data:", error);
            // }
        }
        fetchData();
    }, []);

    console.warn("result", data);
    function deleteOperation() {

    }
    return (
        <div>
            <Header />
            <h1 className='text-center'>Product List</h1>
            <table className="table container">
                <thead>
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">Name</th>
                        <th scope="col">Price</th>
                        <th scope="col">Description</th>
                        <th scope="col">Image</th>
                        <th scope="col">Operations</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((item, index) => (
                        <tr key={index}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.price}</td>
                            <td>{item.description}</td>
                            <td>
                                {item.file_path ? (
                                    <img
                                        src={`http://localhost:8000/storage/${item.file_path}`}
                                        alt="Product Image"
                                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                                    // onError={(e) => {
                                    //     console.error("Image failed to load:", `http://localhost:8000/${item.file_path}`);
                                    //     e.currentTarget.style.display = 'none';
                                    // }}
                                    />
                                ) : (
                                    <span>No Image</span>
                                )}
                            </td>
                            <td><span className='bg-[#a90b0b] text-[#fff] p-1.5 rounded-[6px] cursor-pointer' onClick={() => deleteOperation(item.id)}>Delete</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ProdctList