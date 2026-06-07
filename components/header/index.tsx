"use client";
import Logo from "@/components/logo";
import Link from "next/link";
import { ThemeSwitcher } from "../theme-switcher";

const buttonClassName =
  "flex items-center justify-center gap-x-1 py-3 px-4 text-white font-medium transform-gpu border border-zinc-300 bg-zinc-50 dark:bg-transparent dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#8686f01f_inset] backdrop-blur rounded-full hover:bg-black/10 dark:hover:bg-white/10 transition-colors duration-300";

const Header = () => {
  return (
    <nav className="sticky top-0 inset-x-0 z-30 bg-white dark:bg-black md:bg-transparent md:text-sm shadow-lg rounded-xl border mx-2 mt-2 md:shadow-none md:border-none md:mx-0 md:mt-0">
      <div className="flex items-center justify-between gap-4 max-w-screen-xl mx-auto px-4 py-5 md:px-24 md:pt-5">
        <Logo withText />
        <div className="flex items-center gap-2">
          <Link href="/sign-in" className={buttonClassName}>
            <span className="text-black dark:text-white">Sign in</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              className="w-5 h-5 fill-black dark:fill-white"
            >
              <path
                fillRule="evenodd"
                d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z"
                clipRule="evenodd"
              />
            </svg>
          </Link>
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Header;
