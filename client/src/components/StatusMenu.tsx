import React from 'react'
import { ArrowLeftOutlined, ArrowRightOutlined, DashboardOutlined, DollarOutlined, FileOutlined, LineChartOutlined, UserOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../hooks/useCustomeRedux';
import type { RootState } from '../store';
import { toggleStatusMenu } from '../slices/statusMenuSlice';
import "../css/statusMenu.css"

export default function StatusMenu() {
    const value = useAppSelector((state: RootState) => state.statusMenu);
    const dispatch = useAppDispatch();
    const handleStatusMenu = () => {
        dispatch(toggleStatusMenu());
    }
  return (
    <div style={{backgroundColor:"#081433", color:"white"}} className={`menu-container ${value ? "expanded" : "collapsed"}`}>
      <div className="menu-item">
        <DashboardOutlined className="menu-icon" />
        <span className="menu-text">Bảng điều khiển</span>
      </div>
      <div className="menu-item">
        <UserOutlined className="menu-icon" />
        <span className="menu-text">Tài khoản</span>
      </div>
      <div className="menu-item">
        <DollarOutlined className="menu-icon" />
        <span className="menu-text">Tài sản</span>
      </div>
      <div className="menu-item">
        <LineChartOutlined className="menu-icon" />
        <span className="menu-text">Thống kê</span>
      </div>
      <div className="menu-item">
        <FileOutlined className="menu-icon" />
        <span className="menu-text">Tài liệu</span>
      </div>

      <div className="menu-item toggle" onClick={handleStatusMenu}>
        {value ? <ArrowLeftOutlined /> : <ArrowRightOutlined />}
        <span className="menu-text">{value ? "Thu gọn" : ""}</span>
      </div>
    </div>
  )
}
