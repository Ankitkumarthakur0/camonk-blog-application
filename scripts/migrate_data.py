import json
import random
import datetime

# 30 Names (15 Male, 15 Female)
males = [
    "James Smith", "Michael Johnson", "Robert Williams", "David Brown", "Joseph Jones",
    "Charles Garcia", "Thomas Miller", "Christopher Davis", "Daniel Rodriguez", "Matthew Martinez",
    "Anthony Hernandez", "Mark Lopez", "Donald Gonzalez", "Steven Wilson", "Paul Anderson"
]
females = [
    "Mary Johnson", "Patricia Moore", "Jennifer Taylor", "Linda Anderson", "Elizabeth Thomas",
    "Barbara Jackson", "Susan White", "Jessica Harris", "Sarah Martin", "Karen Thompson",
    "Nancy Garcia", "Lisa Martinez", "Betty Robinson", "Margaret Clark", "Sandra Rodriguez"
]

all_names = males + females

users = []
for i, name in enumerate(all_names):
    uid = f"user-{i+1}"
    first_name = name.split(" ")[0].lower()
    email = f"{first_name}{i+1}@camonk.com"
    
    # Generate random stats
    views = random.randint(1000, 50000)
    subscribers = random.randint(100, 10000)
    earnings = round(random.uniform(100.0, 5000.0), 2)
    
    # Avatar - using pravatar for diversity
    avatar = f"https://i.pravatar.cc/300?u={uid}"

    user = {
        "id": uid,
        "name": name,
        "email": email,
        "password": "camonk123", # Shared password
        "role": "Author",
        "avatar": avatar,
        "bio": f"Financial expert specialized in {random.choice(['Crypto', 'Real Estate', 'Stocks', 'Personal Finance'])}.",
        "stats": {
            "totalViews": views,
            "subscribers": subscribers,
            "earnings": earnings,
            "avgReadTime": random.randint(2, 10)
        }
    }
    users.append(user)

# Read existing db.json
with open('db.json', 'r') as f:
    data = json.load(f)

blogs = data['blogs']

# Link blogs to users
random.shuffle(users) # Shuffle users so blog 1 isn't always James Smith

for i, blog in enumerate(blogs):
    if i < len(users):
        user = users[i]
        blog['authorId'] = user['id']
        blog['author'] = user['name']
        blog['authorImage'] = user['avatar']
    else:
        # Fallback if more blogs than users
        blog['authorId'] = users[0]['id']
        blog['author'] = users[0]['name']
        blog['authorImage'] = users[0]['avatar']

# Write back
new_db = {
    "users": users,
    "blogs": blogs
}

with open('db.json', 'w') as f:
    json.dump(new_db, f, indent=4)

print(f"Successfully generated {len(users)} users and linked {len(blogs)} blogs.")
