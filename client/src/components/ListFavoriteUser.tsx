import React from 'react'
import { useAppDispatch, useAppSelector } from '../hooks/useCustomeRedux'
import type { RootState } from '../store'
import { toggleFavorite } from '../slices/listFavoriteUserSlice';
import { HeartOutlined } from '@ant-design/icons';


export default function ListFavoriteUser() {
    const users = useAppSelector((state: RootState) => state.listFavoriteUser);
    const dispatch = useAppDispatch();

    const handleToggle = (id: number) => {
        dispatch(toggleFavorite(id))
    }
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px", width: "300px" }}>
        <h1>List Favorites User</h1>
        {users.map((user) => (
            <div key={user.id} style={{ borderBottom: "1px solid #eee", padding: "8px 0" }}>
                <p>UserName: {user.name}</p>
                <p>
                    Favorites:{" "}
                    <span onClick={() => handleToggle(user.id)} style={{ cursor: "pointer", fontSize: "18px" }}>
                        {user.isFavorite ? <span style={{color:"red"}}><HeartOutlined /></span> : <span><HeartOutlined /></span>}
                    </span>
                </p>
            </div>
        ))}
    </div>
  )
}
