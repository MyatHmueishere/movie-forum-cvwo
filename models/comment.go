// models/comment.go
package models

import "gorm.io/gorm"

type Comment struct {
    gorm.Model
    PostID  int    `json:"postId"`
    UserID  int    `json:"userId"`
    // ADD THIS LINE: It links the comment to the User who wrote it
    User    User   `gorm:"foreignKey:UserID" json:"user"` 
    Content string `json:"content"`
}