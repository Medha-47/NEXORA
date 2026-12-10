export const ROLES = {
  // Commerce, Finance & Banking (6)
  "Chartered Accountancy (CA) & Audit Associate": ["Accounting & Tally", "Taxation & GST", "Financial Modeling", "Excel", "Corporate Law & Compliance"],
  "Corporate Finance & Valuation Analyst": ["Financial Modeling", "Accounting & Tally", "Excel", "Statistics", "Power BI"],
  "Banking & Credit Risk Analyst": ["Banking & Credit Analysis", "Financial Modeling", "Excel", "Statistics", "SQL"],
  "GST & Taxation Compliance Specialist": ["Taxation & GST", "Accounting & Tally", "Corporate Law & Compliance", "Excel"],
  "Financial & MIS Reporting Analyst": ["Excel", "Accounting & Tally", "Power BI", "SQL", "Statistics"],
  "Investment & Wealth Advisory Associate": ["Financial Modeling", "Banking & Credit Analysis", "Excel", "Statistics"],

  // Electrical & Electronics Engineering - EEE / ECE (6)
  "Embedded Systems & IoT Engineer": ["Embedded C & Microcontrollers", "Digital Electronics", "Circuit Analysis", "Python"],
  "VLSI & Digital Design Engineer": ["Digital Electronics", "Circuit Analysis", "Embedded C & Microcontrollers", "Python"],
  "Power Systems & Smart Grid Engineer": ["Power Systems & Machines", "Circuit Analysis", "Control Systems", "Excel"],
  "Control & Industrial Automation Engineer": ["Control Systems", "Power Systems & Machines", "Embedded C & Microcontrollers", "Circuit Analysis"],
  "Telecom & RF Systems Engineer": ["Signals & Communication", "Digital Electronics", "Circuit Analysis", "Mathematics"],
  "EV Electronics & BMS Engineer": ["Power Systems & Machines", "Embedded C & Microcontrollers", "Circuit Analysis", "Control Systems"],

  // Mechanical & Civil Engineering (6)
  "CAD/CAM & Mechanical Design Engineer": ["AutoCAD & SolidWorks", "Thermodynamics & Fluid Mechanics", "Manufacturing & Quality", "Mathematics"],
  "Manufacturing & Lean Quality Engineer": ["Manufacturing & Quality", "AutoCAD & SolidWorks", "Excel", "Statistics"],
  "EV Powertrain & Thermal Systems Engineer": ["Thermodynamics & Fluid Mechanics", "AutoCAD & SolidWorks", "Control Systems", "Mathematics"],
  "Structural & Civil Design Engineer": ["Structural Engineering", "AutoCAD & SolidWorks", "Surveying & Construction", "Mathematics"],
  "Construction Project & BIM Coordinator": ["Surveying & Construction", "AutoCAD & SolidWorks", "Structural Engineering", "Excel"],
  "Geotechnical & Infrastructure Planner": ["Surveying & Construction", "Structural Engineering", "Excel", "Statistics"],

  // AI, Data & Analytics (6)
  "AI Engineer": ["Python", "Mathematics", "Statistics", "SQL", "Machine Learning", "Generative AI"],
  "Data Scientist": ["Python", "Statistics", "Mathematics", "SQL", "Machine Learning", "Power BI"],
  "Data Analyst": ["Excel", "SQL", "Python", "Statistics", "Power BI"],
  "Business Intelligence Analyst": ["Excel", "SQL", "Power BI", "Statistics"],
  "AI Data Annotator & RLHF Specialist": ["Excel", "Generative AI", "Statistics", "Python"],
  "Prompt & AI Workflow Specialist": ["Generative AI", "Python", "Excel", "HTML/CSS"],

  // Software & Cloud Engineering (6)
  "Full-Stack Web Developer": ["HTML/CSS", "JavaScript", "React", "Node.js", "SQL", "Git"],
  "Frontend React Developer": ["HTML/CSS", "JavaScript", "React", "Git"],
  "Backend Node.js Engineer": ["JavaScript", "Node.js", "SQL", "Git"],
  "Software Engineer": ["Python", "Data Structures", "SQL", "Git"],
  "Cloud & DevOps Associate": ["Git", "Node.js", "Python", "SQL"],
  "Cybersecurity & Risk Analyst": ["Python", "SQL", "Git", "Corporate Law & Compliance"],

  // Inclusive Digital & Business Operations (6)
  "Digital Operations Associate": ["Excel", "SQL", "Power BI", "Generative AI"],
  "Small-Business Tech Coordinator": ["Excel", "HTML/CSS", "Generative AI", "Accounting & Tally"],
  "E-Commerce & Catalog Analyst": ["Excel", "SQL", "Power BI", "HTML/CSS"],
  "Supply Chain & Inventory Analyst": ["Excel", "SQL", "Power BI", "Statistics"],
  "Product & Growth Analyst": ["Excel", "SQL", "Statistics", "Power BI"],
  "EdTech & Digital Content Specialist": ["HTML/CSS", "Generative AI", "Excel", "Python"]
};

