package models

import "gorm.io/gorm"

type Topic struct {
	gorm.Model
	Title  string `json:"title"`
	UserID uint   `json:"user_id"`
	User   User   `gorm:"foreignKey:UserID"`
}
