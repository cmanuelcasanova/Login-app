"use client";

import { useState } from "react";
import { FaHome, FaInfoCircle, FaUser } from "react-icons/fa";
import { MdLogin } from "react-icons/md";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  { href: "/", label: "Home", icon: <FaHome />, position: "L" },
  { href: "/about", label: "About", icon: <FaInfoCircle />, position: "L" },
  { href: "/login", label: "Login", icon: <MdLogin />, position: "R" },
  { href: "/singup", label: "Sing Up", icon: <FaUser />, position: "R" },
];

export default function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const leftItems = navItems.filter((item) => item.position === "L");
  const rightItems = navItems.filter((item) => item.position === "R");

  return (
    <>
      {/* 🧭 NAV */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0f1a] text-white px-6 py-4 flex items-center shadow-md">
        {/* Izquierda */}

        <Link href="/">
          <div className="relative h-10 w-44 ">
            <Image
              src="/NovaDigital_Logo.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
        </Link>

        <div className="flex gap-6">
          {leftItems.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors duration-200
                  ${isActive ? "bg-[#15508b]" : "hover:bg-[#1c2735]"}
                `}
              >
                {icon}
                <span>{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Hamburguesa */}
        <button
          className="ml-auto md:hidden px-3 py-2 rounded-md hover:bg-[#1c2735]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        {/* Derecha en desktop */}
        <div className="ml-auto gap-6 hidden md:flex">
          {rightItems.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors duration-200
                  ${isActive ? "bg-[#15508b]" : "hover:bg-[#1c2735]"}
                `}
              >
                {icon}
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* 🧭 Dropdown en mobile (flujo normal) */}
      {menuOpen && (
        <div className="bg-[#0a0f1a] text-white px-6 py-2 shadow-md flex flex-col gap-2 md:hidden">
          {rightItems.map(({ href, label, icon }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors duration-200
                  ${isActive ? "bg-[#15508b]" : "hover:bg-[#1c2735]"}
                `}
              >
                {icon}
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}