export const ROLE_CATEGORIES = {
  "Commerce, Finance & Banking": [
    "Chartered Accountancy (CA) & Audit Associate",
    "Corporate Finance & Valuation Analyst",
    "Banking & Credit Risk Analyst",
    "GST & Taxation Compliance Specialist",
    "Financial & MIS Reporting Analyst",
    "Investment & Wealth Advisory Associate"
  ],
  "Electrical & Electronics (EEE / ECE)": [
    "Embedded Systems & IoT Engineer",
    "VLSI & Digital Design Engineer",
    "Power Systems & Smart Grid Engineer",
    "Control & Industrial Automation Engineer",
    "Telecom & RF Systems Engineer",
    "EV Electronics & BMS Engineer"
  ],
  "Mechanical & Civil Engineering": [
    "CAD/CAM & Mechanical Design Engineer",
    "Manufacturing & Lean Quality Engineer",
    "EV Powertrain & Thermal Systems Engineer",
    "Structural & Civil Design Engineer",
    "Construction Project & BIM Coordinator",
    "Geotechnical & Infrastructure Planner"
  ],
  "AI, Data & Analytics": [
    "AI Engineer",
    "Data Scientist",
    "Data Analyst",
    "Business Intelligence Analyst",
    "AI Data Annotator & RLHF Specialist",
    "Prompt & AI Workflow Specialist"
  ],
  "Software & Cloud": [
    "Full-Stack Web Developer",
    "Frontend React Developer",
    "Backend Node.js Engineer",
    "Software Engineer",
    "Cloud & DevOps Associate",
    "Cybersecurity & Risk Analyst"
  ],
  "Inclusive Digital & Operations": [
    "Digital Operations Associate",
    "Small-Business Tech Coordinator",
    "E-Commerce & Catalog Analyst",
    "Supply Chain & Inventory Analyst",
    "Product & Growth Analyst",
    "EdTech & Digital Content Specialist"
  ]
};

export const ALIASES = {
  // Commerce & Finance
  accounting: "Accounting & Tally", tally: "Accounting & Tally", bookkeeping: "Accounting & Tally", audit: "Accounting & Tally",
  gst: "Taxation & GST", tax: "Taxation & GST", taxation: "Taxation & GST", "income tax": "Taxation & GST",
  "financial modeling": "Financial Modeling", valuation: "Financial Modeling", finance: "Financial Modeling",
  banking: "Banking & Credit Analysis", credit: "Banking & Credit Analysis", loan: "Banking & Credit Analysis",
  "corporate law": "Corporate Law & Compliance", compliance: "Corporate Law & Compliance",

  // EEE & ECE
  embedded: "Embedded C & Microcontrollers", microcontroller: "Embedded C & Microcontrollers", arduino: "Embedded C & Microcontrollers", stm32: "Embedded C & Microcontrollers", iot: "Embedded C & Microcontrollers",
  vlsi: "Digital Electronics", verilog: "Digital Electronics", "digital electronics": "Digital Electronics", fpga: "Digital Electronics",
  circuit: "Circuit Analysis", circuits: "Circuit Analysis", pcb: "Circuit Analysis",
  "power systems": "Power Systems & Machines", machines: "Power Systems & Machines", "smart grid": "Power Systems & Machines", transformer: "Power Systems & Machines",
  control: "Control Systems", plc: "Control Systems", automation: "Control Systems", scada: "Control Systems",
  telecom: "Signals & Communication", signals: "Signals & Communication", rf: "Signals & Communication", communication: "Signals & Communication",

  // Mechanical & Civil
  autocad: "AutoCAD & SolidWorks", solidworks: "AutoCAD & SolidWorks", cad: "AutoCAD & SolidWorks", cam: "AutoCAD & SolidWorks", drafting: "AutoCAD & SolidWorks",
  thermodynamics: "Thermodynamics & Fluid Mechanics", fluid: "Thermodynamics & Fluid Mechanics", thermal: "Thermodynamics & Fluid Mechanics",
  manufacturing: "Manufacturing & Quality", lean: "Manufacturing & Quality", "six sigma": "Manufacturing & Quality",
  structural: "Structural Engineering", staad: "Structural Engineering", concrete: "Structural Engineering", civil: "Structural Engineering",
  surveying: "Surveying & Construction", bim: "Surveying & Construction", revit: "Surveying & Construction", construction: "Surveying & Construction",

  // Tech & Data
  python: "Python", sql: "SQL", excel: "Excel", statistics: "Statistics", stats: "Statistics",
  math: "Mathematics", maths: "Mathematics", mathematics: "Mathematics",
  "machine learning": "Machine Learning", ml: "Machine Learning",
  "generative ai": "Generative AI", genai: "Generative AI", llm: "Generative AI", prompt: "Generative AI",
  "power bi": "Power BI", powerbi: "Power BI",
  javascript: "JavaScript", js: "JavaScript", react: "React",
  node: "Node.js", nodejs: "Node.js", "node.js": "Node.js",
  html: "HTML/CSS", css: "HTML/CSS", web: "HTML/CSS",
  git: "Git", github: "Git",
  dsa: "Data Structures", "data structures": "Data Structures"
};

