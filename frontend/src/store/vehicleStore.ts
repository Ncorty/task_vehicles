import { create } from 'zustand';
import { Vehicle, CreateVehicleDto, UpdateVehicleDto } from '../types/vehicle';
import { vehicleApi } from '../services/vehicleApi';

interface VehicleStore {
  vehicles: Vehicle[];
  loading: boolean;
  error: string | null;
  

  fetchVehicles: () => Promise<void>;
  addVehicle: (vehicle: CreateVehicleDto) => Promise<void>;
  updateVehicle: (id: number, updates: UpdateVehicleDto) => Promise<void>;
  deleteVehicle: (id: number) => Promise<void>;
  sortByYear: (order: 'asc' | 'desc') => void;
  sortByPrice: (order: 'asc' | 'desc') => void;
}

export const useVehicleStore = create<VehicleStore>((set, get) => ({
  vehicles: [],
  loading: false,
  error: null,

  fetchVehicles: async () => {
    set({ loading: true, error: null });
    try {
      const vehicles = await vehicleApi.getAllVehicles();
      set({ vehicles, loading: false });
    } catch (error) {
      set({ error: 'Ошибка при загрузке машин', loading: false });
    }
  },

  addVehicle: async (vehicle: CreateVehicleDto) => {
    set({ loading: true, error: null });
    try {
      const newVehicle = await vehicleApi.createVehicle(vehicle);
      set((state) => ({
        vehicles: [...state.vehicles, newVehicle],
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Ошибка при создании машины', loading: false });
    }
  },

  updateVehicle: async (id: number, updates: UpdateVehicleDto) => {
    set({ loading: true, error: null });
    try {
      const updatedVehicle = await vehicleApi.updateVehicle(id, updates);
      set((state) => ({
        vehicles: state.vehicles.map((v) =>
          v.id === id ? updatedVehicle : v
        ),
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Ошибка при обновлении машины', loading: false });
    }
  },

  deleteVehicle: async (id: number) => {
    set({ loading: true, error: null });
    try {
      await vehicleApi.deleteVehicle(id);
      set((state) => ({
        vehicles: state.vehicles.filter((v) => v.id !== id),
        loading: false,
      }));
    } catch (error) {
      set({ error: 'Ошибка при удалении машины', loading: false });
    }
  },

  sortByYear: (order: 'asc' | 'desc') => {
    set((state) => ({
      vehicles: [...state.vehicles].sort((a, b) =>
        order === 'asc' ? a.year - b.year : b.year - a.year
      ),
    }));
  },

  sortByPrice: (order: 'asc' | 'desc') => {
    set((state) => ({
      vehicles: [...state.vehicles].sort((a, b) =>
        order === 'asc' ? a.price - b.price : b.price - a.price
      ),
    }));
  },
}));
