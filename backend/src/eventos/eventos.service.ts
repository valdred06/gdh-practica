import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';

import { Evento } from './entities/evento.entity';
import { CreateEventoDto } from './dto/create-evento.dto';

@Injectable()
export class EventosService {
  constructor(
    @InjectModel(Evento)
    private readonly eventoModel: typeof Evento,
  ) {}

  async create(createEventoDto: CreateEventoDto) {
    return this.eventoModel.create({
      titulo: createEventoDto.titulo,
      descripcion: createEventoDto.descripcion,
      fecha: new Date(createEventoDto.fecha),
      ubicacion: createEventoDto.ubicacion,
      precio: createEventoDto.precio ?? 0,
      publicado: createEventoDto.publicado ?? false,
      organizador_id: createEventoDto.organizador_id,
    });
  }

  async findAll(search?: string) {
    if (search) {
      return this.eventoModel.findAll({
        where: {
          titulo: {
            [Op.iLike]: `%${search}%`,
          },
        },
      });
    }

    return this.eventoModel.findAll();
  }
}
