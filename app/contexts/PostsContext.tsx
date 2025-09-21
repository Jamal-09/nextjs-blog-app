"use client";

import React, { createContext, useEffect, useState } from "react";
import { posts } from "@/app/posts.json";
import { Post } from "../lib/types";
import { PostsContextType } from "../lib/types";

// export const PostsContext = createContext<PostsContextType>({
export const PostsContext = createContext<PostsContextType>(null);

const PostsProvider = ({ children }: { children: React.ReactNode }) => {
  const [storedPosts, setStoredPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      // const res = await fetch("/posts.json");
      // const data = await res.json();
      setStoredPosts(posts);
    };

    fetchPosts();
  }, []);

  return (
    <PostsContext.Provider value={storedPosts}>
      {children}
    </PostsContext.Provider>
  );
};

export default PostsProvider;
