import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/useCustomeRedux'
import type { RootState } from '../store'
import { random } from '../slices/randomNumber';

export default function RandomNumber() {
    const result = useAppSelector((state: RootState) => state.random);
    const dispatch = useAppDispatch();

    const handleRandom = () => {
        dispatch(random());
    }       
  return (
    <div>
        <h2>List Number: [{result.join(",")}]</h2>
        <button onClick={handleRandom}>Random number</button>
    </div>
  )
}
