# Course Management System

A structured learning platform powered by YouTube. Instructors build ordered courses from YouTube videos, students enroll for free and follow the path, and reviews help others choose.

The platform does not host videos: it stores YouTube links only and embeds the player.

📄 [Project presentation (PDF)](docs/Course_Management_System_MongoDB.pdf)

## The Problem

| Videos without a path | Videos inside a course |
|---|---|
| Random videos and constant distractions | Instructors build ordered courses and lessons |
| No clear learning order | Each lesson embeds a YouTube video |
| No single place to read reviews | Reviews help students choose a course |
| No commitment or enrollment step | Students enroll for free, then follow the path |

## Tech Stack

- **Frontend:** React.js
- **Backend:** Node.js, Express.js (REST API, JSON)
- **Database:** MongoDB
- **External service:** YouTube (embedded player)

## Architecture

### System Context (C4 · Level 1)

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b'}}}%%
flowchart LR
  S(["🎓 Student"]):::blue
  I(["🧑‍🏫 Instructor"]):::amber
  A(["🛡️ Admin"]):::pink
  SYS["📚 Course Management System<br/>courses · lessons · enrollments · reviews"]:::green
  Y["▶️ YouTube<br/>external system"]:::red
  S -->|browses, enrolls, reviews| SYS
  I -->|creates courses and lessons| SYS
  A -->|manages users and categories| SYS
  SYS -->|embeds video over HTTPS| Y
  classDef violet fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
  classDef blue fill:#2563eb,stroke:#1e40af,stroke-width:2px,color:#fff
  classDef green fill:#059669,stroke:#065f46,stroke-width:2px,color:#fff
  classDef amber fill:#d97706,stroke:#92400e,stroke-width:2px,color:#fff
  classDef pink fill:#db2777,stroke:#9d174d,stroke-width:2px,color:#fff
  classDef red fill:#dc2626,stroke:#991b1b,stroke-width:2px,color:#fff
  classDef cyan fill:#0891b2,stroke:#155e75,stroke-width:2px,color:#fff
  classDef slate fill:#475569,stroke:#1e293b,stroke-width:2px,color:#fff
```

### Containers (Level 2)

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b'}}}%%
flowchart LR
  U(["👥 Users"]):::violet
  W["⚛️ Web App<br/>React.js"]:::cyan
  API["🚀 API<br/>Node.js + Express.js"]:::green
  DB[("🍃 MongoDB<br/>6 collections")]:::amber
  Y["▶️ YouTube"]:::red
  U <-->|clicks / pages| W
  W <-->|REST / JSON| API
  API <-->|queries / documents| DB
  W <-->|embedded player| Y
  classDef violet fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
  classDef blue fill:#2563eb,stroke:#1e40af,stroke-width:2px,color:#fff
  classDef green fill:#059669,stroke:#065f46,stroke-width:2px,color:#fff
  classDef amber fill:#d97706,stroke:#92400e,stroke-width:2px,color:#fff
  classDef pink fill:#db2777,stroke:#9d174d,stroke-width:2px,color:#fff
  classDef red fill:#dc2626,stroke:#991b1b,stroke-width:2px,color:#fff
  classDef cyan fill:#0891b2,stroke:#155e75,stroke-width:2px,color:#fff
  classDef slate fill:#475569,stroke:#1e293b,stroke-width:2px,color:#fff
```

### Components (Level 3)

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b'}}}%%
flowchart TB
  W["⚛️ React"]:::cyan
  subgraph API["Express API · middleware wraps every module"]
    E["📝 Enrollments"]:::green
    L["🎬 Lessons"]:::red
    R["⭐ Reviews"]:::pink
    C["📚 Courses"]:::blue
    U["👤 Users"]:::violet
    K["🏷️ Categories"]:::amber
    E -->|student| U
    E --> C
    L -->|access| E
    L -->|belongs to| C
    R --> C
    R -->|checks| E
    C -->|owner| U
    C -->|category| K
  end
  DB[("🍃 MongoDB")]:::slate
  W --> API --> DB
  style API fill:#8b5cf61a,stroke:#7c3aed,stroke-width:2px
  classDef violet fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
  classDef blue fill:#2563eb,stroke:#1e40af,stroke-width:2px,color:#fff
  classDef green fill:#059669,stroke:#065f46,stroke-width:2px,color:#fff
  classDef amber fill:#d97706,stroke:#92400e,stroke-width:2px,color:#fff
  classDef pink fill:#db2777,stroke:#9d174d,stroke-width:2px,color:#fff
  classDef red fill:#dc2626,stroke:#991b1b,stroke-width:2px,color:#fff
  classDef cyan fill:#0891b2,stroke:#155e75,stroke-width:2px,color:#fff
  classDef slate fill:#475569,stroke:#1e293b,stroke-width:2px,color:#fff
