
import React, { useState, useEffect } from 'react';
import CircuitCanvas from './components/CircuitCanvas';
import ChatInterface from './components/ChatInterface';
import { Circuit, Resistor, VoltageSource, Wire, Appliance, Meter } from './engine/CircuitEngine';


function App() {
  const [circuit, setCircuit] = useState(new Circuit());
  const [results, setResults] = useState(null);
  const [messages, setMessages] = useState([
    { role: 'system', content: 'Welcome! Try commands like: "add appliance TV TV1 50 between 2 3", "add ammeter A1 between 1 2", or "change voltage V1 20".' }
  ]);

  // Initial setup
  useEffect(() => {
    const c = new Circuit();
    // Default rectangular circuit with Ammeter
    c.addElement(new VoltageSource('V1', '1', '0', 10)); // Left vertical
    c.addElement(new Meter('A1', '1', '2', 'ammeter'));  // Top horizontal (Ammeter)
    c.addElement(new Resistor('R1', '2', '3', 100));     // Right vertical
    c.addElement(new Wire('W2', '3', '0'));              // Bottom horizontal

    setCircuit(c);
    try {
      setResults(c.solve());
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleSendMessage = (text) => {
    const newMessages = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);

    // Simple command parser
    const lowerText = text.toLowerCase();
    let response = "I didn't understand that command.";

    try {
      const newCircuit = Object.assign(new Circuit(), circuit); // Clone-ish
      // Re-create elements array to avoid mutation issues if deep clone needed, 
      // but for now we just modify the instance and force update.
      // Actually, React state needs a new object reference.
      const c = new Circuit();
      c.elements = [...circuit.elements];
      c.nodes = new Set(circuit.nodes);

      if (lowerText.startsWith('add source')) {
        // add source V1 10 between 0 1
        const parts = text.split(' ');
        const name = parts[2];
        const val = parseFloat(parts[3]);
        const n1 = parts[5];
        const n2 = parts[6];
        c.addElement(new VoltageSource(name, n1, n2, val));
        response = `Added Voltage Source ${name} (${val}V) between nodes ${n1} and ${n2}.`;
      } else if (lowerText.startsWith('add resistor')) {
        // add resistor R1 100 between 1 2
        const parts = text.split(' ');
        const name = parts[2];
        const val = parseFloat(parts[3]);
        const n1 = parts[5];
        const n2 = parts[6];
        c.addElement(new Resistor(name, n1, n2, val));
        response = `Added Resistor ${name} (${val}Ω) between nodes ${n1} and ${n2}.`;
      } else if (lowerText.startsWith('add appliance')) {
        // add appliance TV TV1 50 between 2 3
        const parts = text.split(' ');
        const type = parts[2]; // TV
        const name = parts[3]; // TV1
        const val = parseFloat(parts[4]); // 50
        const n1 = parts[6]; // 2
        const n2 = parts[7]; // 3
        c.addElement(new Appliance(name, n1, n2, val, type));
        response = `Added Appliance ${type} (${name}, ${val}Ω) between nodes ${n1} and ${n2}.`;
      } else if (lowerText.startsWith('add ammeter')) {
        // add ammeter A1 between 1 2
        const parts = text.split(' ');
        const name = parts[2];
        const n1 = parts[4];
        const n2 = parts[5];
        c.addElement(new Meter(name, n1, n2, 'ammeter'));
        response = `Added Ammeter ${name} between nodes ${n1} and ${n2}.`;
      } else if (lowerText.startsWith('add voltmeter')) {
        // add voltmeter Vm1 between 1 2
        const parts = text.split(' ');
        const name = parts[2];
        const n1 = parts[4];
        const n2 = parts[5];
        c.addElement(new Meter(name, n1, n2, 'voltmeter'));
        response = `Added Voltmeter ${name} between nodes ${n1} and ${n2}.`;
      } else if (lowerText.startsWith('set') || lowerText.startsWith('change voltage')) {
        // set R1 200 or change voltage V1 20
        const parts = text.split(' ');
        let name, val;
        if (lowerText.startsWith('set')) {
          name = parts[1];
          val = parseFloat(parts[2]);
        } else {
          name = parts[2];
          val = parseFloat(parts[3]);
        }

        const el = c.elements.find(e => e.id === name);
        if (el) {
          el.value = val;
          response = `Updated ${name} to ${val}.`;
        } else {
          response = `Component ${name} not found.`;
        }
      } else if (lowerText.includes('clear')) {
        c.elements = [];
        c.nodes = new Set();
        response = "Circuit cleared.";
      }

      setCircuit(c);
      try {
        const res = c.solve();
        setResults(res);
      } catch (e) {
        response += " (Circuit could not be solved: " + e.message + ")";
        setResults(null);
      }

      setMessages([...newMessages, { role: 'system', content: response }]);

    } catch (e) {
      setMessages([...newMessages, { role: 'system', content: "Error: " + e.message }]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-950 text-slate-100 font-sans overflow-y-auto">
      <header className="p-3 bg-slate-900 border-b border-slate-800 flex items-center gap-2">
        <div className="w-6 h-6 bg-blue-500 rounded-md flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </div>
        <h1 className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Circuit Theory Explorer
        </h1>
      </header>

      <main className="flex-1 flex flex-col items-center p-4 gap-6 w-full">
        {/* Circuit Canvas - Large and Centered */}
        <div className="w-full max-w-6xl aspect-video bg-slate-900 rounded-xl border border-slate-800 shadow-2xl overflow-hidden relative">
          <CircuitCanvas circuit={circuit} results={results} />

          {/* Overlay controls or info could go here */}
          <div className="absolute top-4 right-4 bg-slate-800/80 backdrop-blur p-2 rounded-lg border border-slate-700 text-xs">
            <div className="font-semibold text-slate-300 mb-1">Circuit State</div>
            <div className="flex gap-2">
              <span className="text-green-400">● Active</span>
              <span className="text-slate-400">{circuit.elements.length} Components</span>
            </div>
          </div>
        </div>

        {/* Chat Interface - Wide and below circuit */}
        <div className="w-full max-w-6xl flex flex-col gap-2">
          <div className="h-64 bg-slate-900 rounded-xl border border-slate-800 shadow-xl overflow-hidden">
            <ChatInterface messages={messages} onSendMessage={handleSendMessage} />
          </div>
        </div>

        {/* Suggestions / Instructions */}
        <div className="w-full max-w-6xl bg-slate-900/50 rounded-xl border border-slate-800 p-6">
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Experiment Suggestions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-300">
            <div className="space-y-2">
              <p className="font-medium text-slate-200">1. Ohm's Law Verification</p>
              <p>Try changing the voltage and observing the current change.</p>
              <code className="block bg-slate-950 p-2 rounded border border-slate-800 text-xs text-green-400 font-mono">
                change voltage V1 20
              </code>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-slate-200">2. Series Resistance</p>
              <p>Increase the resistance and see the current drop.</p>
              <code className="block bg-slate-950 p-2 rounded border border-slate-800 text-xs text-green-400 font-mono">
                set R1 200
              </code>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-slate-200">3. Add an Appliance</p>
              <p>Connect a TV in parallel to see how it affects the circuit.</p>
              <code className="block bg-slate-950 p-2 rounded border border-slate-800 text-xs text-green-400 font-mono">
                add appliance TV TV1 50 between 2 0
              </code>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-slate-200">4. Measure Current</p>
              <p>Add an ammeter to measure current in a new branch.</p>
              <code className="block bg-slate-950 p-2 rounded border border-slate-800 text-xs text-green-400 font-mono">
                add ammeter A2 between 2 0
              </code>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

