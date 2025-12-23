import React from "react";

const Card = ({ user }) => {
  return (
    <div className="w-85 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300 border-1 cursor-pointer">
      <div className="h-80 p-2  relative">
        <img
          src={user.coverImage}
          alt="Cover"
          className="w-full h-full object-cover rounded-2xl"
        />
        <h2 className="absolute top-4 right-4 text-pink-400 font-light bg-amber-300 rounded-2xl px-2 py-1 font-bold">
          {user.followed ? "Followed" : "Follow"}
        </h2>
      </div>
      <div className="flex justify-center -mt-10 relative">
        <div className="w-24 h-24 rounded-full p-1 bg-conic/decreasing from-violet-700 via-lime-300 to-violet-700">
          <img
            src={user.profile}
            alt={user.fullName}
            className="w-full h-full rounded-full object-cover object-top bg-gray-200"
          />
        </div>
      </div>
      <div className="text-center p-4">
        <h2 className="text-xl font-bold text-gray-800">{user.fullName}</h2>
        <p className="text-sm text-gray-500">{user.title}</p>

        <div className="flex justify-around mt-4 py-3 border-t bg-lime-300 rounded-2xl border-gray-100">
          <div className="flex flex-col">
            <span className="font-bold text-gray-700">{user.postCount}</span>
            <span className="text-xs text-gray-500">Posts</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-gray-700">{user.likesCount}</span>
            <span className="text-xs text-gray-500">Likes</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-gray-700">{user.viewsCount}</span>
            <span className="text-xs text-gray-500">Views</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
