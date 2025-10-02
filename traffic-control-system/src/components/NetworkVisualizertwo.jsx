
import React, { useState } from 'react';

const statusColors = {
  'on-time': '#22c55e', // green-500
  'minor-delay': '#facc15', // yellow-400
  'significant-delay': '#ef4444', // red-500
};

function NetworkVisualizer({ trains, onSelectItem, onHoverTrain }) {

  return (
    <div className="network-visualizer-container">

      <img src="src/assets/final_map.PNG" alt="final_map" srcset="" />
    </div>
  );
}

export default NetworkVisualizer;