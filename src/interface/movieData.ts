export interface Movie {
  name: string;
  year: number;
  token_movie: string;
  genre: string;
  age_restrictions?: number;
  rating_mpaa?: string;
  rating_kp?: number;
  rating_imdb?: number;
  poster?: string;
  description?: string;
  iframe?: string;
}

export interface ApiResponse<T> {
  status: string;
  data: T;
  next_page?: number | null;
  prev_page?: number | null;
}
