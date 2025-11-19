import profile1 from "@/assets/rightSideBar/profile (1).jpg";
import profile2 from "@/assets/rightSideBar/profile (2).jpg";
import profile3 from "@/assets/rightSideBar/profile (3).jpg";
import profile4 from "@/assets/rightSideBar/profile (4).jpg";
import profile5 from "@/assets/rightSideBar/profile (5).jpg";
import profile6 from "@/assets/rightSideBar/profile (6).jpg";
import userProfile from "@/assets/leftSideBar/profile.jpg";
import Image from "next/image";

const people = [
  {
    id: Math.random().toString(),
    profile: profile1,
    name: "Christopher_Nolan",
    userName: "christopherNol",
  },
  {
    id: Math.random().toString(),
    profile: profile2,
    name: "Ammar Ameer3",
    userName: "ammar_taha",
  },
  {
    id: Math.random().toString(),
    profile: profile3,
    name: "S7S",
    userName: "charls",
  },
  {
    id: Math.random().toString(),
    profile: profile4,
    name: "MohammedAmeer218",
    userName: "moh1thenameer2",
  },
  {
    id: Math.random().toString(),
    profile: profile5,
    name: "abdallahameertaha",
    userName: "ing abdallah",
  },
  {
    id: Math.random().toString(),
    profile: profile6,
    name: "Pedro_Pascal",
    userName: "pedro pascal",
  },
];

export default function RightSideBar() {
  return (
    <div dir="ltr" className="flex flex-col gap-4 pt-5 pr-2  w-[50%] h-full ">
      <div className="flex gap-1 w-fit hover:cursor-pointer">
        <Image
          className="w-11 h-11 rounded-full"
          src={userProfile}
          alt="userProfile"
        />
        <div className="flex flex-col items-start">
          <p className="font-bold">abdallahameertaha</p>
          <p className="text-sm text-gray-400">abdallah ameer taha</p>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <p className="text-gray-500">Suggested for you</p>
        <p className="font-bold">See All</p>
      </div>
      {people.map((person) => (
        <div className="flex items-center justify-between" key={person.id}>
          <div className="flex items-center gap-1 hover:cursor-pointer">
            <Image
              className="w-11 h-11 rounded-full"
              src={person.profile}
              alt={person.id}
            />
            <div className="flex flex-col items-start">
              <p className="font-bold">{person.name}</p>
              <p className="text-sm text-gray-400">{person.userName}</p>
            </div>
          </div>
          <p className="text-blue-500 hover:cursor-pointer">Follow</p>
        </div>
      ))}
    </div>
  );
}
