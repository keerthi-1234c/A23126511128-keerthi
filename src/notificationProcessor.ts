import { Notification, NotificationType, PriorityRankedNotification } from './types';
import logger from './logger';

class NotificationProcessor {
  private static readonly TYPE_PRIORITY: Record<NotificationType, number> = {
    Placement: 3,
    Result: 2,
    Event: 1
  };

  private static readonly TOP_N = 10;

  calculatePriorityScore(notification: Notification): number {
    const typePriority = NotificationProcessor.TYPE_PRIORITY[notification.Type];
    const timestampScore = new Date(notification.Timestamp).getTime();
    return typePriority * 1000000000000 + timestampScore;
  }

  rankNotifications(notifications: Notification[]): PriorityRankedNotification[] {
    if (!notifications || notifications.length === 0) {
      logger.warn('No notifications to rank');
      return [];
    }

    logger.info(`Ranking ${notifications.length} notifications`);

    const ranked = notifications
      .map((notification, index) => ({
        ...notification,
        priorityScore: this.calculatePriorityScore(notification),
        rank: index + 1
      }))
      .sort((a, b) => b.priorityScore - a.priorityScore)
      .map((notification, index) => ({
        ...notification,
        rank: index + 1
      }));

    logger.info(`Ranked ${ranked.length} notifications successfully`);
    return ranked;
  }

  getTopPriorityNotifications(notifications: Notification[]): PriorityRankedNotification[] {
    const ranked = this.rankNotifications(notifications);
    const topN = ranked.slice(0, NotificationProcessor.TOP_N);
    logger.info(`Selected top ${topN.length} priority notifications`);
    return topN;
  }

  getNotificationsByType(
    notifications: PriorityRankedNotification[], 
    type: NotificationType
  ): PriorityRankedNotification[] {
    return notifications.filter(n => n.Type === type);
  }
}

export default NotificationProcessor;