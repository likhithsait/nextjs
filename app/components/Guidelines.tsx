"use client";

import { Tabs, TabList, Tab, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import Image from "next/image";

const Item = ({ icon, text }) => (
  <div className="flex items-center gap-2 text-sm">
    <Image src={icon} alt="" width={20} height={20} />
    <span>{text}</span>
  </div>
);

const Guidelines = () => {
  return (
    <section className="w-full px-6 py-16 bg-white text-black">
      <h1 className="text-5xl font-bold text-center mb-8">
        Our Uniform Guidelines for CBSE
      </h1>

      <Tabs>
        {/* ================= TABS ================= */}
        <TabList className="flex justify-center gap-4 mb-12">
          <Tab
            className="px-8 py-2 rounded-full bg-gray-200 cursor-pointer transition"
            selectedClassName="bg-gray-800 text-white"
          >
            Regular
          </Tab>
          <Tab
            className="px-8 py-2 rounded-full bg-gray-200 cursor-pointer transition"
            selectedClassName="bg-gray-800 text-white"
          >
            PE
          </Tab>
        </TabList>

        {/* ================= REGULAR TAB ================= */}
        <TabPanel>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto items-stretch">

            {/* ================= BOYS ================= */}
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-4 flex flex-col h-full">
              <div className="flex items-center justify-between">
                <h2 className="text-4xl font-bold">Boys</h2>

                <div className="relative w-28 h-28">
                  <Image
                    src="/guidelines/Ellipse5154.svg"
                    alt="Background"
                    fill
                    className="object-fill absolute"
                    priority
                  />
                  <Image
                    src="/guidelines/Uniform_boy.svg"
                    alt="Uniform boy"
                    fill
                    className="object-contain absolute"
                    priority
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 ">

                {/* Nursery – V */}
                <div className="border-l-4 border-blue-200 pl-4">
                  <h3 className="font-semibold mb-2">Nursery – V</h3>
                  <Item icon="/guidelines/shirt.svg" text="Beige Shirt" />
                  <Item icon="/guidelines/trousers.svg" text="Grey Trousers" />
                </div>

                {/* VI – X */}
                <div className="border-l-4 border-blue-200 pl-4">
                  <h3 className="font-semibold mb-2">VI – X</h3>
                  <Item icon="/guidelines/shirt.svg" text="Beige Shirt" />
                  <Item icon="/guidelines/trousers.svg" text="Grey Trousers" />
                </div>

                {/* XI & XII */}
                <div className="border-l-4 border-blue-200 pl-4">
                  <h3 className="font-semibold mb-2">XI & XII</h3>
                  <Item icon="/guidelines/shirt.svg" text="Beige Shirt" />
                  <Item icon="/guidelines/trousers.svg" text="Grey Trousers" />
                  <Item icon="/guidelines/shirt.svg" text="Blazer" />
                </div>

              </div>
            </div>

            {/* ================= GIRLS ================= */}
            <div className="bg-gradient-to-br from-pink-100 to-purple-200 rounded-3xl p-4 flex flex-col h-full">
              <div className="flex items-center justify-between">
                <h2 className="text-4xl font-bold">Girls</h2>

                <div className="relative w-28 h-28">
                  <Image
                    src="/guidelines/Ellipse5153.svg"
                    alt="Background"
                    fill
                    className="object-fill absolute"
                    priority
                  />
                  <Image
                    src="/guidelines/Uniform_girl.svg"
                    alt="Uniform girl"
                    fill
                    className="object-contain absolute"
                    priority
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 ">

                {/* Nursery – PP2 */}
                <div className="border-l-4 border-pink-200 pl-4">
                  <h3 className="font-semibold mb-2">Nursery – PP2</h3>
                  <Item icon="/guidelines/shirt.svg" text="Beige" />
                  <Item icon="/guidelines/girl_shirt.svg" text="Grey Combined Frock" />
                </div>

                {/* I – V */}
                <div className="border-l-4 border-pink-200 pl-4">
                  <h3 className="font-semibold mb-2">I – V</h3>
                  <Item icon="/guidelines/shirt.svg" text="Beige Pinafore Shirt" />
                  <Item icon="/guidelines/pinafore.png" text="Grey Pinafore" />
                </div>

                {/* VI – X */}
                <div className="border-l-4 border-pink-200 pl-4">
                  <h3 className="font-semibold mb-2">VI – X</h3>
                  <Item icon="/guidelines/shirt.svg" text="Beige Shirt" />
                  <Item icon="/guidelines/skirt.png" text="Grey Trousers / Skirt / Kurta" />
                  <Item icon="/guidelines/pyjama.png" text="Pyjamas" />
                </div>

                {/* XI – XII */}
                <div className="border-l-4 border-pink-200 pl-4">
                  <h3 className="font-semibold mb-2">XI – XII</h3>
                  <Item icon="/guidelines/shirt.svg" text="Beige Shirt" />
                  <Item icon="/guidelines/skirt.png" text="Grey Trousers / Skirt / Kurta" />
                  <Item
                    icon="/guidelines/Waist_Coat.png"
                    text="Pyjamas with Blazer / Waist Coat"
                  />
                </div>

              </div>
            </div>

          </div>
        </TabPanel>

        {/* ================= PE TAB (UNCHANGED) ================= */}
        <TabPanel>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto items-stretch">

    {/* ================= PE BOYS ================= */}
    <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-4 flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold">Boys</h2>

        <div className="relative w-28 h-28">
          <Image
            src="/guidelines/Ellipse5154.svg"
            alt="Background"
            fill
            className="object-fill absolute"
            priority
          />
          <Image
            src="/guidelines/Uniform_boy.svg"
            alt="Uniform boy"
            fill
            className="object-contain absolute"
            priority
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 mt-4">

        <div className="border-l-4 border-orange-100 pl-4">
          <h3 className="font-semibold mb-2">Nursery – PP2</h3>
          <Item icon="/guidelines/orange_shirt.png" text="Orange T-Shirt" /> 
          <Item icon="/guidelines/orange_short.png" text="Orange Shorts" />
        </div>

        <div className="border-l-4 border-orange-100 pl-4">
          <h3 className="font-semibold mb-2">I – XII</h3>
          <Item icon="/guidelines/orange_shirt.png" text="Blue / Red / Green / Yellow Track Suits" />
          
        </div>

      </div>
    </div>

    {/* ================= PE GIRLS ================= */}
    <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-4 flex flex-col h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold">Girls</h2>

        <div className="relative w-28 h-28">
          <Image
            src="/guidelines/Ellipse5153.svg"
            alt="Background"
            fill
            className="object-fill absolute"
            priority
          />
          <Image
            src="/guidelines/Uniform_girl.svg"
            alt="Uniform girl"
            fill
            className="object-contain absolute"
            priority
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 mt-4">

        <div className="border-l-4 border-orange-100 pl-4">
          <h3 className="font-semibold mb-2">Nursery – PP2</h3>
          <Item icon="/guidelines/orange_shirt.png" text="Orange T-Shirt" /> 
          <Item icon="/guidelines/orange_short.png" text="Orange Shorts" />
        </div>

        <div className="border-l-4 border-orange-100 pl-4">
          <h3 className="font-semibold mb-2">I – XII</h3>
         <Item icon="/guidelines/orange_shirt.png" text="Blue / Red / Green / Yellow Track Suits" />
        </div>

      </div>
    </div>

  </div>
</TabPanel>

      </Tabs>
    </section>
  );
};

export default Guidelines;
