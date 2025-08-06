"use client"

import { useState, useEffect } from "react"
import { Layout, ConfigProvider, theme, message } from "antd"
import { Sidebar } from "../components/Sidebar"
import { MainContent } from "../components/MainContent"
import LandingPage from "../components/LandingPage"
import MarkdownEditorPage from "../components/EditorPage"
import DocumentViewer from "../components/ViewerDoc"
import DocumentEditor from "../components/EditorDoc"
import useAuth from "../hooks/useAuth"
import axios from "axios"
import AppLayout from "../components/AppLayout"

const { Content } = Layout

export default function Dashboard() {
    const [selectedCategory, setSelectedCategory] = useState(null)
    const [categories, setCategories] = useState([])
    const [currentView, setCurrentView] = useState("main") // main, editor, viewer, edit
    const [selectedDocument, setSelectedDocument] = useState(null)
    const [collapsed, setCollapsed] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const { apiurl, token, handleLogout } = useAuth()

    // Fetch categories from API
    const fetchCategories = async () => {
        console.log("Fetching categories...")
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
        } catch (e) {
            message.error(e.response?.data?.message || e.message || "Failed to load categories")
        }
    }



    // Load categories when token is available
    useEffect(() => {
        if (token) {
            fetchCategories()
        }
    }, [token])

    // Load documents when category changes
    useEffect(() => {
        if (selectedCategory && currentView === "main") {
            fetchDocuments()
        }
    }, [selectedCategory, currentView])

    // Navigation handlers
    const handleAddDocument = () => {
        setCurrentView("editor")
        setSelectedDocument(null)
    }

    const handleViewDocument = (document) => {
        setSelectedDocument(document)
        setCurrentView("viewer")
    }

    const handleEditDocument = (document) => {
        setSelectedDocument(document)
        setCurrentView("edit")
    }

    const handleDeleteDocument = async (documentId) => {
        try {
            await axios.delete(`${apiurl}/api/delete-document/${documentId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            })

            // Remove document from local state
            setDocuments((prev) => prev.filter((doc) => doc.id !== documentId))
            message.success("Document deleted successfully!")

            // If we're viewing the deleted document, go back to main
            if (selectedDocument && selectedDocument.id === documentId) {
                setCurrentView("main")
                setSelectedDocument(null)
            }
        } catch (e) {
            message.error(e.response?.data?.message || e.message || "Failed to delete document")
        }
    }

    const handleSaveDocument = async (documentData) => {
        try {
            if (selectedDocument) {
                // Update existing document
                const response = await axios.put(`${apiurl}/api/update-document/${selectedDocument.id}`, documentData, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                })

                const updatedDoc = response.data.document
                setDocuments((prev) => prev.map((doc) => (doc.id === selectedDocument.id ? updatedDoc : doc)))
                message.success("Document updated successfully!")
            } else {
                // Create new document
                const response = await axios.post(
                    `${apiurl}/api/create-document`,
                    {
                        ...documentData,
                        category: selectedCategory,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    },
                )

                const newDoc = response.data.document
                setDocuments((prev) => [newDoc, ...prev])
                message.success("Document created successfully!")
            }

            // Navigate back to main view
            setCurrentView("main")
            setSelectedDocument(null)
        } catch (e) {
            message.error(e.response?.data?.message || e.message || "Failed to save document")
            throw e // Re-throw to let the editor handle the error state
        }
    }

    const handleBackToMain = () => {
        setCurrentView("main")
        setSelectedDocument(null)
    }

    const handleCategorySelect = (category) => {
        setSelectedCategory(category)
        setCurrentView("main")
        setSelectedDocument(null)
    }

    return (
        <AppLayout>
            <LandingPage />
        </AppLayout>
    )
}
