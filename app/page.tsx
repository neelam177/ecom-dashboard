"use client";
import Header from "@/sections/Header";
import Protected from "@/sections/Protected";
import ProdctList from "@/sections/ProdctList";
export default function Home() {
  return (
    <div>
      <Protected >
        <ProdctList />
      </Protected>
    </div>
  );
}
