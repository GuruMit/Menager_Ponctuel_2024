"use client"

import { useState } from "react"
import Link from "next/link"
// import { Menu } from "lucide-react"
import { usePathname } from "next/navigation"

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="bg-white dark:bg-gray-900 fixed w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
      <div className="max-w-screen-xl flex flex-wrap items-center mx-auto p-4 pr-0 ">
        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Home Service</span>
        </Link>
        <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
          <button
            onClick={toggleMenu}
            type="button"
            className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
            aria-controls="navbar-sticky"
            aria-expanded={isMenuOpen}
          >
            <span className="sr-only">Open main menu</span>
            {/* <Menu className="w-5 h-5" /> */}
          </button>
        </div>
        <div
          className={` flex flex-row items-center justify-center after: md:ml-auto ${
            isMenuOpen ? "block" : "hidden"
          } w-full md:flex md:w-auto md:order-1`}
          id="navbar-sticky"
        >
          <ul className="flex flex-col mx-4 p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
            <li>
              <Link
                href="/pages/services_page"
                className={`block py-2 px-15 rounded md:p-2 transition-colors ${
                  pathname === "/pages/services_page"  
                    ? "text-white bg-emerald-500"
                    : "text-gray-900 hover:bg-gray-100 md:hover:bg-emerald-500 md:hover:text-white"
                }`}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/pages/annonces_page"
                className={`block py-2 px-3 md:p-2 rounded transition-colors ${
                  pathname === "/pages/annonces_page"
                    ? "text-white bg-emerald-500"
                    : "text-gray-900 hover:bg-gray-100 md:hover:bg-emerald-500 md:hover:text-white"
                }`}
              >
                Annonces
              </Link>
            </li>
            <li>
              <Link
                href="/contacts"
                className={`block py-2 px-3 md:p-2 rounded transition-colors ${
                  pathname === "/contacts"
                    ? "text-white bg-emerald-500"
                    : "text-gray-900 hover:bg-gray-100 md:hover:bg-emerald-500 md:hover:text-white"
                }`}
              >
                Contacts
              </Link>
            </li>
          </ul>
          <button
            type="button"
            className="text-emerald-400 font-bold text-base hover:text-white border border-emerald-300 hover:bg-emerald-500 focus:ring-4 focus:outline-none focus:ring-emerald-300  rounded-lg  px-5 py-2.5 text-center  dark:border-emerald-500 dark:text-emerald-500 dark:hover:text-white dark:hover:bg-emerald-500 dark:focus:ring-emerald-800"
          >
            Devenez aide-menager
          </button>
        </div>
      </div>
    </nav>
  )
}

export default NavBar

