package models

import "gorm.io/gorm"

type Post struct {
	gorm.Model
	MovieID  int       `json:"movieId"`
	UserID   int       `json:"userId"`
	// This line below is the fix!
	User     User      `gorm:"foreignKey:UserID" json:"user"` 
	Content  string    `json:"content"`
	Likes    int       `json:"likes"`
	Comments []Comment `json:"comments" gorm:"foreignKey:PostID"`
}