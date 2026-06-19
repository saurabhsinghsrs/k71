import React from "react";
import bgsrs from "../../assets/video.mp4";

const Video = () => {
  return (
    <div className="h-full w-full">
      <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        src={bgsrs}
      ></video>

      {/* public folder video  here */}
      {/* <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        src="../../../public/video.mp4"
      ></video> */}

      {/* online video link here */}

      {/* <video
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        src="https://download-video-ak.vimeocdn.com/v3-1/playback/36bc59b8-6671-4358-abc2-15555fc6ae59/69496b2d?__token__=st=1781786937~exp=1781790537~acl=%2Fv3-1%2Fplayback%2F36bc59b8-6671-4358-abc2-15555fc6ae59%2F69496b2d%2A~hmac=cb51b129de6f1680b544d34182935a4ea936913fdda6978f981e683541e8d23f&r=dXMtZWFzdDE%3D"
      ></video> */}
    </div>
  );
};

export default Video;
