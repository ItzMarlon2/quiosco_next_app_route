"use server"

import { orderSchema } from "@/src/schema"
import prisma from "@/src/lib/prisma"

export async function createOrder(data: unknown){
    const result = orderSchema.safeParse(data)
    if(!result.success){
        return {
            errors: result.error.issues
        }
    }
    try {
        await prisma.order.create({
            data: {
                name:result.data.name, 
                total: result.data.total,
                orderProducts: {
                    create: result.data.order.map(item =>({
                        productId: item.id,
                        quantity: item.quantity
                    }))
                }
            }
        })
    } catch (error) {
        console.log(error);
        
    }
}