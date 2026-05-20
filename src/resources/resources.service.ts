import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Resource } from './resource.model';
import { CreateResourceDto } from './dto/create-resource.dto';
import { UpdateResourceDto } from './dto/update-resource.dto';
import { FindResourcesQueryDto } from './dto/find-resources-query.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/user.model';
import { FindOptionsWhere, Repository } from 'typeorm';
import { AssignResourceDto } from './dto/assign-resource.dto';

@Injectable()
export class ResourcesService {
  constructor(
    @InjectRepository(Resource)
    private readonly resourcesRepository: Repository<Resource>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  findAll(query: FindResourcesQueryDto): Promise<Resource[]> {
    const { type, status } = query;
    const where: FindOptionsWhere<Resource> = {};

    if (type !== undefined) {
      where.type = type;
    }

    if (status !== undefined) {
      where.status = status;
    }

    return this.resourcesRepository.find({ where });
  }

  async findOne(id: number): Promise<Resource> {
    const resource = await this.resourcesRepository.findOneBy({ id });

    if (!resource) {
      throw new NotFoundException(`404. Resource with id ${id} not found`);
    }
    return resource;
  }

  create(createResourceDto: CreateResourceDto): Promise<Resource> {
    const newResource = this.resourcesRepository.create({
      ...createResourceDto,
      status: 'available',
      assignedToUserId: null,
      createdAt: new Date().toISOString(),
    });

    return this.resourcesRepository.save(newResource);
  }

  async update(
    id: number,
    updateResourceDto: UpdateResourceDto,
  ): Promise<Resource> {
    const currentResource = await this.findOne(id);
    const {
      name = currentResource.name,
      type = currentResource.type,
      status = currentResource.status,
      location = currentResource.location,
      createdAt = currentResource.createdAt,
    } = updateResourceDto;
    const updatedResource = this.resourcesRepository.create({
      id,
      name,
      type,
      status,
      location,
      createdAt,
    });
    console.log(updatedResource);
    return this.resourcesRepository.save(updatedResource);
  }

  async assign(
    id: number,
    assignResourceDto: AssignResourceDto,
  ): Promise<Resource> {
    const resource = await this.findOne(id);
    const user = await this.usersRepository.findOneBy({
      id: assignResourceDto.userId,
    });

    if (!user) {
      throw new NotFoundException(
        `User with id ${assignResourceDto.userId} not found`,
      );
    }

    if (resource.status === 'assigned') {
      throw new BadRequestException(
        `Resource with id ${id} is already assigned`,
      );
    }

    const assignedResource = this.resourcesRepository.create({
      ...resource,
      status: 'assigned',
      assignedToUserId: user.id,
    });

    return this.resourcesRepository.save(assignedResource);
  }

  async release(id: number): Promise<Resource> {
    const resource = await this.findOne(id);
    const releasedResource = this.resourcesRepository.create({
      ...resource,
      status: 'available',
      assignedToUserId: null,
    });

    return this.resourcesRepository.save(releasedResource);
  }

  async remove(id: number): Promise<Resource> {
    const deletedResource = await this.findOne(id);

    await this.resourcesRepository.remove(deletedResource);
    return deletedResource;
  }
}
