import React from "react";
import { SwiperSlide } from "swiper/react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

const SwiperSliderRoom = ({item}) => {
  return (
    <div className="relative h-full">
      <img
        src={item?.image}
        alt={item?.title}
        className="h-full w-full object-cover"
      />
      <div className="room-caption absolute bottom-6 left-6 flex items-end">
        <div className="bg-white/80 px-6 py-7 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-base font-medium text-body">
            <span>{String(item?.id).padStart(2, "0")}</span>
            <span className="h-px w-7 bg-body"></span>
            <span>{item?.category}</span>
          </div>

          <h3 className="mt-2 text-xl font-semibold text-heading lg:text-[28px]">
            {item?.title}
          </h3>
        </div>

        <Link
          to={`/shop/${item?.slug}`}
          aria-label="Explore room"
          className="flex size-12 items-center justify-center bg-primary text-white hover:bg-primary-hover"
        >
          <ArrowRight size={22} />
        </Link>
      </div>
    </div>
  );
};

export default SwiperSliderRoom;
