import {IsInt, IsNotEmpty, IsString, Min} from "class-validator";

export class CreateProductDto {
    @IsNotEmpty()
    @IsString()
    name:string;

    @IsNotEmpty()
    @IsInt()
    @Min(0)
    price:number;

    @IsNotEmpty()
    @IsInt()
    @Min(0)
    total:number;

    @IsNotEmpty()
    @IsString()
    sellerId:string;
}
