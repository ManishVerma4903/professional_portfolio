"use client"

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function OnClickToolTip({ text, url, hoverColor = "var(--element-color)", underline = true }: { text: string, url?: string, hoverColor?: string, underline?: boolean }) {

    const [isCopied, setIsCopied] = useState(false)

    const handleCopy = () => {
        navigator.clipboard.writeText(url || "manish8006406786@gmail.com")
        setIsCopied(true) // ✅ trigger animation
    }

    useEffect(() => {
        if (isCopied) {
            const timer = setTimeout(() => {
                setIsCopied(false)
            }, 1000) // ✅ 1 sec

            return () => clearTimeout(timer)
        }
    }, [isCopied])

    return (
        <span className={`cursor-pointer hover:text-[${hoverColor}] relative inline-block `}>

            <span onClick={handleCopy} className={`hover:underline ${underline ? 'underline' : ''}`}>
                {text}
            </span>

            <AnimatePresence>
                {isCopied && (
                    <motion.span
                        className="absolute -top-8 left-1/2 -translate-x-1/2 text-white text-[10px] tracking-wider 
                        bg-[#0A0A0A] rounded-lg px-2 py-1 font-['Orbitron'] whitespace-nowrap z-50 pointer-events-none"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                    >
                        {
                            url ? "Link Copied!" : "Email Copied!"
                        }
                    </motion.span>
                )}
            </AnimatePresence>

        </span>
    )
}

export default OnClickToolTip