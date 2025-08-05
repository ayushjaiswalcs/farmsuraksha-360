# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Endpoints

### Health Check
**GET** `/health`

Returns API status and statistics.

**Response:**
```json
{
  "success": true,
  "message": "FarmSuraksha 360 API is running",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "stats": {
    "users": 0,
    "plans": 3,
    "selectedPlans": 0
  }
}
```

### Register User
**POST** `/register-user`

Register a new farmer user.

**Request Body:**
```json
{
  "name": "Farmer Name",
  "age": "35",
  "landSize": "5.5",
  "income": "medium",
  "language": "en"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "1234567890",
    "name": "Farmer Name",
    "status": "registered"
  }
}
```

### Get Plans
**GET** `/plans?language=en|hi`

Get available insurance plans in specified language.

**Query Parameters:**
- `language`: `en` (English) or `hi` (Hindi)

**Response:**
```json
{
  "success": true,
  "plans": [
    {
      "id": "basic",
      "name": "Basic Plan",
      "coverage": "₹50,000",
      "premium": "₹2,000/year",
      "benefits": ["Natural disaster coverage", "Crop loss protection", "Basic support"]
    }
  ]
}
```

### Select Plan
**POST** `/select-plan`

Select an insurance plan for a user.

**Request Body:**
```json
{
  "userId": "1234567890",
  "planId": "premium",
  "userData": {
    "name": "Farmer Name",
    "age": "35",
    "landSize": "5.5",
    "income": "medium"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Plan selected successfully",
  "selection": {
    "id": "9876543210",
    "planName": "Premium Plan",
    "policyNumber": "FS360-12345678",
    "status": "selected"
  }
}
```

### Get Legacy Kit Preview
**GET** `/legacy-kit-preview?language=en|hi`

Get legacy kit items with documents and stories.

**Query Parameters:**
- `language`: `en` (English) or `hi` (Hindi)

**Response:**
```json
{
  "success": true,
  "legacyKit": {
    "items": [
      {
        "id": 1,
        "type": "document",
        "title": "Insurance Certificate",
        "description": "Your insurance certificate and policy document"
      }
    ]
  }
}
```

## Error Responses

All endpoints return error responses in this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

Common HTTP status codes:
- `400`: Bad Request (missing required fields)
- `404`: Not Found (resource not found)
- `500`: Internal Server Error