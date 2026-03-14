// main.go
package main

import (
    "movie-forum-backend/database"
    "movie-forum-backend/handlers"
    "movie-forum-backend/models"
    "github.com/gin-gonic/gin"
    "gorm.io/gorm"
)

func main() {
    router := gin.Default()

    router.Use(func(c *gin.Context) {
        c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
        c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS, PUT, DELETE")
        c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
        if c.Request.Method == "OPTIONS" {
            c.AbortWithStatus(204)
            return
        }
        c.Next()
    })

    database.ConnectDatabase()
    seedData(database.DB)

    // Users
    router.POST("/login", handlers.LoginUser)
    router.GET("/users/:user_id/posts", handlers.GetUserPosts)

    // Posts (CRUD)
    router.POST("/posts", handlers.CreatePost)
    router.GET("/posts/movie/:movie_id", handlers.GetPostsByMovie)
    router.POST("/posts/:post_id/like", handlers.LikePost)
    router.PUT("/posts/:post_id", handlers.UpdatePost)       // NEW: Update
    router.DELETE("/posts/:post_id", handlers.DeletePost)    // NEW: Delete

    // Comments (CRUD)
    router.POST("/comments", handlers.CreateComment)
    router.GET("/comments/:post_id", handlers.GetCommentsByPost)
    router.PUT("/comments/:comment_id", handlers.UpdateComment)    // NEW: Update
    router.DELETE("/comments/:comment_id", handlers.DeleteComment) // NEW: Delete

    router.Run(":8080")
}

func seedData(db *gorm.DB) {
    var count int64
    db.Model(&models.Post{}).Count(&count)
    if count == 0 {
        db.Create(&models.Post{MovieID: 1, UserID: 2, Content: "Incredible cinematography!", Likes: 15})
    }
}