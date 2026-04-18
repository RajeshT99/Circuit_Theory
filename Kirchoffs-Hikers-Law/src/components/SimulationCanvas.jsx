import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SimulationCanvas = ({ components }) => {
    // Mock data for initial visualization if empty
    const displayComponents = components.length > 0 ? components : [
        { type: 'battery', value: 10, id: 'b1' },
        { type: 'resistor', value: 5, id: 'r1' },
        { type: 'resistor', value: 5, id: 'r2' }
    ];

    // Calculate path points based on components
    // For simplicity, we'll use a fixed rectangular loop for now
    // and distribute components along it.

    return (
        <div className="w-full h-full bg-sky-200 relative overflow-hidden rounded-lg border-4 border-green-600 shadow-inner">
            {/* Sky and Ground */}
            <div className="absolute top-0 w-full h-2/3 bg-sky-200" />
            <div className="absolute bottom-0 w-full h-1/3 bg-green-600" />

            {/* Mountains/Background */}
            <div className="absolute bottom-1/3 w-full flex items-end justify-center opacity-50">
                <svg viewBox="0 0 100 20" className="w-full h-auto text-green-800 fill-current">
                    <path d="M0 20 L20 5 L40 20 L60 8 L80 20 Z" />
                </svg>
            </div>

            {/* The Loop Path (SVG) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {/* Define the path - a simple loop for now */}
                <path
                    d="M 100 400 L 100 200 L 700 200 L 700 400 Z"
                    fill="none"
                    stroke="#D2B48C"
                    strokeWidth="20"
                    strokeLinejoin="round"
                />

                {/* Components Visualization */}
                {/* Battery (Lift) at the start (left side) */}
                <g transform="translate(80, 250)">
                    <rect x="0" y="0" width="40" height="100" fill="#333" />
                    <text x="50" y="50" fill="black" fontWeight="bold">Lift (Battery)</text>
                </g>

                {/* Resistors (Slides) on the top/right/bottom */}
                <g transform="translate(300, 180)">
                    <path d="M 0 0 L 100 40" stroke="orange" strokeWidth="10" />
                    <text x="20" y="-10" fill="black" fontWeight="bold">Slide (Resistor)</text>
                </g>
            </svg>

            {/* Hiker Animation */}
            <motion.div
                className="absolute w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-10"
                animate={{
                    offsetDistance: "100%",
                }}
                style={{
                    offsetPath: `path("M 100 400 L 100 200 L 700 200 L 700 400 Z")`,
                    offsetRotate: "0deg", // Keep hiker upright
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                🚶
            </motion.div>

            {/* Voltage/Elevation Indicator */}
            <div className="absolute top-4 right-4 bg-white/80 p-2 rounded shadow">
                <h3 className="font-bold">Hiker Stats</h3>
                <p>Elevation: 0m</p>
                <p>Energy: Low</p>
            </div>
        </div>
    );
};

export default SimulationCanvas;
