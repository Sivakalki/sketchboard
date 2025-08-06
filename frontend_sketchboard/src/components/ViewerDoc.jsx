import { useEffect, useState } from "react"
import { Layout, Typography, Button, Space, Breadcrumb, Tag, Avatar, Card, message } from "antd"
import {
    ArrowLeftOutlined,
    EditOutlined,
    DeleteOutlined,
    CalendarOutlined,
    UserOutlined,
    TagOutlined,
} from "@ant-design/icons"
import ReactMarkdown from "react-markdown"
import dayjs from "dayjs"
import { useNavigate, useParams } from "react-router-dom"
import useAuth from "../hooks/useAuth"
import axios from "axios"

const { Content } = Layout
const { Title, Text } = Typography

const DocumentViewer = ({ }) => {
    const { id } = useParams();
    const { apiurl, token } = useAuth();
    const [document, setDocument] = useState(null);
    const navigate = useNavigate();
    const [isDeleting, setIsDeleting] = useState(false);

    console.log(id, " is the id")

    const fetchDocument = async () => {
        try {
            const response = await axios.get(`${apiurl}/api/ideas/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })
            setDocument(response.data.idea)
        } catch (e) {
            console.error("Fetch document error:", e)
            message.error(e.response?.data?.error || "Failed to fetch document")
            return null
        }
    }

    useEffect(() => {
        if (id && token) {
            fetchDocument();
        }
    }, [token, id])


    const handleDelete = async (docId) => {
        setIsDeleting(true);
        try {
            const response = await axios.delete(`${apiurl}/ideas/${docId}`, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                },
            })

            message.success("Idea deleted successfully!")
            navigate(-1);

        } catch (error) {
            console.error("Delete failed:", error)
            message.error("Failed to delete idea")
        }
        finally {
            setIsDeleting(true)
        }
    }



    return (
        <div
            style={{
                transition: "margin-left 0.2s",
                minHeight: "100vh",
                background: "transparent",
            }}
        >
            {/* Header */}
            <div
                style={{
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(10px)",
                    borderBottom: "1px solid #f0f0f0",
                    padding: "20px 32px",
                    position: "sticky",
                    top: 0,
                    zIndex: 10,
                }}
            >
                <Button icon={<ArrowLeftOutlined />} onClick={() => { navigate(-1) }} type="text" size="large">
                    Go Back
                </Button>
                {document != null &&
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", marginTop: '10px' }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>


                            <div>
                                <Title level={2} style={{ margin: 0 }}>
                                    {document.Title}
                                </Title>
                                <Space size="middle" style={{ marginTop: "8px" }}>
                                    <Space size="small">
                                        <CalendarOutlined style={{ color: "#666" }} />
                                        <Text type="secondary">{dayjs(document.CreatedAt).format("MMM DD, YYYY HH:mm")}</Text>
                                    </Space>
                                </Space>
                            </div>
                        </div>

                        <Space>
                            <Button
                                type="primary"
                                icon={<EditOutlined />}
                                onClick={() => navigate(`/document-edit/${id}`)}
                                size="large"
                                style={{
                                    background: "linear-gradient(135deg, #52c41a 0%, #73d13d 100%)",
                                    border: "none",
                                }}
                            >
                                Edit Document
                            </Button>
                            <Button danger icon={<DeleteOutlined />} onClick={handleDelete} loading={isDeleting} size="large">
                                Delete
                            </Button>
                        </Space>
                    </div>

                }

                {/* Author and Tags */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Space size="middle">
                        <Space size="small">
                            <Avatar size={32} src={document?.Author?.avatar} icon={<UserOutlined />} />
                            <Text strong>{document?.Author?.Username}</Text>
                        </Space>
                    </Space>

                    {document?.Tags && (
                        <Space size="small">
                            <TagOutlined style={{ color: "#666" }} />
                            <Space size={[4, 8]} wrap>
                                {document?.Tags.split(",").map((tag) => (
                                    <Tag key={tag.trim()} color="green" style={{ fontSize: "11px" }}>
                                        {tag.trim()}
                                    </Tag>
                                ))}
                            </Space>
                        </Space>
                    )}
                </div>
            </div>

            {/* Content */}
            <div style={{ padding: "32px" }}>
                <Card
                    style={{
                        maxWidth: "800px",
                        margin: "0 auto",
                        borderRadius: "12px",
                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                    }}
                    bodyStyle={{ padding: "40px" }}
                >
                    <div className="markdown-content">
                        <ReactMarkdown>{document?.Content}</ReactMarkdown>
                    </div>
                </Card>
            </div>

            <style jsx global>{`
        .markdown-content {
          font-size: 16px;
          line-height: 1.8;
          color: #333;
        }
        
        .markdown-content h1 {
          color: #52c41a;
          font-size: 32px;
          font-weight: bold;
          margin: 32px 0 16px 0;
          padding-bottom: 8px;
          border-bottom: 2px solid #f0f0f0;
        }
        
        .markdown-content h2 {
          color: #52c41a;
          font-size: 28px;
          font-weight: bold;
          margin: 28px 0 14px 0;
        }
        
        .markdown-content h3 {
          color: #52c41a;
          font-size: 24px;
          font-weight: bold;
          margin: 24px 0 12px 0;
        }
        
        .markdown-content h4 {
          color: #52c41a;
          font-size: 20px;
          font-weight: bold;
          margin: 20px 0 10px 0;
        }
        
        .markdown-content h5 {
          color: #52c41a;
          font-size: 18px;
          font-weight: bold;
          margin: 18px 0 9px 0;
        }
        
        .markdown-content h6 {
          color: #52c41a;
          font-size: 16px;
          font-weight: bold;
          margin: 16px 0 8px 0;
        }
        
        .markdown-content p {
          margin: 16px 0;
          text-align: justify;
        }
        
        .markdown-content ul, .markdown-content ol {
          margin: 16px 0;
          padding-left: 24px;
        }
        
        .markdown-content li {
          margin: 8px 0;
        }
        
        .markdown-content blockquote {
          border-left: 4px solid #52c41a;
          background: rgba(82, 196, 26, 0.05);
          margin: 16px 0;
          padding: 16px 20px;
          font-style: italic;
        }
        
        .markdown-content code {
          background: #f5f5f5;
          padding: 2px 6px;
          border-radius: 4px;
          font-family: 'Monaco', 'Consolas', monospace;
          font-size: 14px;
        }
        
        .markdown-content pre {
          background: #f5f5f5;
          padding: 16px;
          border-radius: 8px;
          overflow-x: auto;
          margin: 16px 0;
        }
        
        .markdown-content pre code {
          background: none;
          padding: 0;
        }
        
        .markdown-content table {
          width: 100%;
          border-collapse: collapse;
          margin: 16px 0;
        }
        
        .markdown-content th, .markdown-content td {
          border: 1px solid #e8e8e8;
          padding: 12px;
          text-align: left;
        }
        
        .markdown-content th {
          background: rgba(82, 196, 26, 0.1);
          font-weight: bold;
        }
        
        .markdown-content a {
          color: #52c41a;
          text-decoration: none;
        }
        
        .markdown-content a:hover {
          text-decoration: underline;
        }
        
        .markdown-content img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 16px 0;
        }
        
        .markdown-content hr {
          border: none;
          border-top: 2px solid #f0f0f0;
          margin: 32px 0;
        }
      `}</style>
        </div>
    )
}

export default DocumentViewer
