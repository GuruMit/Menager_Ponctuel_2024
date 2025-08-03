import Link from "next/link";
import Image from "next/image";

export default function Hero_annonces() {
  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0" >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat filter "
          style={{
            backgroundImage: 'url(/assets/Picture1.png)',
            transform: 'scale(1.1)', // Slight zoom out effect
          }}
        />
        {/* Dark Overlay */}
        <div
          className="absolute z-10 inset-0 blur-[5px] bg-white/30  "

        />

        {/* Inner white Overlay */}

        <div className="absolute h-[572px] top-5 w-full"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 76%, 0 100%)',
            backgroundColor: "rgba(255, 255, 255, 0.4)",
            backdropFilter: "blur(4px) saturate(100%)",
          }}
        ></div>


        {/* Diagonal Overlay */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 bg-white "
          style={{
            clipPath: "polygon(0 100%, 100% 0, 100% 100%, 0% 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center z-10">
        <div className="max-w-2xl relative left-28 bottom-16 text-stone-500"
         >
          <h1 className="text-4xl  md:text-5xl font-bold mb-4 leading-tight">
            Recevez Gratuitement Des Devis De Nos Ménages Freelances
          </h1>
          <p className="text-lg md:text-xl text-black font-bold mb-8">
            Plus De 30 000 Ménages Freelances Au Cameroun
          </p>
           <Link
            href="/post-ad"
            className="inline-flex items-center px-28 py-6 rounded-full bg-emerald-500 text-white text-2xl font-medium hover:bg-emerald-600 transition-colors "
          >
            <span className="mr-2">+</span>
            Deposer Une Annonce
          </Link>
        </div>
      </div>
    </div >
  );
}
