import React from "react";

const SkeletonCard = () => {
    return (
        <div className="block h-full">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden flex h-full border border-gray-100 animate-pulse">
                {/* Left Image Section - 40% width */}
                <div className="w-5/12 bg-gray-200 h-full min-h-[180px]"></div>

                {/* Right Content Section - 60% width */}
                <div className="w-7/12 p-4 flex flex-col justify-between">
                    <div>
                        {/* Title */}
                        <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                        <div className="h-6 bg-gray-200 rounded w-1/2 mb-4"></div>

                        <div className="space-y-2.5">
                            {/* Description */}
                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                            <div className="h-4 bg-gray-200 rounded w-5/6"></div>

                            {/* Level Tag */}
                            <div className="h-6 bg-gray-200 rounded w-16 mt-2"></div>

                            {/* Price */}
                            <div className="h-5 bg-gray-200 rounded w-1/3 mt-2"></div>
                        </div>
                    </div>

                    {/* Button */}
                    <div className="mt-4">
                        <div className="h-10 bg-gray-200 rounded-lg w-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;
