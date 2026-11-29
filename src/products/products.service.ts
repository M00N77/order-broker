import {Injectable, NotFoundException} from '@nestjs/common';
import {IProduct} from "./types.js";
import {mockProducts} from "./mock-products.js";
import {CreateProductDto} from "./dto/products.dto.js";



@Injectable()
export class ProductsService {
    private products: IProduct[] = [...mockProducts];
    getProducts(){
        return this.products
    }
    getProduct(id: string){
        const product = this.products.find(p=>p.id===id)
        if(!product) throw new NotFoundException("Product not found");
        return product;
    }
    createProduct(dto:CreateProductDto){
        const {name,price,total,sellerId} = dto
        const product = {
            id:crypto.randomUUID(),
            name,
            price,
            total,
            sellerId,
            createdAt:new Date().toISOString(),
        }
        this.products.push(product);
        return product
    }
    editProduct(id:string,changes:Partial<IProduct>){
        const product = this.getProduct(id);
        Object.assign(product,changes,{id});
        return product;

    }
    deleteProduct(id: string){
        const product = this.getProduct(id);
        this.products = this.products.filter(p=>p.id!==product.id)
        return 'success';
    }
}
