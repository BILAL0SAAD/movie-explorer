import { Injectable } from '@angular/core';
import { Movie } from '../../models/movie';

interface TrailerData {
  movieId: number;
  youtubeId: string;
  title: string;
  type: 'trailer' | 'clip' | 'behind-scenes';
}

@Injectable({
  providedIn: 'root',
})
export class VideoService {
  // Mock trailer data (in real app, this would come from API)
  private trailerData: TrailerData[] = [
    {
      movieId: 1,
      youtubeId: 'dQw4w9WgXcQ',
      title: 'The Shawshank Redemption - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 2,
      youtubeId: 'sY1S34973zA',
      title: 'The Godfather - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 3,
      youtubeId: 'EXeTwQWrcwY',
      title: 'The Dark Knight - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 4,
      youtubeId: 's7EdQ4FqbhY',
      title: 'Pulp Fiction - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 5,
      youtubeId: 'bLvqoHBptjg',
      title: 'Forrest Gump - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 6,
      youtubeId: 'YoHD9XEInc0',
      title: 'Inception - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 7,
      youtubeId: 'vKQi3bBA1y8',
      title: 'The Matrix - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 8,
      youtubeId: 'qo5jJpHtI1Y',
      title: 'Goodfellas - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 9,
      youtubeId: 'zSWdZVtXT7E',
      title: 'Interstellar - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 10,
      youtubeId: '4CbLXeGSDxg',
      title: 'The Lion King - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 11,
      youtubeId: '5xH0HfJHsaY',
      title: 'Parasite - Official Trailer',
      type: 'trailer',
    },
    {
      movieId: 12,
      youtubeId: 'TcMBFSGVi1c',
      title: 'Avengers: Endgame - Official Trailer',
      type: 'trailer',
    },
  ];

  constructor() {}

  // Get trailer for movie
  getTrailer(movieId: number): TrailerData | null {
    return (
      this.trailerData.find((trailer) => trailer.movieId === movieId) || null
    );
  }

  // Get YouTube embed URL
  getYouTubeEmbedUrl(youtubeId: string): string {
    return `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1`;
  }

  // Get YouTube thumbnail URL
  getYouTubeThumbnail(youtubeId: string): string {
    return `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`;
  }

  // Check if movie has trailer
  hasTrailer(movieId: number): boolean {
    return this.trailerData.some((trailer) => trailer.movieId === movieId);
  }
}
