package main

import (
	"backend_sketchboard/db"
	"backend_sketchboard/models"
	"backend_sketchboard/routes"
	"fmt"

	"github.com/gin-gonic/gin"
)


func CORSMiddleware() gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*") // Use specific origin in production
		c.Writer.Header().Set("Access-Control-Allow-Credentials", "true")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS, GET, PUT")

		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}

		c.Next()
	}
}

func main(){
	db.Connect()
	db.DB.AutoMigrate(&models.User{}, &models.Idea{})

	router := gin.Default()
	router.Use(CORSMiddleware()) 

	routes.SetUpRoutes(router)
	
	fmt.Println("Server running on http://localhost:8080")

	router.Run(":8080")

}