```

### Modules

| Module | Responsibility |
|---|---|
| Users | Accounts, login and roles |
| Categories | Topics for courses |
| Courses | Create, publish and search |
| Lessons | Ordered lessons with YouTube links |
| Enrollments | Free enrollment and lesson access |
| Reviews | Ratings and comments from enrolled students |

### Request Layers

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b'}}}%%
flowchart TB
  R["🛣️ Route<br/>POST /api/courses"]:::violet
  C["🎮 Controller<br/>createCourse(req, res)"]:::blue
  S["🧠 Service<br/>checkRole · checkCategory"]:::green
  P["🗄️ Repository<br/>insertOne(course)"]:::amber
  R <-->|request / response| C
  C <-->|data / result| S
  S <-->|query / documents| P
  classDef violet fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
  classDef blue fill:#2563eb,stroke:#1e40af,stroke-width:2px,color:#fff
  classDef green fill:#059669,stroke:#065f46,stroke-width:2px,color:#fff
  classDef amber fill:#d97706,stroke:#92400e,stroke-width:2px,color:#fff
  classDef pink fill:#db2777,stroke:#9d174d,stroke-width:2px,color:#fff
  classDef red fill:#dc2626,stroke:#991b1b,stroke-width:2px,color:#fff
  classDef cyan fill:#0891b2,stroke:#155e75,stroke-width:2px,color:#fff
  classDef slate fill:#475569,stroke:#1e293b,stroke-width:2px,color:#fff
```

```text
modules/courses/
  course.routes.js
  course.controller.js
  course.service.js
  course.repository.js
middleware/
  authenticate.js
  authorize.js
  errorHandler.js
```

## Workflows

### 🔐 Log in

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','actorBkg':'#4f46e5','actorBorder':'#312e81','actorTextColor':'#ffffff','signalColor':'#334155','signalTextColor':'#0f172a','noteBkgColor':'#fef08a','noteBorderColor':'#ca8a04','noteTextColor':'#422006','activationBkgColor':'#a7f3d0','activationBorderColor':'#059669','sequenceNumberColor':'#ffffff'}}}%%
sequenceDiagram
  autonumber
  actor P as 👤 User
  participant W as ⚛️ React
  participant A as 🚀 Express API
  participant M as 👤 Users
  participant D as 🍃 MongoDB
  rect rgb(241, 245, 249)
    P->>W: Submit login form
    W->>+A: POST /users/login
    A->>+M: login(email, pw)
    M->>+D: findOne by email
    D-->>-M: user document
    Note over M: compare password hash
    M-->>-A: token + role
    A-->>-W: 200 OK + token
  end
```

### 🏷️ Create a category

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','actorBkg':'#4f46e5','actorBorder':'#312e81','actorTextColor':'#ffffff','signalColor':'#334155','signalTextColor':'#0f172a','noteBkgColor':'#fef08a','noteBorderColor':'#ca8a04','noteTextColor':'#422006','activationBkgColor':'#a7f3d0','activationBorderColor':'#059669','sequenceNumberColor':'#ffffff'}}}%%
sequenceDiagram
  autonumber
  actor P as 🛡️ Admin
  participant W as ⚛️ React
  participant A as 🚀 Express API
  participant M as 🏷️ Categories
  participant D as 🍃 MongoDB
  rect rgb(241, 245, 249)
    P->>W: Add category
    W->>+A: POST /categories
    Note over A: auth + Admin role check
    A->>+M: create(name)
    M->>+D: insertOne (unique name)
    D-->>-M: new document
    M-->>-A: category
    A-->>-W: 201 Created
  end
```

### 📚 Create a course

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','actorBkg':'#4f46e5','actorBorder':'#312e81','actorTextColor':'#ffffff','signalColor':'#334155','signalTextColor':'#0f172a','noteBkgColor':'#fef08a','noteBorderColor':'#ca8a04','noteTextColor':'#422006','activationBkgColor':'#a7f3d0','activationBorderColor':'#059669','sequenceNumberColor':'#ffffff'}}}%%
sequenceDiagram
  autonumber
  actor P as 🧑‍🏫 Instructor
  participant W as ⚛️ React
  participant A as 🚀 Express API
  participant M as 📚 Courses
  participant D as 🍃 MongoDB
  rect rgb(241, 245, 249)
    P->>W: Fill course form
    W->>+A: POST /courses
    Note over A: auth + Instructor role
    A->>+M: create(data, userId)
    M->>+D: check category, insertOne
    D-->>-M: course (Draft)
    M-->>-A: course
    A-->>-W: 201 Created
  end
