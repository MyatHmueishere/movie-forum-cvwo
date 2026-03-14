package database

import (
    "movie-forum-backend/models"
    "gorm.io/driver/sqlite"
    "gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
    db, err := gorm.Open(sqlite.Open("forum.db"), &gorm.Config{})
    if err != nil {
        panic("Failed to connect database")
    }

    db.AutoMigrate(&models.User{}, &models.Post{}, &models.Comment{})
    DB = db
}