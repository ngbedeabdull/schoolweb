import React, { useRef } from 'react';
import './VideoPlayer.css';
// This goes up two levels, enters assets, and grabs your video.mp4 file
import video from '../../assets/video.mp4'; 

const VideoPlayer = ({ playState, setPlayState }) => {


const player = useRef(null);
const closePlayer = (e) => {
  if (e.target === player.current) {
    setPlayState(false);
  }
}
  return (
    <div className={`video-player ${playState ? '' : 'hide'}`} ref={player} onClick={closePlayer}>
      <video src={video} autoPlay loop muted controls playsInline ref={player}></video>
    </div>
  );
};

export default VideoPlayer;
