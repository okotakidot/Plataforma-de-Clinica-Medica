import {
  IsOptional,
  IsString,
  IsNumberString,
  IsIn
} from 'class-validator';

export class FilterMedicoDto {

  @IsOptional()
  @IsIn([
    'Cardiologia',
    'Ortopedia',
    'Pediatria',
    'Clínica Geral'
  ])
  especialidade?: string;

  @IsOptional()
  @IsNumberString()
  minValor?: string;

  @IsOptional()
  @IsNumberString()
  maxValor?: string;

  @IsOptional()
  @IsNumberString()
  page?: string;

  @IsOptional()
  @IsNumberString()
  limit?: string;

  @IsOptional()
  @IsString()
  sort?: string;
}