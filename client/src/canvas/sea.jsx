import React from 'react';

const HoodieComponent = () => {
  return (
    <div>
      <h1>My 3D Hoodie</h1>
      <model-viewer
        src="/hoodie_copy.glb"
        alt="Hoodie"
        auto-rotate
        camera-controls
        style={{ width: '500px', height: '500px' }}
      ></model-viewer>
    </div>
  );
};

export default HoodieComponent;
