import {Body, Controller, Delete, Get, HttpCode, Param, Patch, Post} from '@nestjs/common';
import {ProductsService} from "./products.service.js";
import type {IProduct} from './types.js'
@Controller('products')
export class ProductsController {
    constructor(private readonly productsService: ProductsService) {}

    @Get()
    getProducts(){
        return this.productsService.getProducts()
    }

    @Get(':id')
    getProduct(@Param('id') id:string){
        return this.productsService.getProduct(id)
    }
    @Post()
    createProduct(@Body() product:IProduct){
        return this.productsService.createProduct(product)
    }
    @Patch(':id')
    editProduct(@Param('id') id:string,@Body() changes:Partial<IProduct>){
        return this.productsService.editProduct(id,changes)
    }
    @HttpCode(204)
    @Delete(':id')
    deleteProduct(@Param('id') id:string){
        return this.productsService.deleteProduct(id)
    }

}
            