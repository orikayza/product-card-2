import Image from "next/image";
import { RainbowButton } from "@/components/ui/rainbow-button";

import { DollarSign, Plus, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-97.5 sm:max-w-155 mx-auto">
      <div className="rounded-md sm:grid sm:grid-cols-2 overflow-hidden">
        <div>
          <div className="sm:hidden">
            {/* Small Display */}
            <Image
              src="/product-mobile.jpg"
              width={700}
              height={684}
              alt="Perfume"
              priority
            />
          </div>

          <div className="hidden sm:block h-full">
            {/*Large Display  */}
            <Image
              src="/product-desktop.jpg"
              height={600}
              width={900}
              alt="Perfume"
              className="h-full"
              priority
            />
          </div>
        </div>

        <div className="bg-background">
          <div className="p-3 pb-4 sm:pb-5 sm:pt-4">
            <div className="flex gap-2">
              <div>
                <div className="flex gap-0.5 bg-pink-50/40 border border-dashed items-center rounded-sm border-pink-500 p-1">
                  <Star
                    size={15}
                    strokeWidth={1.5}
                    className=" text-pink-700"
                  />

                  <span className="leading-none font-montserrat text-xs tracking-wider text-pink-950">
                    Exclusive
                  </span>
                </div>
              </div>

              <div className="self-center border border-amber-500 border-dashed p-1 bg-amber-50/40 rounded-sm">
                <Plus size={15} strokeWidth={1.5} className=" rotate-45" />
              </div>

              <div>
                <div className="flex gap-0.5 bg-sky-50/40 border items-center border-dashed rounded-sm border-sky-500 p-1">
                  <DollarSign
                    size={15}
                    strokeWidth={1.5}
                    className=" text-sky-700"
                  />

                  <span className="leading-none font-montserrat text-xs tracking-wider text-sky-950">
                    Great-Value
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 pb-6 ">
            <div className="mb-3 sm:mb-5">
              <h2 className="text-3xl sm:text-[2rem] font-fraunces mb-3 sm:mb-5 sm:max-w-60">
                Gabrielle Essence Eau De Parfume
              </h2>

              <p className="font-montserrat text-[0.90625rem] sm:text-base text-muted-foreground">
                A floral, solar and voluptuous interpretation composed by Oliver
                Polge, Perfume-Creator for the House of CHANEL.
              </p>
            </div>

            <div className="flex items-center gap-2.5 border-neutral-400/70 border-b border-dashed pb-4 mb-4 sm:mb-6 sm:pb-6">
              <h3 className="text-3xl sm:text-[2rem] font-semibold text-emerald-700">
                $218.63
              </h3>

              <span className="text-muted-foreground">|</span>

              <div className="inline-block">
                <span className="leading-[1.3] align-bottom text-muted-foreground line-through">
                  $628.00
                </span>
              </div>
            </div>

            <RainbowButton className=" w-full font-montserrat">
              Check Out
            </RainbowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
