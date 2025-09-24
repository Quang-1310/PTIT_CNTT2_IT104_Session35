import React from 'react'
import { increase, decrease, reset } from '../slices/counterSlide';
import { useAppDispatch, useAppSelector } from '../hooks/useCustomeRedux';
import type { RootState } from '../store';

export default function Counter() {
    const {value} = useAppSelector((state: RootState) => state.counter);
    
    const dispatch = useAppDispatch();

    const handleIncrease = () => {
        dispatch(increase());
    }

    const handleDecrease = () => {
        dispatch(decrease());
    }

    const handleReset = () => {
        dispatch(reset());
    }
  
    return (
    <div>
        <h2>Counter: {value}</h2>
        <button onClick={handleIncrease}>Increase</button>
        <button onClick={handleDecrease}>Decrease</button>
        <button onClick={handleReset}>Reset</button>
    </div>
  )
}


