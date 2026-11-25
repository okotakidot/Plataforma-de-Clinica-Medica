import {
  IsOptional,
  IsNumberString,
  IsIn,
  IsString
} from 'class-validator';

export class FilterConsultaDto {

  @IsOptional()
  @IsIn(['Agendada', 'Realizada', 'Cancelada'])
  status?: string;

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