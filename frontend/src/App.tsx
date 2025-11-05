import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { VehicleList } from './components/VehicleList';
import { AddVehicleForm } from './components/AddVehicleForm';
import { EditVehicleForm } from './components/EditVehicleForm';
import { VehicleMap } from './components/VehicleMap';
import { Vehicle } from './types/vehicle';
import { Button } from './components/ui/button';

function App() {
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const handleOpenAdd = () => setOpenAddDialog(true);
  const handleCloseAdd = () => setOpenAddDialog(false);

  const handleEdit = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setOpenEditDialog(true);
  };

  const handleCloseEdit = () => {
    setOpenEditDialog(false);
    setSelectedVehicle(null);
  };

  return (
    <div className="min-h-screen bg-background">

      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Управление автопарком</h1>
          <Button onClick={handleOpenAdd}>
            <Plus className="mr-2 h-4 w-4" />
            Добавить машину
          </Button>
        </div>
      </header>


      <main className="container mx-auto px-4 py-8 space-y-8">
        <VehicleList onEdit={handleEdit} />
        <VehicleMap />
      </main>


      <AddVehicleForm open={openAddDialog} onClose={handleCloseAdd} />
      <EditVehicleForm
        open={openEditDialog}
        vehicle={selectedVehicle}
        onClose={handleCloseEdit}
      />
    </div>
  );
}

export default App;
