"use client";
import { Product } from "@/src/generated/prisma/client";
import React from "react";
import { useStore } from "@/src/store";

type AddProductButtonProps = {
  product: Product;
};

const AddProductButton = ({ product }: AddProductButtonProps) => {
  const { addToOrder } = useStore();
  return (
    <button
      onClick={() => addToOrder(product)}
      type="button"
      className="bg-indigo-600 hover:bg-indigo-500 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer "
    >
      Agregar
    </button>
  );
};

export default AddProductButton;
