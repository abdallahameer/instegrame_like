"use client";
import haikyu from "@/assets/main/Haikyu.jpg";
import nature from "@/assets/main/nature.jpg";
import sky from "@/assets/main/sky.jpg";
import sport from "@/assets/main/sport.jpg";
import Image, { StaticImageData } from "next/image";
import userProfile from "@/assets/leftSideBar/profile.jpg";
import StoryShow from "./components/StoryShow";
import { useState } from "react";
import LeftSideBar from "./components/leftSideBar";
import RightSideBar from "./components/rightSideBar";
import ShareDialog from "./components/shareDialog";
import CommentsDialog from "./components/commentsDialog";
import { IoIosMore as MoreIcon } from "react-icons/io";

import {
  LuMessageCircle as MessageIcon,
  LuHeart as HeartIcon,
  LuSend as SendIcon,
} from "react-icons/lu";
import { FaHeart as FullHeartIcon } from "react-icons/fa";
import {
  RiBookmarkLine as BookMarkIcon,
  RiBookmarkFill as FillBookMark,
} from "react-icons/ri";
type Story = {
  id: string;
  image: string | StaticImageData;
  user: string;
  comment?: string;
};

type Posts = {
  id: string;
  image: string | StaticImageData;
  user: string;
  userProfile: string | StaticImageData;
};

export default function Home() {
  const stories = [
    {
      id: "0",
      image: haikyu,
      comment: "best anime ever",
    },
    { id: "1", image: nature },
    { id: "2", image: sky },
    { id: "3", image: sport, comment: "what a day" },
  ];

  const posts = [
    {
      id: "post1",
      image: haikyu,
      user: "abdallah ameer taha",
      userProfile: userProfile,
    },
  ];

  const [StoryData, setStoryData] = useState<Story | null>(null);
  const [openStory, setOpenStory] = useState(false);
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const [openCommentsDialog, setOpenCommentsDialog] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Posts | null>(null);
  const [like, setLike] = useState(false);
  const [isMarked, setIsMarked] = useState(false);
  return (
    <>
      <div className="flex justify-center w-full h-full">
        <RightSideBar />
        <div className="flex flex-col gap-2 pt-5 items-center w-full">
          {/* stories */}
          <div className="flex overflow-scroll scrollbar no-scrollbar max-w-[600px] gap-1">
            {stories.map((story) => (
              <div
                onClick={() => {
                  setStoryData({
                    id: story.id,
                    image: story.image,
                    user: "",
                    comment: story.comment,
                  });
                  setOpenStory(true);
                }}
                key={story?.id}
                className="flex items-center p-0.5 hover:cursor-pointer bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 justify-center rounded-full min-w-[80px] min-h-[80px]"
              >
                <Image
                  className="w-full h-full border rounded-full"
                  src={story?.image}
                  alt={story?.id}
                />
              </div>
            ))}
          </div>

          {posts?.map((post) => (
            <div
              dir="ltr"
              className="flex flex-col gap-2 items-center "
              key={post.id}
            >
              <div className="w-full flex justify-between items-center">
                <div className="flex items-center w-full justify-start gap-1">
                  <Image
                    className="w-11 h-11 hover:cursor-pointer rounded-full"
                    src={userProfile}
                    alt="userProfile"
                  />

                  <p className="font-bold hover:cursor-pointer">
                    abdallahameertaha
                  </p>
                </div>
                <MoreIcon className="text-white hover:cursor-pointer w-6 h-6" />
              </div>
              <Image
                className="rounded-xl max-w-[400px] max-h-[400px]"
                src={post.image}
                alt={post.id}
              />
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
                {isMarked ? (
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
            </div>
          ))}
        </div>
        <LeftSideBar />
      </div>
      {openShareDialog ? (
        <ShareDialog setOpenDialog={setOpenShareDialog} />
      ) : null}
      {openCommentsDialog ? (
        <CommentsDialog
          setOpenCommentDialog={setOpenCommentsDialog}
          post={selectedPost}
          setSelectedPost={setSelectedPost}
          like={like}
          setLike={setLike}
          marked={isMarked}
          setIsMarked={setIsMarked}
        />
      ) : null}
      {StoryData && (
        <StoryShow
          openStory={openStory}
          setOpenStory={setOpenStory}
          key={StoryData.id}
          storyImage={StoryData.image}
          storyAlt={StoryData.id}
        />
      )}
    </>
  );
}
