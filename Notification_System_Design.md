# Notification System Design

## Business Problem

Students receive a large volume of notifications from the Campus Notifications Platform regarding:
- **Placements** - Job/internship placement announcements
- **Results** - Academic and competitive exam results  
- **Events** - Campus events and activities

The current system delivers all notifications with equal visibility, causing students to miss critical information. For example, a placement opportunity might get buried under dozens of routine event notifications, leading to missed career opportunities.

## Priority Inbox Concept

The Priority Inbox system filters and ranks notifications based on business importance and recency. It ensures the most actionable and time-sensitive notifications appear first, reducing cognitive load and improving information discoverability.

**Key Principles:**
- Business-driven priority classification
- Time-sensitive ranking within categories
- Configurable priority weights
- Scalable processing architecture

## Notification Ranking Strategy

### Priority Hierarchy

| Type | Priority Level | Weight |
|------|---------------|--------|
| Placement | High | 3 |
| Result | Medium | 2 |
| Event | Low | 1 |

### Scoring Algorithm

Each notification receives a composite priority score calculated as:

```
priorityScore = (typeWeight × 10^12) + timestampMillis
```

This ensures:
1. All notifications of a higher business priority rank above lower priority types
2. Within each type, more recent notifications rank higher
3. Scores remain ordered even with mixed types

### Example

```
Placement (today): Score = 3×10^12 + 1687541123000
Result (today): Score = 2×10^12 + 1687541123000  
Event (today): Score = 1×10^12 + 1687541123000

Placement (older): Score = 3×10^12 + 1687530000000
```

## Continuous Notification Handling

### Polling Strategy

The system supports continuous operation through:

```typescript
// Configurable polling interval
const POLL_INTERVAL_MS = 60000; // 1 minute

setInterval(async () => {
  const freshNotifications = await apiClient.fetchNotifications();
  const processed = processor.getTopPriorityNotifications(freshNotifications);
  // Push to downstream systems
}, POLL_INTERVAL_MS);
```

### Streaming Architecture

For production, integrate with:
- WebSocket connections for real-time push
- Message queues (Redis, RabbitMQ, Kafka)
- Change data capture from database

### Deduplication

Notifications are deduplicated by ID to prevent duplicate processing:
- Track processed notification IDs in Redis cache
- TTL-based cleanup for memory efficiency
- Idempotent processing guarantees

## Scalability

### Horizontal Scaling

- Stateless processors enable horizontal scaling behind load balancers
- Shared cache (Redis) for deduplication state
- Database sharding by notification type or time period

### Caching Strategy

```
L1: In-memory LRU cache (recent notifications)
L2: Redis cache (shared across instances)
L3: Database (persistent storage)
```

### Performance Optimizations

- Pagination for large notification sets
- Parallel processing of independent notification batches
- Connection pooling for API clients
- Lazy loading for notification details

### Database Schema

```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  type VARCHAR(20),
  message TEXT,
  timestamp TIMESTAMP,
  priority_score BIGINT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_priority_score ON notifications(priority_score DESC);
CREATE INDEX idx_timestamp ON notifications(timestamp DESC);
```

## Logging Strategy

### Structured Logging

All logs use Winston with JSON format:
- Request/response correlation IDs
- Performance metrics (processing time, API latency)
- Business metrics (notification counts by type)
- Error context with stack traces

### Log Levels

| Level | Use Case |
|-------|----------|
| info | Normal operations, notification counts |
| warn | Missing data, edge conditions |
| error | API failures, processing errors |

### Log Rotation

- Daily rotation with compression
- Retention: 30 days for combined, 90 days for errors
- Separate files for access, error, and debug logs

### Monitoring Integration

- Prometheus metrics endpoint
- Health check endpoints
- Alert on error rate thresholds

## Future Improvements

### Stage 2: Personalization
- User preference-based priority adjustments
- ML-based importance prediction
- Historical engagement signals

### Stage 3: Real-time Features
- WebSocket push to connected clients
- Live-updating priority rankings
- Push notification integration

### Stage 4: Analytics
- Notification open rates by priority
- A/B testing framework for priority rules
- User feedback loop

### Stage 5: Advanced Capabilities
- Natural language processing for message importance
- Group notification deduplication
- Cross-platform notification sync