import { Link } from "react-router";
import { Share2, ArrowLeftRight, Heart } from "lucide-react";
import {calculationDiscount} from "../../utils/calculateDiscount"

const ProductCard = ({ product }) => {

const finalPrice = calculationDiscount(product?.price,product?.discount);

  return (
    <article
      key={product?.id}
      className="group relative flex h-full flex-col bg-light"
    >
      <div className="relative aspect-[285/301] overflow-hidden">
        <img
          src={product?.image}
          alt={product?.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        {product?.isNew ? (
          <span className="absolute top-6 right-6 flex size-12 items-center justify-center rounded-full bg-success text-base font-medium text-white">
            New
          </span>
        ) : product?.discount > 0 ? (
          <span className="absolute top-6 right-6 flex size-12 items-center justify-center rounded-full bg-sale text-base font-medium text-white">
            -{product?.discount}%
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 pb-7">
        <h3 className="text-lg font-medium text-heading lg:text-xl">
          <Link to={`/product/${product?.slug}/`} className="after:absolute after:inset-0">
            {product?.name}
          </Link>
        </h3>

        <p className="mt-2 text-base font-medium text-muted">
          {product?.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <span className="text-lg font-semibold text-heading lg:text-xl">
            Rp{" "}{finalPrice}
          </span>

          <del className="text-base text-muted">{product?.price}</del>
        </div>
      </div>

      <div
        className="
          product-actions
          flex flex-col items-center justify-center gap-6
          bg-heading/75 px-3 py-5
          transition-opacity duration-300
        "
      >
        <button
          type="button"
          className="w-full max-w-[202px] bg-white px-3 py-2 text-sm font-semibold sm:px-5 sm:py-3 sm:text-base text-primary transition-colors duration-300 hover:bg-primary hover:text-white"
        >
          Add to cart
        </button>

        <div className="flex flex-wrap items-center justify-center gap-4 text-white">
          <button
            type="button"
            className="flex items-center gap-1 text-sm font-semibold transition-colors hover:text-primary"
          >
            <Share2 size={16} />
            Share
          </button>

          <button
            type="button"
            className="flex items-center gap-1 text-sm font-semibold transition-colors hover:text-primary"
          >
            <ArrowLeftRight size={16} />
            Compare
          </button>

          <button
            type="button"
            className="flex items-center gap-1 text-sm font-semibold transition-colors hover:text-primary"
          >
            <Heart size={16} />
            Like
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
