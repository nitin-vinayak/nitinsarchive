import Slideshow from "@/components/Slideshow";

const SLIDESHOW_IMAGES = [
  "/images/image1.jpg",
  "/images/image2.png",
  "/images/image3.jpg",
  "/images/image4.jpg",
  "/images/image5.jpg",
  "/images/image6.jpg",
  "/images/image7.jpg",
  "/images/image8.jpg",
  "/images/image9.jpg",
];

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white">
      <p className="absolute left-0 top-0 p-6 text-2xl font-medium tracking-normal text-black">
        Nitin Vinayak
      </p>

      <div className="grid min-h-screen grid-cols-3 items-center gap-8 px-6 md:px-16">
        <div className="max-w-xs justify-self-start text-sm text-black">
          <p>
            Hi, I&apos;m Nitin.
            <br />
            <br />
            I write fashion and culture, and I'm also a tastemaker.
          </p>
        </div>

        <div className="justify-self-center">
          <Slideshow images={SLIDESHOW_IMAGES} interval={1000} />
        </div>

        <div className="max-w-xs justify-self-end text-sm text-black">
          <p>
            That includes everything from curating music for your dinner party to redoing your wardrobe.
          </p>
        </div>
      </div>
    </main>
  );
}
