import React, { useState, useEffect } from 'react';
import { useVehicleStore } from '../store/vehicleStore';
import { Vehicle, UpdateVehicleDto } from '../types/vehicle';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface EditVehicleFormProps {
  open: boolean;
  vehicle: Vehicle | null;
  onClose: () => void;
}

export const EditVehicleForm: React.FC<EditVehicleFormProps> = ({ open, vehicle, onClose }) => {
  const { updateVehicle } = useVehicleStore();
  const [formData, setFormData] = useState<UpdateVehicleDto>({
    name: '',
    price: 0,
  });

  useEffect(() => {
    if (vehicle) {
      setFormData({
        name: vehicle.name,
        price: vehicle.price,
      });
    }
  }, [vehicle]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (vehicle) {
      await updateVehicle(vehicle.id, formData);
      onClose();
    }
  };

  if (!vehicle) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Редактировать машину</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Марка *</Label>
              <Input
                id="edit-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-price">Цена ($) *</Label>
              <Input
                id="edit-price"
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                min={0}
                step={100}
                required
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit">Сохранить</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
