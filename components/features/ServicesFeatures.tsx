// import { CheckCircle, Calendar, Shield } from "lucide-react"
import Image from "next/image";
import Link from "next/link";
import Testimonials from "./Testimonials";

export default function ServicesFeatures() {
  return (
    <div className="bg-gray-100  w-6/6 text-gray-400 py-10 mt-16" >
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start max-w-7xl mx-auto">
          {/* Left Column */}
          <div className="h-full  px-3  flex flex-col justify-center  ">
            <p>Processus de verification</p>
            <h2 className="text-4xl ml-0 my-4 text-black font-semibold">
              Professionnels de confiance , garantis
            </h2>
            <p className="text-base text-justify">
              Notre processus de vérification rigoureux garantit que chaque
              prestataire de services est vérifié, assuré et qualifié pour
              fournir des prestation exceptionnels.
            </p>
          </div>

          {/* Right Column */}
          <div className="space-y-8 ml-12">
            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-row items-center gap-4">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                >
                  <rect width="32" height="32" fill="url(#pattern0_205_115)" />
                  <defs>
                    <pattern
                      id="pattern0_205_115"
                      patternContentUnits="objectBoundingBox"
                      width="1"
                      height="1"
                    >
                      <use
                        xlinkHref="#image0_205_115"
                        transform="scale(0.01)"
                      />
                    </pattern>
                    <image
                      id="image0_205_115"
                      width="100"
                      height="100"
                      xlinkHref="data:image/png;base64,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"
                    />
                  </defs>
                </svg>

                <p className="text-black text-xl font-semibold">
                  Vetted Professionals
                </p>
              </div>

              <div>
                <p className="text-gray-400 text-justify">
                  Notre équipe examine et vérifie minutieusement tous les
                  prestataires de services pour garantir un travail de qualité
                  supérieure.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-row items-center gap-4">
                <svg
                  width="32"
                  height="34"
                  viewBox="0 0 32 34"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                >
                  <rect
                    y="0.885315"
                    width="32"
                    height="32.1423"
                    fill="url(#pattern0_205_116)"
                  />
                  <defs>
                    <pattern
                      id="pattern0_205_116"
                      patternContentUnits="objectBoundingBox"
                      width="1"
                      height="1"
                    >
                      <use
                        xlinkHref="#image0_205_116"
                        transform="matrix(0.020926 0 0 0.0208333 -0.00222421 0)"
                      />
                    </pattern>
                    <image
                      id="image0_205_116"
                      width="48"
                      height="48"
                      xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABmJLR0QA/wD/AP+gvaeTAAABc0lEQVRYCe1YsU4CQRB9e2KpJMRWf0Ebaysh8kEaQ2NxtsQf0Z6ojV9Aa4idpZGIpcA6HgVsmLkcIZnxkiEzl2WOmTfz3i4XAPxly0DYGH7Qi0lO53bzGqsFtqyXrdaq49oHsFatfP8+Xh1h3ugj4gwBB6rNRnwgiy+YZpfo5m8StjzAoHdISUPyFrmlfWK2e4zuzTvXhHwGQryjBOvmqQW0sPPT/1twLg8QwzmXYBRrS7gN6QbF98iXtu33/bJStVX6fGhKSbICUsY/i/sA1oKUnYG0t3RPpvcM3/kWMiS/gK69AtXPgO1zoGCbu9ReAR+Ak1Uz5gposs1huQIcK5oxV0CTbQ7LFeBY0Yy5Appsc1iuAMeKZswV0GSbw3IFOFY0Y2W/iSfUyD75wmz/F/paNLF+LdtCz+sfN4s8ScjyAPNwTUljcmsbIxS9sH3IA1zkr8imJ5R1T/5Nrm0ThPiAWThFOx9pgzueM+AMOAPVGPgFeoA3yuN8SVQAAAAASUVORK5CYII="
                    />
                  </defs>
                </svg>

                <p className="text-black text-xl font-semibold">
                Planification flexible
                </p>
              </div>

              <div>
                <p className="text-gray-400 text-justify">
                  Réservez des services à votre convenance, avec des options de
                  planification flexibles adaptées à votre style de vie occupé.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-4">
              <div className="flex flex-row items-center gap-4">
                <svg
                  width="32"
                  height="33"
                  viewBox="0 0 32 33"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                >
                  <rect
                    y="0.459045"
                    width="32"
                    height="32.1423"
                    fill="url(#pattern0_205_117)"
                  />
                  <defs>
                    <pattern
                      id="pattern0_205_117"
                      patternContentUnits="objectBoundingBox"
                      width="1"
                      height="1"
                    >
                      <use
                        xlinkHref="#image0_205_117"
                        transform="matrix(0.0167408 0 0 0.0166667 -0.00222421 0)"
                      />
                    </pattern>
                    <image
                      id="image0_205_117"
                      width="60"
                      height="60"
                      xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAABmJLR0QA/wD/AP+gvaeTAAAE6ElEQVRYCe1ZXWwUVRT+7t0f44ORaMID/hQw+mKsCQESE2Ikrd1ti/HNJ/XRRIw1PoGtTdZ0+xOiUYKRij7x4JPG2AjSgoToAyoWQ40Y0woUqFEUpRq1dXfm+t1tN7ss27l3d2d2F53N+eb+nTnnfOfu3Jm5A4S/MANhBsIMhBlo3gwIX0L78qkYLq++HS5aIFULoNZCiBa4WAOBm+mDUIS4kfUyov4GxDwH5qEwD4kfoNQs62eh5Hm2Z3HrpYvYuC9DnZqkMsKK4U+8uJbBtJJYK5S4j0Hdz967GEWECFIcGp8hpnJQ+JpJnUJH+hz9K/ZZiR3hwzvuhIq+zRlro3FpZbleSopRCRyFcp5GckQnxNOzmXCObOwUZ3WVp6VGDwpxhTG2IjF4wSsU82y5kd001NxkNUOlVjHO13TVC2bCQnR7GWiqMSG2meIxE1aImYw00XjcFIuZsMnCdTZeT8L/cIUfJTYh49ySgys3M1/7iJrvr7RhJVErrdqV5iDlI3h44KsSUyfYPoHxfpJ2xgCxhu1ApR4zvABXdZUhWyCWGJiEjOgFZ7HQGUytDoTVXnQOTRnDX5r9N416NSoE/5cW4p2rYjzU281Hwj3s44OqeJaPhgdZXxZJXbdnuRFIEfwMq8Vvr4pciL1sryPWA+oNlgVZWDxdaARTk8GYLbKaePnPopau3qEPOSi+XeUqy4dHd/2xXAusCJ5wYKFXZzgkXF3erp+zbFbpRdK5gbCVD/kA0YNE+mzZExKDomx/vjM/fmTnejiRPezuImxlwaRo85fWWy8mO8Xj21ckW6xlqrePnEEW201qJeNXStrXNP0nbHgBvyYCr47uwVmv4TJjxskxExbKmLUyjhvV9ZvJsZmwkt+ZjDTRuDFWM2GoU01EyBCKMMb6HyMMHwir+CTTmiWaXTKIR0+agjTPcDL1K418QjS7HMPWlHGBlVYshBiz0mukkhAf2Li3I+xktTHXxmCDdBzuSVtNih3hzpFzAN4nmlOEeM/0xSEfuB1hre2K13VhxMd9txl1bBXG+wrvzl7nuI5dbLRhT7gzfQzAF4S3ZDGKiVTtu49LiRv1dqZHxXEkhz/VNRvYvC0V2ZE9gHucHYJYSbZBZeYw3rfSuF2/3Y3QhRTP2Blc0pJLheUxMfA5NbnRxmMziMJ+z+3fMjFWRlgbiGIHi8tEo+VnRNXOSoOonHDb4Bx3G5+gI0U0SvQW7+NoH/qp0gAqJ6w9JIY+YvEW0RhR3N7tSE9U47w6wtpTPKYXi6O6WmccxO/Tz1Xr02u1NdscT60GMp9RcR1RD5lBPPYAtqZ+qdZZ9TOsPSZSl+DEHmT1DBG0fI8oHqqFrA5Q6kNN6Epd5LeiJG1cIAIScR7KSSK3YNbmonbC2n9HehrZ2GZWTxI+C5+kIs4GJEdm/DDsD2EdSXfqR15fbRA4oJu+QKkxyEwn2od9u+8LXwIrNsI7JCZ6e7kZnwJ41fFQhWT4utePxNAuJtDX+73/hPPsDvXfC+HuZ3MDUYlMwnGfRNfw6UpOstWVtooV6yUHvsFNf23hU9mrPNchTOJw8XuFl8WWoMjqAIKbYW09jyMv3ANH7mZTr+YsSkThAKR4HnrxKxnyu1kfwvmoD/c+Bhf9bN4NfWUKTAPyJX6Lepd9oYQZCDMQZiDMwP8+A/8C3JY0N1JeiSsAAAAASUVORK5CYII="
                    />
                  </defs>
                </svg>

                <p className="text-black text-xl font-semibold">
                Paiements sécurisés
                </p>
              </div>
              <div>
                <p className="text-gray-400 text-justify">
                  Notre plateforme offre un traitement de paiement sécurisé,
                  afin que vous puissiez réserver en toute confiance.
                </p>
              </div>
            </div>
          </div>
        </div>

       

              
              <Testimonials/>

      </div>
    </div>
  );
}
