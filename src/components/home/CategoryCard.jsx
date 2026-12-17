import { Link } from "react-router";
import { categoryData } from "../../data/homepage";

const CategoryCard = () => {
  return (
    <>
      {categoryData.map((category)=>{
        return(
      <Link to={`/shop/?category=${category?.slug}`} key={category?.id} className="group block text-center">
        <div className="aspect-[357/450] overflow-hidden rounded-[10px]">
          <img
            src={category?.image}
            alt={category?.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <h3 className="mt-5 text-xl font-semibold text-heading transition-colors duration-300 group-hover:text-primary md:mt-7 md:text-2xl">
          {category?.name}
        </h3>
      </Link>
      )
      })}
    </>
  );
};

export default CategoryCard;
