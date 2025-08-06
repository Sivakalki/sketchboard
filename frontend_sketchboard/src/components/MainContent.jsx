import { useEffect, useState } from "react"
import {
    Typography,
    Button,
    Input,
    Card,
    Row,
    Col,
    Avatar,
    Tag,
    Space,
    Empty,
    Skeleton,
    Badge,
    Tooltip,
    Breadcrumb,
} from "antd"
import {
    PlusOutlined,
    SearchOutlined,
    CalendarOutlined,
    UserOutlined,
    EyeOutlined,
    EditOutlined,
    DeleteOutlined,
} from "@ant-design/icons"
import dayjs from "dayjs"
import useAuth from "../hooks/useAuth"
import { useParams } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const { Title, Text, Paragraph } = Typography
const { Search } = Input
const { Meta } = Card

export function MainContent({ }) {

    const [searchQuery, setSearchQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [documents, setDocuments] = useState([]);
    const { category } = useParams();

    const navigate = useNavigate();

    const { apiurl, token } = useAuth();


    const fetchDocuments = async () => {
        if (!category) return

        try {
            setIsLoading(true)
            const response = await axios.get(`${apiurl}/api/get-documents/${category}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            const data = response.data
            setDocuments(data.documents || [])
            console.log(data.documents)

        } catch (e) {
            message.error(e.response?.data?.message || e.message || "Failed to load documents of this category")
            setDocuments([])
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        if (token) {
            fetchDocuments();
        }
    }, [token, category])

    const filteredDocuments = documents.filter(
        (doc) =>
            doc.Title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.Content.toLowerCase().includes(searchQuery.toLowerCase()) ||
            doc.Tags.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    const getStatusColor = (status) => {
        return status === "published" ? "success" : "processing"
    }

    const getCategoryIcon = (category) => {
        const iconMap = {
            Ideas: "💡",
            Projects: "🚀",
            Notes: "📝",
            Research: "🔬",
            Drafts: "📄",
        }
        return iconMap[category] || "📄"
    }

    const handleView = (id) => {
        console.log(id, " is the id")
        navigate(`/document/view/${id}`)
    }

    const handleEdit = (id) => {
        navigate(`/document/edit/${id}`)
    }

    const handleDelete = async (docId) => {
        try {
            const response = await axios.delete(`${apiurl}/ideas/${docId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })

            message.success("Idea deleted successfully!")
        } catch (error) {
            console.error("Delete failed:", error)
            message.error("Failed to delete idea")
        }
    }

    return (
        <div style={{ padding: "0", width: "100%", background: "transparent", overflow: "auto", minHeight: "100vh" }}>
            {/* Header */}
            <div
                style={{
                    background: "rgba(255, 255, 255, 0.9)",
                    backdropFilter: "blur(10px)",
                    borderBottom: "1px solid #f0f0f0",
                    padding: "24px 32px",
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                }}
            >
                <Breadcrumb style={{ marginBottom: "16px" }} items={[{ title: "Dashboard" }, { title: category, href: "#" }]} />

                <div
                    style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}
                >
                    <div>
                        <Title level={2} style={{ margin: 0, display: "flex", alignItems: "center", gap: "12px" }}>
                            <span style={{ fontSize: "28px" }}>{getCategoryIcon(category)}</span>
                            {category}
                        </Title>
                        <Text type="secondary" style={{ fontSize: "16px" }}>
                            {documents.length} {documents.length === 1 ? "document" : "documents"} in this category
                        </Text>
                    </div>
                    <Button
                        type="primary"
                        size="large"
                        icon={<PlusOutlined />}
                        onClick={() => { navigate(`/add-new/${category}`) }}
                        style={{
                            background: "linear-gradient(135deg, #52c41a 0%, #73d13d 100%)",
                            border: "none",
                            boxShadow: "0 4px 12px rgba(82, 196, 26, 0.3)",
                            height: "48px",
                            paddingLeft: "24px",
                            paddingRight: "24px",
                        }}
                    >
                        Add New Document
                    </Button>
                </div>

                <Search
                    placeholder="Search documents, tags, or content..."
                    allowClear
                    size="large"
                    prefix={<SearchOutlined />}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{ maxWidth: "500px" }}
                />
            </div>

            {/* Content */}
            <div style={{ padding: "32px" }}>
                {isLoading ? (
                    <Row gutter={[24, 24]}>
                        {[...Array(6)].map((_, i) => (
                            <Col xs={24} sm={12} lg={8} key={i}>
                                <Card>
                                    <Skeleton loading active avatar paragraph={{ rows: 3 }} />
                                </Card>
                            </Col>
                        ))}
                    </Row>
                ) : filteredDocuments.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "80px 20px" }}>
                        <Empty
                            image={Empty.PRESENTED_IMAGE_SIMPLE}
                            imageStyle={{ height: 120 }}
                            description={
                                <div>
                                    <Title level={3} type="secondary">
                                        {searchQuery ? "No documents found" : "No documents yet"}
                                    </Title>
                                    <Paragraph type="secondary" style={{ fontSize: "16px", maxWidth: "400px", margin: "0 auto 24px" }}>
                                        {searchQuery
                                            ? "Try adjusting your search terms or create a new document."
                                            : `Start building your ${category.toLowerCase()} collection by adding your first document.`}
                                    </Paragraph>
                                    <Button
                                        type="primary"
                                        size="large"
                                        icon={<PlusOutlined />}
                                        onClick={() => { navigate(`/add-new/${category}`) }}
                                        style={{
                                            background: "linear-gradient(135deg, #52c41a 0%, #73d13d 100%)",
                                            border: "none",
                                        }}
                                    >
                                        Add Your First Document
                                    </Button>
                                </div>
                            }
                        />
                    </div>
                ) : (
                    <Row gutter={[24, 24]}>
                        {filteredDocuments.map((doc, index) => (
                            <Col xs={24} sm={12} lg={8} key={doc.Id}>
                                <Card
                                    hoverable
                                    style={{
                                        height: "100%",
                                        borderRadius: "12px",
                                        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
                                        transition: "all 0.3s ease",
                                        animationDelay: `${index * 100}ms`,
                                        animation: "fadeInUp 0.6s ease-out forwards",
                                    }}
                                    actions={[
                                        <Tooltip title="View" key="view">
                                            <EyeOutlined onClick={() => handleView(doc.Id)} style={{ cursor: "pointer" }} />
                                        </Tooltip>,
                                        <Tooltip title="Edit" key="edit">
                                            <EditOutlined onClick={() => handleEdit(doc.Id)} style={{ cursor: "pointer" }} />
                                        </Tooltip>,
                                        <Tooltip title="Delete" key="delete">
                                            <DeleteOutlined
                                                onClick={() => handleDelete(doc.Id)}
                                                style={{ cursor: "pointer", color: "#ff4d4f" }}
                                            />
                                        </Tooltip>,
                                    ]}
                                    onClick={() => handleView(doc.Id)}
                                >
                                    <div style={{ marginBottom: "16px" }}>
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "flex-start",
                                                marginBottom: "8px",
                                            }}
                                        >
                                            <Badge status={doc.Status === "published" ? "success" : "processing"} />
                                            <Tag color={getStatusColor(doc.Status)} style={{ margin: 0 }}>
                                                {doc.Status || "draft"}
                                            </Tag>
                                        </div>
                                        <Title level={4} style={{ margin: "0 0 8px 0", lineHeight: "1.4" }} ellipsis={{ rows: 2 }}>
                                            {doc.Title}
                                        </Title>
                                    </div>

                                    <Paragraph
                                        type="secondary"
                                        ellipsis={{ rows: 3 }}
                                        style={{ marginBottom: "16px", minHeight: "66px" }}
                                    >
                                        {doc.Content}
                                    </Paragraph>

                                    <div style={{ marginBottom: "16px" }}>
                                        <Space size={[4, 8]} wrap>
                                            {doc.Tags.split(",").map((tag) => (
                                                <Tag key={tag.trim()} color="green" style={{ fontSize: "11px" }}>
                                                    {tag.trim()}
                                                </Tag>
                                            ))}
                                        </Space>
                                    </div>

                                    <Meta
                                        avatar={<Avatar size={32} src={doc.Author?.avatar} icon={<UserOutlined />} />}
                                        title={
                                            <Space size="small">
                                                <Text style={{ fontSize: "13px" }}>{doc.Username}</Text>
                                            </Space>
                                        }
                                        description={
                                            <Space size="small">
                                                <CalendarOutlined style={{ fontSize: "12px" }} />
                                                <Text type="secondary" style={{ fontSize: "12px" }}>
                                                    {dayjs(doc.CreatedAt).format("MMM DD, YYYY HH:mm")}
                                                </Text>
                                            </Space>
                                        }
                                    />
                                </Card>
                            </Col>
                        ))}
                    </Row>
                )}
            </div>

            <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    )
}
