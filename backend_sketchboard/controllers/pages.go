package controllers

import (
	"backend_sketchboard/db"
	"backend_sketchboard/models"
	"fmt"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
)

func GetIdeas(c *gin.Context) {
    var ideas []models.Idea

    if err := db.DB.Find(&ideas).Error; err != nil {
        fmt.Println(err.Error())
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Unable to fetch ideas"})
        return
    }

    c.JSON(http.StatusOK, gin.H{"ideas": ideas})
}

func GetMyIdeas(c *gin.Context){
	var ideas = []models.Idea{}

	userID := c.MustGet("userID").(uint)
	if err:= db.DB.Where("authorId = ?",userID ).Find(&ideas); err!=nil{
		c.JSON(http.StatusInternalServerError, gin.H{"error":"Unable to fetch ideas"})
		return
	}

	c.JSON(200, gin.H{"ideas": ideas})

}



// Note: use *models.User and return (*models.User, error)
func GetUserInstance(userID uint) (*models.User, error) {
    var user models.User

    // Find the user by primary key (ID)
    if err := db.DB.First(&user, userID).Error; err != nil {
        return nil, err
    }

    return &user, nil
}

func AddIdea(c *gin.Context) {
    var idea models.Idea

    // Bind JSON payload into idea struct (excluding Author and AuthorID)
    if err := c.BindJSON(&idea); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    // Get userID from context (case-sensitive key)
    userIDRaw, exists := c.Get("userID")
    if !exists {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "UserID not found in context"})
        return
    }

    userID, ok := userIDRaw.(uint)
    if !ok {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "UserID has invalid type"})
        return
    }

    // Fetch the full user instance from DB
    userInstance, err := GetUserInstance(userID)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "User not found"})
        return
    }

    // Assign AuthorID and Author to idea
    idea.AuthorID = userID
    idea.Author = *userInstance  // Assign user struct to Author field

    // Save idea to DB
    if err := db.DB.Create(&idea).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not save idea"})
        return
    }

    fmt.Printf("Idea created with ID %d, AuthorID %d \n", idea.ID, idea.AuthorID)
    fmt.Printf("Author username: %s\n", idea.Author.Username)

    c.JSON(http.StatusOK, gin.H{"message": "saved", "idea": idea})
}


func GetCategories(c *gin.Context) {
    type CategoryCount struct {
        ID        int    `json:"id"`        // unique ID per category (generated here)
        Role      string `json:"role"`
        IdeaCount int64  `json:"idea_count"`
    }

    type UserData struct {
        Username string `json:"username"`
        Email    string `json:"email"`
        ID       uint   `json:"id"`
        Role     string `json:"role"`
    }

    // 1. Query categories (role + count)
    var results []CategoryCount
    err := db.DB.Table("ideas").
        Select("users.role, COUNT(ideas.id) as idea_count").
        Joins("JOIN users ON ideas.author_id = users.id").
        Group("users.role").
        Scan(&results).Error
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch categories"})
        return
    }
    // Assign unique incremental ID to each category
    for i := range results {
        results[i].ID = i + 1
    }

    userIDRaw, exists := c.Get("userID")
    if !exists {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "UserID not found"})
        return
    }
    userID, ok := userIDRaw.(uint)
    if !ok {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "UserID has invalid type"})
        return
    }

    var user UserData
    err = db.DB.Table("users").
        Select("username, email, id, role").
        Where("id = ?", userID).
        Scan(&user).Error
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch user"})
        return
    }

    // 3. Respond with both
    c.JSON(http.StatusOK, gin.H{
        "categories": results,
        "users":      user,
    })
}



func GetDocuments(c *gin.Context) {
    role := c.Param("role")  // Read role string from URL path parameter

	type Document struct{
		Username  string 
		Id uint
		Content string
		Title string
		Tags string
		CreatedAt time.Time
	}

    var documents []Document

    err := db.DB.Table("ideas").
        Select("users.username, ideas.id, ideas.content, ideas.title, ideas.tags, ideas.created_at").
        Joins("JOIN users ON ideas.author_id = users.id").
        Where("users.role = ?", role).
        Order("ideas.created_at DESC").
        Scan(&documents).Error

    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch documents"})
        return
    }

    c.JSON(http.StatusOK, gin.H{"documents": documents})
}


func GetDocumentById(c *gin.Context){
	id := c.Param("id")
    if id == "" || id == "undefined" {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid ID"})
        return
    }

    var idea models.Idea
    if err := db.DB.Preload("Author").First(&idea, id).Error; err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "Idea not found"})
        return
    }

    c.JSON(http.StatusOK, gin.H{"idea": idea})
}



func DeleteIdea(c *gin.Context) {
    idParam := c.Param("id")
    ideaID, err := strconv.Atoi(idParam)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid idea ID"})
        return
    }

    var idea models.Idea

    // Check if idea exists and belongs to user
    if err := db.DB.First(&idea, ideaID).Error; err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "Idea not found"})
        return
    }

    // Optional: Check user owns this idea
    userIDRaw, exists := c.Get("userID")
    if !exists {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
        return
    }
    userID := userIDRaw.(uint)

    if idea.AuthorID != userID {
        c.JSON(http.StatusForbidden, gin.H{"error": "Not your idea"})
        return
    }

    // Delete idea
    if err := db.DB.Delete(&idea).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete idea"})
        return
    }

    c.JSON(http.StatusOK, gin.H{"message": "Idea deleted successfully"})
}