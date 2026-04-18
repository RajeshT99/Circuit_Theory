import React from 'react';

const GRID_SIZE = 50;

const ResistorSymbol = ({ x, y, vertical, value, name, current }) => (
    <g transform={`translate(${x}, ${y}) rotate(${vertical ? 90 : 0})`}>
        <path d="M-25,0 L-15,0 L-10,-10 L-5,10 L0,-10 L5,10 L10,-10 L15,0 L25,0"
            fill="none" stroke="currentColor" strokeWidth="2" />
        <text x="0" y="-15" textAnchor="middle" fill="currentColor" fontSize="12">{name}</text>
        <text x="0" y="25" textAnchor="middle" fill="currentColor" fontSize="10">{value}Ω</text>
        {current !== undefined && (
            <text x="0" y="35" textAnchor="middle" fill="#f59e0b" fontSize="10">{current.toFixed(2)}A</text>
        )}
    </g>
);

const ApplianceSymbol = ({ x, y, vertical, value, name, type, current }) => (
    <g transform={`translate(${x}, ${y}) rotate(${vertical ? 90 : 0})`}>
        <rect x="-20" y="-10" width="40" height="20" fill="#1e293b" stroke="currentColor" strokeWidth="2" />
        <text x="0" y="5" textAnchor="middle" fill="currentColor" fontSize="10" transform={vertical ? "rotate(-90)" : ""}>{type}</text>
        <text x="0" y="-15" textAnchor="middle" fill="currentColor" fontSize="12" transform={vertical ? "rotate(-90)" : ""}>{name}</text>
        {current !== undefined && (
            <text x="0" y="25" textAnchor="middle" fill="#f59e0b" fontSize="10" transform={vertical ? "rotate(-90)" : ""}>{current.toFixed(2)}A</text>
        )}
    </g>
);

const MeterSymbol = ({ x, y, vertical, value, name, type }) => (
    <g transform={`translate(${x}, ${y}) rotate(${vertical ? 90 : 0})`}>
        <circle cx="0" cy="0" r="15" fill="#1e293b" stroke="currentColor" strokeWidth="2" />
        <text x="0" y="5" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="bold" transform={vertical ? "rotate(-90)" : ""}>
            {type === 'ammeter' ? 'A' : 'V'}
        </text>
        <text x="0" y="-20" textAnchor="middle" fill="currentColor" fontSize="12" transform={vertical ? "rotate(-90)" : ""}>{name}</text>
        {value !== undefined && (
            <text x="0" y="30" textAnchor="middle" fill="#f59e0b" fontSize="10" transform={vertical ? "rotate(-90)" : ""}>
                {type === 'ammeter' ? `${value.toFixed(2)}A` : `${value.toFixed(2)}V`}
            </text>
        )}
    </g>
);

const SourceSymbol = ({ x, y, vertical, value, name, current }) => (
    <g transform={`translate(${x}, ${y}) rotate(${vertical ? 90 : 0})`}>
        <circle cx="0" cy="0" r="15" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M-25,0 L-15,0 M15,0 L25,0" stroke="currentColor" strokeWidth="2" />
        {/* Counter-rotate text if vertical so it stays upright */}
        <text x="0" y="-4" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="bold" transform={vertical ? "rotate(-90)" : ""}>+</text>
        <text x="0" y="14" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="bold" transform={vertical ? "rotate(-90)" : ""}>-</text>
        <text x="0" y="-20" textAnchor="middle" fill="currentColor" fontSize="12" transform={vertical ? "rotate(-90)" : ""}>{name}</text>
        <text x="0" y="30" textAnchor="middle" fill="currentColor" fontSize="10" transform={vertical ? "rotate(-90)" : ""}>{value}V</text>
    </g>
);

const WireSymbol = ({ x1, y1, x2, y2 }) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" />
);

const NodeSymbol = ({ x, y, id, voltage }) => (
    <g transform={`translate(${x}, ${y})`}>
        <circle cx="0" cy="0" r="4" fill="currentColor" />
        <text x="5" y="-5" fill="currentColor" fontSize="10">N{id}</text>
        {voltage !== undefined && (
            <text x="5" y="15" fill="#3b82f6" fontSize="10">{voltage.toFixed(2)}V</text>
        )}
    </g>
);

