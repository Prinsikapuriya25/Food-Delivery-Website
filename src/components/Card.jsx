import React from "react";
import image1 from "../assets/image1.avif";
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { AddItem } from "../redux/cartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

function Card({ name, id, image, price, type }) {
  
  let dispatch = useDispatch();

  return (
    <div className="w-[280px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-green-300 cursor-pointer">
      <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
        <img src={image} alt="" className="object-cover" />
      </div>

      <div className="text-2xl font-semibold">{name}</div>

      <div className="w-full flex justify-between items-center">
        <div className="text-lg font-bold text-green-500">Rs. {price}</div>
        <div className="flex justify-center items-center gap-2 text-green-500 text-lg font-semibold">
          {type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}
          <span>{type}</span>
        </div>
      </div>
      <button
        className="w-full p-3 rounded-lg bg-green-500 text-white hover:bg-green-400 transition-all"
        onClick={() =>
          {dispatch(
            AddItem({ id: id, name: name, image: image, price: price, qty: 1 })
          );
          toast.success(`${name} added`)}
        }
      >
        Add to Cart
      </button>
    </div>
  );
}

export default Card;
