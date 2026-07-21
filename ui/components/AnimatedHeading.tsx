"use client"
import React, { useRef } from 'react'
import Flower from './Flower'
import BottomHeadingSection from './BottomHeadingSection'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'

interface type {
    firstText: string
    secondText: string
    number?: string
    bottomtext?: string[]
    size?: string
    color?: string
}

function AnimatedHeading({ firstText, secondText, number, bottomtext, size, color }: type) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    })
    const animateLeftText = useSpring(useTransform(scrollYProgress, [0, 0.4], ["-10px", "0%"]),
        { stiffness: 80, damping: 20, mass: 0.3 });
    const animateRightText = useSpring(useTransform(scrollYProgress, [0, 0.4], ["10px", "0%"]),
        { stiffness: 80, damping: 20, mass: 0.3 });
    const animateNumber = useSpring(useTransform(scrollYProgress, [0, 0.4], ["0px", "-80px"]),
        { stiffness: 80, damping: 20, mass: 0.3 });
    const numberOpacity = useSpring(useTransform(scrollYProgress, [0, 0.2], [0, 0.5]),
        { stiffness: 80, damping: 20, mass: 0.3 });
    return (
        <div ref={ref} className="flex flex-col gap-2 relative ">
            <motion.div
                className="text-[12vw] sm:text-[9vw] md:text-[90px] lg:text-[120px] text-[var(--text-color)] absolute top-0 
             [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_20%,rgba(0,0,0,0)_90%)] font-bold opacity-20 sm:opacity-50 select-none"
                style={{ y: animateNumber }}
            >
                {number}
            </motion.div>
            <div className='flex text-[10vw] md:text-[120px] lg:text-[160px] uppercase items-center justify-center z-10 bg-[var(--bg-color)] w-full h-full font-bold'
                style={{ fontSize: size || 'clamp(32px, 9vw, 160px)', color: color }}
            >
                <motion.h1 style={{ x: animateLeftText }}>{firstText}</motion.h1>
                <Flower />
                <motion.h1 style={{ x: animateRightText }}>{secondText}</motion.h1>
            </div>
            {bottomtext && <BottomHeadingSection text={bottomtext} />}
        </div>
    )
}

export default AnimatedHeading