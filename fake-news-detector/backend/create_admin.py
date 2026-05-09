"""
Quick script to create an admin user
"""
from database import SessionLocal, User
from auth import get_password_hash, generate_api_key

def create_admin():
    db = SessionLocal()
    
    # Check if admin exists
    existing = db.query(User).filter(User.email == "admin@fakenews.com").first()
    if existing:
        print("❌ Admin user already exists!")
        print(f"   Email: admin@fakenews.com")
        return
    
    # Create admin user
    admin = User(
        email="admin@fakenews.com",
        username="admin",
        hashed_password=get_password_hash("admin123"),
        full_name="Admin User",
        is_admin=True,
        is_active=True,
        api_key=generate_api_key(),
        plan="enterprise"
    )
    
    db.add(admin)
    db.commit()
    db.refresh(admin)
    
    print("✅ Admin user created successfully!")
    print(f"   Email: admin@fakenews.com")
    print(f"   Password: admin123")
    print(f"   API Key: {admin.api_key}")
    print("\n⚠️  Change the password after first login!")
    
    db.close()

if __name__ == "__main__":
    create_admin()
