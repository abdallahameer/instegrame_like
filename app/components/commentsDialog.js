import Image from "next/image";
import { IoIosMore as MoreIcon } from "react-icons/io";
import {
  LuMessageCircle as MessageIcon,
  LuHeart as HeartIcon,
  LuSend as SendIcon,
  LuX as CloseIcon,
} from "react-icons/lu";
import { FaHeart as FullHeartIcon } from "react-icons/fa";
import {
  RiBookmarkLine as BookMarkIcon,
  RiBookmarkFill as FillBookMark,
} from "react-icons/ri";
import { useState } from "react";
import TextInput from "./inputs/textInput";
export default function CommentsDialog({
  post,
  setSelectedPost,
  setOpenCommentDialog,
  like,
  setLike,
  marked,
  setIsMarked,
}) {
  const [comentsLike, setCommentsLike] = useState([]);
  return (
    <div
      onClick={() => setOpenCommentDialog(false)}
      dir="ltr"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-sm transition-all"
    >
      <CloseIcon
        onClick={() => {
          setOpenCommentDialog(false);
          setSelectedPost(null);
        }}
        className="absolute top-3 right-3 w-7 h-7 text-white hover:cursor-pointer"
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-[60%] h-[95%]  rounded-md bg-[#212328]"
      >
        <Image className="w-full h-full" src={post.image} alt={post.id} />
        <div className="flex flex-col gap-8 w-full h-full p-3">
          <div className="flex flex-col gap-8 w-full h-[80%] overflow-scroll scrollbar-hide">
            <div className="flex justify-between w-full ">
              <div className="flex gap-1 w-fit hover:cursor-pointer">
                <Image
                  className="w-11 h-11 rounded-full"
                  src={post.userProfile}
                  alt="userProfile"
                />
                <div className="flex flex-col items-start">
                  <p className="font-bold">abdallahameertaha</p>
                  <p className="text-sm text-gray-400">abdallah ameer taha</p>
                </div>
              </div>
              <MoreIcon className="text-white hover:cursor-pointer w-6 h-6" />
            </div>
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="flex gap-3 w-fit hover:cursor-pointer">
                  <Image
                    className="w-11 h-11 rounded-full"
                    src={post.userProfile}
                    alt="userProfile"
                  />
                  <div className="flex gap-1 items-start">
                    <p className="leading-snug">
                      <span className="font-bold">abdallahameertaha </span>
                      what a great anime, it is honestly one of my favorite
                      shows ever. yes I agree that many people would say it is
                      not that good but just please believe me give it a chance
                    </p>
                  </div>
                </div>
              ))}
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center w-full text-white">
              <div className="flex gap-2 items-center">
                {like ? (
                  <FullHeartIcon
                    onClick={() => setLike(false)}
                    className={`w-6 h-6 hover:cursor-pointer ${
                      like ? "pop-animation text-red-500" : ""
                    }`}
                  />
                ) : (
                  <HeartIcon
                    onClick={() => setLike(true)}
                    className="w-6 h-6 hover:cursor-pointer pop-animation"
                  />
                )}
                <MessageIcon
                  onClick={() => {
                    setSelectedPost(post);
                    setOpenCommentsDialog(true);
                  }}
                  className="w-6 h-6 hover:cursor-pointer"
                />
                <SendIcon
                  onClick={() => setOpenShareDialog(true)}
                  className="w-6 h-6 hover:cursor-pointer"
                />
              </div>
              {marked ? (
                <FillBookMark
                  onClick={() => setIsMarked(false)}
                  className="w-6 h-6 hover:cursor-pointer pop-animation"
                />
              ) : (
                <BookMarkIcon
                  onClick={() => setIsMarked(true)}
                  className="w-6 h-6 hover:cursor-pointer pop-animation"
                />
              )}
            </div>
            <p className="font-bold">{`${4.523} likes`}</p>

            <TextInput />
          </div>
        </div>
      </div>
    </div>
  );
}
