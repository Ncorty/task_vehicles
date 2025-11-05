import axios from 'axios';
import { Vehicle, CreateVehicleDto, UpdateVehicleDto } from '../types/vehicle';

const API_BASE_URL = process.env.REACT_APP_API_URL;

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const vehicleApi = {
  getAllVehicles: async (): Promise<Vehicle[]> => {
    const response = await apiClient.get<Vehicle[]>('/vehicles');
    return response.data;
  },

  createVehicle: async (vehicle: CreateVehicleDto): Promise<Vehicle> => {
    const response = await apiClient.post<Vehicle>('/vehicles', vehicle);
    return response.data;
  },


  updateVehicle: async (id: number, updates: UpdateVehicleDto): Promise<Vehicle> => {
    const response = await apiClient.put<Vehicle>(`/vehicles/${id}`, updates);
    return response.data;
  },


  deleteVehicle: async (id: number): Promise<void> => {
    await apiClient.delete(`/vehicles/${id}`);
  },
};
