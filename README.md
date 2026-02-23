
🧠 Quiz API
A RESTful Quiz API built with Node.js, Express, and MongoDB.
This API allows users to create quizzes, add questions, submit answers, and calculate scores.

🚀 Features
User Registration & Login (JWT Authentication)
Create Quiz
Add Questions to Quiz
Get All Quizzes
Get Single Quiz
Submit Quiz Answers
Score Calculation

Admin Protected Routes
Error Handling Middleware
Pagination & Search Support

🛠️ Tech Stack
Node.js
Express.js
MongoDB
Mongoose
JSON Web Token (JWT)
bcryptjs
dotenv

🔐 Authentication
This API uses JWT Authentication.
After login, include token in headers:

Authorization: Bearer your_token_here

🧮 Sample Question Format
JSON
{
  "questionText": "What is the capital of France?",
  "options": ["Paris", "London", "Berlin", "Madrid"],
  "correctAnswer": "Paris"
}


🔒 Role-Based Access
User → Take quizzes
Admin → Create quizzes and add questions

🧪 Testing with Postman
Register user
Login to get token
Add token to Authorization header
Access protected routes

🌍 Deployment
You can deploy on:
Render
Railway
Heroku
VPS
Make sure to set environment variables on the hosting platform.

👨‍💻 Author
Azuama Odinaka Maximus
Backend Developer (Node.js & MongoDB)
📜 License
MIT License
