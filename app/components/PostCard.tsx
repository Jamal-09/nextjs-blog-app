import React from "react";
import { Post } from "../lib/types";
import Link from "next/link";

const PostCard = ({ post }: { post: Post }) => {
  return (
    <div className="bg-gray-200 border-2 border-gray-400 shadow shadow-gray-400 rounded-lg flex flex-col space-y-3 p-4 hover:translate-2 transition duration-700 cursor-pointer dark:bg-gray-900 md:min-h-36">
      <h3 className="text-xl text-blue-900 font-bold dark:text-gray-500">
        <Link href={`/projects/${post.id}`}>{post.title}</Link>
      </h3>
      <p className="">{post.body.substring(0, 180)}...</p>
    </div>
  );
};

export default PostCard;
