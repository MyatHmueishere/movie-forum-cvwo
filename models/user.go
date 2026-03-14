// models/user.go
package models

import "gorm.io/gorm"

type User struct {
    gorm.Model
    Name string `json:"name" gorm:"unique"`
}