"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const serviceItems = [
  { name: "Nettoyage", icon: "/assets/nettoyage.png" },
  { name: "Pressing", icon: "/assets/pressing.png" },
  { name: "Deplacement", icon: "/assets/deplacement.png" },
  { name: "Installation", icon: "/assets/installation.png" },
  { name: "Painture", icon: "/assets/painture.png" },
  { name: "Tendance", icon: "/assets/tendance.png" },
];

const serviceCategories = {
  Nettoyage: [
    "Nettoyage à domicile",
    "Nettoyage pour fête",
    "Nettoyage d'appartement",
    "Nettoyage de garage",
    "Nettoyage de déménagement",
  ],
  Pressing: [
    "Pressing à domicile",
    "Pressing express",
    "Pressing de luxe",
    "Pressing écologique",
    "Repassage",
  ],
  Deplacement: [
    "Déménagement local",
    "Transport de meubles",
    "Livraison express",
    "Emballage",
    "Transport international",
  ],
  Installation: [
    "Installation électrique",
    "Installation plomberie",
    "Montage de meubles",
    "Installation climatisation",
    "Installation TV & Internet",
  ],
  Painture: [
    "Peinture intérieure",
    "Peinture extérieure",
    "Peinture décorative",
    "Rénovation façade",
    "Traitement murs",
  ],
  Tendance: [
    "Services populaires",
    "Nouveaux services",
    "Offres spéciales",
    "Services saisonniers",
    "Recommandations",
  ],
};

function ServiceTabs() {
  const [activeTab, setActiveTab] = useState("Nettoyage");
  const [activeCategory, setActiveCategory] = useState("");

  return (
    <main className=" max-w-7xl mx-auto py-6">
           <div className="mb-16 ml-5 text-xl">
              Le moyen simple et fiable de prendre soin de votre environement.
            </div>
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center">
          <div className="flex items-center space-x-8 md:space-x-12 pb-2  justify-center w-fit border-b-1  gap-5">
            {serviceItems.map((item) => (
              <div
                key={item.name}
                className="flex flex-col items-center justify-center min-w-[80px] relative group "
              >
                {/* Active Tab Overlay */}
                {activeTab === item.name && (
                  <div className="absolute -top-2  ">
                    <Image
                      src="/assets/serviceOverlay.png"
                      alt="active indicato overlay"
                      width={170}
                      height={100}
                      className=" my-1
                      "
                    />
                  </div>
                )}
                <button
                  onClick={() => setActiveTab(item.name)}
                  className="flex flex-col items-center justify-center z-10" // transition-transform duration-200 group-hover:-translate-y-1 for hover movement effects
                >
                  <Image
                    src={item.icon || "/placeholder.svg"}
                    alt={`${item.name} icon`}
                    width={40}
                    height={40}
                    className="object-contain"
                    style={{ 
                      filter: activeTab === item.name ? 'invert(1) hue-rotate(180deg)' : 'none' 
                    }} 
                  />
                  <p
                    className={`mt-2 text-sm ${
                      activeTab === item.name
                        ? "text-emerald-500 font-bold"
                        : "text-black"
                    }`}
                  >
                    {item.name}
                  </p>
                </button>
                {/* Active indicator */}
                <div
                  className={`absolute -bottom-3 left-0 w-full h-0.5 transition-all duration-300 transform ${
                    activeTab === item.name
                      ? "bg-emerald-500 scale-100"
                      : "bg-transparent scale-0"
                  }`}
                />
                {/* Hover indicator */}
                {/* <div className="absolute -bottom-3 left-0 w-full h-0.5 bg-emerald-500 transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100" /> */}
              </div>
            ))}
          </div>
        </div>

        {/* Category Buttons */}
        <div className="mt-8 flex justify-center">
          <div className="flex flex-wrap gap-4 w-100 ml-52 mr-52 ">
            {serviceCategories[
              activeTab as keyof typeof serviceCategories
            ]?.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-md border border-emerald-500 transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-emerald-500 text-white"
                    : "bg-white/10 text-black hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Category Cards */}
        <div className="mt-14 flex flex-col-reverse justify-center items-center ">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-3  gap-6  ">
            {serviceCategories[activeTab as keyof typeof serviceCategories]
              ?.slice(0,3 )
              .map((category) => (
                <div
                  key={category}
                  className="group relative bg-white/10 hover:bg-white/20 transition-all duration-300 border overflow-hidden shadow-lg hover:shadow-xl transform hover:-translate-y-1 hover:scale-105 cursor-pointer "
                >
                  <div
                    style={{
                      backgroundImage: `url('/assets/picture4.jpg')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                    }}
                    className=" w-72 h-32"
                  >
                    {/* Your content here */}
                  </div>

                  <div
                  
                    className=" text-center"
                  >
                    <h3 className="text-stone-500  text-sm mt-3 p-4 ">
                     {category}  <br/>  a partir de <span className=" font-semibold  ">15.000 Fcfa </span> 
                    </h3>
                   
                  </div>
                </div>
              ))}
          </div>
          <div className=" w-10/12  text-right ">
            <Link
              href={`/services/${activeTab.toLowerCase()}`}
              className="inline-block text-sm mb-7 font-bold mr-6  px-6 py-2 "
              style={{color:'#3D579A'}}
            >
              Voir plus
            </Link>
          </div>
        </div>
        
      </div>
    </main>
  );
}

export default ServiceTabs;
