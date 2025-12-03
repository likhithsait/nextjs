import Image from "next/image";

const Gal = () => {
  return (
    <section className="w-full px-20 py-14 bg-white text-black">
      <h1 className="text-5xl font-bold text-center mb-8">
        Photo Gallery
      </h1>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          "image 804.png",
          "image 805.png",
          "image 806.png",
          "image 807.png",
          "image 808.png",
          "image 809.png",
        ].map((img, i) => (
          <div key={i} className="relative w-full object-contain aspect-square overflow-hidden">
            <Image
              src={`/${img}`}
              alt={`gallery-${i}`}
              fill

              className="object-cover "
              priority
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gal;
