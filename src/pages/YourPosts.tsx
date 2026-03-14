import { useEffect, useState } from "react";
import { movies } from "../data/movies"; 

export default function YourPosts({ user }: { user: { id: number; name: string } }) {
  const [myPosts, setMyPosts] = useState<any[]>([]);
  
  // Post Edit State
  const [editingPostId, setEditingPostId] = useState<number | null>(null);
  const [editPostContent, setEditPostContent] = useState("");

  // Comment Edit State
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editCommentContent, setEditCommentContent] = useState("");

  const fetchMyPosts = () => {
    fetch(`http://localhost:8080/users/${user.id}/posts`)
      .then(res => res.json())
      .then(data => setMyPosts(data || []));
  };

  useEffect(() => { fetchMyPosts(); }, [user.id]);

  // --- POST ACTIONS ---
  const handlePostDelete = async (id: number) => {
    if (!window.confirm("Delete post and all replies?")) return;
    await fetch(`http://localhost:8080/posts/${id}`, { method: "DELETE" });
    fetchMyPosts();
  };

  const handlePostUpdate = async (id: number) => {
    await fetch(`http://localhost:8080/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: editPostContent }),
    });
    setEditingPostId(null);
    fetchMyPosts();
  };

  // --- COMMENT ACTIONS ---
  const handleCommentDelete = async (id: number) => {
    if (!window.confirm("Delete this reply?")) return;
    await fetch(`http://localhost:8080/comments/${id}`, { method: "DELETE" });
    fetchMyPosts();
  };

  const handleCommentUpdate = async (id: number) => {
    await fetch(`http://localhost:8080/comments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: editCommentContent }),
    });
    setEditingCommentId(null);
    fetchMyPosts();
  };

  return (
    <div className="movie-details-page">
      <h2 className="discussion-title">Your Post History</h2>
      <div className="posts-container">
        {myPosts.map(post => {
          const movie = movies.find(m => m.id === post.movieId);
          const isEditingPost = editingPostId === post.ID;

          return (
            <div key={post.ID} className="user-post-card">
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="post-user">{post.user?.name || "You"}</span>
                <div>
                  <button onClick={() => isEditingPost ? handlePostUpdate(post.ID) : (setEditingPostId(post.ID), setEditPostContent(post.content))} className="edit-btn">
                    {isEditingPost ? "Save" : "Edit"}
                  </button>
                  <button onClick={() => handlePostDelete(post.ID)} className="delete-btn" style={{marginLeft: "8px"}}>Delete</button>
                </div>
              </div>

              {isEditingPost ? (
                <textarea className="edit-input" value={editPostContent} onChange={(e) => setEditPostContent(e.target.value)} style={{width: "100%", margin: "10px 0"}} />
              ) : (
                <p className="post-content">{post.content}</p>
              )}

              <div className="post-actions">
                <span className="like-btn">❤️ {post.likes}</span>
                <small style={{ color: "var(--moviehub-blue)", marginLeft: "15px" }}>Movie: {movie?.title}</small>
              </div>

              {/* COMMENTS SECTION */}
              {post.comments && post.comments.length > 0 && (
                <div className="comments-list">
                  <p style={{fontSize: "0.8rem", color: "#888"}}>Replies:</p>
                  {post.comments.map((c: any) => {
                    const isEditingComment = editingCommentId === c.ID;
                    return (
                      <div key={c.ID} className="comment-item" style={{borderBottom: "1px solid #eee", padding: "5px 0"}}>
                        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                          <strong>{c.user?.name || "User"}:</strong>
                          {/* Show edit/delete only if it's the current user's comment */}
                          {c.userId === user.id && (
                            <div>
                              <span onClick={() => isEditingComment ? handleCommentUpdate(c.ID) : (setEditingCommentId(c.ID), setEditCommentContent(c.content))} style={{cursor: "pointer", fontSize: "0.7rem", color: "blue", marginRight: "10px"}}>
                                {isEditingComment ? "Save" : "Edit"}
                              </span>
                              <span onClick={() => handleCommentDelete(c.ID)} style={{cursor: "pointer", fontSize: "0.7rem", color: "red"}}>Delete</span>
                            </div>
                          )}
                        </div>
                        {isEditingComment ? (
                          <input value={editCommentContent} onChange={(e) => setEditCommentContent(e.target.value)} style={{width: "100%", fontSize: "0.8rem"}} />
                        ) : (
                          <span style={{fontSize: "0.9rem"}}>{c.content}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}