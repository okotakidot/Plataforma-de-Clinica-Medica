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

import { MedicosService } from './medicos.service.js';
import { CreateMedicoDto } from './dto/create-medico.dto.js';
import { FilterMedicoDto } from './dto/filter-medico.dto.js';
import { UpdateMedicoDto } from './dto/update-medico.dto.js';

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

  @Patch(':id')
update(
  @Param('id') id: string,
  @Body() dto: UpdateMedicoDto,
) {
  return this.medicosService.update(id, dto);
}

@Delete(':id')
@HttpCode(HttpStatus.NO_CONTENT)
remove(@Param('id') id: string) {
  return this.medicosService.remove(id);
}
}