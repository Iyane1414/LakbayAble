
import React, { useState } from 'react';
import { Place, View } from '../types';
import { CheckCircleIcon, XCircleIcon, StarIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface PlaceDetailsPageProps {
  place: Place;
  setView: (view: View) => void;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return 'bg-brand-green';
  if (score >= 60) return 'bg-brand-yellow';
  return 'bg-brand-red';
};

const PhotoCarousel: React.FC<{ images: string[] }> = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === images.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    return (
        <div className="relative h-96 w-full rounded-lg overflow-hidden group">
            <div
                style={{ backgroundImage: `url(${images[currentIndex]})` }}
                className="w-full h-full bg-center bg-cover duration-500"
            ></div>
            {/* Left Arrow */}
            {/* FIX: Moved onClick handler to the parent div which is styled as a button. */}
            <div onClick={prevSlide} className="hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
                <ChevronLeftIcon className="w-6 h-6" />
            </div>
            {/* Right Arrow */}
            {/* FIX: Moved onClick handler to the parent div which is styled as a button. */}
            <div onClick={nextSlide} className="hidden group-hover:block absolute top-[50%] -translate-x-0 translate-y-[-50%] right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer">
                <ChevronRightIcon className="w-6 h-6" />
            </div>
        </div>
    );
};


const PlaceDetailsPage: React.FC<PlaceDetailsPageProps> = ({ place, setView }) => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        <div className="mb-4">
            <button onClick={() => setView(View.Map)} className="text-brand-blue hover:underline">
            &larr; Back to Map
            </button>
        </div>

      <div className="bg-white p-8 rounded-lg shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                 <PhotoCarousel images={place.images} />
            </div>
            <div>
                <p className="text-gray-500 text-sm uppercase">{place.category}</p>
                <h1 className="text-4xl font-bold text-gray-800 my-2">{place.name}</h1>
                <p className="text-gray-600">{place.address}</p>

                <div className="mt-6 flex items-center space-x-4">
                    <div className={`px-4 py-2 rounded-lg text-white font-bold text-xl ${getScoreColor(place.score)}`}>
                        {place.score}/100
                    </div>
                    <div>
                        <p className="font-semibold text-lg">Accessibility Score</p>
                        <p className="text-sm text-gray-500">{place.accessibilityLevel}</p>
                    </div>
                </div>
            </div>
        </div>
        
        {/* AI Analysis Section */}
        <div className="mt-10 border-t pt-8">
             <h2 className="text-2xl font-bold mb-4">AI Analysis Summary</h2>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <AIFeatureCard feature="Ramp" available={place.aiAnalysis.ramp} />
                <AIFeatureCard feature="Elevator" available={place.aiAnalysis.elevator} />
                <AIFeatureCard feature="No Steps" available={!place.aiAnalysis.steps} />
                <AIFeatureCard feature="Wide Door" available={place.aiAnalysis.wideDoor} />
             </div>
        </div>

        {/* User Reviews Section */}
        <div className="mt-10 border-t pt-8">
             <h2 className="text-2xl font-bold mb-4">User Reviews</h2>
             {place.reviews.length > 0 ? (
                <div className="space-y-6">
                    {place.reviews.map(review => (
                        <div key={review.id} className="flex space-x-4">
                            <img src={review.avatar} alt={review.author} className="h-12 w-12 rounded-full"/>
                            <div>
                                <div className="flex items-center space-x-2">
                                    <p className="font-semibold">{review.author}</p>
                                    {review.isVerified && <CheckCircleIcon className="h-5 w-5 text-blue-500" title="Verified PWD"/>}
                                </div>
                                 <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <StarIcon key={i} className={`h-5 w-5 ${i < Math.round(review.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}/>
                                    ))}
                                    <span className="ml-2 text-gray-600 font-bold">{review.rating.toFixed(1)}</span>
                                 </div>
                                <p className="text-gray-700 mt-1">{review.comment}</p>
                            </div>
                        </div>
                    ))}
                </div>
             ) : (
                <p className="text-gray-500">No reviews yet. Be the first to add one!</p>
             )}
             <button className="mt-6 bg-brand-lightblue text-brand-blue font-semibold py-2 px-4 rounded-lg hover:bg-opacity-80">Add Your Review</button>
        </div>

      </div>
    </div>
  );
};

const AIFeatureCard: React.FC<{feature: string; available: boolean}> = ({ feature, available }) => (
    <div className={`p-4 rounded-lg ${available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
        <div className="flex items-center justify-center space-x-2">
            {available ? <CheckCircleIcon className="h-6 w-6"/> : <XCircleIcon className="h-6 w-6"/>}
            <span className="font-semibold text-lg">{feature}</span>
        </div>
    </div>
);


export default PlaceDetailsPage;