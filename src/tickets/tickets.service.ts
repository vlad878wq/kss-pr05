import { Inject, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { CLOCK, type Clock } from '../common/clock.js';
import { UsersService } from '../users/users.service.js';
import type { Priority, Ticket } from './ticket.model.js';
import { TicketsRepository } from './tickets.repository.js';

export interface CreateTicketInput {
  title: string;
  priority: Priority;
  authorId: number;
  description?: string;
  tags?: string[];
}

@Injectable()
export class TicketsService {
  constructor(
    @Inject(TicketsRepository) private readonly repo: TicketsRepository,
    @Inject(UsersService) private readonly users: UsersService,
    @Inject(CLOCK) private readonly clock: Clock,
  ) {}

  findAll(filter: Partial<Pick<Ticket, 'status' | 'authorId'>> = {}): Promise<Ticket[]> {
    return this.repo.findAll(filter);
  }

  async findOne(id: number): Promise<Ticket> {
    const ticket = await this.repo.findById(id);
    if (!ticket) throw new NotFoundException(`Заявку з id=${id} не знайдено`);
    return ticket;
  }

  async create(input: CreateTicketInput): Promise<Ticket> {
    if (!this.users.find(input.authorId)) {
      throw new UnprocessableEntityException(`Автора з id=${input.authorId} не знайдено`);
    }
    const now = this.clock.now().toISOString();
    return this.repo.create({
      title: input.title,
      description: input.description,
      priority: input.priority,
      authorId: input.authorId,
      status: 'open',
      assigneeId: null,
      createdAt: now,
      updatedAt: now,
      tags: input.tags ? [...input.tags] : [],
    });
  }

  async remove(id: number): Promise<void> {
    if (!(await this.repo.remove(id))) {
      throw new NotFoundException(`Заявку з id=${id} не знайдено`);
    }
  }
}
