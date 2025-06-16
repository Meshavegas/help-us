package models

type Student struct {
	ID        uint   `json:"id" gorm:"primaryKey"`
	FirstName string `json:"first_name"`
	LastName  string `json:"last_name"`
	Email     string `json:"email"`
	Phone     string `json:"phone"`
	FamilyID  uint   `json:"family_id"`

	//relations
	Family Famille `json:"family" gorm:"foreignKey:FamilyID"`
}

// create student
func (u *User) CreateStudent(student *Student) error {
	return nil
}

type StudentCreateRequest struct {
	FirstName string `json:"first_name"`
	LastName  string `json:"last_name"`
	Email     string `json:"email"`
	Phone     string `json:"phone"`
	FamilyID  uint   `json:"family_id"`
}
