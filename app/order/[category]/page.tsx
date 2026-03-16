import ProductCard from "@/components/products/ProductCard"
import Heading from "@/components/ui/Heading"
import prisma from "@/src/lib/prisma"


const getProducts = async (category: string) =>{
  const products = await prisma.product.findMany({
    where:{
      category:{
        slug: category
      }
    }

  })
  return products

}
const OrderPage = async ({params}: {params: {category: string}}) => {
  const products = await getProducts(params.category)
  console.log(products);
  
  return (
    <>
    <Heading>
      Elige y personaliza tu pedido a continuacion
    </Heading>
      <div className="grid grid-cols-1  xl:grid-cols-2 2xl:grid-cols-3 gap-4 items-center">
        {products.map(product =>(
          <ProductCard key={product.id} product={product}/>
        ))}
        </div> 
    </>
  )
}

export default OrderPage
