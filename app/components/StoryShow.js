import Image from "next/image";
import { useEffect, useState } from "react";
import { LuX } from "react-icons/lu";

export default function StoryShow({ selectedStory, openStory, setOpenStory }) {
  const [steps, setSteps] = useState(0);
  // console.log("selectedStory: ", selectedStory);

  useEffect(() => {
    if (!openStory) return;

    const interval = setInterval(() => {
      setSteps((prev) => {
        if (prev >= selectedStory?.story?.length - 1) {
          setOpenStory(false);
          return 0;
        }
        return prev + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [selectedStory]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-all">
      <div className="relative rounded-xl bg-black overflow-hidden w-[400px] h-[600]">
        <LuX
          className="absolute top-3 left-3 h-5 w-5 hover:cursor-pointer text-black"
          onClick={() => {
            setSteps(0);
            setOpenStory(false);
          }}
        />
        <Image
          loader={() => selectedStory?.story?.[steps]}
          src={selectedStory?.story?.[steps]}
          width={450}
          height={500}
          key={steps}
          alt="story image"
          className="max-h-[550px] max-w-[450px]"
        />
      </div>
    </div>
  );
}
