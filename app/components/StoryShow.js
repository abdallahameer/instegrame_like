import Image from "next/image";
import { LuX } from "react-icons/lu";

export default function StoryShow({
  storyImage,
  storyAlt,
  openStory,
  setOpenStory,
}) {
  if (openStory) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-all">
        <div className="relative rounded-xl bg-black overflow-hidden w-[400px] h-[600]">
          <LuX
            className="absolute top-3 left-3 h-5 w-5 hover:cursor-pointer text-black"
            onClick={() => setOpenStory(false)}
          />
          <Image className="max-h-[550px]" src={storyImage} alt={storyAlt} />
        </div>
      </div>
    );
  } else {
    return null;
  }
}
