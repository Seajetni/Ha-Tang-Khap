import React, { useEffect } from 'react';
import { Application } from '@splinetool/runtime';

const Lobby3d = () => {
  useEffect(() => {
    const canvas = document.getElementById('canvas3d');
    const app = new Application(canvas);
    app.load('https://prod.spline.design/sFFTymTUPHsmqOpb/scene.splinecode');
  }, []);

  return (
    <div>
      <canvas id="canvas3d" />
    </div>
  );
};

export default Lobby3d;
