import ProductCard from "./ProductCard";

const ProductGrid = ({ products }) => {
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-5 md:gap-6 lg:grid-cols-4 lg:gap-8">
      {products.map((product)=>{
        return(
          <ProductCard product={product}/>
        )
      })}

    </div>
  );
};

export default ProductGrid;