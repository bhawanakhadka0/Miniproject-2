# Mini-Project #2 – MongoDB, Express, Node.js

# Simple MEN stack app to create items in a MongoDB collection.

## Setup
# 1. Clone repo and install dependencies:
```bash
git clone <your-repo-url>
cd <your-project-folder>
npm install
# Create .env file with 
MONGO_URI=your_mongodb_connection_string
PORT=5000

#Run server
npm start

#API Endpoint
#POST /api/items to create a new item
#Example JSON body:
{
    "name": "Pen",
    "description": "simple blue pen",
    "quantity": 10,
    "price": 2,
}
#Created by: Bhawana Khadka, Sarishma Giri, Karina Nepal
#Date: August 9, 2025