import React from 'react';
import { Star } from 'lucide-react';

export const StarRating = ({ rating, setRating, readOnly = false }) => {
    return (
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => !readOnly && setRating(star)}
                    className={`${readOnly ? 'cursor-default' : 'cursor-pointer'} focus:outline-none`}
                    disabled={readOnly}
                >
                    <Star
                        className={`w-5 h-5 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                            }`}
                    />
                </button>
            ))}
        </div>
    );
};
