"use client"
import Image from "next/image";
import InstagramImage from "../../assets/leftSideBar/instagram_text_logo.png";
import profile from "../../assets/leftSideBar/profile.jpg";
import {
  FaCompass as CompassIcon,
  FaRegHeart as HeartIcon,
} from "react-icons/fa";
import { GoVideo as ReelIcon, GoHomeFill as HomeIcon } from "react-icons/go";
import {
  LuSend as SendIcon,
  LuSearch as SearchIcon,
  LuPlus as PlusIcon,
} from "react-icons/lu";
import { IoMenu as MenuIcon } from "react-icons/io5";
import { useRouter } from "next/navigation";
export default function LeftSideBar() {

  const router = useRouter()
  
  return (
    <div
      dir="ltr"
      className="flex flex-col gap-4 w-[30%] p-2 pt-10 h-full border-r border-r-gray-600"
    >
      <Image className="w-[100px]" src={InstagramImage} alt="instagram_iamge" />
      <div className="flex flex-col gap-8">
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <HomeIcon className="w-6 h-6" />
          <p>Home</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <SearchIcon className="w-6 h-6" />
          <p>Search</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <CompassIcon className="w-6 h-6" />
          <p>Explore</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <ReelIcon className="w-6 h-6" />
          <p>Reels</p>
        </div>
        <div onClick={() => router.push("/messenger")} className="flex items-center hover:cursor-pointer justify-start gap-3">
          <SendIcon className="w-6 h-6" />
          <p>Messages</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <HeartIcon className="w-6 h-6" />
          <p>Notifications</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <PlusIcon className="w-6 h-6" />
          <p>Create</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <Image
            src={profile}
            alt="profile"
            className=" rounded-full w-6 h-6"
          />
          <p className="font-bold">Profile</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <MenuIcon className="w-6 h-6" />
          <p>More</p>
        </div>
        <div className="flex items-center hover:cursor-pointer justify-start gap-3">
          <div className="flex items-center gap-1 flex-col w-6 h-6">
            <div className="w-2 h-2 border-4"></div>
            <div className="flex gap-1">
              <div className="w-2 h-2 border-4"></div>
              <div className="w-2 h-2 border-4"></div>
            </div>
          </div>
          <p>Also from Meta</p>
        </div>
      </div>
    </div>
  );
}
