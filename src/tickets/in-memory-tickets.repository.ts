import { Injectable, Logger, type OnModuleInit } from '@nestjs/common';
import type { Ticket } from './ticket.model.js';
import { TICKETS_SEED } from './tickets.seed.js';
import { TicketsRepository } from './tickets.repository.js';

@Injectable()
export class InMemoryTicketsRepository extends TicketsRepository implements OnModuleInit {
  private readonly logger = new Logger(InMemoryTicketsRepository.name);
  private items: Ticket[] = [];
  private nextId = 1;

  private copy(ticket: Ticket): Ticket {
    return { ...ticket, tags: [...ticket.tags] };
  }

  onModuleInit(): void {
    this.items = TICKETS_SEED.map(ticket => this.copy(ticket));
    this.nextId = Math.max(0, ...this.items.map(ticket => ticket.id)) + 1;
    this.logger.log(`Завантажено заявок: ${this.items.length}`);
  }

  findAll(filter: Partial<Pick<Ticket, 'status' | 'authorId'>> = {}): Promise<Ticket[]> {
    return Promise.resolve(this.items
      .filter(ticket => (filter.status === undefined || ticket.status === filter.status)
        && (filter.authorId === undefined || ticket.authorId === filter.authorId))
      .map(ticket => this.copy(ticket)));
  }

  findById(id: number): Promise<Ticket | undefined> {
    const item = this.items.find(ticket => ticket.id === id);
    return Promise.resolve(item ? this.copy(item) : undefined);
  }

  create(data: Omit<Ticket, 'id'>): Promise<Ticket> {
    const created: Ticket = { ...data, id: this.nextId++, tags: [...data.tags] };
    this.items.push(created);
    return Promise.resolve(this.copy(created));
  }

  remove(id: number): Promise<boolean> {
    const index = this.items.findIndex(ticket => ticket.id === id);
    if (index < 0) return Promise.resolve(false);
    this.items.splice(index, 1);
    return Promise.resolve(true);
  }
}
