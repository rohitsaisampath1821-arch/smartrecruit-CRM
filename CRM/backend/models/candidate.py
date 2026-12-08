class Candidate:
    def __init__(
        self,
        id=None,
        name=None,
        phone=None,
        email=None,
        role=None,
        created_at=None
    ):
        self.id = id
        self.name = name
        self.phone = phone
        self.email = email
        self.role = role
        self.created_at = created_at

    def to_dict(self):
        return {
            "id": self.id,
            "name": self.name,
            "phone": self.phone,
            "email": self.email,
            "role": self.role,
            "created_at": str(self.created_at)
            if self.created_at else None
        }