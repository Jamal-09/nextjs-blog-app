import PostCard from "./PostCard";
import { Post } from "../lib/types";

const PostList = ({ posts }: { posts: Array<Post> }) => {
  return (
    <div className="grid space-x-6 space-y-6 mt-5 mx-3 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((p) => (
        <PostCard key={p.id} post={p} />
      ))}
    </div>
  );
};

export default PostList;
