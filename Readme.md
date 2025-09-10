# HTTP URL Shortener Microservice

A robust backend service that creates shortened URLs with custom shortcodes, expiration handling, and redirection capabilities.

## Tech Stack
- **Node.js & Express** - REST API framework
- **MongoDB & Mongoose** - Database and ODM
- **Custom Logging Middleware** - Structured logging with authentication
- **NanoID** - Unique shortcode generation

## API Endpoints

### Create Short URL
```
POST /shorturls
```
**Request:**
```
{
  "url": "https://example.com/very-long-url",
  "validity": 60,
  "shortcode": "custom123"
}
```
**Response:**
```
{
  "shortLink": "http://localhost:3000/custom123",
  "expiry": "2025-09-10T14:30:00.000Z"
}
```

![alt text](image.png)

### Redirect to Original URL
```
GET /:shortcode
```
Redirects to original URL if valid and not expired.

![alt text](image-1.png)

## Setup & Run

1. **Install dependencies:**
   ```
   npm install
   ```

2. **Configure environment (.env):**
   ```
   PORT=3000
   DB_URI=mongodb://localhost:27017/urlshortener
   BASE_URL=http://localhost:3000
   ```

3. **Start the service:**
   ```
   npm run dev
   ```

# Key Features
- **Global uniqueness** - All shortcodes are unique across the system
- **Custom shortcodes** - Users can provide custom 4-30 character codes
- **Auto-expiration** - Links expire after specified time (default: 30 minutes)
- **Comprehensive logging** - All operations logged via authentication middleware
- **Robust error handling** - Proper HTTP status codes and error messages
