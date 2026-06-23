import axios, { AxiosInstance } from 'axios';
import { Notification } from './types';
import logger from './logger';

class NotificationApiClient {
  private client: AxiosInstance;
  private baseUrl: string;

  constructor(baseUrl: string, authToken?: string) {
    this.baseUrl = baseUrl;
    this.client = axios.create({
      baseURL: baseUrl,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
        ...(authToken ? { 'Authorization': `Bearer ${authToken}` } : {})
      }
    });
  }

  async fetchNotifications(): Promise<Notification[]> {
    try {
      logger.info('Fetching notifications from API', { endpoint: `${this.baseUrl}/notifications` });
      const response = await this.client.get<Notification[]>('/notifications');
      logger.info(`Successfully fetched ${response.data.length} notifications`);
      return response.data;
    } catch (error) {
      logger.error('Failed to fetch notifications', { 
        error: error instanceof Error ? error.message : String(error),
        endpoint: '/notifications'
      });
      throw error;
    }
  }
}

export default NotificationApiClient;