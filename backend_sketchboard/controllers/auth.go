package controllers

import (
	"backend_sketchboard/db"
	"backend_sketchboard/models"
	"backend_sketchboard/utils"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
)

// HashPassword hashes a plain password
func HashPassword(password string) (string, error) {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), 14)
	return string(bytes), err
}

// CheckPassword compares a hashed password with a plain one
func CheckPassword(hashedPassword, password string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hashedPassword), []byte(password))
	return err == nil
}

func Register(c *gin.Context) {
	var input models.User

	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	hashedPassword, err := HashPassword(input.Password)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Password encryption failed"})
		return
	}

	user := models.User{
		Email:    input.Email,
		Username: input.Username,
		Password: hashedPassword,
		Role:     input.Role,
	}

	if err := db.DB.Create(&user).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "User could not be created"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "User registered successfully"})
}



func SampleRegister(){
	user := models.User{
		Email:    "test@example.com",
		Username: "testuser",
		Password: "123456", // plaintext for demo; we'll hash it later
		Role:     "user",
	}

	var existing models.User

	result := db.DB.Where("email = ?", user.Email).First(&existing)

	if result.RowsAffected == 0 {
		if err := db.DB.Create(&user).Error; err != nil {
			log.Println("Error creating user:", err)
		} else {
			log.Println("Static user created:", user.Username)
		}
	} else {
		log.Println("User already exists:", existing.Username)
	}

}


func Login(c *gin.Context){
	var input struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}

	if err := c.ShouldBindJSON(&input); err!=nil{
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
		return
	}

	var user models.User
	if err := db.DB.Where("email = ?", input.Email).First(&user).Error; err!=nil{
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Email doesnot exist"})
		return
	}

	if !CheckPassword(user.Password, input.Password) {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid password"})
		return  
	}

	token, err := utils.GenerateJWT(user.ID, user.Username, user.Role)
	if err != nil{
		c.JSON(http.StatusInternalServerError, gin.H{"error":"Could not generate token"})
		return 
	}

	c.JSON(http.StatusOK, gin.H{
		"message":  "Login successful",
		"token": token,
	})
}
