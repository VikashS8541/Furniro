import React from "react";
import { galleryData } from "../../data/homepage";
import Container from "./Container";

const GalleryShow = () => {
  return (
    <section className="overflow-hidden bg-white py-10 md:py-14">
      <div className="mb-8 text-center">
        <p className="mb-4 text-base font-semibold text-body md:text-xl">
          Share your setup with
        </p>

        <h2 className="text-3xl font-bold text-heading md:text-[40px] md:leading-[1.25]">
          #FuniroFurniture
        </h2>
      </div>

      <div className="furniture-gallery mx-auto max-w-[1500px] px-4 lg:px-0">
        {galleryData.map((item) => {
          return (
            <div key={item.id} className="gallery-item group overflow-hidden">
              {" "}
              <img key={item.id} src={item.image} alt={item.alt} />{" "}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default GalleryShow;
