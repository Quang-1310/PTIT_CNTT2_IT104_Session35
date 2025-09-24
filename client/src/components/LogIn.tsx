import React, { useState } from "react";
import { useAppDispatch } from "../hooks/useCustomeRedux";
import { loginAccount } from "../slices/login";
import { useNavigate } from "react-router-dom";


const users = [
  { id: "1", userName: "Nguyễn Văn A", email: "a@gmail.com", password: "123456" },
  { id: "2", userName: "Nguyễn Văn B", email: "b@gmail.com", password: "654321" },
];

export default function LogIn() {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(
      (user) => user.email === form.email && user.password === form.password
    );

    if (user) {
      dispatch(loginAccount(user));
      navigate("/homepage");
    } else {
      alert("Sai email hoặc mật khẩu!");
    }
  };

  return (
    <div style={{ width: "20%", margin: "100px auto", border: "1px solid gray", padding: "10px 20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>LOGIN FORM</h1>
      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          style={{ width: "100%", padding: "5px", marginBottom: "10px" }}
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
        <label>Password</label>
        <input
          style={{ width: "100%", padding: "5px" }}
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
        <button
          style={{
            marginTop: "20px",
            backgroundColor: "#3e78ff",
            color: "white",
            width: "100%",
            border: "none",
            borderRadius: "5px",
            padding: "10px",
            cursor: "pointer",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}
