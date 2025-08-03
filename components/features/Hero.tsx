"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const serviceCards = [
  {
    title: "Netoyage",
    icon: "/assets/nettoyage2.png",
    image: "/assets/Picture4.jpg",
    count: "500+",
    subtitle: "Prestataires",
  },
  {
    title: "Installation",
    icon: "/assets/installation2.png",
    image: "/assets/Picture1.png",
    count: "300+",
    subtitle: "Prestataires",
  },
  {
    title: "Plomberie",
    icon: "/assets/plomberie2.png",
    image: "/assets/Picture2.jpg",
    count: "100+",
    subtitle: "Prestataires",
  },
  {
    title: "Tendance",
    icon: "/assets/tendance2.png",
    image: "/assets/still-life-cleaning-tools.jpg",
    count: "1000+",
    subtitle: "Prestataires",
  },
];

function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCard, setActiveCard] = useState("Netoyage")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle search functionality here
    console.log("Searching for:", searchQuery);
  };

  return (
    <div className="bg-gray-100  w-6/6 text-gray-400 py-16 ">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start max-w-7xl mx-auto">
          {/* Left Column */}
          <div className="h-full px-3 flex flex-col justify-center">
            <h2 className="text-5xl ml-0  text-black font-semibold capi">
              Aide de confiance pour les tâches ménagères
            </h2>
            <p className="text-xl text-justify-between mt-10 mb-8">
              Trouvez des professionnels de confiance pour vos travaux à
              domicile
            </p>

            <form onSubmit={handleSearch} className="flex gap-5">
              <div className="w-2/3 relative">
                <input
                  type="text"
                  placeholder="Rechercher un service"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className=" w-full px-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="w-24 flex justify-center items-center px-6 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
              >
                <svg
                  width="34"
                  height="34"
                  viewBox="0 0 34 34"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                >
                  <rect width="34" height="34" fill="url(#pattern0_670_62)" />
                  <defs>
                    <pattern
                      id="pattern0_670_62"
                      patternContentUnits="objectBoundingBox"
                      width="1"
                      height="1"
                    >
                      <use
                        xlinkHref="#image0_670_62"
                        transform="scale(0.0208333)"
                      />
                    </pattern>
                    <image
                      id="image0_670_62"
                      width="48"
                      height="48"
                      xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABmJLR0QA/wD/AP+gvaeTAAAEb0lEQVRYCe2YTYwURRTHu3pnumcWcXWVxC9EIBIOXjx6xy8IJKBIYjxwNR48edSLXkiMxkSjd0wMm4hGIip4VRIOJqKJEINmkbgadXHVnenumunyV8t2b3UzvVvdPexeelP/6ffq4//qva6P1+s4zV8TgSYCTQQ2MgKijnGlrt0WRZ19Qqj98GwDd4NbwT9gDswqJT7xvP6nQkwvoI+9VHKg3+9vn5hQrzKbw8ADa5WIDieGQ/Fyt9udRR5bEWWYlFJeFPVfE8J5kXE2E6dbpoRKOW96XvcVIYTMtFRUrB0g6vcT9Y+x8zCoW77hbRzkbVypS2TlgFL/3SWlew5jDzg3/InvlIpPuq775WDgXO10woUg8KdaLWdrHMd7hHAPOY566IZhjvNzux0/IsQtv49oG18Vy6YTRb2vgcrhhyBYPLCWJcaLMOwdZOwlkOf4inZ/LY5a7Rh9G2QMh2H/MwxvLkOs1PxUGC5+kedCf6sMT6m+YRjuxoAEqQN6Eky+VYpoubMeF0WLZ0w+5CgIgl3LXcb7kLJ3EgPp5JF/1JGsY0Wpv2+H5zJIebEzU4dz5Fi9cTEyBKkhmzU/kixXubwnUl5sDJT6d0uum5XqFvWScuJJ2sz2C74/eYq62oV7gONYfG8QTUjZ0vaMKjvRnGBmBOnBXrOCi2cGKLOuqqx5uAxnsuPV3qxupxU6wI25w6TgrD9j6nVlNvTZHEfGXq6tUHWLWnDgHrOt3VZXTL2uDN+sycEbudfUbWW3qCOE09m2Tdeyel1tct5kIGB3mLqtXOgAhH9lSXqVDGQ5VjRyqztXNMchYH+auq1c6ACEcyaJlGKrqdeVda5kchCwX03dVl7NgZ9MEk6OR029rjyCL2PPlr/QAb6kTpsknBqHgTDrqsqah4g/kx0vTmf1mppSC9PckLk8qHekJu3ScJLBZ+E2b2I+dOanlhrH+UOO8mHO0E3JhbBxYpzzTrlGZ6P9z1kCVbNRjzzoEhPORJ9sdEdqtKTgrtbf9/2LtL8H0kKK8XgUBadwYnNaaSHoLFbK4FtOt11md/bCG51Op9IG1jyrOqA7tNvdl3ieA2nBiSek7J+3yU5xdOmLTMrOeT4td6ck1wXFaXTxuljt1+pU0al18Texc4FJfuS64myrFV/mG/c33X8wcHfGsXpslW/iZMZDTryjvt99P6ko87RyQBPqU4mUl80m9mi9Hlg4+u5dISHLVS943qZ3V6rspDWXUEIjxNR8uz25D9OvUxeBKoXj0jlGxI8wWIKkEEjxDp+bzycVN/VJHrOdk+Q4CIF5ohTJut9xxm1LJsZp9BRjI2COics6gecJZfmn8b/RA4x+ENwHtoA/wC+Ae6P4f6PaCU6lD+jXBklRbPZKyykhWNendoK3UPtNrOuk88YaJ/IR2SidJO85ltMAmBt7wBs6tFFzKm13lBMklVeLiKzvgSKCcdfrG5l74qjjOEOQlFqnZUKyrk+WzdNgToOca/+6Gm+MNRFoItBEwDoC/wObamisjlw2gAAAAABJRU5ErkJggg=="
                    />
                  </defs>
                </svg>
              </button>
            </form>
          </div>

          {/* Right Column */}
          <div className="space-y-4  ml-12  w-full ">
            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 ">
              {serviceCards.map((card, index) => (
                <div
                  key={card.title}
              className="group flex rounded-s-lg  border-2 overflow-hidden h-40 bg-white  transition-all cursor-pointer"
              onMouseEnter={() => setActiveCard(card.title)}
              onMouseLeave={() => setActiveCard("Netoyage")}
                >
                  {/* Left Section - Icon and Title */}
                  <div className="w-1/3 p-6 flex flex-col items-center justify-center bg-white">
                    <Image
                      src={card.icon || "/placeholder.svg"}
                      alt={card.title}
                      width={20}
                      height={20}
                      className="w-7 h-7 mb-2"
                    />
                    <h3 className={`t text-sm font-medium text-center
                  ${activeCard === card.title ? "text-emerald-300  font-bold" : "text-gray-900 "}`}>
                      {card.title}
                    </h3>
                  </div>

                  {/* Right Section - Image and Count */}
                  <Link  href="/post-ad" className="w-2/3 relative overflow-hidden cursor-pointer">
                    <Image
                      src={card.image || "/placeholder.svg"}
                      alt={card.title}
                      fill
                      className={`object-cover transition-all duration-300 ${
                        activeCard === card.title ? "blur-sm" : "blur-none"
                      }`}
                  
                          />
                    {/* Overlay */}
                    

                <div className="absolute inset-0 bg-black/20 flex flex-col items-center justify-center" />

                    <div 
                    className={`absolute inset-0 transition-all duration-300  flex flex-col items-center justify-center
                  ${activeCard === card.title ? "bg-emerald-300/15" : "bg-transparent "}`}
                    >
                      {card.count && (
                        <>
                          <span
                          className={`text-white text-2xl font-bold  transition-all duration-300 
                            ${activeCard === card.title ? "opacity-100" : "opacity-0"}`}
                          >
                            {card.count}
                          </span>
                          <span 
                             className={`text-white text-sm  transition-all duration-300 
                              ${activeCard === card.title ? "opacity-100" : "opacity-0"}`}
                          >
                            {card.subtitle}
                          </span>
                        </>
                      )}
                      <span  className={`absolute right-2 text-white text-xl transition-all duration-300 
                    ${activeCard === card.title ? "opacity-100" : "opacity-0"}`}>
                        →
                      </span>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