export const BANK = {
  // Commerce, CA & Banking
  "Accounting & Tally": [
    ["In double-entry bookkeeping, every transaction affects at least how many accounts?", ["Two accounts", "One account", "Three accounts", "Zero accounts"], 0],
    ["Assets = Liabilities + ?", ["Owner's Equity", "Revenue", "Expenses", "Depreciation"], 0],
    ["Which financial statement shows a company's position on a specific date?", ["Balance Sheet", "Income Statement", "Cash Flow Statement", "Trial Balance"], 0],
    ["In Tally, which shortcut opens the Payment Voucher?", ["F5", "F4", "F6", "F8"], 0],
    ["Depreciation is charged on?", ["Fixed tangible assets", "Current inventory", "Cash in hand", "Share capital"], 0]
  ],
  "Taxation & GST": [
    ["GST in India is a?", ["Destination-based indirect tax", "Direct income tax", "Customs duty only", "Property tax"], 0],
    ["Which GST component applies to intra-state (within same state) supply?", ["CGST + SGST", "IGST only", "UTGST only", "Customs Cess"], 0],
    ["ITC under GST stands for?", ["Input Tax Credit", "Income Tax Clause", "Internal Trade Code", "Indirect Tariff Charge"], 0],
    ["Which form is used for monthly summary GST return?", ["GSTR-3B", "GSTR-9C", "ITR-1", "Form 16"], 0],
    ["TDS stands for?", ["Tax Deducted at Source", "Total Direct Sales", "Tariff Duty Structure", "Tax Deposit Slip"], 0]
  ],
  "Financial Modeling": [
    ["DCF valuation discounts future free cash flows using?", ["WACC", "Current Ratio", "Inventory Turnover", "Gross Margin"], 0],
    ["EBITDA stands for?", ["Earnings Before Interest, Taxes, Depreciation & Amortization", "Equity Balance In Total Debt Assets", "Estimated Business Income Tax", "None"], 0],
    ["Net Present Value (NPV) > 0 indicates an investment is?", ["Value-accretive / profitable", "Guaranteed loss", "Insolvent", "Tax-exempt"], 0],
    ["Working Capital equals?", ["Current Assets minus Current Liabilities", "Total Debt minus Cash", "Revenue minus COGS", "Fixed Assets minus Equity"], 0],
    ["Which Excel function computes Internal Rate of Return?", ["=IRR()", "=NPV()", "=PMT()", "=VLOOKUP()"], 0]
  ],
  "Banking & Credit Analysis": [
    ["Current Ratio is calculated as?", ["Current Assets / Current Liabilities", "Net Profit / Sales", "Total Debt / Equity", "Cash / Inventory"], 0],
    ["KYC in banking stands for?", ["Know Your Customer", "Keep Your Credit", "Key Yield Calculation", "Knowledge Yield Check"], 0],
    ["NPA in banking refers to?", ["Non-Performing Asset", "Net Profit Account", "National Payment Agency", "New Portfolio Allocation"], 0],
    ["DSCR (Debt Service Coverage Ratio) measures?", ["Ability to pay debt obligations from operating income", "ATM uptime", "Branch profitability", "Forex volatility"], 0],
    ["Repo Rate is the rate at which?", ["Central Bank lends short-term funds to commercial banks", "Banks lend to retail car buyers", "Exporters pay duty", "Mutual funds charge fees"], 0]
  ],
  "Corporate Law & Compliance": [
    ["ROC in Indian corporate governance stands for?", ["Registrar of Companies", "Return on Capital", "Reserve of Credit", "Regulation of Commerce"], 0],
    ["MOA of a company defines its?", ["Scope of powers & objectives", "Daily office timings", "Employee salaries", "Marketing budget"], 0],
    ["Independent Directors primarily strengthen?", ["Board objectivity & minority shareholder protection", "Daily sales calls", "Warehouse logistics", "IT helpdesk"], 0],
    ["CSR applicability under Companies Act applies above specified?", ["Net worth, turnover, or net profit thresholds", "Number of branches", "Website traffic", "Export volume"], 0],
    ["Statutory Audit is mandatory to verify?", ["True and fair view of financial statements", "Social media reach", "Factory paint color", "Employee attendance"], 0]
  ],

  // EEE & ECE
  "Embedded C & Microcontrollers": [
    ["Which keyword prevents compiler optimization on hardware register variables in C?", ["volatile", "static", "extern", "inline"], 0],
    ["I2C communication uses which two lines?", ["SDA and SCL", "TX and RX", "MOSI and MISO", "CAN_H and CAN_L"], 0],
    ["PWM is commonly used to control?", ["Motor speed & LED brightness", "ROM size", "Compiler flags", "PCB color"], 0],
    ["An Interrupt Service Routine (ISR) should be?", ["Short, fast & non-blocking", "Filled with long delays", "Recursive", "Using heavy printf loops"], 0],
    ["ADC converts?", ["Analog voltage into digital numbers", "Digital bits into AC power", "Frequency into resistance", "Current into heat"], 0]
  ],
  "Digital Electronics": [
    ["Which logic gate outputs 1 only when all inputs are 1?", ["AND", "OR", "XOR", "NOR"], 0],
    ["A flip-flop stores how many bits of data?", ["1 bit", "4 bits", "8 bits", "16 bits"], 0],
    ["Verilog and VHDL are?", ["Hardware Description Languages (HDLs)", "Web styling sheets", "Database query tools", "Accounting software"], 0],
    ["Setup time in a flip-flop is the minimum time data must be stable?", ["Before the active clock edge", "After reset", "During power-off", "Between two chips"], 0],
    ["A 4-to-1 Multiplexer requires how many select lines?", ["2", "1", "3", "4"], 0]
  ],
  "Circuit Analysis": [
    ["Ohm's Law states that V equals?", ["I × R", "I / R", "R / I", "P × I"], 0],
    ["Kirchhoff's Current Law (KCL) is based on conservation of?", ["Electric charge", "Magnetic flux", "Mass", "Momentum"], 0],
    ["In a pure capacitor, current leads voltage by?", ["90 degrees", "0 degrees", "180 degrees", "45 degrees"], 0],
    ["Thevenin's theorem replaces a linear network with?", ["One voltage source in series with one resistor", "Two current sources", "Only inductors", "A transformer"], 0],
    ["Resonance in an RLC series circuit occurs when?", ["Inductive reactance equals capacitive reactance (XL = XC)", "Resistance is zero", "Voltage is zero", "Frequency is infinite"], 0]
  ],
  "Power Systems & Machines": [
    ["A transformer works on the principle of?", ["Mutual electromagnetic induction", "Electrostatic discharge", "Photoelectric effect", "Thermionic emission"], 0],
    ["Power factor is the cosine of the angle between?", ["Voltage and current", "Resistance and reactance", "Active and apparent frequency", "Two phases"], 0],
    ["In a 3-phase induction motor, synchronous speed Ns is?", ["120f / P", "60f × P", "f / 120P", "P / 120f"], 0],
    ["High-voltage transmission reduces?", ["I²R line power losses", "Frequency", "Transformer turns", "Insulation needs"], 0],
    ["A relay in a power substation is used to?", ["Detect faults and trip circuit breakers", "Step up voltage", "Store DC energy", "Measure ambient temperature"], 0]
  ],
  "Control Systems": [
    ["Negative feedback in a control system generally?", ["Improves stability & reduces sensitivity to disturbances", "Causes runaway oscillation", "Increases steady-state error", "Removes sensors"], 0],
    ["In a PID controller, 'I' stands for?", ["Integral", "Impulse", "Inductance", "Inverse"], 0],
    ["Bode plots display magnitude and phase against?", ["Logarithmic frequency", "Time in seconds", "Temperature", "Voltage"], 0],
    ["A system is BIBO stable if all poles of its transfer function lie in?", ["Left-half of the s-plane", "Right-half of the s-plane", "Origin only", "Imaginary axis"], 0],
    ["PLC stands for?", ["Programmable Logic Controller", "Power Line Carrier", "Phase Loop Circuit", "Primary Load Center"], 0]
  ],
  "Signals & Communication": [
    ["Nyquist sampling rate must be at least?", ["Twice the highest signal frequency (2·fmax)", "Half the signal frequency", "Equal to carrier frequency", "10 Hz"], 0],
    ["Fourier Transform converts a signal from?", ["Time domain to frequency domain", "Digital to analog", "Voltage to current", "AM to FM"], 0],
    ["SNR stands for?", ["Signal-to-Noise Ratio", "System Network Relay", "Synchronous Node Rate", "Spectrum Noise Reduction"], 0],
    ["QAM modulates both?", ["Amplitude and phase", "Frequency only", "Pulse width only", "Wavelength only"], 0],
    ["Optical fiber transmits data using?", ["Total internal reflection of light", "Copper electron drift", "Acoustic waves", "Magnetic induction"], 0]
  ],

  // Mechanical & Civil
  "AutoCAD & SolidWorks": [
    ["In 2D CAD, which command creates a parallel copy of a line or curve at a set distance?", ["OFFSET", "FILLET", "CHAMFER", "TRIM"], 0],
    ["Parametric modeling in SolidWorks allows dimensions to?", ["Drive geometry updates automatically", "Lock the screen", "Export only PDFs", "Delete sketches"], 0],
    ["FILLET command creates?", ["A rounded corner between two edges", "A sharp beveled edge", "A 3D hole", "A hatched area"], 0],
    ["BOM in assembly drawings stands for?", ["Bill of Materials", "Base of Model", "Boundary Object Mode", "Beam Orientation Map"], 0],
    ["GD&T is used on engineering drawings to specify?", ["Allowable geometric tolerances", "Paint brand", "Shipping cost", "Steel price"], 0]
  ],
  "Thermodynamics & Fluid Mechanics": [
    ["First Law of Thermodynamics expresses conservation of?", ["Energy", "Volume", "Pressure", "Entropy"], 0],
    ["Bernoulli's equation relates pressure, velocity, and elevation in?", ["Inviscid, incompressible steady flow", "Solid steel beams", "Vacuum chambers", "Electrical wires"], 0],
    ["Carnot efficiency depends solely on?", ["Source and sink absolute temperatures", "Working fluid color", "Piston mass", "Pipe diameter"], 0],
    ["Reynolds number distinguishes between?", ["Laminar and turbulent flow", "Elastic and plastic strain", "AC and DC current", "Hard and soft metals"], 0],
    ["Entropy of an isolated system always?", ["Increases or remains constant", "Decreases to zero", "Oscillates negatively", "Equals pressure"], 0]
  ],
  "Manufacturing & Quality": [
    ["5S methodology in Lean Manufacturing stands for?", ["Sort, Set in order, Shine, Standardize, Sustain", "Speed, Scale, Safety, Sales, Service", "Steel, Sand, Solder, Stamp, Ship", "None"], 0],
    ["Six Sigma aims to reduce process defects below?", ["3.4 defects per million opportunities", "50 defects per hundred", "10% error rate", "1 defect per batch"], 0],
    ["CNC stands for?", ["Computer Numerical Control", "Central Network Casting", "Circular Node Cutter", "Carbon Nitrate Coating"], 0],
    ["Kaizen refers to?", ["Continuous incremental improvement", "Mass layoffs", "Annual shutdown", "Emergency maintenance"], 0],
    ["Root Cause Analysis often uses which simple questioning technique?", ["5 Whys", "2 Pins", "10 Gears", "3 Bolts"], 0]
  ],
  "Structural Engineering": [
    ["Reinforced Cement Concrete (RCC) combines concrete with steel because steel resists?", ["Tensile stresses", "Only compression", "Water seepage", "Thermal expansion only"], 0],
    ["Bending moment is maximum where shear force?", ["Changes sign / equals zero", "Is infinite", "Equals load", "Is negative max"], 0],
    ["Slump test measures what property of fresh concrete?", ["Workability / consistency", "Compressive strength at 28 days", "Steel grade", "Aggregate color"], 0],
    ["Dead load on a building includes?", ["Self-weight of structural members & permanent fixtures", "Moving furniture & people", "Wind gusts", "Earthquake tremors"], 0],
    ["IS 456 is the Indian Standard code of practice for?", ["Plain and Reinforced Concrete", "Electrical wiring", "Highway tolling", "Steel boilers"], 0]
  ],
  "Surveying & Construction": [
    ["BIM in modern civil construction stands for?", ["Building Information Modeling", "Base Infrastructure Map", "Brick Inspection Method", "Bridge Impact Matrix"], 0],
    ["A Total Station measures?", ["Both horizontal/vertical angles and slope distances", "Concrete pH", "Soil moisture only", "Wind speed"], 0],
    ["Critical Path Method (CPM) identifies?", ["The longest sequence of dependent tasks determining project duration", "Cheapest cement supplier", "Site security shifts", "Paint colors"], 0],
    ["Bench Mark (BM) in leveling is a?", ["Fixed reference point of known elevation", "Wooden plank", "Excavator brand", "Tax receipt"], 0],
    ["BOQ in construction tendering stands for?", ["Bill of Quantities", "Base of Quarry", "Building Quality Order", "Beam Overhang Quotient"], 0]
  ],

  // Tech & Data (Retained & Crisp)
  Python: [
    ["What does len([1, 2, 3]) return?", ["2", "3", "4", "Error"], 1],
    ["Which keyword defines a function in Python?", ["func", "def", "fn", "define"], 1],
    ["Which data type is immutable?", ["list", "dict", "tuple", "set"], 2],
    ["Which library is standard for numerical arrays?", ["NumPy", "Flask", "Requests", "PyTest"], 0],
    ["How do you handle exceptions in Python?", ["try / except", "catch / throw", "do / error", "guard / fail"], 0]
  ],
  SQL: [
    ["Which SQL clause filters rows before grouping?", ["ORDER BY", "WHERE", "GROUP BY", "LIMIT"], 1],
    ["Which JOIN keeps all rows from the left table?", ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"], 1],
    ["What does COUNT(*) return?", ["Sum of values", "Total number of rows", "Maximum value", "Average"], 1],
    ["Which keyword removes duplicate rows in SELECT?", ["UNIQUE ALL", "DISTINCT", "DROP", "SINGLE"], 1],
    ["Which clause filters aggregated groups?", ["WHERE", "HAVING", "FILTER", "SORT"], 1]
  ],
  Excel: [
    ["Which function looks up a value vertically in a column?", ["VLOOKUP", "COUNT", "LEN", "TRIM"], 0],
    ["Pivot Tables are primarily used to?", ["Summarize & analyze large data", "Draw vector shapes", "Send emails", "Encrypt sheets"], 0],
    ["Which symbol locks a cell reference (e.g., $A$1)?", ["$", "#", "@", "&"], 0],
    ["XLOOKUP improves on VLOOKUP by?", ["Looking left or right & defaulting exact match", "Only working on numbers", "Being slower", "Requiring sorted data"], 0],
    ["What does COUNTA() count?", ["All non-empty cells", "Only numbers", "Only errors", "Blank cells"], 0]
  ],
  Statistics: [
    ["The middle value of a sorted dataset is the?", ["Mean", "Median", "Mode", "Range"], 1],
    ["Standard deviation measures?", ["Spread around the mean", "Central tendency", "Sample count", "Skewness"], 0],
    ["A p-value < 0.05 typically indicates?", ["Statistical significance", "100% certainty", "Data corruption", "Zero variance"], 0],
    ["Correlation coefficient r ranges between?", ["-1 and +1", "0 and 100", "-10 and +10", "0 and 1"], 0],
    ["Which metric is least affected by extreme outliers?", ["Median", "Mean", "Range", "Standard Deviation"], 0]
  ],
  Mathematics: [
    ["What is the derivative of x²?", ["x", "2x", "x²", "2"], 1],
    ["What is the dot product of [1, 2] · [3, 4]?", ["10", "11", "7", "14"], 1],
    ["Gradient descent moves in the direction of?", ["Negative gradient", "Positive gradient", "Zero vector", "Random axis"], 0],
    ["What is log₂(8)?", ["2", "3", "4", "8"], 1],
    ["Matrix multiplication A(m×n) · B(n×p) produces size?", ["m × p", "n × n", "m × n", "p × m"], 0]
  ],
  "Machine Learning": [
    ["Overfitting happens when a model?", ["Memorizes training noise & fails on new data", "Is too simple", "Trains too fast", "Has high bias"], 0],
    ["Which algorithm is supervised learning?", ["Linear Regression", "K-Means Clustering", "PCA", "Apriori"], 0],
    ["Random Forest combines multiple?", ["Decision Trees", "Neural Layers", "SQL Queries", "K-Means centroids"], 0],
    ["Which metric is best for imbalanced binary classification?", ["F1-Score / PR-AUC", "Raw Accuracy", "R² Score", "MSE"], 0],
    ["PCA is primarily used for?", ["Dimensionality reduction", "Text generation", "Classification", "Reinforcement"], 0]
  ],
  "Generative AI": [
    ["LLM stands for?", ["Large Language Model", "Long Logic Machine", "Linear Layer Map", "Low Latency Model"], 0],
    ["RAG reduces hallucinations by?", ["Grounding LLM responses in retrieved documents", "Increasing temperature to 2.0", "Removing system prompts", "Shrinking context"], 0],
    ["Temperature in LLM generation controls?", ["Randomness / creativity of token sampling", "GPU fan speed", "Token vocabulary size", "Context length"], 0],
    ["Vector embeddings represent text as?", ["Dense numerical vectors capturing semantic meaning", "HTML tags", "Compressed ZIP files", "SQL tables"], 0],
    ["LoRA enables efficient fine-tuning by?", ["Updating low-rank adapter matrices instead of all weights", "Retraining from scratch", "Removing embeddings", "Quantizing to 1-bit"], 0]
  ],
  JavaScript: [
    ["Which keyword declares a block-scoped variable?", ["var", "let", "dim", "def"], 1],
    ["=== checks equality of?", ["Value and type", "Value only", "Reference only", "Length only"], 0],
    ["Array.prototype.map() returns?", ["A new transformed array", "Undefined", "A single boolean", "Mutated original only"], 0],
    ["JSON.parse() converts?", ["JSON string into JS object", "JS object into string", "HTML into CSS", "Array into number"], 0],
    ["async/await is built on top of?", ["Promises", "Callbacks only", "WebSockets", "LocalStorage"], 0]
  ],
  React: [
    ["Which hook manages local component state?", ["useState", "useData", "setState()", "useVar"], 0],
    ["useEffect runs after?", ["Component render", "Before compilation", "Database commit", "CSS load only"], 0],
    ["Keys in React lists help React?", ["Identify changed, added, or removed items", "Style borders", "Encrypt props", "Sort arrays"], 0],
    ["Props in React are?", ["Read-only inputs passed from parent to child", "Mutable global variables", "Backend routes", "CSS classes"], 0],
    ["Context API solves?", ["Prop drilling across deeply nested components", "SQL queries", "Routing URLs", "Image compression"], 0]
  ],
  "HTML/CSS": [
    ["Which HTML tag creates a hyperlink?", ["<a>", "<l>", "<link-a>", "<href>"], 0],
    ["Flexbox justify-content aligns items along the?", ["Main axis", "Cross axis", "Z-index", "Border"], 0],
    ["Semantic HTML tags like <main> improve?", ["Accessibility & SEO", "JavaScript speed", "Server RAM", "Image resolution"], 0],
    ["CSS Grid is best suited for?", ["Two-dimensional row & column layouts", "Single text color", "Audio playback", "Form validation"], 0],
    ["Media queries enable?", ["Responsive designs across screen sizes", "Database connections", "Video encoding", "Password hashing"], 0]
  ],
  "Power BI": [
    ["Power BI is primarily used for?", ["Interactive business intelligence dashboards", "Compiling C++", "Web hosting", "Version control"], 0],
    ["DAX stands for?", ["Data Analysis Expressions", "Direct Access XML", "Dynamic Array Execution", "Database Admin X"], 0],
    ["Power Query is used for?", ["ETL data cleaning and transformation", "3D rendering", "Email automation", "Network security"], 0],
    ["Slicers in Power BI allow users to?", ["Interactively filter report visuals", "Delete database rows", "Edit SQL server config", "Export code"], 0],
    ["Row-Level Security (RLS) restricts?", ["Data access based on user roles", "Screen brightness", "Chart colors", "Refresh speed"], 0]
  ],
  "Node.js": [
    ["Node.js executes JavaScript on?", ["The server via V8 engine", "Browser DOM only", "iOS Swift runtime", "SQLite"], 0],
    ["Express.js is a?", ["Minimalist web framework for Node.js", "Frontend CSS kit", "Relational database", "Testing browser"], 0],
    ["Node.js handles concurrency primarily via?", ["Non-blocking event loop", "Heavy OS threads per request", "Manual memory locks", "Polling"], 0],
    ["CORS middleware controls?", ["Cross-origin HTTP requests", "SQL syntax", "File compression", "JWT signing"], 0],
    ["JWT is commonly used for?", ["Stateless API authentication", "CSS grid layout", "Database indexing", "Audio streaming"], 0]
  ],
  Git: [
    ["Command to record staged changes locally?", ["git commit", "git push", "git pull", "git fork"], 0],
    ["git checkout -b does what?", ["Creates and switches to a new branch", "Deletes remote repo", "Merges main", "Resets hard"], 0],
    ["git pull combines which two commands?", ["git fetch + git merge", "git add + git commit", "git init + git push", "git status + git log"], 0],
    [".gitignore specifies?", ["Files Git should not track", "Deleted commits", "Branch permissions", "Remote URLs"], 0],
    ["git clone creates?", ["A local copy of a remote repository", "A zip archive", "A new GitHub account", "A Docker image"], 0]
  ],
  "Data Structures": [
    ["Which data structure follows LIFO?", ["Stack", "Queue", "Tree", "Graph"], 0],
    ["Which data structure follows FIFO?", ["Queue", "Stack", "Heap", "Trie"], 0],
    ["Binary Search requires the array to be?", ["Sorted", "Reversed", "Linked", "Hashed"], 0],
    ["Time complexity of Binary Search is?", ["O(log n)", "O(n)", "O(n²)", "O(1)"], 0],
    ["BFS uses which structure?", ["Queue", "Stack", "Priority Heap", "Array only"], 0]
  ]
};

export const RES = {
  "Accounting & Tally": "https://www.icai.org/post/bos-knowledge-portal",
  "Taxation & GST": "https://tutorial.gst.gov.in",
  "Financial Modeling": "https://corporatefinanceinstitute.com/resources/financial-modeling/",
  "Banking & Credit Analysis": "https://www.rbi.org.in/Scripts/Publications.aspx",
  "Corporate Law & Compliance": "https://www.mca.gov.in",
  "Embedded C & Microcontrollers": "https://www.embedded.com",
  "Digital Electronics": "https://www.nand2tetris.org",
  "Circuit Analysis": "https://www.khanacademy.org/science/electrical-engineering",
  "Power Systems & Machines": "https://nptel.ac.in/courses/108",
  "Control Systems": "https://nptel.ac.in/courses/108",
  "Signals & Communication": "https://nptel.ac.in/courses/117",
  "AutoCAD & SolidWorks": "https://www.autodesk.com/certification/learn/catalog",
  "Thermodynamics & Fluid Mechanics": "https://nptel.ac.in/courses/112",
  "Manufacturing & Quality": "https://asq.org/quality-resources",
  "Structural Engineering": "https://nptel.ac.in/courses/105",
  "Surveying & Construction": "https://nptel.ac.in/courses/105",
  Python: "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
  SQL: "https://sqlbolt.com",
  Excel: "https://exceljet.net",
  Statistics: "https://www.khanacademy.org/math/statistics-probability",
  Mathematics: "https://www.khanacademy.org/math/linear-algebra",
  "Machine Learning": "https://www.kaggle.com/learn/intro-to-machine-learning",
  "Generative AI": "https://www.deeplearning.ai/short-courses/",
  JavaScript: "https://javascript.info",
  React: "https://react.dev/learn",
  "HTML/CSS": "https://web.dev/learn",
  "Power BI": "https://learn.microsoft.com/training/powerplatform/power-bi",
  Git: "https://learngitbranching.js.org",
  "Node.js": "https://nodejs.org/en/learn",
  "Data Structures": "https://www.geeksforgeeks.org/data-structures/"
};