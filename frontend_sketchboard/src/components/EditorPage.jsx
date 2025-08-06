"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import { Layout, Typography, Button, Input, Space, Breadcrumb, Tag, message, Select } from "antd"
import { ArrowLeftOutlined, SaveOutlined, TagOutlined, DeleteOutlined } from "@ant-design/icons"
import SimpleMDE from "react-simplemde-editor"
import "easymde/dist/easymde.min.css"
import useAuth from "../hooks/useAuth"
import { useNavigate } from "react-router-dom"

const { Content } = Layout
const { Title, Text } = Typography
const { Option } = Select

const MarkdownEditorPage = () => {
    const [content, setContent] = useState("")
    const [title, setTitle] = useState("Untitled Document")
    const [tags, setTags] = useState([])
    const [tagInput, setTagInput] = useState("")
    const [status, setStatus] = useState("draft")
    const [isSaving, setIsSaving] = useState(false)
    const [draftKey, setDraftKey] = useState(null)
    const { apiurl, token } = useAuth();
    const editorRef = useRef(null)
    const navigate = useNavigate();

    useEffect(() => {
        const key = `draft_${token}_${Date.now()}`
        setDraftKey(key)
    }, [token])

    // Load draft from localStorage on component mount
    useEffect(() => {
        if (draftKey) {
            const savedDraft = localStorage.getItem(draftKey)
            if (savedDraft) {
                try {
                    const draft = JSON.parse(savedDraft)
                    setContent(draft.content || "")
                    setTitle(draft.title || "Untitled Document")
                    setTags(draft.tags || [])
                    setStatus(draft.status || "draft")
                    message.info("Draft loaded from previous session")
                } catch (error) {
                    console.error("Error loading draft:", error)
                }
            }
        }
    }, [draftKey])

    // Save draft to localStorage whenever content changes
    useEffect(() => {
        if (draftKey && (content || title !== "Untitled Document" || tags.length > 0)) {
            const draft = {
                content,
                title,
                tags,
                status,
                lastModified: new Date().toISOString(),
            }
            localStorage.setItem(draftKey, JSON.stringify(draft))
        }
    }, [content, title, tags, status, draftKey])

    // Extract title from first line of content
    useEffect(() => {
        const lines = content.split("\n")
        const firstLine = lines[0]?.replace(/^#+\s*/, "").trim() || "Untitled Document"

        if (firstLine !== title && firstLine !== "Untitled Document") {
            setTitle(firstLine.slice(0, 100))
        }
    }, [content])

    // Handle tag input
    const handleTagInputChange = (e) => {
        setTagInput(e.target.value)
    }

    const handleTagInputKeyPress = (e) => {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault()
            addTag()
        }
    }

    const addTag = () => {
        const newTags = tagInput
            .split(",")
            .map((tag) => tag.trim())
            .filter((tag) => tag && !tags.includes(tag))

        if (newTags.length > 0) {
            setTags((prev) => [...prev, ...newTags])
            setTagInput("")
        }
    }

    const removeTag = (tagToRemove) => {
        setTags((prev) => prev.filter((tag) => tag !== tagToRemove))
    }

    // Save document function
    const handleSave = async () => {
        if (!content.trim()) {
            message.error("Please add some content before saving")
            return
        }

        setIsSaving(true)

        try {
            const response = await fetch(`${apiurl}/api/idea`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}` // Assumes JWT is stored
                },
                body: JSON.stringify({
                    Title: title || content.split("\n")[0].slice(0, 20),
                    Content: content,
                    Tags: tags.join(","),
                }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || "Failed to save")
            }

            message.success("Document saved successfully!")

            navigate(-1);

        } catch (error) {
            console.error("Save error:", error)
            message.error("Failed to save document")
        } finally {
            setIsSaving(false)
        }
    }


    const handleDeleteDraft = () => {
        if (draftKey) {
            localStorage.removeItem(draftKey)
            message.success("Draft deleted")
        }
        setContent("")
        setTitle("Untitled Document")
        setTags([])
        setStatus("draft")
    }

    const simpleMDEOptions = useMemo(() => ({
        spellChecker: false,
        placeholder: "Start writing your document here...\n\n# Your Title\n\nYour content goes here...",
        toolbar: [
            "bold",
            "italic",
            "heading",
            "|",
            "quote",
            "unordered-list",
            "ordered-list",
            "|",
            "link",
            "image",
            "table",
            "|",
            "preview",
            "side-by-side",
            "fullscreen",
            "|",
            "guide",
        ],
        status: false,
        autosave: {
            enabled: false,
        },
        renderingConfig: {
            singleLineBreaks: false,
            codeSyntaxHighlighting: true,
        },
    }), [])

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
                <Breadcrumb
                    style={{ marginBottom: "16px" }}
                    items={[{ title: "Dashboard", href: "/" }, { title: "New Document" }]}
                />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>

                        <div>
                            <Title level={3} style={{ margin: 0 }}>
                                {title}
                            </Title>
                            <Text type="secondary">Auto-saved as draft</Text>
                        </div>
                    </div>

                    <Space>
                        <Button
                            icon={<DeleteOutlined />}
                            onClick={handleDeleteDraft}
                            type="text"
                            danger
                            disabled={!content && title === "Untitled Document" && tags.length === 0}
                        >
                            Delete Draft
                        </Button>
                        <Button
                            type="primary"
                            icon={<SaveOutlined />}
                            onClick={handleSave}
                            loading={isSaving}
                            size="large"
                            style={{
                                background: "linear-gradient(135deg, #52c41a 0%, #73d13d 100%)",
                                border: "none",
                            }}
                        >
                            {isSaving ? "Saving..." : "Save Document"}
                        </Button>
                    </Space>
                </div>

                {/* Status and Tags Section */}
                <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>

                    {/* Tags Section */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1 }}>
                        <TagOutlined />
                        <Text strong>Tags:</Text>
                        <Input
                            placeholder="Add tags (comma separated)..."
                            value={tagInput}
                            onChange={handleTagInputChange}
                            onKeyPress={handleTagInputKeyPress}
                            onBlur={addTag}
                            style={{ width: "300px" }}
                            size="small"
                        />
                    </div>
                </div>

                {/* Tags Display */}
                {tags.length > 0 && (
                    <div style={{ marginTop: "12px" }}>
                        <Space size={[4, 8]} wrap>
                            {tags.map((tag) => (
                                <Tag key={tag} closable onClose={() => removeTag(tag)} color="green">
                                    {tag}
                                </Tag>
                            ))}
                        </Space>
                    </div>
                )}
            </div>

            {/* Editor */}
            <div style={{ background: "white" }}>
                <SimpleMDE
                    ref={editorRef}
                    defaultValue={content}
                    onChange={(value) => setContent(value)}
                    options={simpleMDEOptions}
                />

            </div>

            <style jsx global>{`
        .CodeMirror {
          border: none !important;
          font-size: 16px !important;
          line-height: 1.6 !important;
          padding: 32px !important;
          min-height: calc(100vh - 200px) !important;
        }
        
        .CodeMirror-focused .CodeMirror-selected {
          background: rgba(82, 196, 26, 0.1) !important;
        }
        
        .editor-toolbar {
          border: none !important;
          border-bottom: 1px solid #f0f0f0 !important;
          background: rgba(255, 255, 255, 0.95) !important;
          backdrop-filter: blur(10px) !important;
          position: sticky !important;
          top: 140px !important;
          z-index: 5 !important;
          padding: 12px 32px !important;
        }
        
        .editor-toolbar button {
          color: #666 !important;
          border: none !important;
          background: transparent !important;
        }
        
        .editor-toolbar button:hover {
          background: rgba(82, 196, 26, 0.1) !important;
          color: #52c41a !important;
        }
        
        .editor-toolbar button.active {
          background: rgba(82, 196, 26, 0.15) !important;
          color: #52c41a !important;
        }
        
        .editor-preview {
          padding: 32px !important;
          font-size: 16px !important;
          line-height: 1.6 !important;
        }
        
        .editor-preview h1,
        .editor-preview h2,
        .editor-preview h3,
        .editor-preview h4,
        .editor-preview h5,
        .editor-preview h6 {
          color: #52c41a !important;
        }
      `}</style>
        </div>
    )
}

export default MarkdownEditorPage
