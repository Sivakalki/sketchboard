import { Button, Typography, Row, Col, Card, Statistic } from "antd"
import { ArrowRightOutlined, BulbOutlined, ThunderboltOutlined, SafetyOutlined, TeamOutlined } from "@ant-design/icons"

const { Title, Paragraph } = Typography

const LandingPage = () => {
    const features = [
        {
            icon: <BulbOutlined style={{ fontSize: "48px", color: "#52c41a" }} />,
            title: "Organize Ideas",
            description: "Keep all your creative thoughts organized in beautiful categories with powerful tagging system.",
        },
        {
            icon: <ThunderboltOutlined style={{ fontSize: "48px", color: "#1890ff" }} />,
            title: "Lightning Fast",
            description: "Quick access to all your documents with powerful search capabilities and instant filtering.",
        },
        {
            icon: <SafetyOutlined style={{ fontSize: "48px", color: "#722ed1" }} />,
            title: "Secure & Private",
            description: "Your ideas are protected with enterprise-grade security and end-to-end encryption.",
        },
        {
            icon: <TeamOutlined style={{ fontSize: "48px", color: "#eb2f96" }} />,
            title: "Collaborate",
            description: "Share and collaborate on documents with your team seamlessly in real-time.",
        },
    ]

    return (
        <div style={{ minHeight: "100vh", background: "transparent", overflow: "hidden" }}>
            {/* Hero Section */}
            <div
                style={{
                    minHeight: "100vh",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "40px 20px",
                    position: "relative",
                    background: "linear-gradient(135deg, rgba(82, 196, 26, 0.05) 0%, rgba(24, 144, 255, 0.05) 100%)",
                }}
            >
                {/* Background Animation */}
                <div
                    style={{
                        position: "absolute",
                        top: "-200px",
                        right: "-200px",
                        width: "400px",
                        height: "400px",
                        background: "radial-gradient(circle, rgba(82, 196, 26, 0.1) 0%, transparent 70%)",
                        borderRadius: "50%",
                        animation: "float 6s ease-in-out infinite",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        bottom: "-200px",
                        left: "-200px",
                        width: "400px",
                        height: "400px",
                        background: "radial-gradient(circle, rgba(24, 144, 255, 0.1) 0%, transparent 70%)",
                        borderRadius: "50%",
                        animation: "float 8s ease-in-out infinite reverse",
                    }}
                />

                <div style={{ textAlign: "center", maxWidth: "800px", position: "relative", zIndex: 1 }}>
                    {/* Logo */}
                    <div style={{ marginBottom: "32px" }}>
                        <div
                            style={{
                                width: "120px",
                                height: "120px",
                                background: "linear-gradient(135deg, rgb(71 178 181) 0%",
                                borderRadius: "24px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                margin: "0 auto",
                                boxShadow: "0 8px 32px rgba(26, 196, 171 0.3)",
                                animation: "pulse 2s ease-in-out infinite",
                            }}
                        >
                            <span style={{ color: "white", fontSize: "48px", fontWeight: "bold" }}>S</span>
                        </div>
                    </div>

                    {/* Main Heading */}
                    <Title
                        level={1}
                        style={{
                            fontSize: "72px",
                            fontWeight: "bold",
                            margin: "0 0 24px 0",
                            background: "linear-gradient(135deg, #52c41a 0%, #1890ff 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                            lineHeight: "1.2",
                        }}
                    >
                        SketchBoard
                    </Title>

                    <Paragraph
                        style={{
                            fontSize: "24px",
                            color: "#666",
                            marginBottom: "32px",
                            lineHeight: "1.6",
                        }}
                    >
                        Your creative workspace for ideas, projects, and inspiration.
                        <br />
                        <span style={{ color: "rgb(26 185 196)", fontWeight: "600" }}>Organize. Create. Collaborate.</span>
                    </Paragraph>

                    {/* CTA Button */}
                    <Button
                        type="primary"
                        size="large"
                        icon={<ArrowRightOutlined />}
                        onClick={() => { }}
                        style={{
                            height: "64px",
                            padding: "0 48px",
                            fontSize: "18px",
                            fontWeight: "600",
                            background: "rgb(26 185 196)",
                            border: "none",
                            borderRadius: "32px",
                            boxShadow: "rgb(26 185 196)",
                            transform: "translateY(0)",
                            transition: "all 0.3s ease",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = "translateY(-2px)"
                            e.currentTarget.style.boxShadow = "rgb(26 185 196)"
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = "translateY(0)"
                            e.currentTarget.style.boxShadow = "rgb(26 185 196)"
                        }}
                    >
                        Get Started
                    </Button>

                    {/* Stats */}
                    <Row gutter={[32, 16]} style={{ marginTop: "80px", maxWidth: "600px", margin: "80px auto 0" }}>
                        <Col span={8}>
                            <Statistic
                                title="Documents Created"
                                value={10000}
                                suffix="+"
                                valueStyle={{ color: "#52c41a", fontSize: "32px", fontWeight: "bold" }}
                            />
                        </Col>
                        <Col span={8}>
                            <Statistic
                                title="Active Users"
                                value={500}
                                suffix="+"
                                valueStyle={{ color: "#1890ff", fontSize: "32px", fontWeight: "bold" }}
                            />
                        </Col>
                        <Col span={8}>
                            <Statistic
                                title="Uptime"
                                value={99.9}
                                suffix="%"
                                valueStyle={{ color: "#722ed1", fontSize: "32px", fontWeight: "bold" }}
                            />
                        </Col>
                    </Row>
                </div>
            </div>

            {/* Features Section */}
            <div style={{ padding: "100px 20px", background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(10px)" }}>
                <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
                    <div style={{ textAlign: "center", marginBottom: "80px" }}>
                        <Title level={2} style={{ fontSize: "48px", marginBottom: "16px" }}>
                            Why Choose SketchBoard?
                        </Title>
                        <Paragraph style={{ fontSize: "20px", color: "#666", maxWidth: "600px", margin: "0 auto" }}>
                            Powerful features designed to enhance your creative workflow and boost productivity.
                        </Paragraph>
                    </div>

                    <Row gutter={[32, 32]}>
                        {features.map((feature, index) => (
                            <Col xs={24} sm={12} lg={6} key={index}>
                                <Card
                                    hoverable
                                    style={{
                                        height: "100%",
                                        textAlign: "center",
                                        borderRadius: "16px",
                                        border: "1px solid #f0f0f0",
                                        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                                        transition: "all 0.3s ease",
                                        animationDelay: `${index * 200}ms`,
                                        animation: "fadeInUp 0.8s ease-out forwards",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = "translateY(-8px)"
                                        e.currentTarget.style.boxShadow = "0 12px 40px rgba(0, 0, 0, 0.15)"
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = "translateY(0)"
                                        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.08)"
                                    }}
                                >
                                    <div style={{ marginBottom: "24px" }}>{feature.icon}</div>
                                    <Title level={4} style={{ marginBottom: "16px" }}>
                                        {feature.title}
                                    </Title>
                                    <Paragraph style={{ color: "#666", lineHeight: "1.6" }}>{feature.description}</Paragraph>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>
            </div>

            <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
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

export default LandingPage
