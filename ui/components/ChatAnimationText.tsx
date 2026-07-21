import React, { useEffect, useState, ReactNode } from 'react'
import { Variants, motion } from 'framer-motion'

function ChatAnimationText({ children }: { children: ReactNode }) {
    const [isTyping, setIsTyping] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsTyping(false)
        }, 800) //800 // typing duration

        return () => clearTimeout(timer)
    }, [])

    const parent: Variants = {
        animate: {
            transition: {
                staggerChildren: 0.1,
            },
        },
    }

    const child: Variants = {
        initial: { opacity: 0.3 },
        animate: {
            opacity: [0.3, 1, 0.3],
            transition: {
                duration: 0.4,
                ease: "easeInOut",
                repeat: Infinity,
            },
        },
    }

    return (
        <div className={`bg-[var(--bar-color)] rounded-full w-fit mt-2 px-3 py-1 text-white overflow-visible`}>

            {isTyping ? (
                <motion.div
                    className="flex items-center gap-1"
                    variants={parent}
                    initial="initial"
                    animate="animate"
                >
                    {[0, 1, 2].map((i) => (
                        <motion.span
                            key={i}
                            className="w-2 h-2 bg-white rounded-full my-2"
                            variants={child}
                        />
                    ))}
                </motion.div>
            ) : (
                <span className='text-[16px] flex gap-1 items-center'>{children}</span>
            )}

        </div>
    )
}

export default ChatAnimationText