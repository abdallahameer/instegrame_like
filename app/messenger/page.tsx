import Image from "next/image";
import TextInput from "../components/inputs/textInput";
import { FaRegEdit as EditIcon } from "react-icons/fa";
import userProfile from "@/assets/leftSideBar/profile.jpg";
export default function AboutPage() {
  return (
    <div dir="ltr" className="flex w-full h-full p-3 ">
      <div className="flex flex-col gap-1 w-[20%] h-full">
        <div className="flex justify-between">
          <p className="font-bold">abdallahameertaha</p>
          <EditIcon />
        </div>
        <TextInput />
        <div className="flex justify-start w-full">
          <div className="flex flex-col items-center">
            <Image
              className="  border-gray-700 border-3 rounded-full w-20 h-20 "
              src={userProfile}
              alt={"userProfile"}
            />
            <p className="text-gray-500 text-sm">your note</p>
          </div>
        </div>
        <p className="font-bold">Messeges</p>
      </div>
    </div>
  );
}
