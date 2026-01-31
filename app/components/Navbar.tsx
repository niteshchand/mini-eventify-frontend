// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";

// export default function Navbar() {
//   const pathname = usePathname();

//   const navLinks = [
//     { href: "/", label: "Home" },
//     { href: "/events", label: "Events" },
//     { href: "/dashboard", label: "Dashboard" },
//     { href: "/login", label: "Login" },
//     { href: "/register", label: "Register" },
//   ];

//   return (
//     // <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
//     //   <div className="text-lg font-bold">
//     //     <Link href="/">Mini-Eventify</Link>
//     //   </div>
//     //   <ul className="flex space-x-6">
//     //     {navLinks.map(({ href, label }) => (
//     //       <li key={href}>
//     //         <Link
//     //           href={href}
//     //           className={
//     //             pathname === href
//     //               ? "underline underline-offset-4"
//     //               : "hover:underline"
//     //           }
//     //         >
//     //           {label}
//     //         </Link>
//     //       </li>
//     //     ))}
//     //   </ul>
//     // </nav>
//     <nav className="bg-slate-900 text-white px-4 py-3">
//   <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//     <h1 className="text-xl font-bold">Mini-Eventify</h1>

//     <div className="flex flex-wrap gap-4 text-sm sm:text-base">
//       <Link href="/">Home</Link>
//       <Link href="/events">Events</Link>
//       <Link href="/dashboard">Dashboard</Link>
//       <Link href="/login">Login</Link>
//       <Link href="/register">Register</Link>
//     </div>
//   </div>
// </nav>

//   );
// }
"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { isLoggedIn, logout } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 🔴 CRITICAL LINE
  if (!mounted) return null;

  return (
    <nav className="bg-slate-900 text-white px-4 py-3">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="font-bold text-lg">
          Mini-Eventify
        </Link>

        <div className="flex gap-4">
          <Link href="/events">Events</Link>

          {isLoggedIn ? (
            <>
              <Link href="/dashboard">Dashboard</Link>
              <button onClick={logout} className="text-red-400">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
