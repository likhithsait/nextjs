import Image from "next/image";

const Hero = () => {
  return (
    <div className="relative h-screen w-full">
      <div className="block md:hidden relative h-full w-full">
        <Image
          src="/image25.png"
          alt="Students in uniform"
          fill
          priority
          className="object-cover"
        />


      </div>

      <div className="hidden md:block relative h-full w-full">
        <Image
          src="/ABN02094.png"
          alt="ABN Uniform"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 z-10 bg-[linear-gradient(175.36deg,rgba(7,70,103,0.062)_3.76%,rgba(0,0,0,0.62)_64.76%)]" />

     
      <div className="absolute bottom-0 left-0 z-20 w-full h-1/2 flex items-center justify-center">
        <div className="w-full h-full flex items-center justify-center px-6">
          <div className="text-center">
            <h1 className="text-5xl sm:text-5xl md:text-7xl text-white font-bold">
              School Uniforms at Narayana
            </h1>
            <div className="text-center max-w-4xl">
            <p className="mt-6 text-lg sm:text-xl md:text-2xl text-white">
              At Narayana Schools, our uniforms reflect “unity, equality, and confidence”.
              Each design ensures comfort, discipline, and a sense of belonging.
            </p>
            </div>
          </div>
        </div>
      </div>
    </div>  
  );
};

export default Hero;
