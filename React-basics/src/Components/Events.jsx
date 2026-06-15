import React from 'react'

const Events = () => {

    const handleOnClick = () => {
        console.log("CLICK HAPPENED")
    }

    const handleOnDoubleClick = () => {
        console.log("Double Clicked")
    }

    const handleOnMouseOver = () => {
        console.log("Mouse is on The button")
    }

    const handleOnMouseLeft = () => {
        console.log("Mouse is not on The button")
    }
    const handleOnMouseMove = () => {
        console.log("Mouse is Moving")
    }

    const handleOnKeyDown = () => {
        console.log("Key Pressed")
    }
    const handleOnKeyUp = () => {
        console.log("Key Up")
    }

    return (
        <>
            <button onClick={handleOnClick} className='px-3 py-1 ms-3 bg-blue-500 rounded text-white'>Button</button>
            <button onDoubleClick={handleOnDoubleClick} className='px-3 py-1 ms-3 bg-green-500 rounded text-white'>Button</button>
            <button onMouseEnter={handleOnMouseOver} className='px-3 py-1 ms-3 bg-red-500 rounded text-white'>Button</button>
            <button onMouseLeave={handleOnMouseLeft} className='px-3 py-1 ms-3 bg-orange-500 rounded text-white'>Button</button>
            <button onMouseMove={handleOnMouseMove} className='px-3 py-1 ms-3 bg-amber-500 rounded text-white'>Button</button>

            <input type="text" className='border block mt-6 ms-3' onKeyDown={handleOnKeyDown} />
            <input type="text" className='border block mt-6 ms-3' onKeyUp={handleOnKeyUp} />


        </>
    )
}
export default Events
