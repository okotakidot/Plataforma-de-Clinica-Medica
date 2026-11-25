import { IsOptional, IsString, IsNumberString, IsIn } from 'class-validator';

export class FilterPacienteDto {

  @IsOptional()
  @IsString()
  nome?: string;

  @IsOptional()
  @IsIn(['Particular', 'Unimed', 'Bradesco', 'SUS'])
  convenio?: string;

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