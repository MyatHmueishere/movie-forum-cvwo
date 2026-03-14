package handlers

import (
    "movie-forum-backend/database"
    "movie-forum-backend/models"
    "net/http"
    "github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

// CreatePost - New Post logic
func CreatePost(c *gin.Context) {
    var post models.Post
    if err := c.ShouldBindJSON(&post); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    database.DB.Create(&post)
    database.DB.Preload("User").First(&post, post.ID)
    c.JSON(http.StatusOK, post)
}

// GetPostsByMovie - Fetch for movie details page
func GetPostsByMovie(c *gin.Context) {
    movieID := c.Param("movie_id")
    var posts []models.Post
    database.DB.Preload("User").Preload("Comments.User").Where("movie_id = ?", movieID).Find(&posts)
    c.JSON(http.StatusOK, posts)
}

// LikePost - Heart icon logic
func LikePost(c *gin.Context) {
    postID := c.Param("post_id")
    database.DB.Model(&models.Post{}).Where("id = ?", postID).UpdateColumn("likes", gorm.Expr("likes + ?", 1))
    c.JSON(http.StatusOK, gin.H{"message": "Liked"})
}

// UpdatePost - Edit functionality
func UpdatePost(c *gin.Context) {
    id := c.Param("post_id")
    var post models.Post
    if err := database.DB.First(&post, id).Error; err != nil {
        c.JSON(404, gin.H{"error": "Not found"})
        return
    }
    var input struct{ Content string `json:"content"` }
    c.ShouldBindJSON(&input)
    database.DB.Model(&post).Update("content", input.Content)
    c.JSON(200, post)
}

// DeletePost - Remove functionality
func DeletePost(c *gin.Context) {
    id := c.Param("post_id")
    database.DB.Where("post_id = ?", id).Delete(&models.Comment{})
    database.DB.Delete(&models.Post{}, id)
    c.JSON(200, gin.H{"message": "Deleted"})
}