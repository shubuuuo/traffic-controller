
import React, { useState } from 'react';

const statusColors = {
  'on-time': '#22c55e', // green-500
  'minor-delay': '#facc15', // yellow-400
  'significant-delay': '#ef4444', // red-500
};

function NetworkVisualizer({ trains, onSelectItem, onHoverTrain }) {
  const [hoveredTrain, setHoveredTrain] = useState(null);


  const trainPositions = {
    SECTION_1: { x: 150, y: 200 },
    SECTION_4: { x: 450, y: 200 },
    SECTION_2: { x: 300, y: 200 },
  };

  return (
    <div className="network-visualizer-container">

      <div className="map-api">
        <iframe
          title="Railway Network Map"
          // src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3206.690942425187!2d73.8718372743199!3d18.52851036893341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c05916a244b1%3A0x429e4d0f8ccc2a82!2sPune%20Station!5e1!3m2!1sen!2sin!4v1757740201171!5m2!1sen!2sin"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7566.002974781653!2d73.87283669516451!3d18.528834925430843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c058f1287049%3A0x47a399e0464970f1!2sPune!5e0!3m2!1sen!2sin!4v1758002076235!5m2!1sen!2sin"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <svg className="network-svg" width="600" height="400" aria-label="Railway network visualization" role="img">

        <line x1="50" y1="200" x2="550" y2="200" stroke="#fff" strokeWidth="4" />
        <circle cx="150" cy="200" r="10" fill="#ccc" />
        <circle cx="300" cy="200" r="10" fill="#ccc" />
        <circle cx="450" cy="200" r="10" fill="#ccc" />

        {trains.map(train => {
          const pos = trainPositions[train.section] || { x: 0, y: 0 };
          return (
            <g
              key={train.id}
              onMouseEnter={() => onHoverTrain(train)}
              onMouseLeave={() => onHoverTrain(null)}
              onClick={() => onSelectItem(train)}
              style={{ cursor: 'pointer' }}
              tabIndex={0}
              role="button"
              aria-label={`Train ${train.id}, status ${train.status}`}
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r="12"
                fill={statusColors[train.status] || '#888'}
                stroke="#000"
                strokeWidth="1"
              />
              <text
                x={pos.x}
                y={pos.y - 15}
                fontSize="12"
                fontWeight="bold"
                textAnchor="middle"
                fill="#fff"
                pointerEvents="none"
              >
                {train.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export default NetworkVisualizer;