```

### 🎬 Add a lesson

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','actorBkg':'#4f46e5','actorBorder':'#312e81','actorTextColor':'#ffffff','signalColor':'#334155','signalTextColor':'#0f172a','noteBkgColor':'#fef08a','noteBorderColor':'#ca8a04','noteTextColor':'#422006','activationBkgColor':'#a7f3d0','activationBorderColor':'#059669','sequenceNumberColor':'#ffffff'}}}%%
sequenceDiagram
  autonumber
  actor P as 🧑‍🏫 Instructor
  participant W as ⚛️ React
  participant A as 🚀 Express API
  participant M as 🎬 Lessons
  participant D as 🍃 MongoDB
  rect rgb(241, 245, 249)
    P->>W: Title + YouTube URL
    W->>+A: POST /lessons + token
    Note over A: validate YouTube URL
    A->>+M: create(lesson)
    M->>+D: check owner, insertOne
    D-->>-M: lesson document
    M-->>-A: lesson
    A-->>-W: 201 Created
  end
```

### 📝 Enroll in a course

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','actorBkg':'#4f46e5','actorBorder':'#312e81','actorTextColor':'#ffffff','signalColor':'#334155','signalTextColor':'#0f172a','noteBkgColor':'#fef08a','noteBorderColor':'#ca8a04','noteTextColor':'#422006','activationBkgColor':'#a7f3d0','activationBorderColor':'#059669','sequenceNumberColor':'#ffffff'}}}%%
sequenceDiagram
  autonumber
  actor P as 🎓 Student
  participant W as ⚛️ React
  participant A as 🚀 Express API
  participant M as 📝 Enrollments
  participant D as 🍃 MongoDB
  rect rgb(241, 245, 249)
    P->>W: Click Enroll
    W->>+A: POST /enroll
    Note over A: auth + Student role
    A->>+M: enroll(user, course)
    M->>+D: check + insert unique
    D-->>-M: enrollment document
    M-->>-A: enrolled
    A-->>-W: 201 Created
  end
```

### ⭐ Review a course

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','actorBkg':'#4f46e5','actorBorder':'#312e81','actorTextColor':'#ffffff','signalColor':'#334155','signalTextColor':'#0f172a','noteBkgColor':'#fef08a','noteBorderColor':'#ca8a04','noteTextColor':'#422006','activationBkgColor':'#a7f3d0','activationBorderColor':'#059669','sequenceNumberColor':'#ffffff'}}}%%
sequenceDiagram
  autonumber
  actor P as 🎓 Student
  participant W as ⚛️ React
  participant A as 🚀 Express API
  participant M as ⭐ Reviews
  participant D as 🍃 MongoDB
  rect rgb(241, 245, 249)
    P->>W: Rating + comment
    W->>+A: POST /reviews + token
    Note over A: rating 1-5, enrolled?
    A->>+M: create(review)
    M->>+D: insertOne (unique pair)
    D-->>-M: review document
    M-->>-A: review
    A-->>-W: 201 Created
  end
```

### ▶️ Watch a lesson

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','actorBkg':'#4f46e5','actorBorder':'#312e81','actorTextColor':'#ffffff','signalColor':'#334155','signalTextColor':'#0f172a','noteBkgColor':'#fef08a','noteBorderColor':'#ca8a04','noteTextColor':'#422006','activationBkgColor':'#a7f3d0','activationBorderColor':'#059669','sequenceNumberColor':'#ffffff','loopTextColor':'#312e81','labelTextColor':'#ffffff','labelBoxBkgColor':'#4f46e5'}}}%%
sequenceDiagram
  autonumber
  actor P as 🎓 Student
  participant W as ⚛️ React
  participant A as 🚀 Express API
  participant E as 📝 Enrollments
  participant L as 🎬 Lessons
  participant D as 🍃 MongoDB
  rect rgb(241, 245, 249)
    P->>W: Open lesson
    W->>+A: GET lesson + token
    A->>+E: isEnrolled?
    E->>D: find enrollment
    D-->>E: result
    E-->>-A: true / false
    alt enrolled
    A->>+L: getLesson(id)
    L->>D: find lesson
    D-->>L: lesson document
    L-->>-A: lesson data
    A-->>W: 200 + video URL
    W-->>P: Embedded player
    else not enrolled
    A-->>-W: request rejected
    end
  end
