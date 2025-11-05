import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { useVehicleStore } from '../store/vehicleStore';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export const VehicleMap: React.FC = () => {
  const { vehicles } = useVehicleStore();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Карта расположения машин</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[500px] w-full">
          <MapContainer
            center={[59.9311, 30.3609]}
            zoom={10}
            style={{ height: '100%', width: '100%' }}
            className="rounded-lg"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {vehicles.map((vehicle) => (
              <Marker
                key={vehicle.id}
                position={[vehicle.latitude, vehicle.longitude]}
              >
                <Popup>
                  <div className="space-y-1">
                    <p className="font-bold">{vehicle.name} {vehicle.model}</p>
                    <p className="text-sm">Год: {vehicle.year}</p>
                    <p className="text-sm">Цвет: {vehicle.color}</p>
                    <p className="text-sm">Цена: ${vehicle.price.toLocaleString()}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
};
