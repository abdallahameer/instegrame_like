"use client";
import haikyu from "@/assets/main/Haikyu.jpg";

import Image from "next/image";
import userProfile from "@/assets/leftSideBar/profile.jpg";
import StoryShow from "./components/StoryShow";
import { useEffect, useState } from "react";
import LeftSideBar from "./components/leftSideBar";
import RightSideBar from "./components/rightSideBar";
import ShareDialog from "./components/shareDialog";
import CommentsDialog from "./components/commentsDialog";
import { IoIosMore as MoreIcon } from "react-icons/io";
import { useQueryClient, useQuery } from "@tanstack/react-query";
import {
  LuMessageCircle as MessageIcon,
  LuHeart as HeartIcon,
  LuSend as SendIcon,
  LuPlus,
} from "react-icons/lu";
import { FaHeart as FullHeartIcon } from "react-icons/fa";
import {
  RiBookmarkLine as BookMarkIcon,
  RiBookmarkFill as FillBookMark,
} from "react-icons/ri";
import supabase from "./config/supabaseClient";
import { fetchPeople } from "./lib/fetchData";
export default function Home() {
  const [fetchError, setFetchError] = useState();
  const [userData, setUserData] = useState();
  const [people, setPeople] = useState();
  const [StoryData, setStoryData] = useState(null);
  const [openStory, setOpenStory] = useState(false);
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const [openCommentsDialog, setOpenCommentsDialog] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [like, setLike] = useState(false);
  const [isMarked, setIsMarked] = useState(false);
  const [userId, setUserId] = useState();

  const queryClient = useQueryClient();

  useEffect(() => {
    const fetchPeople = async () => {
      const { data, error } = await supabase.from("people").select();

      if (error) {
        setFetchError("Couldn't fetch the people");
        setPeople(null);
        console.log(error);
      }
      if (data) {
        setPeople(data);
        setFetchError(null);
      }
    };
    fetchPeople();
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      const { data, error } = await supabase.from("user").select();

      if (data) {
        setUserData(data);
        setUserId(data[0]?.id);
      }
    };
    fetchUserData();
  }, []);

  const posts = [
    {
      id: "post1",
      image: haikyu,
      user: "abdallah ameer taha",
      userProfile: userProfile,
    },
  ];

  const HandleAddSotry = async (e) => {
    console.log(e);
    const files = e.target.files;
    console.log(files);
    if (!files || files.length < 1) return;
    const uploadedURLs = [];
    for (let file of files) {
      const filePath = `${Date.now()}-${file.name}`;
      const { data, error } = await supabase.storage
        .from("images")
        .upload(filePath, file);

      if (error) {
        console.log("Error:", error);
      }

      const { data: publicURLData } = await supabase.storage
        .from("images")
        .getPublicUrl(filePath);

      uploadedURLs.push(publicURLData.publicUrl);
    }
    console.log(uploadedURLs);
    await supabase
      .from("user")
      .update({ story: userData[0]?.story?.concat(uploadedURLs) })
      .eq("id", userData[0]?.id);
  };

  const updateStoryState = async (id) => {
    await supabase
      .from("friends_stories")
      .update({ is_checked: true })
      .eq("id", id);
  };

  const { data: friends } = useQuery({
    queryKey: ["friends_stories"],
    queryFn: fetchPeople,
  });

  useEffect(() => {
    const friendStories = supabase
      .channel("posts-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "friends_stories" },
        () => {
          queryClient.invalidateQueries(["friends_stories"]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeAllChannels(friendStories);
    };
  }, [queryClient]);

  console.log("this is tanstack Data: ", friends);
  return (
    <>
      <div className="flex justify-center w-full h-full">
        <RightSideBar otherUsers={people} />
        <div className="flex flex-col gap-2 pt-5 items-center w-full">
          {/* stories */}
          <div className="flex overflow-scroll scrollbar no-scrollbar h-fit max-w-[600px] min-h-[105px] gap-4">
            {userData ? (
              <div className=" relative flex flex-col gap-1 h-fit items-center">
                <div
                  onClick={() => {
                    setStoryData(userData[0]);
                    setOpenStory(true);
                  }}
                  className=" flex items-center p-1 hover:cursor-pointer bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 justify-center rounded-full w-20 h-20  overflow-hidden"
                >
                  <Image
                    loader={() => userData[0]?.user_profile}
                    src={userData[0]?.user_profile}
                    alt="profile"
                    width={80}
                    height={80}
                    className="rounded-full max-h-[70px] "
                  />

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                    className=" absolute bottom-[22px] left-2 flex items-center justify-center bg-white rounded-full w-[18px] h-[18px] hover:cursor-pointer"
                  >
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      onChange={(e) => {
                        HandleAddSotry(e);
                      }}
                    />
                    <LuPlus className="text-black" />
                  </div>
                </div>
                <p className="text-[10px]! text-gray-500">
                  {userData[0]?.user_name}
                </p>
              </div>
            ) : null}
            {friends &&
              friends.map((friend) => (
                <div
                  className="flex flex-col gap-1 h-fit items-center"
                  key={friend?.id}
                >
                  <div
                    onClick={() => {
                      updateStoryState(friend?.id);
                      setStoryData(friend);
                      setOpenStory(true);
                    }}
                    className={`flex items-center p-1 hover:cursor-pointer ${
                      friend?.is_checked
                        ? "bg-gray-500"
                        : "bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600"
                    } justify-center rounded-full w-20 h-20 relative overflow-hidden`}
                  >
                    {friend?.friend_profile ? (
                      <Image
                        loader={() => friend.friend_profile}
                        src={friend.friend_profile}
                        alt="profile"
                        width={80}
                        height={80}
                        className="rounded-full max-h-[70px] "
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-500 rounded-full" />
                    )}
                  </div>
                  <p className="text-[10px]! text-gray-500">
                    {friend?.friend_name}
                  </p>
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
      {StoryData && openStory ? (
        <StoryShow
          openStory={openStory}
          setOpenStory={setOpenStory}
          selectedStory={StoryData}
        />
      ) : null}
    </>
  );
}
