import { IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class UpdateConsultaDto {
  @IsOptional()
  @IsNumber()
  @Min(0)
  valorCobrado?: number;

  @IsOptional()
  @IsString()
  observacoesMedicas?: string;

  @IsOptional()
  @IsString()
  status?: string;
}