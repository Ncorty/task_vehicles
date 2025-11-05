import React, { useEffect, useState } from 'react';
import { Pencil, Trash2, ArrowUpDown } from 'lucide-react';
import { useVehicleStore } from '../store/vehicleStore';
import { Vehicle } from '../types/vehicle';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface VehicleListProps {
  onEdit: (vehicle: Vehicle) => void;
}

export const VehicleList: React.FC<VehicleListProps> = ({ onEdit }) => {
  const { vehicles, loading, fetchVehicles, deleteVehicle, sortByYear, sortByPrice } = useVehicleStore();
  const [yearOrder, setYearOrder] = useState<'asc' | 'desc'>('asc');
  const [priceOrder, setPriceOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  const handleSortYear = () => {
    const newOrder = yearOrder === 'asc' ? 'desc' : 'asc';
    setYearOrder(newOrder);
    sortByYear(newOrder);
  };

  const handleSortPrice = () => {
    const newOrder = priceOrder === 'asc' ? 'desc' : 'asc';
    setPriceOrder(newOrder);
    sortByPrice(newOrder);
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить эту машину?')) {
      await deleteVehicle(id);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Список машин</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Марка</TableHead>
              <TableHead>Модель</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSortYear}
                  className="flex items-center gap-1"
                >
                  Год
                  <ArrowUpDown className="h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSortPrice}
                  className="flex items-center gap-1"
                >
                  Цена ($)
                  <ArrowUpDown className="h-4 w-4" />
                </Button>
              </TableHead>
              <TableHead className="text-center">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {vehicles.map((vehicle) => (
              <TableRow key={vehicle.id}>
                <TableCell className="font-medium">{vehicle.name}</TableCell>
                <TableCell>{vehicle.model}</TableCell>
                <TableCell>{vehicle.year}</TableCell>
                <TableCell>${vehicle.price.toLocaleString()}</TableCell>
                <TableCell className="text-center">
                  <div className="flex justify-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onEdit(vehicle)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(vehicle.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {vehicles.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground">
                  Нет машин для отображения
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};
