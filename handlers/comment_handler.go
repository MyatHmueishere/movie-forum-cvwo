package handlers

import (
    "movie-forum-backend/database"
    "movie-forum-backend/models"
    "net/http"

    "github.com/gin-gonic/gin"
)

// CreateComment - Saves a reply and returns it with User data
func CreateComment(c *gin.Context) {
    var comment models.Comment
    if err := c.ShouldBindJSON(&comment); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    database.DB.Create(&comment)
    
    // Load the user who just commented so the UI updates correctly
    database.DB.Preload("User").First(&comment, comment.ID)
    
    c.JSON(http.StatusOK, comment)
}

// GetCommentsByPost - Retrieves comments for a post including author names
func GetCommentsByPost(c *gin.Context) {
    postID := c.Param("post_id")
    var comments []models.Comment

    // Added Preload("User") here too!
    if err := database.DB.Preload("User").Where("post_id = ?", postID).Find(&comments).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Could not retrieve comments"})
        return
    }
    c.JSON(http.StatusOK, comments)
}

// handlers/comment_handler.go

// UpdateComment - Edit a reply
func UpdateComment(c *gin.Context) {
    commentID := c.Param("comment_id")
    var comment models.Comment

    if err := database.DB.First(&comment, commentID).Error; err != nil {
        c.JSON(http.StatusNotFound, gin.H{"error": "Comment not found"})
        return
    }

    var input struct {
        Content string `json:"content"`
    }
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid input"})
        return
    }

    // Update and reload user data for the frontend
    database.DB.Model(&comment).Update("content", input.Content)
    database.DB.Preload("User").First(&comment, comment.ID)
    
    c.JSON(http.StatusOK, comment)
}

// DeleteComment - Remove a reply
func DeleteComment(c *gin.Context) {
    commentID := c.Param("comment_id")
    if err := database.DB.Delete(&models.Comment{}, commentID).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Delete failed"})
        return
    }
    c.JSON(http.StatusOK, gin.H{"message": "Comment deleted"})
}