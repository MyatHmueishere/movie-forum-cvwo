package handlers

import (
	"movie-forum-backend/database"
	"movie-forum-backend/models"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

// Login with username only
func LoginUser(c *gin.Context) {
	var request struct {
		Name string `json:"name"`
	}

	if err := c.ShouldBindJSON(&request); err != nil || request.Name == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Username is required"})
		return
	}

	var user models.User

	// Check if username exists
	if err := database.DB.Where("name = ?", request.Name).First(&user).Error; err != nil {
		// If not, create new user
		user = models.User{Name: request.Name}
		database.DB.Create(&user)
	}

	c.JSON(http.StatusOK, user)
}

// Get all posts for a user
// handlers/user_handler.go

func GetUserPosts(c *gin.Context) {
    userIDStr := c.Param("user_id")
    userID, err := strconv.Atoi(userIDStr)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid user ID"})
        return
    }

    var posts []models.Post
    // THE FIX: We preload "User" (for the post) AND "Comments.User" (for the people replying)
    err = database.DB.Preload("User").Preload("Comments.User").Where("user_id = ?", userID).Order("created_at desc").Find(&posts).Error

    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not find your posts"})
        return
    }

    c.JSON(http.StatusOK, posts)
}