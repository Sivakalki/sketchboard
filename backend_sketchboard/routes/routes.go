package routes

import (
	"backend_sketchboard/controllers"
	"backend_sketchboard/middleware"

	"github.com/gin-gonic/gin"
)


	

func SetUpRoutes(router *gin.Engine){
	router.POST("/register", controllers.Register)
	router.POST("/login", controllers.Login)


	auth := router.Group("/api")
	auth.Use(middleware.AuthMiddleWare())

	auth.GET("/profile", func(c *gin.Context) {
		username := c.MustGet("username").(string)
		role := c.MustGet("role").(string)
		c.JSON(200, gin.H{"message": "Authenticated", "user": username, "role": role})
	})

	auth.POST("/idea", controllers.AddIdea)
	auth.GET("/ideas", controllers.GetIdeas)
	auth.GET("/my-ideas", controllers.GetMyIdeas)
	auth.GET("/get-categories", controllers.GetCategories)
	auth.GET("/get-documents/:role", controllers.GetDocuments)
	auth.GET("/ideas/:id", controllers.GetDocumentById)

}



