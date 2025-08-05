"use client"

import { useState } from "react";

export const Page = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    agreeTerms: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log(formData);
    // Aquí podrías enviar los datos a una API o validarlos
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="h-140 w-100 border  border-[#202b38] p-4 bg-[radial-gradient(circle_at_center,_#041424,_#051320,_#080d13)]">
        <h1 className=" text-white text-4xl pl-4">Sing up</h1>

        <div className="text-[#8092a1] flex flex-col p-4 pt-10">
          <form onSubmit={handleSubmit} className="w-full">
            <label className="flex flex-col">
              Email
              <input
                className="text-white h-10 mt-2  border-[#202b38] border-1 rounded-md p-2
                focus:outline-none focus:ring-2
             focus:ring-[#15508b] focus:shadow-[0_0_0_4px_#4a76e9]
                hover:border-[#677483] transition-colors duration-200"
                type="text"
                name="email"
                onChange={handleChange}
                placeholder="input Email"
              />
            </label>

            <label className="flex flex-col pt-4 ">
              Password
              <input
                className="text-white h-10 mt-2 border-1 border-[#202b38] rounded-md p-2 focus:outline-none focus:ring-2
             focus:ring-[#15508b] focus:shadow-[0_0_0_4px_#4a76e9]
              hover:border-[#677483] transition-colors duration-200"
                type="password"
                name="password"
                onChange={handleChange}
                placeholder="Input Password"
              />
            </label>

            <label className="flex items-center gap-2 mt-6">
              <div className="relative w-5 h-5">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  onChange={handleChange}
                  className="peer appearance-none w-full h-full bg-[#05080d] border border-[#202b38] rounded checked:bg-[#2d63bd] transition-colors hover:border-[#677483] duration-200"
                />
                <span className="absolute inset-0 flex items-center justify-center pointer-events-none peer-checked:opacity-100 opacity-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </div>
              <span className="text-white">I agree Terms & conditions</span>
            </label>

            <div className="flex justify-center mt-10">
              <button
                type="submit"
                className="bg-white w-[120px] rounded-md mt-4 h-10 mx-auto text-black font-semibold active:scale-95
             transition-colors duration-300 ease-in-out hover:bg-[#677483] "
              >
                Sign up
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Page;
