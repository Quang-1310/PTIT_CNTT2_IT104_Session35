import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/useCustomeRedux'
import type { RootState } from '../store'
import { toggle } from "../slices/toggleTheme"

export default function ToggleTheme() {
    const theme = useAppSelector((state: RootState) => state.toggle.value);
    const dispatch = useAppDispatch();

    const handleToggleTheme = () => {
        dispatch(toggle());
    }
  return (
    <div style={{backgroundColor:`${theme ? "white" : "black"}`, width:"50%", padding:"30px"}}>
        <button style={{color:`${theme ? "black" : "white"}`, backgroundColor:`${theme ? "white" : "black"}`}} onClick={handleToggleTheme}>{theme ? "Dark" : "Light"}</button>
    </div>
  )
}
