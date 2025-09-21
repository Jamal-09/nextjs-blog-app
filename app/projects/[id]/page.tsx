"use client";

import { posts } from "../../posts.json";
import { useParams } from "next/navigation";

const ProjectPage = () => {
  const { id } = useParams();
  const post = posts.find((p) => p.id == Number(id));

  return (
    <div className="m-5 mt-10">
      <h3 className="font-bold text-3xl text-blue-900 mb-10 dark:text-white">
        {post?.title}
      </h3>
      <div className="bg-blue-300 mx-3 border-2 border-gray-400 rounded-4xl p-6 min-h-32 mb-10 dark:bg-gray-950">
        <p className="">{post?.body}</p>
      </div>
      <div className="flex space-x-2 justify-end mr-4">
        <button className="bg-red-400 cursor-pointer text-center px-4 py-2 rounded-lg hover:bg-red-200">
          Edit Post
        </button>
        <button className="bg-green-400 cursor-pointer text-center px-4 py-2 rounded-lg hover:bg-green-200">
          Delete Post
        </button>
      </div>
    </div>
  );
};

export default ProjectPage;
