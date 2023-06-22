import React, { useEffect, useRef } from 'react';
import videoSource from '../../../../public/img/sea.mp4';


export const Content = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    video.play();


  }, []);

  const trimVideo = (video) => {
    video.currentTime = 10; // Set the current time to 10 seconds
  };

  useEffect(() => {
    const video = videoRef.current;
    video.addEventListener('loadedmetadata', () => {
      trimVideo(video);
    });
  }, []);

  console.log(videoRef);

  return (
    <div className="content">
      <video ref={videoRef} loop muted autoPlay>
        <source src={videoSource} type="video/mp4" />
        <source src="/path/to/video.webm" type="video/webm" />
      </video>
      <div className="content-overlay">
        <h1>Welcome to Ha Tang Khap</h1>
        <h1>Ma Sue Hia Rai Reo Reo Duai</h1>
      </div>
    </div>
  );
};
