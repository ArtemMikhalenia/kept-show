import type { JSX } from 'react';
import ReactPlayer from 'react-player';

import img from '../../assets/images/netflix-game/thumbnail.webp';
import './videoPlayer.scss';

export type VideoTypes = {
  url: string;
};

const VideoPlayer = ({ url }: VideoTypes): JSX.Element => {
  return (
    <div className="video-player-container" onClick={(e) => e.stopPropagation()}>
      <ReactPlayer
        light={
          <img
            src={img}
            width="100%"
            alt="Thumbnail"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        }
        className="video-player"
        src={url}
        playing={false}
        preload="metadata"
        controls={true}
      />
    </div>
  );
};
export default VideoPlayer;
