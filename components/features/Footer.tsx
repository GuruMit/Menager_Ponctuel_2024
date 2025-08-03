import Link from "next/link";

export default function Footer() {
  return (
    <footer className=" text-gray-400 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {/* Left Column */}
          <div className="h-full  px-3  flex flex-col justify-center  ">
            {/* Logo and Text Section */}
            <div className="mb-16">
              {/* MP Logo */}
              <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center mb-8">
                <span className="text-white text-xl font-bold">MP</span>
              </div>

              {/* Description Text */}
              <p className="text-lg max-w-sm">
                La communauté des professionels. Trouvez un menagé freelance ou
                recrutez un nouveau collaborateur.
              </p>
            </div>

            {/* Links Section */}
            <div className="flex flex-wrap gap-2 items-center text-sm">
              <Link
                href="/politique-de-confidentialite"
                className="text-emerald-500 hover:text-emerald-400 transition-colors"
              >
                Politique de confidentialité
              </Link>
              <span className="text-emerald-500">•</span>
              <Link
                href="/conditions-utilisation"
                className="text-emerald-500 hover:text-emerald-400 transition-colors"
              >
                Conditions d&apos;utilisation
              </Link>
              <span className="text-emerald-500">•</span>
              <Link
                href="/contact"
                className="text-emerald-500 hover:text-emerald-400 transition-colors"
              >
                Contactez-nous
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8 mt-4  ml-12">
            <div className="flex flex-row   justify-around item-center ">
              <div className="flex flex-col items-center">
                <p className="text-base font-normal">
                Entreprise
                </p>
              </div>
              <div className="flex flex-col items-center ">
                <p className="text-base font-normal">
                Ressources
                </p>
              </div>
              <div className="flex flex-col items-center ">
                <p className="text-base font-normal">
                Légal
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


