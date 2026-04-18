
export class Circuit {
  constructor() {
    this.elements = [];
    this.nodes = new Set();
    this.groundNode = '0';
  }

  addElement(element) {
    this.elements.push(element);
    this.nodes.add(element.node1);
    this.nodes.add(element.node2);
  }

  getNodes() {
    return Array.from(this.nodes).sort();
  }

  // Simple solver for DC circuits using MNA
  solve() {
    const nodes = this.getNodes().filter(n => n !== this.groundNode);
    const nodeMap = {};
    nodes.forEach((n, i) => nodeMap[n] = i);

    const numNodes = nodes.length;

    // Identify element types for MNA
    // Resistors: Resistor, Appliance
    // Voltage Sources (V=val): Source
    // Short Circuits (V=0): Wire, Meter (Ammeter)
    // Open Circuits (ignore): Meter (Voltmeter)

    const resistors = this.elements.filter(e => e.type === 'resistor' || e.type === 'appliance');
    const voltageSources = this.elements.filter(e =>
      e.type === 'source' ||
      e.type === 'wire' ||
      (e.type === 'meter' && e.meterType === 'ammeter')
    );

    const numSources = voltageSources.length;
    const size = numNodes + numSources;
    const G = Array(size).fill(0).map(() => Array(size).fill(0));
    const I = Array(size).fill(0);

    // Fill G matrix with conductances
    resistors.forEach(element => {
      const n1 = element.node1 === this.groundNode ? -1 : nodeMap[element.node1];
      const n2 = element.node2 === this.groundNode ? -1 : nodeMap[element.node2];
      const g = 1 / element.value;

      if (n1 !== -1) {
        G[n1][n1] += g;
        if (n2 !== -1) G[n1][n2] -= g;
      }
      if (n2 !== -1) {
        G[n2][n2] += g;
        if (n1 !== -1) G[n2][n1] -= g;
      }
    });

    // Handle Voltage Sources (and Wires/Ammeters as 0V sources)
    voltageSources.forEach((source, i) => {
      const n1 = source.node1 === this.groundNode ? -1 : nodeMap[source.node1];
      const n2 = source.node2 === this.groundNode ? -1 : nodeMap[source.node2];
      const idx = numNodes + i;

      if (n1 !== -1) {
        G[n1][idx] = 1;
        G[idx][n1] = 1;
      }
      if (n2 !== -1) {
        G[n2][idx] = -1;
        G[idx][n2] = -1;
      }

      // Voltage value: Source has .value, Wire/Ammeter has 0 (or .value=0)
      I[idx] = source.value || 0;
    });

    // Solve G * x = I
    const x = this.gaussianElimination(G, I);

    const results = {};
    nodes.forEach((n, i) => results[n] = x[i]);
    results[this.groundNode] = 0;

    // Optional: Store branch currents for sources/wires in results?
    // The last numSources elements of x are the currents flowing through the sources.
    // We can map them back to the elements to display current.
    voltageSources.forEach((source, i) => {
      // Current flows from node1 to node2?
      // MNA convention: I is current LEAVING positive terminal (node1).
      // So x[numNodes + i] is the current through the source.
      // Let's attach it to the source object temporarily or store in results.
      // But elements are shared. Better to return a map of element currents too.
      // For now, let's just return node voltages. 
      // We can calculate resistor currents from V. 
      // For sources/wires, we NEED this value.
      // Let's add a 'currents' object to results.
      if (!results.currents) results.currents = {};
      results.currents[source.id] = x[numNodes + i];
    });

    return results;
  }

  gaussianElimination(A, b) {
    const n = A.length;
    for (let i = 0; i < n; i++) {
      let maxEl = Math.abs(A[i][i]);
      let maxRow = i;
      for (let k = i + 1; k < n; k++) {
        if (Math.abs(A[k][i]) > maxEl) {
          maxEl = Math.abs(A[k][i]);
          maxRow = k;
        }
      }

      for (let k = i; k < n; k++) {
        const tmp = A[maxRow][k];
        A[maxRow][k] = A[i][k];
        A[i][k] = tmp;
      }
      const tmp = b[maxRow];
      b[maxRow] = b[i];
      b[i] = tmp;

      for (let k = i + 1; k < n; k++) {
        const c = -A[k][i] / A[i][i];
        for (let j = i; j < n; j++) {
          if (i === j) {
            A[k][j] = 0;
          } else {
            A[k][j] += c * A[i][j];
          }
        }
        b[k] += c * b[i];
      }
    }

    const x = Array(n).fill(0);
    for (let i = n - 1; i >= 0; i--) {
      let sum = 0;
      for (let j = i + 1; j < n; j++) {
        sum += A[i][j] * x[j];
      }
      x[i] = (b[i] - sum) / A[i][i];
    }
    return x;
  }
}

export class Element {
  constructor(id, node1, node2, value) {
    this.id = id;
    this.node1 = node1;
    this.node2 = node2;
    this.value = value;
  }
}

export class Resistor extends Element {
  constructor(id, node1, node2, resistance) {
    super(id, node1, node2, resistance);
    this.type = 'resistor';
  }
}

export class VoltageSource extends Element {
  constructor(id, node1, node2, voltage) {
    super(id, node1, node2, voltage);
    this.type = 'source';
  }
}

export class Wire extends Element {
  constructor(id, node1, node2) {
    super(id, node1, node2, 0);
    this.type = 'wire';
  }
}

export class Appliance extends Resistor {
  constructor(id, node1, node2, resistance, applianceType) {
    super(id, node1, node2, resistance);
    this.type = 'appliance';
    this.applianceType = applianceType; // 'TV', 'Light', 'Fridge'
  }
}

export class Meter extends Element {
  constructor(id, node1, node2, meterType) {
    super(id, node1, node2, 0); // Ideal Ammeter has 0 resistance. Voltmeter is high Z but we model as open or parallel.
    this.type = 'meter';
    this.meterType = meterType; // 'ammeter', 'voltmeter'
    // For Voltmeter, we might need special handling in solver if it's ideal (infinite resistance).
    // For MVP, let's treat Ammeter as Wire (0 ohm) and Voltmeter as Open Circuit (remove from matrix or high R).
    if (meterType === 'voltmeter') {
      this.value = 1e9; // High resistance
    } else {
      this.value = 0; // Ammeter
    }
  }
}
