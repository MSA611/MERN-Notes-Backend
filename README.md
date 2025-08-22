# 📝 Secure Notes Management API

> A robust and scalable RESTful API for managing notes with built-in security features and rate limiting.

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)

## 🌟 Features

- ✅ **Full CRUD Operations** - Create, Read, Update, and Delete notes
- 🔒 **Rate Limiting** - Redis-powered request throttling (2 requests per 20 seconds)
- 🗄️ **MongoDB Integration** - Robust data persistence with Mongoose ODM
- 🏗️ **MVC Architecture** - Clean separation of concerns
- ⚡ **Modern ES6+** - Latest JavaScript features with module support
- 🛡️ **Error Handling** - Comprehensive error management and validation
- 🔧 **Environment Configuration** - Secure configuration management
- 📊 **Timestamps** - Automatic creation and update tracking

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Redis instance (Upstash recommended)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd secure-notes-management-api
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   Create a `.env` file in the root directory:

   ```env
   MONGO_URL=mongodb://127.0.0.1:27017/Notes
   PORT=5001
   UPSTASH_REDIS_REST_URL=your_upstash_redis_url
   UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
   REDIS_URL=your_redis_connection_string
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

The API will be available at `http://localhost:5001`

## 📚 API Documentation

### Base URL

```
http://localhost:5001/api/notes
```

### Endpoints

| Method   | Endpoint | Description       | Request Body         |
| -------- | -------- | ----------------- | -------------------- |
| `GET`    | `/`      | Get all notes     | -                    |
| `GET`    | `/:id`   | Get specific note | -                    |
| `POST`   | `/`      | Create new note   | `{ title, content }` |
| `PUT`    | `/:id`   | Update note       | `{ title, content }` |
| `DELETE` | `/:id`   | Delete note       | -                    |

### 📝 Request/Response Examples

#### Create a Note

```bash
POST /api/notes
Content-Type: application/json

{
  "title": "My First Note",
  "content": "This is the content of my note."
}
```

**Response:**

```json
{
  "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
  "title": "My First Note",
  "content": "This is the content of my note.",
  "createdAt": "2023-09-06T10:30:00.000Z",
  "updatedAt": "2023-09-06T10:30:00.000Z"
}
```

#### Get All Notes

```bash
GET /api/notes
```

**Response:**

```json
[
  {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "title": "My First Note",
    "content": "This is the content of my note.",
    "createdAt": "2023-09-06T10:30:00.000Z",
    "updatedAt": "2023-09-06T10:30:00.000Z"
  }
]
```

## 🏗️ Project Structure

```
src/
├── Connection/
│   └── Connection.js      # MongoDB connection configuration
├── Controller/
│   └── Controller.js      # Business logic and request handlers
├── Middleware/
│   └── RateLimiter.js     # Rate limiting middleware
├── Model/
│   └── Note.js           # Mongoose schema and model
├── Router/
│   └── Router.js         # API route definitions
├── Upstash/
│   └── Upstash.js        # Redis rate limiting configuration
└── server.js             # Application entry point
```

## 🔧 Technologies Used

### Backend Framework

- **Node.js** - JavaScript runtime environment
- **Express.js** - Fast, unopinionated web framework

### Database & ODM

- **MongoDB** - NoSQL document database
- **Mongoose** - Elegant MongoDB object modeling

### Security & Performance

- **Upstash Redis** - Serverless Redis for rate limiting
- **Rate Limiting** - Sliding window algorithm (2 requests/20s)

### Development Tools

- **Nodemon** - Auto-restart development server
- **dotenv** - Environment variable management
- **ES6 Modules** - Modern JavaScript module system

## 🛡️ Security Features

### Rate Limiting

- **Algorithm:** Sliding window
- **Limit:** 2 requests per 20 seconds per IP
- **Storage:** Redis (Upstash)
- **Response:** 429 Too Many Requests

### Data Validation

- Required field validation
- MongoDB schema enforcement
- Error handling for invalid requests

## 📊 Error Handling

The API provides comprehensive error responses:

| Status Code | Description           |
| ----------- | --------------------- |
| `200`       | Success               |
| `201`       | Created               |
| `404`       | Not Found             |
| `429`       | Too Many Requests     |
| `500`       | Internal Server Error |

## 🚀 Deployment

### Environment Variables

Ensure all required environment variables are set:

- `MONGO_URL` - MongoDB connection string
- `PORT` - Server port (default: 5001)
- `UPSTASH_REDIS_REST_URL` - Upstash Redis URL
- `UPSTASH_REDIS_REST_TOKEN` - Upstash Redis token

### Production Considerations

- Use MongoDB Atlas for production database
- Configure proper CORS settings
- Implement authentication/authorization
- Add request logging
- Set up monitoring and health checks

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/MSA611)

---

<div align="center">
  <p>⭐ Star this repository if you found it helpful!</p>
  <p>Made with ❤️ and lots of ☕</p>
</div>

