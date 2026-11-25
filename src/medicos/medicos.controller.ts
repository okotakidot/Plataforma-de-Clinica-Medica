import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Param,
  Res
} from '@nestjs/common';

import type { Response } from 'express';

import { MedicosService } from './medicos.service.js';
import { CreateMedicoDto } from './dto/create-medico.dto.js';
import { FilterMedicoDto } from './dto/filter-medico.dto.js';

@Controller('medicos')
export class MedicosController {

  constructor(
    private readonly medicosService: MedicosService
  ) {}

  @Post()
  async create(
    @Body() dto: CreateMedicoDto,
    @Res({ passthrough: true }) response: Response
  ) {
    const medico = await this.medicosService.create(dto);

    response.location(`/medicos/${medico._id.toString()}`);

    return medico;
  }

  @Get()
  findAll(@Query() filters: FilterMedicoDto) {
    return this.medicosService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.medicosService.findOne(id);
  }
}