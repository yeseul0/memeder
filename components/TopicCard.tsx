"use client";

import { useState, useEffect } from "react";

interface TopicCardProps {
    title: string;
    participants: number;
    images: string[];  // 여러 이미지들!
    onClick?: () => void;
}

export default function TopicCard({ 
    title, 
    participants, 
    images,
    onClick 
  }: TopicCardProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // 3초마다 이미지 바꾸기
    useEffect(() => {
      if (images.length === 0) return;

      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }, 3000);

      return () => clearInterval(interval);
    }, [images.length]);

    return (
      <div onClick={onClick} className="bg-purple-main p-6 rounded-lg border-2 border-pink-accent hover:border-yellow-coin transition-all cursor-pointer hover:scale-105 hover:shadow-xl hover:shadow-pink-accent/50">
        {/* 이미지 영역 (정사각형) - 슬라이드쇼 */}
        <div className="aspect-square bg-purple-dark rounded-lg mb-4 flex items-center justify-center overflow-hidden relative">
          {images.length > 0 ? (
            <img 
              src={images[currentImageIndex]} 
              alt={title} 
              className="w-full h-full object-cover transition-opacity duration-300" 
            />
          ) : (
            <span className="text-6xl">🎭</span>
          )}

          {/* 이미지 개수 표시 */}
          {images.length > 1 && (
            <div className="font-pixel absolute bottom-1 right-1 bg-black/70 text-white text-xs px-2 py-1 rounded">
              {currentImageIndex + 1}/{images.length}
            </div>
          )}
        </div>

        {/* 제목 */}
        <h3 className="font-pixel-kr font-bold text-yellow-coin text-sm mb-3 truncate"
        style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}>
          {title}
        </h3>

        {/* 참여자 수 */}
        <p className="font-pixel text-white text-xs" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.3)' }}>
          VOTED: {participants}
        </p>
      </div>
    );
  }