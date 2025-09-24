import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/useCustomeRedux'
import type { RootState } from '../store'
import {flex} from "../slices/flexSlide"

export default function Flex() {
    const value = useAppSelector((state: RootState) => state.flex.value);
    const dispatch = useAppDispatch();

    const handleFlex = () => {
        dispatch(flex());
    }
  return (
    <>
        <button onClick={handleFlex}>{value ? "List Mode" : "Grid Mode"}</button>
        <div style={{display:"flex", flexDirection:`${value ? "column" : "row"}`, gap:"10px", marginTop:"10px"}}>
            <p style={{width:"20%", backgroundColor:"red", textAlign:"center", padding:"10px 0"}}>1</p>
            <p style={{width:"20%", backgroundColor:"red", textAlign:"center", padding:"10px 0"}}>2</p>
            <p style={{width:"20%", backgroundColor:"red", textAlign:"center", padding:"10px 0"}}>3</p>
            <p style={{width:"20%", backgroundColor:"red", textAlign:"center", padding:"10px 0"}}>4</p>
        </div>    
    </>

  )
}
