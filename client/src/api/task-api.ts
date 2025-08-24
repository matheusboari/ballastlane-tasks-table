import axios from 'axios';
import { CreateTaskRequest, UpdateTaskRequest, TaskListResponse, PaginationQuery, TaskStatus } from '../types/task';

const API_BASE_URL = 'http://localhost:3001/api';

const taskApi = {
  async createTask(data: CreateTaskRequest, userId: string): Promise<any> {
    const response = await axios.post(`${API_BASE_URL}/tasks`, data, {
      headers: {
        'x-user-id': userId,
      },
    });
    return response.data;
  },

  async getTasks(userId: string, pagination: PaginationQuery): Promise<TaskListResponse> {
    const response = await axios.get(`${API_BASE_URL}/tasks`, {
      params: pagination,
      headers: {
        'x-user-id': userId,
      },
    });
    return response.data;
  },

  async getTaskById(id: string, userId: string): Promise<any> {
    const response = await axios.get(`${API_BASE_URL}/tasks/${id}`, {
      headers: {
        'x-user-id': userId,
      },
    });
    return response.data;
  },

  async updateTask(id: string, data: UpdateTaskRequest, userId: string): Promise<any> {
    const response = await axios.put(`${API_BASE_URL}/tasks/${id}`, data, {
      headers: {
        'x-user-id': userId,
      },
    });
    return response.data;
  },

  async deleteTask(id: string, userId: string): Promise<void> {
    await axios.delete(`${API_BASE_URL}/tasks/${id}`, {
      headers: {
        'x-user-id': userId,
      },
    });
  },

  async updateTaskStatus(id: string, status: TaskStatus, userId: string): Promise<any> {
    const response = await axios.patch(`${API_BASE_URL}/tasks/${id}/status`, { status }, {
      headers: {
        'x-user-id': userId,
      },
    });
    return response.data;
  },
};

export { taskApi };
