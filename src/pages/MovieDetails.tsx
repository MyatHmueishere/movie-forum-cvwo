import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { movies } from "../data/movies";

interface MovieDetailsProps {
  user: { id: number; name: string };
}

export default function MovieDetails({ user }: MovieDetailsProps) {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id);
  const movie = movies.find((m) => m.id === movieId);

  const [posts, setPosts] = useState<any[]>([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [commentInputs, setCommentInputs] = useState<{ [key: number]: string }>({});

  const fetchPosts = async () => {
    try {
      const res = await fetch(`http://localhost:8080/posts/movie/${movieId}`);
      const data = await res.json();
      setPosts(data || []);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [movieId]);

  const handlePostSubmit = async () => {
    if (!newPostContent.trim()) return;
    await fetch("http://localhost:8080/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        movieId: movieId,
        userId: user.id,
        content: newPostContent,
      }),
    });
    setNewPostContent("");
    fetchPosts();
  };

  const handleLike = async (postId: number) => {
    await fetch(`http://localhost:8080/posts/${postId}/like`, { method: "POST" });
    fetchPosts();
  };

  const handleCommentSubmit = async (postId: number) => {
    const content = commentInputs[postId];
    if (!content?.trim()) return;
    await fetch("http://localhost:8080/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        postId: postId,
        userId: user.id,
        content: content,
      }),
    });
    setCommentInputs({ ...commentInputs, [postId]: "" });
    fetchPosts();
  };

  if (!movie) return <div className="error">Movie not found</div>;

  return (
    <div className="movie-details-page">
      <div className="movie-header-info">
        <div className="poster-box">
          <img src={movie.poster} alt={movie.title} />
        </div>
        <div className="description-box">
          <h1>{movie.title}</h1>
          <p className="meta">{movie.year} • {movie.genre}</p>
          <p className="bio">{movie.description}</p>
        </div>
      </div>

      <hr className="divider" />

      <div className="share-thoughts-section">
        <h2>Share your thoughts</h2>
        <textarea
          className="modern-textarea"
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          placeholder="What did you think of this movie?"
        />
        <button className="post-btn" onClick={handlePostSubmit}>Post Review</button>
      </div>

      <h2 className="discussion-title">Community Discussion</h2>
      
      <div className="posts-container">
        {posts.length === 0 ? (
          <p style={{ color: "#666", textAlign: "center" }}>No reviews yet.</p>
        ) : (
          posts.map((post) => (
            <div key={post.ID} className="user-post-card">
              {/* --- FIX 1: Displaying the Post Author's Name --- */}
              <span className="post-user">
                {post.user?.name || (post.userId === user.id ? "You" : `User #${post.userId}`)}
              </span>
              
              <p className="post-content">{post.content}</p>

              <div className="post-actions">
                <button className="like-btn" onClick={() => handleLike(post.ID)}>
                  ❤️ {post.likes}
                </button>
                <div className="comment-input-area">
                  <input
                    value={commentInputs[post.ID] || ""}
                    onChange={(e) =>
                      setCommentInputs({ ...commentInputs, [post.ID]: e.target.value })
                    }
                    placeholder="Write a comment..."
                  />
                  <button className="reply-btn" onClick={() => handleCommentSubmit(post.ID)}>
                    Reply
                  </button>
                </div>
              </div>

              {/* --- FIX 2: Displaying Commenters' Names --- */}
              {post.comments && post.comments.length > 0 && (
                <div className="comments-list">
                  {post.comments.map((c: any) => (
                    <div key={c.ID} className="comment-item">
                      <strong style={{ color: "var(--moviehub-blue)" }}>
                        {c.user?.name || (c.userId === user.id ? "You" : "User")}:
                      </strong> {c.content}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}