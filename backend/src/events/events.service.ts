import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Event } from './entities/event.entity';
import { CreateEventDto } from './dto/create-event.dto';
import { UpdateEventDto } from './dto/update-event.dto';

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(Event)
    private eventRepository: Repository<Event>,
  ) {}

  async create(createEventDto: CreateEventDto, userId: number) {
    const event = this.eventRepository.create({
      ...createEventDto,
      startDate: new Date(createEventDto.startDate),
      endDate: new Date(createEventDto.endDate),
      userId,
    });

    return this.eventRepository.save(event);
  }

  async findAll(userId: number) {
    return this.eventRepository.find({
      where: { userId },
      order: { startDate: 'ASC' },
    });
  }

  async findOne(id: number, userId: number) {
    const event = await this.eventRepository.findOne({ where: { id } });

    if (!event) {
      throw new NotFoundException('Event not found');
    }

    if (event.userId !== userId) {
      throw new ForbiddenException('You do not have access to this event');
    }

    return event;
  }

  async update(id: number, updateEventDto: UpdateEventDto, userId: number) {
    const event = await this.findOne(id, userId);

    if (updateEventDto.startDate) {
      updateEventDto.startDate = new Date(updateEventDto.startDate).toISOString();
    }
    if (updateEventDto.endDate) {
      updateEventDto.endDate = new Date(updateEventDto.endDate).toISOString();
    }

    Object.assign(event, updateEventDto);
    return this.eventRepository.save(event);
  }

  async remove(id: number, userId: number) {
    const event = await this.findOne(id, userId);
    await this.eventRepository.remove(event);
    return { message: 'Event deleted successfully' };
  }
}

