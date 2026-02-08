import React from "react";
import Nav from "../components/Nav";
import Categories from "../Category";
import Card from "../components/Card";
import { food_items } from "../food";
import { useState } from "react";
import { dataContext } from "../context/UserContext";
import { useContext } from "react";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";
import { MdOutlineNoFood } from "react-icons/md";
import { GiEmptyWoodBucket } from "react-icons/gi";
import { toast } from "react-toastify";

const Home = () => {
  let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);

  function filter(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCate(newList);
    }
  }

  let items = useSelector((state) => state.cart);

  let subtotal = items.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );
  let deliveryFee = 20;
  let Taxes = (subtotal * 0.5) / 100;
  let total = Math.floor(subtotal + deliveryFee + Taxes);

  return (
    <div className="w-full min-h-screen bg-slate-100">
      <Nav />
      {!input ? (
        <div className="flex flex-wrap justify-center items-center gap-6 w-[100%]">
          {Categories.map((item) => {
            return (
              <div
                className="w-[140px] h-[150px] bg-white flex flex-col gap-5 p-5 justify-center items-center text-[20px] font-semibold text-gray-600 rounded-lg shadow-md hover:bg-green-200 cursor-pointer transition-all duration-200 "
                onClick={() => filter(item.name)}
              >
                {item.icon}
                {item.name}
              </div>
            );
          })}
        </div>
      ) : null}

      <div className="flex w-full flex-wrap gap-5 justify-center items-center pt-8 pb-8  ">
        {cate.length>1?cate.map((item) => (
          <Card
            name={item.food_name}
            id={item.id}
            image={item.food_image}
            price={item.price}
            type={item.food_type}
          />
        )):
        <div className="text-center text-[100px] text-red-500 font-semibold pt-[210px]"> <MdOutlineNoFood /></div>}
      </div>
      {/* cart */}
      <div
        className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-md transition-all duration-500 flex flex-col items-center overflow-auto ${
          showCart ? "translate-x-0" : "translate-x-[100%]"
        }`}
      >
        <header className="w-[100%] flex justify-between items-center mt-5 ml-4 pr-4">
          <span className="text-green-400 text-[18px] font-semibold">
            Order Items
          </span>
          <RxCross2
            className="w-[25px] h-[25px] text-green-400 text-[18px] font-semibold cursor-pointer hover:text-gray-600"
            onClick={() => setShowCart(false)}
          />
        </header>
{items.length>0?
        <>
        
        <div className="w-full mt-8 flex flex-col gap-8 mt-9 ml-4 pr-4">
          {items.map((item) => (
            <Card2
              name={item.name}
              id={item.id}
              image={item.image}
              price={item.price}
              type={item.type}
              qty={item.qty}
            />
          ))}
        </div>
        <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 pr-4 pl-4 ml-2 p-6">
          <div className="w-full flex justify-between items-center">
            <span className="text-lg text-gray-600 font-semibold">
              Subtotal
            </span>
            <span className="text-green-400 font-semibold text-lg">
              Rs {subtotal}/-
            </span>
          </div>
          <div className="w-full flex justify-between items-center">
            <span className="text-lg text-gray-600 font-semibold">
              Delivery Fee
            </span>
            <span className="text-green-400 font-semibold text-lg">
              Rs {deliveryFee}/-
            </span>
          </div>
          <div className="w-full flex justify-between items-center">
            <span className="text-lg text-gray-600 font-semibold">Taxes</span>
            <span className="text-green-400 font-semibold text-lg">
              Rs {Taxes}/-
            </span>
          </div>
        </div>
        <div className="w-full flex justify-between items-center  gap-2 pr-4 pl-4 ml-2 p-4">
          <span className="text-2xl text-gray-600 font-semibold">Total</span>
          <span className="text-green-700 font-semibold text-2xl">
            Rs {total}/-
          </span>
        </div>
        <button className="w-[80%] p-3 rounded-lg bg-green-500 text-white hover:bg-green-300 transition-all mt-4" onClick={()=>{toast.success("Order Placed...")}}>
          Place Order
        </button>
        </>:
        <div className="text-[100px] text-red-500 font-semibold text-center pt-[250px]"><GiEmptyWoodBucket />
          </div>
     }
      </div>
        
    </div>
  );
};

export default Home;
