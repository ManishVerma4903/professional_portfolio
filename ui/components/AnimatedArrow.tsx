import { ChevronDown } from 'lucide-react'
import React from 'react'
import { motion } from 'framer-motion'

function AnimatedArrow() {

    const arrowVariants = {
        hidden: { opacity: 0, y: -2 },
        visible: {
            opacity: 1,
            y: 0,
        }
    }
    return (
        <div

            className="flex flex-col items-center -space-y-2 leading-none">
            {[0, 1, 2].map((i) => (
                <motion.div key={i}
                    variants={arrowVariants}
                    initial="hidden"
                    animate="visible"
                    transition={{
                        duration: 1,
                        delay: i * 0.6,
                        repeat: Infinity,
                        repeatType: "loop",
                        repeatDelay: 0.8
                    }}>
                    <ChevronDown size={16} />
                </motion.div>
            ))}
        </div>
    )
}

export default AnimatedArrow