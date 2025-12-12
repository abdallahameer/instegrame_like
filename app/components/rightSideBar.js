import userProfile from "@/assets/leftSideBar/profile.jpg";
import Image from "next/image";

export default function RightSideBar({ otherUsers }) {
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
      {otherUsers
        ? otherUsers?.map((user) => (
            <div className="flex items-center justify-between" key={user.id}>
              <div className="flex items-center gap-1 hover:cursor-pointer">
                <Image
                  loader={() => user?.profile}
                  className="w-11 h-11 rounded-full"
                  width={44}
                  height={44}
                  src={user?.profile}
                  alt={user?.id}
                />
                <div className="flex flex-col items-start">
                  <p className="font-bold">{user.name}</p>
                  <p className="text-sm text-gray-400">{user.user_name}</p>
                </div>
              </div>
              <p className="text-blue-500 hover:cursor-pointer">Follow</p>
            </div>
          ))
        : null}
    </div>
  );
}
