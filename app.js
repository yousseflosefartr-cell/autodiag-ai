const diagnosticDatabase = {
  P0171: {
    name: "System Too Lean",
    arabic: "خليط فقير",
    causes: [
      "Vacuum Leak",
      "MAF Sensor",
      "Low Fuel Pressure"
    ],
    tests: [
      "Check STFT and LTFT",
      "Check for Vacuum Leaks",
      "Measure Fuel Pressure"
    ]
  },

  P0300: {
    name: "Random/Multiple Cylinder Misfire",
    arabic: "تقطيع عشوائي",
    causes: [
      "Spark Plug / Ignition Coil",
      "Fuel Delivery",
      "Low Compression"
    ],
    tests: [
      "Check Misfire Counter",
      "Inspect Spark Plugs",
      "Perform Compression Test"
    ]
  },

  P0101: {
    name: "Mass Air Flow Sensor Performance",
    arabic: "أداء حساس MAF غير طبيعي",
    causes: [
      "Dirty MAF Sensor",
      "Air Intake Leak",
      "MAF Wiring"
    ],
    tests: [
      "Inspect Air Intake",
      "Check MAF Wiring",
      "Check MAF Live Data"
    ]
  },

  P0335: {
    name: "Crankshaft Position Sensor Circuit",
    arabic: "دائرة حساس الكرنك",
    causes: [
      "Crankshaft Position Sensor",
      "Damaged Wiring",
      "Connector Problem"
    ],
    tests: [
      "Check Sensor Power",
      "Check Ground",
      "Check Signal While Cranking"
    ]
  },

  P0117: {
    name: "Engine Coolant Temperature Sensor",
    arabic: "حساس حرارة المحرك",
    causes: [
      "ECT Sensor",
      "Shorted Signal Wire",
      "Connector Problem"
    ],
    tests: [
      "Check ECT Live Data",
      "Inspect Connector",
      "Measure Sensor Resistance"
    ]
  }
};

function analyzeDTC(code) {

  const cleanCode = String(code)
    .trim()
    .toUpperCase();

  const fault = diagnosticDatabase[cleanCode];

  if (!fault) {
    return {
      found: false
    };
  }

  return {
    found: true,
    code: cleanCode,
    name: fault.name,
    arabic: fault.arabic,
    causes: fault.causes,
    tests: fault.tests
  };
}
