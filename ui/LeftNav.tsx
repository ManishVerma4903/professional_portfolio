'use client'
import React, { useState, useEffect, useRef } from 'react'
import { Home, FolderKanban, User, Mail } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

function LeftNav() {
    const pathname = usePathname()
    const [active, setActive] = useState("home")

    const navItems = [
        { name: "Home", href: "/#home", id: "home", icon: <Home size={18} /> },
        { name: "Projects", href: "/#projects", id: "projects", icon: <FolderKanban size={18} /> },
        { name: "About", href: "/#about", id: "about", icon: <User size={18} /> },
        { name: "Contact", href: "/#contact", id: "contact", icon: <Mail size={18} /> },
    ]
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    })


    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 80,
        damping: 20,
        mass: 0.3,
    })

    const transformX = useTransform(smoothProgress, [0, 0.5], [-240, 0]);

    // detect active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            navItems.forEach((item) => {
                if (item.href.startsWith("/#")) {
                    const el = document.getElementById(item.id)
                    if (el) {
                        const rect = el.getBoundingClientRect()
                        if (rect.top <= 150 && rect.bottom >= 150) {
                            setActive(item.id)
                        }
                    }
                }
            })
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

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
        <motion.div className="hidden md:flex fixed left-1 top-1/2 -translate-y-1/2 w-10 py-4 flex-col items-center gap-6 
        bg-white/5 backdrop-blur-md border border-white/10 rounded-full shadow-lg z-50" ref={containerRef} style={{ x: transformX }}>
            {navItems.map((item, index) => {
                const isActive = item.href.startsWith("/#") ? active === item.id : pathname === item.href;
                return (
                    <button
                        key={index}
                        onClick={(e) => handleScrollClick(e, item.href, item.id)}
                        className={`relative p-2 rounded-full transition-all duration-300 flex items-center justify-center group
                            ${isActive ? 'text-[#FF2D55] bg-[#FF2D55]/10 shadow-[0_0_20px_rgba(255,45,85,0.25)]'
                                : 'text-gray-400 hover:text-white hover:bg-white/10'
                            }`}>
                        {/* icon */}
                        <div className={`transition-all duration-300 ${isActive ? 'scale-80' : 'group-hover:scale-80'}`}>
                            {item.icon}
                        </div>

                        {/* glow ring */}
                        {isActive && (
                            <div className="absolute inset-0 rounded-full border border-[#FF2D55]/40 blur-[2px]" />
                        )}

                        {/* tooltip */}
                        {/* <span className="absolute left-12 whitespace-nowrap text-xs px-2 py-1 rounded-md 
                        bg-black text-white opacity-0 group-hover:opacity-100 transition">
                            {item.name}
                        </span> */}
                    </button>
                )
            })}
        </motion.div>
    )
}

export default LeftNav