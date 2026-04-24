"use client";
import { useState } from "react";

const categories = ["All", "Home Decor", "Jewelry", "Fashion"];

export default function CategoryFilter() {
  const [active, setActive] = useState("All");

  return (
    <div className="flex justify-center gap-3 flex-wrap py-4">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setActive(cat)}
          className={`px-4 py-2 rounded-full border $ {
            active === cat ? "bg-indigo-600 text-white" : "bg-white"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}