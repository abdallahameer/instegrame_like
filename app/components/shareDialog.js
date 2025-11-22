import TextInput from "./inputs/textInput";

// icons
import { LuX as CloseIcon, LuLink2 as LinkIcon } from "react-icons/lu";
import { CiFacebook as FacebookIcon } from "react-icons/ci";
import { RiMessengerLine as MessengerIcon } from "react-icons/ri";
import { IoLogoWhatsapp as WhatsappIcon } from "react-icons/io5";
import { MdOutlineEmail as EmailIcon } from "react-icons/md";
import { FaXTwitter as XIcon } from "react-icons/fa6";
import { BsArrowReturnLeft as SeeAllIcon } from "react-icons/bs";
import { FaThreads as ThreadIcon } from "react-icons/fa6";
// images
import profile1 from "@/assets/rightSideBar/profile (1).jpg";
import profile2 from "@/assets/rightSideBar/profile (2).jpg";
import profile3 from "@/assets/rightSideBar/profile (3).jpg";
import profile4 from "@/assets/rightSideBar/profile (4).jpg";
import profile5 from "@/assets/rightSideBar/profile (5).jpg";
import profile6 from "@/assets/rightSideBar/profile (6).jpg";
import Image from "next/image";
import { useController, useForm } from "react-hook-form";

const friends = [
  {
    id: "friend-1",
    profile: profile1,
    userName: "christopherNol",
  },
  {
    id: "friend-2",
    profile: profile2,
    userName: "ammar_taha",
  },
  {
    id: "friend-3",
    profile: profile3,
    userName: "S7S",
  },
  {
    id: "friend-4",
    profile: profile4,
    userName: "moh1thenameer2",
  },
  {
    id: "friend-5",
    profile: profile5,
    userName: "ing abdallah",
  },
  {
    id: "friend-6",
    profile: profile6,
    userName: "pedro pascal",
  },
];

export default function ShareDialog({ setOpenDialog }) {
  const { control } = useForm({
    defaultValues: {
      Search: "",
    },
  });
  const { field } = useController({ name: "Search", control });

  return (
    <div
      dir="ltr"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-sm transition-all"
    >
      <div className="flex flex-col gap-3 w-[600px] h-[400px] p-3 rounded-3xl bg-[#212328]">
        <div className="flex px-3 pt-2">
          <CloseIcon
            onClick={() => setOpenDialog(false)}
            className="w-7 h-7 text-white hover:cursor-pointer"
          />

          <div className="flex justify-center w-full">
            <p className="font-bold">Share</p>
          </div>
        </div>

        {/* search */}
        <TextInput
          onChange={(e) => field.onChange(e.target.value)}
          value={field.value}
          type="text"
          placeholder="Search"
        />

        {/* friends */}
        <div className="flex flex-wrap w-full min-h-[150px] overflow-scroll scrollbar-hide">
          {friends
            .filter((friend) =>
              friend.userName.toLowerCase().includes(field.value || "")
            )
            .map((friend) => (
              <div
                className="flex flex-col mb-2 justify-center items-center w-1/4  "
                key={friend.id}
              >
                <Image
                  className="w-[70px] h-[70px] rounded-full hover:cursor-pointer"
                  src={friend.profile}
                  alt={friend.id}
                />
                <p>{friend.userName}</p>
              </div>
            ))}
        </div>

        {/* share */}
        <div className="flex items-center gap-4 h-full border-t overflow-scroll scrollbar-hide">
          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className=" flex items-center justify-center rounded-full  p-3 w-[60px] h-[60px] bg-[#121212]">
              <LinkIcon className="w-[20px] h-[20px] text-white rotate-12" />
            </div>
            <p>Copy link</p>
          </div>
          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className="flex items-center justify-center rounded-full p-3 w-[60px] h-[60px] bg-[#121212]">
              <FacebookIcon className="w-[20px] h-[20px] text-white" />
            </div>
            <p>Facebook</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className="flex items-center justify-center rounded-full p-3 w-[60px] h-[60px] bg-[#121212]">
              <MessengerIcon className="w-[20px] h-[20px] text-white" />
            </div>
            <p>Messenger</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className="flex items-center justify-center rounded-full p-3 w-[60px] h-[60px] bg-[#121212]">
              <WhatsappIcon className="w-[20px] h-[20px] text-white" />
            </div>
            <p>WhatsApp</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className="flex items-center justify-center rounded-full p-3 w-[60px] h-[60px] bg-[#121212]">
              <EmailIcon className="w-[20px] h-[20px] text-white" />
            </div>
            <p>Email</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className="flex items-center justify-center rounded-full p-3 w-[60px] h-[60px] bg-[#121212]">
              <ThreadIcon className="w-[20px] h-[20px] text-white" />
            </div>
            <p>Threads</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className="flex items-center justify-center rounded-full p-3 w-[60px] h-[60px] bg-[#121212]">
              <XIcon className="w-[20px] h-[20px] text-white" />
            </div>
            <p>X</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer">
            <div className="flex items-center justify-center rounded-full p-3 w-[60px] h-[60px] bg-[#121212]">
              <SeeAllIcon className="w-[20px] h-[20px] text-white rotate-180" />
            </div>
            <p>See all</p>
          </div>
        </div>
      </div>
    </div>
  );
}
