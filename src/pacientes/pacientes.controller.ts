import {
  Controller,
  Post,
  Get,
  Body,
  Query,
  Param,
  Res,
  Patch,
  Delete,
  HttpCode,
  HttpStatus
} from '@nestjs/common';

import type { Response } from 'express';

import { PacientesService } from './pacientes.service.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { FilterPacienteDto } from './dto/filter-paciente.dto.js';
import { UpdatePacienteDto } from './dto/update-paciente.dto.js';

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

  @Patch(':id')
update(
  @Param('id') id: string,
  @Body() dto: UpdatePacienteDto,
) {
  return this.pacientesService.update(id, dto);
}

@Patch(':id/reativar')
reativar(@Param('id') id: string) {
  return this.pacientesService.reativar(id);
}

@Delete(':id')
@HttpCode(HttpStatus.NO_CONTENT)
remove(@Param('id') id: string) {
  return this.pacientesService.remove(id);
}
}