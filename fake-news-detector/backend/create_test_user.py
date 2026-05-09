from database import SessionLocal, User
from auth import get_password_hash

db = SessionLocal()

# Delete existing test user if exists
existing_user = db.query(User).filter(User.email == 'demo@test.com').first()
if existing_user:
    db.delete(existing_user)
    db.commit()
    print("✓ Deleted existing demo user")

# Create new test user
test_user = User(
    email='demo@test.com',
    username='demo',
    hashed_password=get_password_hash('demo123'),
    full_name='Demo User',
    is_active=True,
    is_admin=False,
    plan='free'
)

db.add(test_user)
db.commit()
db.refresh(test_user)

print("\n✓ Test user created successfully!")
print(f"  Email: demo@test.com")
print(f"  Password: demo123")
print(f"  Username: {test_user.username}")
print(f"  ID: {test_user.id}")
print("\nYou can now login with these credentials!")

db.close()
