import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/useCustomeRedux";
import type { RootState } from "../store";
import { logout } from "../slices/login";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const infor = useAppSelector((state: RootState) => state.account);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div>
      <p>User Name: {infor.userName}</p>
      <p>Email: {infor.email}</p>
      <button onClick={handleLogout}>Đăng xuất</button>
    </div>
  );
}
