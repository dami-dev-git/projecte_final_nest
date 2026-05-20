import { Injectable, NotFoundException } from '@nestjs/common';
import { Resource } from './resources.model';
import { CreateResourceDto } from './dto/create-resource.dto';
import { UpdateResourceDto } from './dto/update-resource.dto';
import { FindResourcesQueryDto } from './dto/find-resources-query.dto';

@Injectable()
export class ResourcesService {
  private resources: Resource[] = [
    {
      id: 1,
      name: 'Portàtil Aula 1',
      type: 'laptop',
      status: 'available',
      location: 'Planta 1',
      createdAt: new Date().toISOString(),
    },
  ];

  findAll(filters?: FindResourcesQueryDto): Resource[] {
    let result = this.resources;

    if (filters?.status) {
      result = result.filter((r) => r.status === filters.status);
    }

    if (filters?.type) {
      result = result.filter((r) => r.type === filters.type);
    }

    return result;
  }

  findOne(id: number): Resource {
    const resource = this.resources.find((r) => r.id === id);

    if (!resource) {
      throw new NotFoundException('Resource not found');
    }

    return resource;
  }

  create(dto: CreateResourceDto): Resource {
    const newResource: Resource = {
      id: this.resources.length + 1,
      status: 'available',
      createdAt: new Date().toISOString(),
      ...dto,
    };

    this.resources.push(newResource);

    return newResource;
  }

  update(id: number, dto: UpdateResourceDto): Resource {
    const resource = this.findOne(id);

    Object.assign(resource, dto);

    return resource;
  }

  remove(id: number): void {
    const index = this.resources.findIndex((r) => r.id === id);

    if (index === -1) {
      throw new NotFoundException('Resource not found');
    }

    this.resources.splice(index, 1);
  }
}
