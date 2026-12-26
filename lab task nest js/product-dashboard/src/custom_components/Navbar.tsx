"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        padding: "14px 20px",
        borderBottom: "1px solid #d1d5db",
        backgroundColor: "#ffffff",
        display: "flex",
        gap: "16px",
      }}
    >
      {links.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            style={{
              fontWeight: active ? "700" : "400",
              color: active ? "#2563eb" : "#111827",
              textDecoration: active ? "underline" : "none",
            }}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
