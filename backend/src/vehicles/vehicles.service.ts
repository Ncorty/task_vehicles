import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { Vehicle } from './interfaces/vehicle.interface';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';

@Injectable()
export class VehiclesService implements OnModuleInit {
  private readonly API_URL: string;
  private vehicles: Vehicle[] = [];
  private nextId = 1;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {
    this.API_URL = this.configService.get<string>('API_URL') || 'https://ofc-test-01.tspb.su/test-task/vehicles';
  }

  async onModuleInit() {
    await this.fetchVehiclesFromAPI();
  }

  private async fetchVehiclesFromAPI(): Promise<Vehicle[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<Vehicle[]>(this.API_URL),
      );
      this.vehicles = response.data;
      
      if (this.vehicles.length > 0) {
        this.nextId = Math.max(...this.vehicles.map(v => v.id)) + 1;
      }
      
      return this.vehicles;
    } catch (error) {
      console.error('Failed to fetch vehicles from API:', error);
      throw new Error('Failed to fetch vehicles from API');
    }
  }

  async getAllVehicles(): Promise<Vehicle[]> {
    return this.vehicles;
  }

  async createVehicle(createVehicleDto: CreateVehicleDto): Promise<Vehicle> {
    const vehicle: Vehicle = {
      id: this.nextId++,
      ...createVehicleDto,
    };
    this.vehicles.push(vehicle);
    return vehicle;
  }

  async updateVehicle(
    id: number,
    updateVehicleDto: UpdateVehicleDto,
  ): Promise<Vehicle> {
    const vehicle = this.vehicles.find(v => v.id === id);
    if (!vehicle) {
      throw new NotFoundException(`Vehicle with ID ${id} not found`);
    }
    
    if (updateVehicleDto.name !== undefined) {
      vehicle.name = updateVehicleDto.name;
    }
    if (updateVehicleDto.price !== undefined) {
      vehicle.price = updateVehicleDto.price;
    }
    
    return vehicle;
  }

  async deleteVehicle(id: number): Promise<void> {
    const index = this.vehicles.findIndex(v => v.id === id);
    if (index === -1) {
      throw new NotFoundException(`Vehicle with ID ${id} not found`);
    }
    this.vehicles.splice(index, 1);
  }
}
