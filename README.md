# Campus Notifications Priority Inbox

Stage 1 implementation of the Priority Inbox system for filtering and ranking student notifications.

## Folder Structure

```
campus-notifications-priority-inbox/
├── src/
│   ├── apiClient.ts           # HTTP client for notifications API
│   ├── index.ts               # Sample executable with mock data
│   ├── main.ts                # Production executable (fetches from API)
│   ├── logger.ts              # Winston-based logging middleware
│   ├── notificationProcessor.ts # Priority ranking logic
│   └── types.ts               # TypeScript interfaces
├── logs/
│   ├── combined.log           # All logs (JSON formatted)
│   └── error.log              # Error logs only
├── Notification_System_Design.md
├── package.json
├── tsconfig.json
└── README.md
```

## Installation

```bash
npm install
```

## Configuration

Set environment variables:

```bash
# API base URL (default: assessment endpoint)
set API_BASE_URL=http://4.224.186.213/evaluation-service/notifications

# Authorization token (provided during assessment setup)
set AUTH_TOKEN=your-auth-token
```

## Usage

```bash
# Run sample with mock data
npm run run-sample

# Build and run with API
npm run build
npm start
```

## Output Format

```json
{
  "totalProcessed": 10,
  "topPriorityNotifications": [
    {
      "rank": 1,
      "id": "notif-8",
      "type": "Placement",
      "message": "Startup hiring - 8 LPA",
      "timestamp": "2026-06-23T11:00:00Z"
    }
  ]
}
```

## Priority Rules

1. **Placement** - Highest priority (weight: 3)
2. **Result** - Medium priority (weight: 2)
3. **Event** - Lowest priority (weight: 1)

Within each category, notifications are sorted by timestamp (newer first).

## Git Commit Recommendations

```
Stage 1: Initial implementation - Priority Inbox core services

- Add notification processing service with priority ranking
- Add API client for notifications endpoint
- Add Winston-based logging middleware (no console.log)
- Add TypeScript types and interfaces
- Add Notification_System_Design.md documentation
- Add README with folder structure and usage

Refs: Assessment Stage 1 requirements
```