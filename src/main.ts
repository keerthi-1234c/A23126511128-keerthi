import NotificationApiClient from './apiClient';
import NotificationProcessor from './notificationProcessor';
import logger from './logger';

const API_BASE_URL = process.env.API_BASE_URL || 'http://4.224.186.213/evaluation-service/notifications';
const AUTH_TOKEN = process.env.AUTH_TOKEN;

async function main(): Promise<void> {
  logger.info('Starting Priority Inbox processing');

  try {
    const apiClient = new NotificationApiClient(API_BASE_URL, AUTH_TOKEN);
    const processor = new NotificationProcessor();

    const notifications = await apiClient.fetchNotifications();
    logger.info(`Fetched ${notifications.length} notifications`);

    const topPriorityNotifications = processor.getTopPriorityNotifications(notifications);
    
    logger.info('Top Priority Notifications:', { 
      count: topPriorityNotifications.length 
    });

    topPriorityNotifications.forEach((notification, index) => {
      logger.info(`Rank ${index + 1}:`, {
        id: notification.ID,
        type: notification.Type,
        message: notification.Message,
        timestamp: notification.Timestamp,
        priorityScore: notification.priorityScore
      });
    });

    printResults(topPriorityNotifications);
  } catch (error) {
    logger.error('Processing failed', { 
      error: error instanceof Error ? error.message : String(error) 
    });
    process.exit(1);
  }
}

function printResults(notifications: { ID: string; Type: string; Message: string; Timestamp: string; rank: number }[]): void {
  const output = {
    totalProcessed: notifications.length,
    topPriorityNotifications: notifications.map(n => ({
      rank: n.rank,
      id: n.ID,
      type: n.Type,
      message: n.Message,
      timestamp: n.Timestamp
    }))
  };
  
  process.stdout.write(JSON.stringify(output, null, 2) + '\n');
}

main();