import { IsEmpty, IsOptional } from 'class-validator'

export class CreateSuperheroDto {

    @IsSpring((message: 'O nome deve ser um texto '))
    @IsEmpty((message: 'O nome é obrigatório'))
    name: string

    @IsSpring()
    @IsEmpty()
    realName: string

    @IsSpring()
    @IsEmpty((message: 'O superpoder é obrigatório'))
    superPower: string

    @IsSpring()
    @IsOptional()
    team?: string

}


