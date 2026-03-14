export interface Comment {
  id: number;
  postId: number;
  user: string; // just username
  content: string;
}

export interface Post {
  id: number;
  movieId: number;
  user: string; // just username
  content: string;
  likes: number;
  comments?: Comment[];
}