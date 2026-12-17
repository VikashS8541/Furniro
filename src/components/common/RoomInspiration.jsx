import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Container from "../common/Container";
import SwiperSliderRoom from "./SwiperSliderRoom";
import { roomData } from "../../data/homepage";

const RoomInspiration = () => {
  return (
    <section className="overflow-hidden bg-inspiration py-10 lg:py-11">
        <div className="room-inspiration-grid grid items-center gap-10 lg:grid-cols-[420px_minmax(0,1fr)]">
          <div className="left-side-content">
            <h2 className="text-3xl font-bold leading-[1.2] text-heading lg:text-[40px] lg:leading-[1.2]">
              50+ Beautiful rooms inspiration
            </h2>

            <p className="mt-3 max-w-[368px] text-base font-medium text-body">
              Our designer already made a lot of beautiful prototype of rooms
              that inspire you
            </p>

            <Link
              to="/shop"
              className="mt-6 inline-flex bg-primary px-9 py-3 font-semibold text-white transition-colors hover:bg-primary-hover"
            >
              Explore More
            </Link>
          </div>

          <div className="min-w-0 right-side-slider">
            <Swiper
              modules={[Navigation, Pagination]}
              slidesPerView="auto"
              spaceBetween={24}
              loop
              loopAdditionalSlides={4}
              navigation
              pagination={{ clickable: true }}
              speed={700}
              className="room-slider"
            >
              {roomData.map((item) => (
                <SwiperSlide key={item.id}>
                  <SwiperSliderRoom item={item}/>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
    </section>
  );
};

export default RoomInspiration;
