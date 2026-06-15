import React, { useState } from 'react'

const CounterApp = () => {
    const [count, setCount] = useState(0)

    const handleOnIncrement = () => {
        setCount(count + 1)
    }

    const handleOnDecrement = () => {
        setCount(count - 1)
    }
    const handleOnReset = () => {
        setCount(0)
    }


    return (
        <>

            <div className='mt-16 flex flex-col'>
                <h1 className='text-4xl text-center'>{count}</h1>

                <div className='flex align-center justify-center mt-16'>
                    <button onClick={handleOnIncrement} className='px-3 py-1 ms-3 bg-blue-500 rounded text-white'>Increment +</button>
                    <button onClick={handleOnDecrement} className='px-3 py-1 ms-3 bg-green-500 rounded text-white'>Decrement -</button>
                    <button onClick={handleOnReset} className='px-3 py-1 ms-3 bg-red-500 rounded text-white'>Reset</button>
                </div>

            </div>

        </>
    )



}
export default CounterApp
