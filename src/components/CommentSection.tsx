import React, { useState } from "react";

interface CommentSectionProps {
  postId: number;
  isLoggedIn: boolean;
}

const CommentSection: React.FC<CommentSectionProps> = ({ postId, isLoggedIn }) => {
  const [comments, setComments] = useState<string[]>(["Great post!", "I agree!"]);
  const [newComment, setNewComment] = useState("");

  const handlePostComment = () => {
    if (!isLoggedIn) {
      alert("You must login to comment");
      return;
    }
    if (newComment.trim() !== "") {
      setComments([...comments, newComment]);
      setNewComment("");
    }
  };

  return (
    <div className="comment-section">
      {comments.map((c, i) => (
        <p key={i}>- {c}</p>
      ))}
      <div style={{ display: "flex", marginTop: "10px" }}>
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Write a comment..."
        />
        <button onClick={handlePostComment}>Post</button>
      </div>
    </div>
  );
};

export default CommentSection;