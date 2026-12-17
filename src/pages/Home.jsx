import { Link } from "react-router";
import Container from "../components/common/Container";
import { heroData } from "../data/homepage";
import CategoryCard from "../components/common/CategoryCard";
import RoomInspiration from "../components/common/RoomInspiration";
import GalleryShow from "../components/common/GalleryShow";
import { categoryData } from "../data/homepage";
import { products } from "../data/products";
import ProductGrid from "../components/common/ProductGrid";

const Home = () => {

// Slice the our products and show only 8 items
const homeProducts = products.slice(0,8);

  return (
    <>
      <section className="home-banner relative flex min-h-[500px] items-end overflow-hidden py-10 md:min-h-[600px] md:items-center lg:min-h-[700px] xl:min-h-[800px]">
        <img
          src={heroData?.image}
          alt={heroData?.image}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[35%_center] md:object-center"
        />

        <Container className="relative z-10 flex justify-end">
          <div className="w-full rounded-[10px] bg-cream px-6 py-8 md:w-[60%] md:px-8 md:py-10 lg:w-1/2 lg:px-10 lg:pt-16 lg:pb-10">
            <span className="text-sm font-semibold tracking-[3px] text-heading md:text-base">
              {heroData?.subtitle}
            </span>

            <h1 className="mt-2 text-3xl leading-[1.25] font-semibold text-primary md:text-4xl md:leading-[1.25] lg:text-[52px] lg:leading-[1.2]">
              {heroData?.title}
            </h1>

            <p className="mt-4 text-base leading-[2.5] font-medium text-heading lg:text-lg">
              {heroData?.description}
            </p>

            <Link
              to={heroData?.buttonLink}
              className="mt-4 inline-flex items-center justify-center bg-primary px-10 py-4 text-base font-bold text-white uppercase transition-colors duration-300 hover:bg-primary-hover lg:mt-8 lg:px-[60px] lg:py-4"
            >
              {heroData?.buttonText}
            </Link>
          </div>
        </Container>
      </section>

      <section className="browse-range relative py-10 md:py-14 lg:py-16">
        <Container>
          <div className="mb-8 text-center md:mb-12 lg:mb-16">
            <h2 className="text-2xl font-bold text-heading md:text-3xl lg:text-[32px]">
              Browse The Range
            </h2>

            <p className="mt-2 text-base text-body md:text-lg lg:text-xl">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="mx-auto grid w-full grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
            {categoryData.map((category) => (
              <CategoryCard category={category} />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-10 md:pb-14 lg:pb-16">
        <Container>
          <h2 className="mb-8 text-center text-3xl font-bold text-heading lg:text-[40px] lg:leading-[1.2]">
            Our Products
          </h2>

          <ProductGrid products={homeProducts} />

          <div className="mt-8 flex justify-center">
            <Link
              to="/shop"
              className=" text-center border border-primary bg-white px-8 py-3 font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
            >
              Show More
            </Link>
          </div>
        </Container>
      </section>

      <RoomInspiration />

      <GalleryShow />
    </>
  );
};

export default Home;
