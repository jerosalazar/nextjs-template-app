"use client";
import Logo from "@/components/logo";
import Link from "next/link";
import { ThemeSwitcher } from "../theme-switcher";

const GITHUB_URL =
  "https://github.com/fedilayoub/next-shadcn-clerk-starter.git";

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
          <Link
            href={GITHUB_URL}
            target="_blank"
            title="GitHub"
            rel="noopener noreferrer"
            className={buttonClassName}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-black/70 dark:text-white"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </Link>
          <ThemeSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Header;
