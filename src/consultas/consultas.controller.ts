import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Param,
  Res,
  Patch,
  HttpStatus,
  HttpCode,
  Delete
} from '@nestjs/common';

import type { Response } from 'express';

import { ConsultasService } from './consultas.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { FilterConsultaDto } from './dto/filter-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { FinalizarConsultaDto } from './dto/finalizar-consulta.dto.js';

@Controller('consultas')
export class ConsultasController {

  constructor(
    private readonly consultasService: ConsultasService
  ) {}

  @Post()
  async create(
    @Body() dto: CreateConsultaDto,
    @Res({ passthrough: true }) response: Response
  ) {

    const consulta = await this.consultasService.create(dto);

    response.location(`/consultas/${consulta._id}`);

    return consulta;
  }

  @Get()
  findAll(@Query() filters: FilterConsultaDto) {
    return this.consultasService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.consultasService.findOne(id);
  }

  @Patch(':id')
update(
  @Param('id') id: string,
  @Body() dto: UpdateConsultaDto,
) {
  return this.consultasService.update(id, dto);
}
@Patch(':id/finalizar')
finalizar(
  @Param('id') id: string,
  @Body() dto: FinalizarConsultaDto,
) {
  return this.consultasService.finalizar(id, dto);
}

@Patch(':id/cancelar')
cancelar(@Param('id') id: string) {
  return this.consultasService.update(id, { status: 'cancelada' });
}

@Delete(':id')
@HttpCode(HttpStatus.NO_CONTENT)
remove(@Param('id') id: string) {
  return this.consultasService.remove(id);
}
}