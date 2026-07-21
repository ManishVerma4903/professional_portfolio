import React from 'react'
import MovingBar from './MovingBar'
import AnimatedText from './AnimatedText'
interface type {
    text: string[]
}

function BottomHeadingSection({ text }: type) {
    return (
        <div className='w-full h-full flex flex-nowrap items-center justify-center gap-2 px-8 uppercase font-bold '>
            {
                text.map((item, index) => (
                    <React.Fragment key={index}>
                        <h1 className=''><AnimatedText name={item} move={false} /></h1>
                        {index !== text.length - 1 && (
                            <MovingBar delay={0} direction='x' width='100%' />
                        )}
                    </React.Fragment>
                ))
            }


        </div>
    )
}

export default BottomHeadingSection