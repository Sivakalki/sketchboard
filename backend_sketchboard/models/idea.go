package models

import "gorm.io/gorm"

type Idea struct {
	gorm.Model
	Title string
	AuthorID uint
	Author User  `gorm:"foreignKey:AuthorID"`   //here authorID, is stored in the database, this field is to access 
	Content string
	Tags string
}