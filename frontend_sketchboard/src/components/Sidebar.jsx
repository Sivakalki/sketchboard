"use client"
import { Layout, Menu, Avatar, Button, Badge, Typography, Space, Divider } from "antd"
import {
    LogoutOutlined,
    UserOutlined,
    BulbOutlined,
    RocketOutlined,
    FileTextOutlined,
    ExperimentOutlined,
    EditOutlined,
    HomeOutlined
} from "@ant-design/icons"
import { useNavigate } from "react-router-dom"

const { Sider } = Layout
const { Text, Title } = Typography

const getIconByName = (name) => {
    const iconMap = {
        Ideas: <BulbOutlined />,
        Projects: <RocketOutlined />,
        Notes: <FileTextOutlined />,
        Research: <ExperimentOutlined />,
        Drafts: <EditOutlined />,
    }
    return iconMap[name] || <FileTextOutlined />
}

export function Sidebar({ categories, selectedCategory, onCategorySelect, onLogout, collapsed, onCollapse, user }) {
    const navigate = useNavigate();
    const menuItems = categories.map((category) => ({
        key: category.role,
        icon: getIconByName(category.role),
        label: (
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <span>{category.role}</span>
                {!collapsed && (
                    <Badge
                        count={category.idea_count}
                        style={{
                            backgroundColor: category.color,
                            color: "#fff",
                            fontSize: "10px",
                            height: "18px",
                            minWidth: "18px",
                            lineHeight: "18px",
                        }}
                    />
                )}
            </div>
        ),
        onClick: () => onCategorySelect(category.role),
    }))

    return (
        <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={onCollapse}
            width={280}
            style={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(10px)",
                borderRight: "1px solid #f0f0f0",
                boxShadow: "2px 0 8px rgba(0, 0, 0, 0.06)",
                position: "fixed",
                left: 0,
                top: 0,
                bottom: 0,
                zIndex: 100,
                overflow: "hidden",
            }}
            theme="light"
        >
            {/* Header */}
            <div
                style={{
                    padding: collapsed ? "16px 8px" : "24px 20px",
                    borderBottom: "1px solid #f0f0f0",
                    background: "linear-gradient(135deg, rgb(71 178 181) 0%",
                    color: "white",
                }}
            >
                {!collapsed ? (
                    <Space direction="vertical" size={4} style={{ width: "100%" }}>
                        <Title level={3} style={{ margin: 0, color: "white", fontWeight: "bold" }}>
                            SketchBoard
                        </Title>
                        <Text style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "12px" }}>GA Digital Solutions WorkSpace</Text>
                    </Space>
                ) : (
                    <div style={{ textAlign: "center" }}>
                        <Title level={2} style={{ margin: 0, color: "white" }}>
                            S
                        </Title>
                    </div>
                )}
            </div>

            {/* User Profile */}
            {!collapsed && (
                <div style={{ padding: "20px", background: "rgba(82, 196, 26, 0.05)" }}>
                    <Space align="center" style={{ width: "100%" }}>
                        <Avatar size={40} src={null} icon={<UserOutlined />} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                            {/* <Text strong style={{ display: "block", fontSize: "14px" }}>
                                {user.username}
                            </Text> */}
                            <Text strong style={{ display: "block", fontSize: "14px" }}>
                                {user?.email}
                            </Text>
                            <Text type="secondary" style={{ fontSize: "12px" }}>
                                {user?.role}
                            </Text>
                        </div>
                    </Space>
                </div>
            )}

            <Divider style={{ margin: 0 }} />

            {/* Categories Menu */}
            <div style={{ flex: 1, padding: "16px 0" }}>
                {!collapsed && (
                    <div style={{ padding: "0 20px 12px" }}>
                        <Text type="secondary" style={{ fontSize: "11px", fontWeight: "600", textTransform: "uppercase" }}>
                            Categories
                        </Text>
                    </div>
                )}

                <Menu
                    mode="inline"
                    selectedKeys={selectedCategory ? [selectedCategory] : []}
                    items={menuItems}
                    style={{
                        border: "none",
                        background: "transparent",
                    }}
                    theme="light"
                />
            </div>


            {/* Home Button */}
            <div style={{ padding: "0px 20px", paddingTop: '20px', borderTop: "1px solid #f0f0f0" }}>
                <Button
                    type="text"
                    icon={<HomeOutlined color="linear-gradient(135deg, rgb(71 178 181) 0%" />}
                    onClick={() => { navigate("/") }}
                    style={{
                        width: "100%",

                        height: "40px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: collapsed ? "center" : "flex-start",
                    }}
                >
                    {!collapsed && " Home"}
                </Button>
            </div>

            {/* Logout Button */}
            <div style={{ padding: "0px 20px" }}>
                <Button
                    type="text"
                    danger
                    icon={<LogoutOutlined />}
                    onClick={onLogout}
                    style={{
                        width: "100%",
                        height: "40px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: collapsed ? "center" : "flex-start",
                    }}
                >
                    {!collapsed && "Logout"}
                </Button>
            </div>
        </Sider>
    )
}