```

## Roles and Permissions

| Action | Student | Instructor | Admin |
|---|:---:|:---:|:---:|
| Browse published courses | ✅ | ✅ | ✅ |
| Enroll in a course | ✅ | – | – |
| Create and edit courses | – | Own only | – |
| Add and order lessons | – | Own only | – |
| Submit a review | ✅ | – | – |
| Manage categories | – | – | ✅ |
| Manage users and roles | – | – | ✅ |

Permissions are checked by backend middleware on every request, not only hidden in the UI.

## Database Design

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b','attributeBackgroundColorOdd':'#ffffff','attributeBackgroundColorEven':'#f5f3ff'}}}%%
erDiagram
  USERS ||--o{ COURSES : creates
  CATEGORIES ||--o{ COURSES : groups
  COURSES ||--o{ LESSONS : contains
  USERS ||--o{ ENROLLMENTS : makes
  COURSES ||--o{ ENROLLMENTS : has
  USERS ||--o{ REVIEWS : writes
  COURSES ||--o{ REVIEWS : receives
  USERS {
    ObjectId _id PK
    string firstName
    string lastName
    string email UK
    string password
    string role
    string status
    date createdAt
  }
  CATEGORIES {
    ObjectId _id PK
    string name UK
    string description
  }
  COURSES {
    ObjectId _id PK
    ObjectId categoryId FK
    ObjectId instructorId FK
    string title
    string description
    number price
    string status
    date createdAt
  }
  LESSONS {
    ObjectId _id PK
    ObjectId courseId FK
    string title
    string content
    string youtubeUrl
    number lessonOrder
    number duration
  }
  ENROLLMENTS {
    ObjectId _id PK
    ObjectId studentId FK
    ObjectId courseId FK
    string status
    date enrolledAt
  }
  REVIEWS {
    ObjectId _id PK
    ObjectId studentId FK
    ObjectId courseId FK
    number rating
    string comment
    date createdAt
  }
```

```mermaid
%%{init: {'theme':'base','themeVariables':{'fontFamily':'Segoe UI, Arial','lineColor':'#64748b','primaryColor':'#ede9fe','primaryBorderColor':'#7c3aed','primaryTextColor':'#1e1b4b'}}}%%
flowchart LR
  subgraph CS["📚 Course status"]
    d["Draft"]:::amber --> p["Published"]:::green --> a["Archived"]:::slate
  end
  subgraph ES["📝 Enrollment status"]
    x["Active"]:::blue --> y["Completed"]:::green
    x --> z["Cancelled"]:::red
  end
  classDef violet fill:#7c3aed,stroke:#5b21b6,stroke-width:2px,color:#fff
  classDef blue fill:#2563eb,stroke:#1e40af,stroke-width:2px,color:#fff
  classDef green fill:#059669,stroke:#065f46,stroke-width:2px,color:#fff
  classDef amber fill:#d97706,stroke:#92400e,stroke-width:2px,color:#fff
  classDef pink fill:#db2777,stroke:#9d174d,stroke-width:2px,color:#fff
  classDef red fill:#dc2626,stroke:#991b1b,stroke-width:2px,color:#fff
  classDef cyan fill:#0891b2,stroke:#155e75,stroke-width:2px,color:#fff
  classDef slate fill:#475569,stroke:#1e293b,stroke-width:2px,color:#fff
```

| Collection | Key fields |
|---|---|
| `users` | `email` (unique), `role` |
| `categories` | `name` (unique), `description` |
| `courses` | `categoryId`, `instructorId` |
| `lessons` | `courseId`, `youtubeUrl`, `lessonOrder` |
| `enrollments` | `studentId` + `courseId` (unique compound index) |
| `reviews` | `studentId` + `courseId` (unique pair), `rating` 1–5 |

## Main Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/users/login` | Log in and receive a token |
| POST | `/categories` | Admin creates a category |
| POST | `/courses` | Instructor creates a course (starts as Draft) |
| POST | `/lessons` | Instructor adds a lesson |
| POST | `/enroll` | Student enrolls |
| POST | `/reviews` | Enrolled student rates a course |

## Author

**Gamal Mahmoud**, Backend Developer · [Portfolio](https://g7mx2006.github.io/protofolio/)
