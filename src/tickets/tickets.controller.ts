import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Inject, Param, ParseIntPipe, Post, Query } from '@nestjs/common';
import { TICKET_STATUSES, type Ticket, type TicketStatus } from './ticket.model.js';
import { TicketsService, type CreateTicketInput } from './tickets.service.js';

@Controller('tickets')
export class TicketsController {
  constructor(@Inject(TicketsService) private readonly tickets: TicketsService) {}

  @Get()
  findAll(@Query('status') status?: string, @Query('authorId') authorId?: string): Promise<Ticket[]> {
    const filter: Partial<Pick<Ticket, 'status' | 'authorId'>> = {};
    if (status !== undefined) {
      if (!TICKET_STATUSES.includes(status as TicketStatus)) {
        throw new BadRequestException('Некоректний стан заявки');
      }
      filter.status = status as TicketStatus;
    }
    if (authorId !== undefined) {
      const id = Number(authorId);
      if (!/^[1-9]\d*$/.test(authorId) || !Number.isSafeInteger(id)) {
        throw new BadRequestException('Некоректний ідентифікатор автора');
      }
      filter.authorId = id;
    }
    return this.tickets.findAll(filter);
  }

  @Get(':ticketId')
  findOne(@Param('ticketId', ParseIntPipe) ticketId: number): Promise<Ticket> {
    return this.tickets.findOne(ticketId);
  }

  @Post()
  create(@Body() input: CreateTicketInput): Promise<Ticket> {
    return this.tickets.create(input);
  }

  @Delete(':ticketId')
  @HttpCode(204)
  remove(@Param('ticketId', ParseIntPipe) ticketId: number): Promise<void> {
    return this.tickets.remove(ticketId);
  }
}
