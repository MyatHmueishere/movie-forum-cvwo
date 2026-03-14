import React from "react";
import CommentSection from "./CommentSection";

interface PostCardProps {
  post: { id: number; user: string; title: string; content: string };
  isLoggedIn: boolean;
}

const PostCard: React.FC<PostCardProps> = ({ post, isLoggedIn }) => {
  return (
    <div className="post-card">
      <h4>{post.title}</h4>
      <p>{post.content}</p>
      <p style={{ fontSize: "12px", color: "gray" }}>Posted by: {post.user}</p>
      <CommentSection postId={post.id} isLoggedIn={isLoggedIn} />
    </div>
  );
};

export default PostCard;