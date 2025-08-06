package utils

import (
	"time"
	"github.com/golang-jwt/jwt/v5"
)

var jwtKey = []byte("abcdef")

type Claim struct {
	UserID   uint
	Username string
	Role     string
	jwt.RegisteredClaims
}

func GenerateJWT(userID uint, username, role string) (string,error){
	expirationTime := time.Now().Add(24 * time.Hour)

	claims := &Claim{
		UserID:   userID,
		Username: username,
		Role:     role,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(expirationTime),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	return token.SignedString(jwtKey)
}

// first brackets includes parameters
// second brackets includes return data types
func ParseJWT(tokenString string)(*Claim, error){
	claims := &Claim{}
	token, err := jwt.ParseWithClaims(tokenString, claims, func(token *jwt.Token) (interface{}, error) {
		return jwtKey, nil
	})

	if err != nil || !token.Valid {
		return nil, err
	}

	return claims, nil
}