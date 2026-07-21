import Link from "next/link";
import React from "react";
import { motion, useScroll, useTransform } from "motion/react";

function Navbar() {
  const navItems = [
    {
      name: "Home",
      href: "/#home",
      id: "home",
    },
    {
      name: "Projects",
      href: "/#projects",
      id: "projects",
    },
    {
      name: "About",
      href: "/#about",
      id: "about",
    },
    {
      name: "Contact",
      href: "/#contact",
      id: "contact",
    },
  ];
  const handleScrollClick = (e: React.MouseEvent, href: string, id: string) => {
    if (href.startsWith("/#")) {
      e.preventDefault()

      const el = document.getElementById(id)

      if (el) {
        const yOffset = -80 // adjust for sticky / spacing
        const y =
          el.getBoundingClientRect().top + window.pageYOffset + yOffset

        window.scrollTo({
          top: y,
          behavior: "smooth",
        })
      }
    } else {
      window.location.href = href
    }
  }

  return (
    <motion.div
      className="flex items-center gap-2 sm:gap-4"
    >
      {navItems.map((item, index) => (
        <div
          key={index}
          className="flex items-start flex-col  text-sm cursor-pointer group"
        >
          <div className="w-full flex items-center gap-2">
            <h1 className="text-gray-400 inline-block text-[10px] group-hover:text-[var(--element-color)] transition-colors duration-500">
              0{index + 1}
            </h1>

            <motion.div className="w-0 h-[0.5px] bg-gray-400 group-hover:w-full transition-width duration-500 " />
          </div>

          <Link href={item.href} onClick={(e) => handleScrollClick(e, item.href, item.id)}>{item.name}</Link>
        </div>
      ))}
    </motion.div>
  );
}

export default Navbar
