import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/useCustomeRedux'
import type { RootState } from '../store'
import { changeLanguage } from '../slices/languageSlice';

export default function Language() {
    const value = useAppSelector((state: RootState) => state.language);
    const dispatch = useAppDispatch();
    const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        dispatch(changeLanguage(event.target.value));
    }
    return (
    <div>
        <select onChange={handleChange} name="" id="">
            <option value="vietnam">Việt Nam</option>
            <option value="english">English</option>
        </select>
        <p>{value === "vietnam" ? "Học viện Rikkei" : "Rikkei Academy"}</p>
    </div>
  )
}
