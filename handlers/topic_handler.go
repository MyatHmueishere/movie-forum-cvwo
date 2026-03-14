package handlers

import (
	"net/http"
	"strconv"

	"movie-forum-backend/database"
	"movie-forum-backend/models"

	"github.com/gin-gonic/gin"
)

func GetTopics(c *gin.Context) {
	var topics []models.Topic
	database.DB.Preload("User").Find(&topics)
	c.JSON(http.StatusOK, topics)
}

func GetTopicByID(c *gin.Context) {
	topicID := c.Param("id")
	id, err := strconv.Atoi(topicID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid topic ID"})
		return
	}

	var topic models.Topic
	if err := database.DB.Preload("User").First(&topic, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Topic not found"})
		return
	}

	c.JSON(http.StatusOK, topic)
}

func CreateTopic(c *gin.Context) {
	var topic models.Topic
	if err := c.ShouldBindJSON(&topic); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	database.DB.Create(&topic)
	c.JSON(http.StatusCreated, topic)
}

func UpdateTopic(c *gin.Context) {
	topicID := c.Param("id")
	id, err := strconv.Atoi(topicID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid topic ID"})
		return
	}

	var topic models.Topic
	if err := database.DB.First(&topic, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Topic not found"})
		return
	}

	if err := c.ShouldBindJSON(&topic); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	database.DB.Save(&topic)
	c.JSON(http.StatusOK, topic)
}

func DeleteTopic(c *gin.Context) {
	topicID := c.Param("id")
	id, err := strconv.Atoi(topicID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid topic ID"})
		return
	}

	if err := database.DB.Delete(&models.Topic{}, id).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to delete topic"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Topic deleted successfully"})
}
