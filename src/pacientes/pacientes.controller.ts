import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Param,
  Res,
} from '@nestjs/common';

import type { Response } from 'express';

import { PacientesService } from './pacientes.service.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { FilterPacienteDto } from './dto/filter-paciente.dto.js';

@Controller('pacientes')
export class PacientesController {
  constructor(private readonly pacientesService: PacientesService) {}

  @Post()
  async create(
    @Body() dto: CreatePacienteDto,
    @Res({ passthrough: true }) response: Response,
  ) {
    const paciente = await this.pacientesService.create(dto);

    response.location(`/pacientes/${paciente._id.toString()}`);

    return paciente;
  }

  @Get()
  findAll(@Query() filters: FilterPacienteDto) {
    return this.pacientesService.findAll(filters);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.pacientesService.findOne(id);
  }
}