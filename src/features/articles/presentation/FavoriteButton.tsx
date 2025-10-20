import React, { useState } from 'react';
import { useToggleFavorite } from '../application/articleQueries';

interface FavoriteButtonProps {
  articleId: string;
  isFavorite: boolean;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ articleId, isFavorite: initialIsFavorite }) => {
  const [localIsFavorite, setLocalIsFavorite] = useState(initialIsFavorite);
  const toggleFavoriteMutation = useToggleFavorite();

  const handleToggle = () => {
    const newFavoriteState = !localIsFavorite;
    setLocalIsFavorite(newFavoriteState);
    
    toggleFavoriteMutation.mutate({
      articleId,
      isFavorite: newFavoriteState,
    });
  };

  const currentIsFavorite = localIsFavorite;

  return (
    <button
      data-testid="favorite-button"
      onClick={handleToggle}
      disabled={toggleFavoriteMutation.isPending}
      className={`p-2 rounded-full transition-colors duration-200 ${
        currentIsFavorite
          ? 'text-red-500 hover:text-red-600 bg-red-50 dark:bg-red-900/20'
          : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
      } ${toggleFavoriteMutation.isPending ? 'opacity-50 cursor-not-allowed' : ''}`}
      title={currentIsFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg
        className={`w-5 h-5 transition-transform duration-200 ${
          currentIsFavorite ? 'scale-110' : ''
        }`}
        fill={currentIsFavorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </button>
  );
};

export default FavoriteButton;