const CurrentFlow = ({ x1, y1, x2, y2, current }) => {
    if (Math.abs(current) < 0.01) return null;

    const fromX = current > 0 ? x1 : x2;
    const fromY = current > 0 ? y1 : y2;
    const toX = current > 0 ? x2 : x1;
    const toY = current > 0 ? y2 : y1;

    const duration = Math.max(0.2, 2 / Math.abs(current));

    return (
        <g>
            <circle r="3" fill="#f59e0b">
                <animateMotion
                    dur={`${duration}s`}
                    repeatCount="indefinite"
                    path={`M${fromX},${fromY} L${toX},${toY}`}
                />
            </circle>
            <circle r="3" fill="#f59e0b">
                <animateMotion
                    dur={`${duration}s`}
                    begin={`${duration / 2}s`}
                    repeatCount="indefinite"
                    path={`M${fromX},${fromY} L${toX},${toY}`}
                />
            </circle>
        </g>
    );
};

export default function CircuitCanvas({ circuit, results }) {
    // Simple auto-layout or fixed layout for now.
    // We'll assume nodes have coordinates or we map them to a grid.
    // For this MVP, let's map node IDs to fixed positions if they are simple numbers.
    // 0 -> (200, 300) (Ground)
    // 1 -> (200, 100)
    // 2 -> (400, 100)
    // 3 -> (400, 300)

    const getNodePos = (id) => {
        const map = {
            '0': { x: 100, y: 300 }, // Bottom Left
            '1': { x: 100, y: 100 }, // Top Left
            '2': { x: 400, y: 100 }, // Top Right
            '3': { x: 400, y: 300 }, // Bottom Right
        };
        // Fallback for unknown nodes - random or grid
        if (!map[id]) {
            const n = parseInt(id);
            if (!isNaN(n)) {
                return { x: 100 + (n % 3) * 200, y: 100 + Math.floor(n / 3) * 150 };
            }
            return { x: 50, y: 50 };
        }
        return map[id];
    };

    return (
        <div className="flex-1 bg-slate-900 relative overflow-hidden">
            <svg width="100%" height="100%" viewBox="0 0 600 400">
                <defs>
                    <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
                        <path d="M0,0 L0,6 L9,3 z" fill="#f59e0b" />
                    </marker>
                </defs>

                {/* Draw Wires/Connections first if we had explicit wire elements, 
            but here we draw elements which include wires */}

                {circuit.elements.map((el, i) => {
                    const p1 = getNodePos(el.node1);
                    const p2 = getNodePos(el.node2);
                    const cx = (p1.x + p2.x) / 2;
                    const cy = (p1.y + p2.y) / 2;
                    const vertical = Math.abs(p1.x - p2.x) < 1;

                    // Calculate current through element
                    let current = 0;
                    let voltageDrop = 0;
                    if (results) {
                        const v1 = results[el.node1] || 0;
                        const v2 = results[el.node2] || 0;
                        voltageDrop = v1 - v2;

                        if (el.type === 'resistor' || el.type === 'appliance') {
                            current = (v1 - v2) / el.value;
                        } else if (results.currents && results.currents[el.id] !== undefined) {
                            // For sources, wires, ammeters (handled as sources in MNA)
                            current = results.currents[el.id];
                        }
                    }

                    return (
                        <g key={el.id}>
                            <WireSymbol x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} />
                            {el.type === 'resistor' && (
                                <>
                                    <ResistorSymbol x={cx} y={cy} vertical={vertical} value={el.value} name={el.id} current={current} />
                                    <CurrentFlow x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} current={current} />
                                </>
                            )}
                            {el.type === 'appliance' && (
                                <>
                                    <ApplianceSymbol x={cx} y={cy} vertical={vertical} value={el.value} name={el.id} type={el.applianceType} current={current} />
                                    <CurrentFlow x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} current={current} />
                                </>
                            )}
                            {el.type === 'source' && (
                                <SourceSymbol x={cx} y={cy} vertical={vertical} value={el.value} name={el.id} />
                            )}
                            {el.type === 'meter' && (
                                <MeterSymbol x={cx} y={cy} vertical={vertical} value={el.meterType === 'voltmeter' ? voltageDrop : current} name={el.id} type={el.meterType} />
                            )}
                        </g>
                    );
                })}

                {circuit.getNodes().map(nodeId => {
                    const pos = getNodePos(nodeId);
                    return (
                        <NodeSymbol key={nodeId} x={pos.x} y={pos.y} id={nodeId} voltage={results ? results[nodeId] : 0} />
                    );
                })}
            </svg>
        </div>
    );
}
