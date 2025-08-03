"use client";

import { useEffect, useState } from "react";
// import { User } from "lucide-react"
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation, EffectFade } from "swiper/modules";
import { ChevronLeft, ChevronRight, User } from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Link from "next/link";

const testimonials = [
  {
    name: "Kelie",
    status: "Client satisfait",
    text: "m'a permis de trouver si facilement un bricoleur fiable pour les réparations de ma maison. Le service était de premier ordre et je ne pourrais pas être plus satisfait des résultats",
  },
  {
    name: "Paukam",
    status: "Client satisfait",
    text: "J'hésitais à utiliser un service comme celui-ci, mais il a dépassé mes attentes. Le technicien était professionnel, efficace et a fait un excellent travail.",
  },
  {
    name: "Fowou",
    status: "Client satisfait",
    text: "J'ai utilisé Travail Ponctuel à plusieurs reprises et j'ai toujours été impressionné par la qualité du service. Les professionnels sont compétents, fiables et font le travail correctement.",
  },
  {
    name: "Elanga",
    status: "Client satisfait",
    text: "J'ai été vraiment impressionné par le niveau de service que j'ai reçu ! Le jardinier qu'ils ont envoyé était compétent et a fait un excellent travail en entretenant mon jardin. Je recommande vivement ce service",
  },

  {
    name: "Atangana",
    status: "Client satisfait",
    text: "m'a permis de trouver si facilement un bricoleur fiable pour les réparations de ma maison. Le service était de premier ordre et je ne pourrais pas être plus satisfait des résultats",
  },
  {
    name: "Pauline",
    status: "Client satisfait",
    text: "J'hésitais à utiliser un service comme celui-ci, mais il a dépassé mes attentes. Le technicien était professionnel, efficace et a fait un excellent travail.",
  },
  {
    name: "Fowou",
    status: "Client satisfait",
    text: "J'ai utilisé Book Trusted Help à plusieurs reprises et j'ai toujours été impressionné par la qualité du service. Les professionnels sont compétents, fiables et font le travail correctement.",
  },
  {
    name: "Elanga",
    status: "Client satisfait",
    text: "J'ai été vraiment impressionné par le niveau de service que j'ai reçu ! Le jardinier qu'ils ont envoyé était compétent et a fait un excellent travail en entretenant mon jardin. Je recommande vivement ce service",
  },
];

export default function Testimonials() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="bg-gray-100 flex flex-col items-center text-gray-400 mt-14">
      {/* CTA Button */}
      <div className=" w-[1280px]  ">
        <div className="flex flex-wrap justify-between items-center mx-auto p-4 pr-0 mb-3">
          <p className="text-3xl text-black font-semibold">
            Ce que nos clients disent
          </p>
          <Link
            href="/post-ad"
            className="inline-flex items-center px-12 py-6 rounded-full bg-emerald-500 text-white font-medium hover:bg-emerald-600  transition-all duration-300 border shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 "
          >
            <span className="mr-2">+</span>
            Deposer Une Annonce
          </Link>
        </div>

        <h2 className="p-4 text-xl">
          Écoutez de vraies personnes qui ont utilisé nos services et ont adoré
          l&apos;expérience.
        </h2>
      </div>

      <div className="max-w-7xl px-4 mt-10">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: true,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={true}
          modules={[Pagination, Navigation, Autoplay]}
          className="testimonials-swiper w-full max-w-4xl mx-auto relative"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <div className="bg-white rounded-lg p-6 flex justify-center shadow-lg h-60 mx-4">
                <div className="flex flex-col justify-center basis-1/4 items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-emerald-600 text-sm">
                      {testimonial.status}
                    </p>
                  </div>
                </div>

                <div className=" flex flex-col justify-center gap-4 basis-3/4">
                  <blockquote className="text-gray-900 text-lg h-fit leading-relaxed italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>
                  <h3 className="font-medium text-sm italic text-gray-500">
                    - {testimonial.name}
                  </h3>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Custom arrow styles (optional) */}
          <style jsx global>{`
            .testimonials-swiper .swiper-button-next,
            .testimonials-swiper .swiper-button-prev {
              color: #3d579a;
              width: 40px;
              height: 40px;
              background: white;
              border-radius: 50%;
              box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
              transition: all 0.3s ease;
              top: 85%;
              margin: 0px 30%;
            }
            .testimonials-swiper .swiper-button-next:hover,
            .testimonials-swiper .swiper-button-prev:hover {
              background: #3d579a;
              color: white;
              transform: scale(1.1);
            }
            .testimonials-swiper .swiper-button-next::after,
            .testimonials-swiper .swiper-button-prev::after {
              font-size: 18px;
              font-weight: bold;
            }

            .testimonials-swiper .swiper-pagination {
              padding: 10px 0px;
            }

            .testimonials-swiper .swiper-pagination-bullet {
              background: #cbd5e1;
              opacity: 1;
              width: 15px;
              height: 15px;
            }
            .testimonials-swiper .swiper-pagination-bullet-active {
              background: #3d579a;
              transform: scale(1.2);
            }
          `}</style>
        </Swiper>
      </div>
    </div>
  );
}
