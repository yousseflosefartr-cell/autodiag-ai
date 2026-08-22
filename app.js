const diagnosticDatabase = {

  P0171: {
    name: "System Too Lean",
    arabic: "خليط فقير — هواء أكثر من الوقود",
    causes: [
      "Vacuum Leak",
      "MAF Sensor Reading Error",
      "Low Fuel Pressure",
      "Fuel Injector Restriction",
      "Exhaust Leak Before O2 Sensor"
    ],
    tests: [
      "Check STFT and LTFT",
      "Inspect Vacuum Leaks",
      "Check MAF Reading",
      "Measure Fuel Pressure",
      "Inspect Oxygen Sensor Data"
    ]
  },

  P0300: {
    name: "Random/Multiple Cylinder Misfire",
    arabic: "تقطيع عشوائي أو أكثر من أسطوانة",
    causes: [
      "Ignition Coil / Spark Plug Problem",
      "Fuel Delivery Problem",
      "Vacuum Leak",
      "Low Compression",
      "Crankshaft/Camshaft Signal Problem"
    ],
    tests: [
      "Check Misfire Counter",
      "Inspect Spark Plugs",
      "Swap Ignition Coils",
      "Check Fuel Pressure",
      "Perform Compression Test"
    ]
  },

  P0101: {
    name: "Mass Air Flow Sensor Performance",
    arabic: "أداء حساس كتلة الهواء غير طبيعي",
    causes: [
      "Dirty MAF Sensor",
      "Air Intake Leak",
      "MAF Wiring Problem",
      "Incorrect MAF Reading",
      "Restricted Air Filter"
    ],
    tests: [
      "Inspect Air Intake",
      "Check MAF Wiring",
      "Compare MAF Reading With RPM",
      "Inspect Air Filter",
      "Check Fuel Trims"
    ]
  },

  P0335: {
    name: "Crankshaft Position Sensor Circuit",
    arabic: "مشكلة في دائرة حساس عمود الكرنك",
    causes: [
      "Crankshaft Position Sensor",
      "Damaged Wiring",
      "Connector Problem",
      "Missing Power/Ground",
      "ECU Signal Circuit"
    ],
    tests: [
      "Check Sensor Power",
      "Check Ground",
      "Check Signal While Cranking",
      "Inspect Wiring Continuity",
      "Check RPM During Cranking"
    ]
  },

  P0117: {
    name: "Engine Coolant Temperature Sensor Circuit Low",
    arabic: "إشارة حساس حرارة المحرك منخفضة",
    causes: [
      "ECT Sensor Fault",
      "Shorted Signal Wire",
      "Connector Problem",
      "Incorrect Sensor Resistance",
      "ECU Input Problem"
    ],
    tests: [
      "Check ECT Live Data",
      "Compare ECT With Ambient Temperature",
      "Inspect Connector",
      "Measure Sensor Resistance",
      "Check Signal Voltage"
    ]
  }

};


function analyzeDTC(code) {

  code = code.trim().toUpperCase();

  const fault = diagnosticDatabase[code];

  if (!fault) {
    return {
      found: false,
      message: "الكود غير موجود في قاعدة البيانات الحالية."
    };
  }

  return {
    found: true,
    code: code,
    name: fault.name,
    arabic: fault.arabic,
    causes: fault.causes,
    tests: fault.tests
  };
}
