import { Body, Controller, Get, Post, Query } from '@nestjs/common';

import { EventosService } from './eventos.service';
import { CreateEventoDto } from './dto/create-evento.dto';

@Controller('eventos')
export class EventosController {
  constructor(private readonly eventosService: EventosService) {}

  @Post()
  create(@Body() createEventoDto: CreateEventoDto) {
    return this.eventosService.create(createEventoDto);
  }

  @Get()
  findAll(@Query('search') search?: string) {
    return this.eventosService.findAll(search);
  }
}