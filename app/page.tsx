"use client";

import { useAppDispatch, useAppSelector } from "./app/store/hooks";
import { increment, decrement, resetCounter } from "./app/features/counter/counter-slice";

const Home = () => {
    const countValue = useAppSelector(state => state.counter.countValue);
    const dispatch = useAppDispatch();

    const handleIncrement = () => {
        dispatch(increment());
    }

    const handleDecrement = () => {
        dispatch(decrement());
    }

    const handleReset = () => {
        dispatch(resetCounter());
    }

    return (
        <div className='flex gap-2 flex-col px-[10%] mt-5 items-center'>
            <div className="text-center">
                <text
                    className="text-lg"
                >{countValue}</text>
            </div>
            <div className="flex gap-0">
                <button
                    className="border rounded px-3 py-1 hover:pointer:cursor hover:bg-gray-100"
                    onClick={handleIncrement}
                >
                    INC
                </button>
                <button
                    className="border rounded px-3 py-1 hover:pointer:cursor hover:bg-gray-100"
                    onClick={handleDecrement}
                >
                    DEC
                </button>
            </div>
            <div className="">
                <button
                    className="border rounded px-3 py-1 hover:pointer:cursor hover:bg-gray-100"
                    onClick={handleReset}
                >
                    RESET
                </button>
            </div>
        </div>
    )
}

export default Home;