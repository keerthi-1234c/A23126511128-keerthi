import NotificationProcessor from './notificationProcessor';
import logger from './logger';
import { Notification } from './types';

const sampleNotifications: Notification[] = [
  { ID: 'notif-1', Type: 'Event', Message: 'Annual Fest tomorrow', Timestamp: '2026-06-23T08:00:00Z' },
  { ID: 'notif-2', Type: 'Result', Message: 'Semester results declared', Timestamp: '2026-06-23T09:00:00Z' },
  { ID: 'notif-3', Type: 'Placement', Message: 'TCS hiring - 15 LPA', Timestamp: '2026-06-23T10:30:00Z' },
  { ID: 'notif-4', Type: 'Placement', Message: 'Microsoft internship', Timestamp: '2026-06-23T10:00:00Z' },
  { ID: 'notif-5', Type: 'Event', Message: 'Guest lecture by CEO', Timestamp: '2026-06-23T07:00:00Z' },
  { ID: 'notif-6', Type: 'Result', Message: 'Quiz 2 results', Timestamp: '2026-06-23T06:00:00Z' },
  { ID: 'notif-7', Type: 'Event', Message: 'Sports day', Timestamp: '2026-06-22T12:00:00Z' },
  { ID: 'notif-8', Type: 'Placement', Message: 'Startup hiring - 8 LPA', Timestamp: '2026-06-23T11:00:00Z' },
  { ID: 'notif-9', Type: 'Result', Message: 'Assignment feedback', Timestamp: '2026-06-23T05:00:00Z' },
  { ID: 'notif-10', Type: 'Placement', Message: 'Amazon hiring', Timestamp: '2026-06-23T10:15:00Z' },
  { ID: 'notif-11', Type: 'Event', Message: 'Yoga session', Timestamp: '2026-06-23T04:00:00Z' },
  { ID: 'notif-12', Type: 'Result', Message: 'Midterm results', Timestamp: '2026-06-23T12:00:00Z' }
];

function main(): void {
  logger.info('Running sample Priority Inbox demo');

  const processor = new NotificationProcessor();
  const topPriorityNotifications = processor.getTopPriorityNotifications(sampleNotifications);
  
  const output = {
    totalProcessed: topPriorityNotifications.length,
    topPriorityNotifications: topPriorityNotifications.map(n => ({
      rank: n.rank,
      id: n.ID,
      type: n.Type,
      message: n.Message,
      timestamp: n.Timestamp
    }))
  };
  
  process.stdout.write(JSON.stringify(output, null, 2) + '\n');
  logger.info('Demo completed');
}

main();