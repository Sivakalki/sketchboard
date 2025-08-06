import { Layout, ConfigProvider, theme } from "antd"
import { Outlet, useNavigate, useLocation } from "react-router-dom"
import { Sidebar } from "./Sidebar"
import { useState, useEffect } from "react"
import axios from "axios"
import useAuth from "../hooks/useAuth"

export default function AppLayout() {
    const [collapsed, setCollapsed] = useState(false)
    const [categories, setCategories] = useState([]);
    const [userData, setUserData] = useState(null);
    const navigate = useNavigate()
    const location = useLocation()
    const { apiurl, token, handleLogout } = useAuth();
    const selectedCategory = location.pathname.split("/")[1] // e.g. "ideas"

    const handleCategorySelect = (role) => {
        navigate(`/${role}`)
    }

    const fetchCategories = async () => {
        try {
            const response = await axios.get(`${apiurl}/api/get-categories`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            const data = response.data
            if (data.categories) {
                setCategories(data.categories)
            }
            if (data.users) {
                setUserData(data.users)
            }
        } catch (e) {
            message.error(e.response?.data?.message || e.message || "Failed to load categories")
        }
    }

    useEffect(() => {
        if (token) {
            fetchCategories()
        }
    }, [token])

    const onLogout = () => {
        handleLogout()
        navigate('/login')
    }

    return (
        <ConfigProvider
            theme={{
                algorithm: theme.defaultAlgorithm,
                token: {
                    colorPrimary: "#52c41a",
                    colorSuccess: "#52c41a",
                    colorInfo: "#1890ff",
                    borderRadius: 8,
                    colorBgContainer: "#ffffff",
                },
            }}
        >
            <Layout style={{ minHeight: "100vh", background: "linear-gradient(135deg, #f6ffed 0%, #f0f9ff 100%)" }}>
                <Sidebar
                    categories={categories}
                    selectedCategory={selectedCategory}
                    onCategorySelect={handleCategorySelect}
                    onLogout={onLogout}
                    collapsed={collapsed}
                    onCollapse={setCollapsed}
                    user={userData}
                />
                <div
                    style={{
                        marginLeft: collapsed ? "80px" : "280px",
                        width: "100%",
                        transition: "margin-left 0.2s",
                        minHeight: "100vh",
                    }}
                >
                    <Outlet />
                </div>
            </Layout>
        </ConfigProvider>
    )
}
