# REST API Specification for Backend Engineer

This document specifies the REST API endpoints required to support the Simaorka System frontend. The frontend is configured to consume these endpoints when `NEXT_PUBLIC_BACKEND_TYPE="server"`.

**Base URL**: `http://localhost:8000` (configurable via `API_URL`)
**Content-Type**: `application/json`

## Authentication

### Get Current User
Returns the currently authenticated user.

- **Endpoint**: `GET /auth/me`
  {
    "id": "user_123",
    "email": "user@example.com",
    "full_name": "John Doe",
    "avatar_url": "/avatar.png",
    "role": "admin"
  }
- **Error (401)**: Returns `null` or 401 status if not authenticated.

---

## Organizations

### List Organizations
Returns a list of all organizations.

- **Endpoint**: `GET /organizations`
- **Response**: `Organization[]`
  ```json
  [
    {
      "id": "1",
      "name": "UKM Robotika",
      "description": "...",
      "category": "Teknologi",
      "memberCount": 45,
      "image": "/robotics.jpg"
      // ... other fields
    }
  ]
  ```

### Get Organization by ID
Returns details of a specific organization.

- **Endpoint**: `GET /organizations/:id`
- **Response**: `Organization`
  ```json
  {
    "id": "1",
    "name": "UKM Robotika",
    "members": [ ... ],
    "upcomingEvents": [ ... ]
  }
  ```

### Create Organization
Creates a new organization.

- **Endpoint**: `POST /organizations`
- **Body**: Omit `id` from `Organization` object.
- **Response**: Created `Organization`.

---

## News

### List News Articles
Returns a list of news articles, sorted by date descending.

- **Endpoint**: `GET /news`
- **Response**: `NewsArticle[]`

### Get News by ID
- **Endpoint**: `GET /news/:id`
- **Response**: `NewsArticle`

### Get News by Slug
- **Endpoint**: `GET /news/slug/:slug`
- **Response**: `NewsArticle`

### Create News Article
- **Endpoint**: `POST /news`
- **Body**: `NewsArticle` (without `id`)
- **Response**: Created `NewsArticle`

---

## Events

### List Events
Returns a list of all events, sorted by date ascending.

- **Endpoint**: `GET /events`
- **Response**: `Event[]`

### Get Event by ID
- **Endpoint**: `GET /events/:id`
- **Response**: `Event`

### Create Event
- **Endpoint**: `POST /events`
- **Body**: `Event` (without `id`)
- **Response**: Created `Event`

---

## Announcements

### List Announcements
Returns a list of all announcements.

- **Endpoint**: `GET /announcements`
- **Response**: `Announcement[]`

### Get Announcement by ID
- **Endpoint**: `GET /announcements/:id`
- **Response**: `Announcement`

### Create Announcement
- **Endpoint**: `POST /announcements`
- **Body**: `Announcement` (without `id`)
- **Response**: Created `Announcement`

---

## Notifications

### List Notifications
Returns a list of notifications for the current user.

- **Endpoint**: `GET /notifications`
- **Response**: `Notification[]`

### Mark Notification as Read
- **Endpoint**: `PUT /notifications/:id/read`
- **Response**: `void`

---

## Data Models

### Organization
```typescript
interface Organization {
  id: string
  name: string
  description: string
  category: string
  memberCount: number
  image: string
  vision: string
  mission: string
  email: string
  phone: string
  location: string
  established: string
  members: Member[]
  upcomingEvents: UpcomingEvent[]
}

interface Member {
  name: string
  role: string
  avatar: string
}

interface UpcomingEvent {
  title: string
  date: string
  time: string
}
```

### NewsArticle
```typescript
interface NewsArticle {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  organization: string
  author: string
  authorRole: string
  authorAvatar?: string
  date: string
  category: string
  views: number
  comments: number
  tags?: string[]
}
```

### Event
```typescript
interface Event {
  id: string
  title: string
  organization: string
  date: string
  time: string
  location: string
  participants: number
  maxParticipants: number
  type: string
  description: string
}
```


### User
```typescript
interface User {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  role?: string
}
```

### Announcement
```typescript
interface Announcement {
    id: string
    title: string
    content: string
    is_pinned: boolean
    created_at: string
    organization: string
}
```

### Notification
```typescript
interface Notification {
    id: string
    title: string
    message: string
    type: "role_request" | "event" | "announcement"
    link: string
    is_read: boolean
    created_at: string
}
```
