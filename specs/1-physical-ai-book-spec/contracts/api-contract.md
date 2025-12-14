# API Contract for Physical AI Book User Progress Tracking

## Overview
This API contract defines the endpoints for tracking user progress through the Physical AI book. It allows users to save their progress, mark lessons as completed, and retrieve their learning history.

## Base URL
`https://api.physicalai-book.com/v1`

## Authentication
All endpoints require a valid API key in the header:
```
Authorization: Bearer {api_key}
```

## Endpoints

### 1. Save User Progress
**POST** `/progress`
Saves the user's current progress in a lesson or chapter.

#### Request
```json
{
  "userId": "string",
  "chapterId": "string",
  "lessonId": "string",
  "progress": {
    "completed": "boolean",
    "timeSpent": "number",
    "currentPosition": "number"
  }
}
```

#### Response (Success)
**Status: 201 Created**
```json
{
  "status": "success",
  "progressId": "string",
  "timestamp": "string (ISO 8601 date)"
}
```

#### Response (Error)
**Status: 400 Bad Request** - Invalid input data
**Status: 401 Unauthorized** - Invalid or missing API key
**Status: 500 Internal Server Error** - Server error

### 2. Retrieve User Progress
**GET** `/progress/{userId}/{chapterId}/{lessonId}`
Retrieves the user's progress for a specific lesson.

#### Path Parameters
- `{userId}` - The user's unique identifier
- `{chapterId}` - The chapter identifier
- `{lessonId}` - The lesson identifier

#### Response (Success)
**Status: 200 OK**
```json
{
  "progress": {
    "userId": "string",
    "chapterId": "string",
    "lessonId": "string",
    "completed": "boolean",
    "timeSpent": "number",
    "currentPosition": "number",
    "lastAccessed": "string (ISO 8601 date)"
  }
}
```

#### Response (Error)
**Status: 401 Unauthorized** - Invalid or missing API key
**Status: 404 Not Found** - No progress found for the given identifiers
**Status: 500 Internal Server Error** - Server error

### 3. Submit Feedback
**POST** `/feedback`
Submits user feedback for a specific lesson or chapter.

#### Request
```json
{
  "userId": "string",
  "contentId": "string",
  "rating": "number (1-5)",
  "comments": "string (optional)"
}
```

#### Response (Success)
**Status: 201 Created**
```json
{
  "status": "success",
  "feedbackId": "string",
  "timestamp": "string (ISO 8601 date)"
}
```

#### Response (Error)
**Status: 400 Bad Request** - Invalid input data
**Status: 401 Unauthorized** - Invalid or missing API key
**Status: 500 Internal Server Error** - Server error

### 4. Search Content
**GET** `/content/search?q={query}`
Searches the book content for the specified query.

#### Query Parameters
- `q` - The search query string

#### Response (Success)
**Status: 200 OK**
```json
{
  "query": "string",
  "results": [
    {
      "id": "string",
      "title": "string",
      "contentPreview": "string",
      "url": "string",
      "relevanceScore": "number"
    }
  ],
  "totalResults": "number",
  "executionTime": "number (ms)"
}
```

#### Response (Error)
**Status: 400 Bad Request** - Missing query parameter
**Status: 401 Unauthorized** - Invalid or missing API key
**Status: 500 Internal Server Error** - Server error