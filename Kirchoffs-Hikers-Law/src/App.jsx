import React, { useState } from 'react';
import SimulationCanvas from './components/SimulationCanvas';
import ChatControl from './components/ChatControl';

function App() {
  const [components, setComponents] = useState([]);
  const [messages, setMessages] = useState([]);

  const addMessage = (text, sender = 'system') => {
    setMessages(prev => [...prev, { text, sender, id: Date.now() }]);
  };

  const handleCommand = (command) => {
    const lowerCmd = command.toLowerCase();

    if (lowerCmd.includes('add battery') || lowerCmd.includes('add lift')) {
      const value = parseInt(lowerCmd.match(/\d+/)?.[0]) || 10;
      setComponents(prev => [...prev, { type: 'battery', value, id: Date.now().toString() }]);
      addMessage(`Added a ${value}V Battery (Ski Lift). Elevation gain!`);
    } else if (lowerCmd.includes('add resistor') || lowerCmd.includes('add slide') || lowerCmd.includes('add bulb')) {
      const value = parseInt(lowerCmd.match(/\d+/)?.[0]) || 5;
      setComponents(prev => [...prev, { type: 'resistor', value, id: Date.now().toString() }]);
      addMessage(`Added a ${value}Ω Resistor (Slide). Watch your step!`);
    } else if (lowerCmd.includes('clear') || lowerCmd.includes('reset')) {
      setComponents([]);
      addMessage("Trail cleared. Ready for a new hike!");
    } else {
      addMessage("I didn't understand that. Try 'Add battery 10' or 'Add resistor 5'.");
    }
  };

  return (
    <div className="flex flex-col h-screen bg-blue-50 p-4 gap-4">
      <header className="flex items-center justify-between p-2 bg-white rounded-lg shadow-sm">
        <h1 className="text-xl font-bold text-green-800">Kirchhoff's Hiker's Law</h1>
        <div className="text-sm text-gray-600">
          Elevation (Voltage) vs. Distance
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-4 overflow-hidden">
        <div className="flex-grow relative" style={{ minHeight: '60%' }}>
          <SimulationCanvas components={components} />
        </div>

        <div className="h-1/3 min-h-[200px]">
          <ChatControl onCommand={handleCommand} messages={messages} />
        </div>
      </main>
    </div>
  );
}

export default App;
