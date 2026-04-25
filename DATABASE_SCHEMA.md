# FTN App - Database Schema Design

## Collections Overview

1. **users** - Authentication and user management
2. **swimmers** - Swimmer profiles and data
3. **clubs** - Swimming clubs/teams
4. **competitions** - Competition events
5. **results** - Individual race results
6. **records** - Provincial records by category/event
7. **categories** - Age categories
8. **events** - Swimming events (50m, 100m, etc.)
9. **rankings** - Calculated rankings
10. **meetManagerFiles** - Uploaded PDF files and parsed data

---

## 1. Users Collection

```javascript
{
  _id: ObjectId,
  email: String (unique, required),
  password: String (hashed, required),
  role: String (enum: ['swimmer', 'coach', 'admin'], required),
  firstName: String (required),
  lastName: String (required),
  
  // References
  swimmerId: ObjectId (ref: 'Swimmer', optional - only for swimmer role),
  clubId: ObjectId (ref: 'Club', optional - for coaches),
  
  // Metadata
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date,
  lastLogin: Date
}
```

**Indexes:**
- `email` (unique)
- `role`
- `swimmerId`

---

## 2. Swimmers Collection

```javascript
{
  _id: ObjectId,
  
  // Personal Info
  firstName: String (required),
  lastName: String (required),
  dateOfBirth: Date (required),
  gender: String (enum: ['M', 'F'], required),
  
  // Club Association
  clubId: ObjectId (ref: 'Club', required),
  
  // Current Category (calculated from age)
  currentCategory: String,
  
  // Profile
  profileImage: String (URL),
  bio: String,
  
  // Stats (calculated fields)
  totalCompetitions: Number (default: 0),
  totalEvents: Number (default: 0),
  personalBests: [{
    eventId: ObjectId (ref: 'Event'),
    eventName: String,
    time: Number (in seconds),
    competitionId: ObjectId (ref: 'Competition'),
    competitionName: String,
    date: Date,
    category: String
  }],
  
  // Metadata
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `clubId`
- `gender`
- `currentCategory`
- `lastName, firstName`

---

## 3. Clubs Collection

```javascript
{
  _id: ObjectId,
  name: String (required, unique),
  shortName: String,
  logo: String (URL),
  colors: {
    primary: String,
    secondary: String
  },
  
  // Contact
  address: String,
  city: String (default: 'Tucumán'),
  phone: String,
  email: String,
  website: String,
  
  // Stats (calculated)
  totalSwimmers: Number (default: 0),
  totalMedals: {
    gold: Number (default: 0),
    silver: Number (default: 0),
    bronze: Number (default: 0)
  },
  
  // Metadata
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `name` (unique)

---

## 4. Categories Collection

```javascript
{
  _id: ObjectId,
  name: String (required, unique), // e.g., "Infantil 1", "Juvenil A", "Mayores"
  code: String (required, unique), // e.g., "INF1", "JUVA", "MAY"
  ageMin: Number (required),
  ageMax: Number (required),
  gender: String (enum: ['M', 'F', 'BOTH']),
  description: String,
  order: Number (for sorting),
  
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Examples:**
- Infantil 1: 8-9 años
- Infantil 2: 10-11 años
- Menores A: 12-13 años
- Menores B: 14-15 años
- Juvenil A: 16-17 años
- Juvenil B: 18-19 años
- Mayores: 20+ años

**Indexes:**
- `code` (unique)
- `name` (unique)

---

## 5. Events Collection

```javascript
{
  _id: ObjectId,
  name: String (required), // e.g., "50m Libres"
  distance: Number (required), // in meters: 50, 100, 200, 400, 800, 1500
  stroke: String (required, enum: ['Libres', 'Espalda', 'Pecho', 'Mariposa', 'Combinado']),
  code: String (required, unique), // e.g., "50L", "100E", "200P"
  
  // For relays
  isRelay: Boolean (default: false),
  relaySize: Number, // 4 for 4x50, 4x100, etc.
  
  gender: String (enum: ['M', 'F', 'MIXTO']),
  
  order: Number (for display sorting),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `code` (unique)
- `stroke`
- `distance`

---

## 6. Competitions Collection

```javascript
{
  _id: ObjectId,
  
  // Basic Info
  name: String (required),
  description: String,
  
  // Dates
  startDate: Date (required),
  endDate: Date (required),
  
  // Location
  venue: String,
  city: String (default: 'Tucumán'),
  poolLength: Number (enum: [25, 50], default: 25), // meters
  
  // Organization
  organizingClubId: ObjectId (ref: 'Club'),
  
  // Status
  status: String (enum: ['upcoming', 'ongoing', 'completed', 'cancelled'], default: 'upcoming'),
  
  // Events in this competition
  events: [{
    eventId: ObjectId (ref: 'Event'),
    categories: [String], // which categories compete in this event
    scheduledDate: Date,
    scheduledTime: String
  }],
  
  // Stats
  totalParticipants: Number (default: 0),
  totalRaces: Number (default: 0),
  
  // Meet Manager PDF
  meetManagerFileId: ObjectId (ref: 'MeetManagerFile'),
  
  // Metadata
  createdAt: Date,
  updatedAt: Date,
  createdBy: ObjectId (ref: 'User')
}
```

**Indexes:**
- `status`
- `startDate`
- `endDate`

---

## 7. Results Collection

```javascript
{
  _id: ObjectId,
  
  // Competition & Event
  competitionId: ObjectId (ref: 'Competition', required),
  competitionName: String,
  eventId: ObjectId (ref: 'Event', required),
  eventName: String,
  
  // Swimmer & Club
  swimmerId: ObjectId (ref: 'Swimmer', required),
  swimmerName: String,
  clubId: ObjectId (ref: 'Club', required),
  clubName: String,
  
  // Category at time of race
  category: String (required),
  gender: String (required),
  
  // Performance
  time: Number (required, in seconds with decimals), // e.g., 25.47
  timeFormatted: String, // e.g., "25.47" or "1:05.23"
  
  // Race Details
  heat: Number,
  lane: Number,
  position: Number, // final position in the event
  points: Number, // federation points if applicable
  
  // Flags
  isPersonalBest: Boolean (default: false),
  isSeasonBest: Boolean (default: false),
  isRecord: Boolean (default: false), // provincial record
  recordType: String, // 'provincial', 'national', etc.
  
  // Disqualification
  isDisqualified: Boolean (default: false),
  disqualificationReason: String,
  
  // Metadata
  date: Date (required),
  createdAt: Date,
  updatedAt: Date,
  createdBy: ObjectId (ref: 'User')
}
```

**Indexes:**
- `competitionId`
- `swimmerId`
- `eventId`
- `category`
- `clubId`
- `date`
- Compound: `swimmerId + eventId` (for personal bests)
- Compound: `eventId + category + gender` (for records)

---

## 8. Records Collection

```javascript
{
  _id: ObjectId,
  
  // Event & Category
  eventId: ObjectId (ref: 'Event', required),
  eventName: String,
  category: String (required),
  gender: String (required, enum: ['M', 'F']),
  
  // Record Type
  recordType: String (enum: ['provincial', 'national'], default: 'provincial'),
  
  // Current Record Holder
  swimmerId: ObjectId (ref: 'Swimmer', required),
  swimmerName: String,
  clubId: ObjectId (ref: 'Club'),
  clubName: String,
  
  // Performance
  time: Number (required, in seconds),
  timeFormatted: String,
  
  // When & Where
  competitionId: ObjectId (ref: 'Competition'),
  competitionName: String,
  date: Date (required),
  venue: String,
  
  // Previous Record (for history)
  previousRecord: {
    swimmerId: ObjectId,
    swimmerName: String,
    time: Number,
    date: Date
  },
  
  // Metadata
  createdAt: Date,
  updatedAt: Date,
  updatedBy: ObjectId (ref: 'User')
}
```

**Indexes:**
- Compound (unique): `eventId + category + gender + recordType`
- `swimmerId`
- `date`

---

## 9. Rankings Collection

```javascript
{
  _id: ObjectId,
  
  // Ranking Period
  season: Number, // e.g., 2026
  period: String (enum: ['annual', 'semester', 'monthly']),
  startDate: Date,
  endDate: Date,
  
  // Ranking Type
  rankingType: String (enum: ['overall', 'category', 'club', 'event']),
  
  // Filters
  category: String, // if rankingType is 'category'
  gender: String,
  eventId: ObjectId (ref: 'Event'), // if rankingType is 'event'
  clubId: ObjectId (ref: 'Club'), // if rankingType is 'club'
  
  // Rankings Data
  rankings: [{
    position: Number,
    swimmerId: ObjectId (ref: 'Swimmer'),
    swimmerName: String,
    clubId: ObjectId (ref: 'Club'),
    clubName: String,
    
    // Scoring
    totalPoints: Number,
    totalEvents: Number,
    bestTime: Number, // for event-specific rankings
    averageTime: Number,
    
    // Medals
    medals: {
      gold: Number,
      silver: Number,
      bronze: Number
    },
    
    // Change from previous ranking
    previousPosition: Number,
    positionChange: Number // positive = moved up
  }],
  
  // Metadata
  lastCalculated: Date,
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `season`
- `rankingType`
- `category`
- `isActive`

---

## 10. MeetManagerFiles Collection

```javascript
{
  _id: ObjectId,
  
  // File Info
  originalFileName: String (required),
  fileUrl: String (required), // S3 or local storage path
  fileSize: Number,
  mimeType: String,
  
  // Associated Competition
  competitionId: ObjectId (ref: 'Competition'),
  
  // Parsing Status
  parseStatus: String (enum: ['pending', 'processing', 'completed', 'failed'], default: 'pending'),
  parseError: String,
  
  // Parsed Data
  parsedData: {
    competitionName: String,
    date: Date,
    venue: String,
    totalEvents: Number,
    totalResults: Number,
    
    // Structured results from PDF
    events: [{
      eventName: String,
      category: String,
      gender: String,
      results: [{
        position: Number,
        swimmerName: String,
        club: String,
        time: String,
        heat: Number,
        lane: Number
      }]
    }]
  },
  
  // Processing
  processedAt: Date,
  resultsImported: Boolean (default: false),
  importedResultsCount: Number (default: 0),
  
  // Metadata
  uploadedBy: ObjectId (ref: 'User', required),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `competitionId`
- `parseStatus`
- `uploadedBy`
- `createdAt`

---

## Calculated Fields & Business Logic

### Age Calculation
```javascript
function calculateAge(dateOfBirth) {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}
```

### Category Assignment
```javascript
function assignCategory(age, gender) {
  // Based on age, assign appropriate category
  // This will be configurable via Categories collection
}
```

### Personal Best Detection
```javascript
// When a new result is added:
// 1. Find all previous results for same swimmer + event
// 2. Compare times
// 3. Update isPersonalBest flag
// 4. Update swimmer.personalBests array
```

### Record Detection
```javascript
// When a new result is added:
// 1. Check against current record for event + category + gender
// 2. If faster, update Records collection
// 3. Set isRecord flag on result
// 4. Store previous record in history
```

### Ranking Algorithm
```javascript
// Points-based system:
// - 1st place: 10 points
// - 2nd place: 8 points
// - 3rd place: 6 points
// - 4th place: 5 points
// - 5th place: 4 points
// - 6th-8th: 3 points
// - Participation: 1 point
// 
// Additional bonuses:
// - Personal Best: +2 points
// - Record: +5 points
```

---

## Data Relationships Diagram

```
Users (1) -----> (0..1) Swimmers
  |
  v
Swimmers (N) -----> (1) Clubs
  |
  v
Results (N) -----> (1) Competitions
  |              |
  v              v
Events <-------- (N) Competition.events
  |
  v
Records (1 per event/category/gender)
  |
  v
Rankings (calculated from Results)
```

---

## Initial Seed Data

### Clubs (Tucumán)
1. Asociación Mitre
2. SEOC (Sociedad Española de Obreros Cerrajeros)
3. Azucena
4. Salesianos
5. Central Córdoba
6. Tucumán de Gimnasia

### Categories
- Infantil 1 (8-9 años)
- Infantil 2 (10-11 años)
- Menores A (12-13 años)
- Menores B (14-15 años)
- Juvenil A (16-17 años)
- Juvenil B (18-19 años)
- Mayores (20+ años)
- Master (35+ años)

### Events
**Libres:** 50m, 100m, 200m, 400m, 800m, 1500m
**Espalda:** 50m, 100m, 200m
**Pecho:** 50m, 100m, 200m
**Mariposa:** 50m, 100m, 200m
**Combinado Individual:** 200m, 400m
**Relevos:** 4x50L, 4x100L, 4x50C, 4x100C

---

This schema is designed to be:
- **Scalable**: Can handle thousands of swimmers and results
- **Flexible**: Easy to add new categories, events, or clubs
- **Performance-optimized**: Proper indexes for common queries
- **Analytics-ready**: Calculated fields and aggregation-friendly structure
- **Audit-friendly**: Timestamps and user tracking on all mutations
