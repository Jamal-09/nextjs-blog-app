"use client";

import Link from "next/link";
import HomeLayout from "./components/HomeLayout";
import PostList from "./components/PostList";
import { useContext } from "react";
import { PostsContext } from "./contexts/PostsContext";

export default function Home() {
  const storedPosts = useContext(PostsContext);
  console.log(storedPosts);
  return (
    <HomeLayout>
      <h1 className="text-2xl font-bold mt-3">Welcome Home</h1>
      {storedPosts && <PostList posts={storedPosts?.slice(0, 3)} />}
      <div className="flex justify-center">
        <Link
          href="/projects"
          className="bg-blue-600 py-2 px-4 rounded-md text-center hover:bg-blue-400"
        >
          Go
        </Link>
      </div>
    </HomeLayout>
  );
}
