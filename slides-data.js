const SLIDES = [
  // 0 — Cover Page
  {
    badge: "Cover", title: "Smart Cities", layout: "cover", img: "images/real_dubai.png",
    subtitle: "The Future of Urban Development",
    team: [
      { name: "Abdelrahman Badreldin", id: "1221109" },
      { name: "Ahmed Bahgat Sedik", id: "1221291" },
      { name: "Sameh Fathe El-Neklawy", id: "1231871" },
      { name: "Ayan Mohamed Fathi", id: "1221278" },
      { name: "Sohila Abdel Maksoud", id: "1231852" },
      { name: "Fawzya Basem Ali", id: "1221379" }
    ],
    professor: "Dr. Eman Ashraf",
    notes: "Cover page — Smart Cities: The Future of Urban Development. Presented by our team to Dr. Eman Ashraf."
  },

  // 1 — Title
  {
    badge: "Welcome", title: "Smart Cities: The Future of Urban Development", subtitle: "Imagine a city where traffic flows smoothly, energy is used efficiently, and services are available instantly with just a click. This is not science fiction — this is the reality of Smart Cities.", layout: "hero", img: "images/real_dubai.png",
    bullets: [
      { icon: "fa-road", text: "Traffic flows smoothly without congestion using AI-powered adaptive systems." },
      { icon: "fa-bolt", text: "Energy is managed intelligently — smart grids, solar power, and real-time optimization." },
      { icon: "fa-chart-line", text: "The global smart city market is projected to reach <b>$2.5 trillion by 2030</b>." }
    ], notes: "Welcome. Smart Cities use AI, IoT, Big Data, Cloud Computing, Smart Sensors, and 5G Networks to manage transportation, energy, water, healthcare, security, and communication in a smarter, more sustainable way."
  },

  // 2 — What is a Smart City?
  {
    badge: "Definition", title: "What Is a Smart City?", layout: "imgGrid", img: "images/smart-cityyy.jpeg",
    bullets: [
      { icon: "fa-city", text: "An urban area that uses advanced technologies such as <b>AI, IoT, and Big Data</b> to improve the quality of life for its citizens." },
      { icon: "fa-network-wired", text: "It connects infrastructure, services, and people through <b>digital systems</b> to make cities more efficient, sustainable, and intelligent." },
      { icon: "fa-database", text: "<b>Data-driven</b> decision-making across transportation, energy, water, healthcare, and governance." },
      { icon: "fa-arrows-spin", text: "<b>Continuous feedback loops:</b> sensors collect → AI analyzes → systems adapt → citizens benefit." }
    ], notes: "The ITU defines a smart city as an innovative city that uses ICTs to improve quality of life, efficiency of urban operations, and competitiveness."
  },

  // 3 — Why Smart Cities?
  {
    badge: "The Challenge", title: "Why Do We Need Smart Cities?", layout: "imgGrid", img: "images/real_highway.png",
    bullets: [
      { icon: "fa-car-burst", text: "Cities face major challenges: <b>traffic congestion</b>, pollution, population growth, and inefficient resource usage." },
      { icon: "fa-smog", text: "Air pollution causes <b>7 million premature deaths</b> per year (WHO)." },
      { icon: "fa-users", text: "<b>Rapid urbanization:</b> 2.5 billion more people will move to cities by 2050." },
      { icon: "fa-triangle-exclamation", text: "Traditional systems are no longer able to handle these problems effectively. <b>Smart solutions are essential.</b>" }
    ], notes: "Traditional infrastructure was not designed for this scale. Smart technologies address congestion, pollution, and resource waste systematically."
  },

  // 4 — How Smart Cities Work
  {
    badge: "How It Works", title: "How Smart Cities Work", layout: "imgGrid", img: "images/real_control.png",
    bullets: [
      { icon: "fa-arrows-spin", text: "Smart cities operate through a <b>continuous cycle</b> of sensing, processing, and acting." },
      { icon: "fa-satellite-dish", text: "① <b>Data Collection:</b> Millions of IoT sensors and cameras gather real-time environmental and operational data." },
      { icon: "fa-cloud", text: "② <b>Data Processing:</b> Cloud computing and AI analyze the data using advanced algorithms." },
      { icon: "fa-bolt", text: "③ <b>Decision & Action:</b> Automated systems respond in real time — adjusting traffic, rerouting energy, alerting services." },
      { icon: "fa-shield-halved", text: "This entire loop operates under strict <b>cybersecurity protocols</b> ensuring stability, privacy, and safety." }
    ], notes: "The data flow: IoT sensors gather readings → 5G transmits → Edge/Cloud processes → AI analyzes Big Data → automated responses. All under cybersecurity protocols."
  },

  // 5 — Core Technologies Overview
  {
    badge: "Technology Stack", title: "Core Technologies Powering Smart Cities", layout: "cards",
    cards: [
      { icon: "fa-wifi", h: "IoT & Sensors", p: "Millions of distributed sensors collecting real-time urban data.", targetSlide: 5 },
      { icon: "fa-tower-cell", h: "5G Networks", p: "Ultra-fast transmission with network slicing for critical services.", targetSlide: 6 },
      { icon: "fa-brain", h: "AI & Machine Learning", p: "The cognitive brain — prediction, automation, optimization.", targetSlide: 7 },
      { icon: "fa-chart-bar", h: "Big Data Analytics", p: "Processing massive datasets to extract actionable insights.", targetSlide: 8 },
      { icon: "fa-cloud", h: "Cloud & Edge", p: "Scalable storage + local processing for <10ms latency.", targetSlide: 9 },
      { icon: "fa-shield-halved", h: "Cybersecurity", p: "Mandatory structural layer protecting all connected systems.", targetSlide: 10 }
    ], notes: "These six technologies form the backbone. IoT = senses, 5G = nervous system, AI = brain, Big Data = memory, Cloud/Edge = muscles, Cybersecurity = shield."
  },

  // 6 — IoT
  {
    badge: "IoT", title: "Internet of Things (IoT)", layout: "imgGrid", img: "images/IoT.jpg",
    bullets: [
      { icon: "fa-network-wired", text: "Comprises <b>millions of geographically distributed sensors and actuators</b> collecting real-time environmental, operational, and structural data." },
      { icon: "fa-microchip", text: "Uses lightweight protocols (<b>MQTT, CoAP</b>) for low power consumption and minimal bandwidth." },
      { icon: "fa-temperature-half", text: "Monitors PM2.5, CO₂, noise, UV, humidity — sampled every 5 minutes across the city." },
      { icon: "fa-link", text: "<b>LoRaWAN/NB-IoT:</b> connects low-power devices across 15km+ range on a single battery for 10 years." }
    ], notes: "IoT networks act as the sensory organs of a smart city. Singapore deploys 110,000+ sensors. Protocols like MQTT ensure continuous, reliable data transmission from smart meters, traffic lights, and surveillance systems."
  },

  // 7 — 5G Networks
  {
    badge: "5G", title: "5G Networks & Connectivity", layout: "imgGrid", img: "images/real_traffic.png",
    bullets: [
      { icon: "fa-tower-cell", text: "Serves as the <b>primary nervous system</b> connecting IoT nodes to processing centers." },
      { icon: "fa-gauge-high", text: "<b>Ultra-high speeds (20 Gbps)</b> and ultra-low latency (<1ms) — critical for autonomous vehicles and smart grids." },
      { icon: "fa-layer-group", text: "<b>Network Slicing:</b> Divides the physical network into multiple virtual networks — dedicated, secure paths for emergency services isolated from public traffic." },
      { icon: "fa-mobile-screen", text: "Supports <b>1 million connected devices per km²</b> — enabling massive IoT deployments." }
    ], notes: "5G is a highly advanced alternative to traditional networks. Network slicing ensures mission-critical emergency services get dedicated secure data paths, completely isolated from general internet traffic."
  },

  // 8 — AI & ML
  {
    badge: "AI", title: "Artificial Intelligence & Machine Learning", layout: "imgGrid", img: "images/ai.png",
    bullets: [
      { icon: "fa-brain", text: "<b>The cognitive brain:</b> AI models are continuously trained on historical and real-time data from Big Data analytics." },
      { icon: "fa-chart-line", text: "<b>Predictive analysis:</b> Forecasts power transformer failures before they occur, predicts traffic 30 min ahead (92% accuracy)." },
      { icon: "fa-gears", text: "<b>Automated decisions:</b> Dynamically alters traffic light timings, optimizes energy distribution, manages emergency response." },
      { icon: "fa-comments", text: "<b>NLP chatbots:</b> Handle 70% of citizen service requests 24/7 without human intervention." }
    ], notes: "AI transcends mere monitoring. Alibaba's City Brain in Hangzhou processes 1,300+ traffic signals reducing congestion by 15%. Google DeepMind reduced data center energy by 40%."
  },

  // 9 — Big Data
  {
    badge: "Big Data", title: "Big Data Analytics", layout: "imgGrid", img: "images/big_data.png",
    bullets: [
      { icon: "fa-database", text: "Cities generate <b>2.5 quintillion bytes daily</b> — volume, velocity, and variety far exceed traditional database capabilities." },
      { icon: "fa-diagram-project", text: "Stream processing engines (<b>Apache Kafka, Spark</b>) analyze millions of events per second." },
      { icon: "fa-magnifying-glass-chart", text: "Extracts <b>actionable insights</b> — peak energy consumption periods, traffic bottlenecks, resource reallocation." },
      { icon: "fa-layer-group", text: "Encompasses both <b>structured and unstructured data</b> from sensors, social media, government systems." }
    ], notes: "Big Data analytics enable city planners to understand complex urban patterns. Barcelona processes data from 19,500 smart meters, 500+ bus sensors, saving $58M annually on water."
  },

  // 10 — Cloud & Edge
  {
    badge: "Cloud & Edge", title: "Cloud & Edge Computing", layout: "imgGrid", img: "images/real_server.png",
    bullets: [
      { icon: "fa-cloud", text: "<b>Cloud:</b> Centralized, highly scalable servers for long-term storage and complex analytical models requiring immense computational power." },
      { icon: "fa-microchip", text: "<b>Edge:</b> Processing nodes at the network edge — analyze raw data and make immediate local decisions, forwarding only essential data to cloud." },
      { icon: "fa-stopwatch", text: "A self-driving car generates <b>4 TB/day</b> — it cannot wait for the cloud. Edge provides <b><10ms</b> response." },
      { icon: "fa-scale-balanced", text: "<b>Hybrid architecture:</b> Auto-scaling handles 500% demand spikes. 99.99% uptime for critical services." }
    ], notes: "Edge computing significantly optimizes network bandwidth by processing locally and sending only essential data to the cloud. This tiered architecture handles real-time decisions at edge, neighborhood data at fog nodes, and city-wide analytics in the cloud."
  },

  // 11 — Cybersecurity
  {
    badge: "Cybersecurity", title: "Cybersecurity — The Shield", layout: "imgGrid", img: "images/Cyber-Security.jpeg",
    bullets: [
      { icon: "fa-shield-halved", text: "Expanding interconnectedness <b>broadens the attack surface</b> — making robust cybersecurity a mandatory structural layer, not optional." },
      { icon: "fa-lock", text: "<b>Complex encryption protocols</b> protect data both in transit and at rest across all systems." },
      { icon: "fa-user-secret", text: "<b>Risk management:</b> Safeguarding critical infrastructure (power grids, water, hospitals) from DDoS attacks and breaches." },
      { icon: "fa-eye", text: "<b>Zero-trust architecture:</b> Authenticates every device and packet. The 2021 Florida water plant hack attempted to poison 15,000 people." }
    ], notes: "Each IoT device is an attack vector. The 2016 Mirai botnet hijacked 600,000 devices. Privacy frameworks (GDPR, PIPL) and Privacy-by-Design are essential."
  },

  // 11.5 — System Integration
  {
    badge: "Integration", title: "System Integration — The True Strength", layout: "default",
    bullets: [
      { icon: "fa-satellite-dish", text: "<b>Step 1:</b> IoT sensors gather raw readings from across the city — traffic, air, water, energy, security." },
      { icon: "fa-tower-cell", text: "<b>Step 2:</b> 5G networks transmit data at ultra-high speed with dedicated slices for critical services." },
      { icon: "fa-server", text: "<b>Step 3:</b> Edge nodes make immediate local decisions; Cloud handles city-wide analytics and long-term storage." },
      { icon: "fa-brain", text: "<b>Step 4:</b> AI algorithms analyze Big Data to execute real-time, automated responses back across the network." },
      { icon: "fa-shield-halved", text: "<b>Step 5:</b> The entire loop operates under strict cybersecurity protocols — ensuring stability, privacy, and safety." },
      { icon: "fa-lightbulb", text: "The true strength lies not in individual technologies, but in their <b>seamless integration</b>." }
    ], notes: "The data flow: IoT → 5G → Edge/Cloud → AI on Big Data → automated responses. All under cybersecurity. This continuous loop is what makes a city truly 'smart'."
  },


  // 13 — Smart Energy
  {
    badge: "Energy", title: "Smart Energy", layout: "imgGrid", img: "images/energy.png",
    bullets: [
      { icon: "fa-bolt", text: "<b>Smart meters:</b> 15-minute interval data enables time-of-use pricing, shifting 15% of peak demand." },
      { icon: "fa-lightbulb", text: "<b>Energy-saving street lighting:</b> Occupancy-based LED systems save 30–50% energy vs fixed schedules." },
      { icon: "fa-solar-panel", text: "<b>Renewable energy:</b> Copenhagen integrates 65% wind power with AI-driven real-time grid load balancing." },
      { icon: "fa-check-double", text: "<b>Benefits:</b> Lower energy consumption, reduced costs, sustainable environment, V2G emergency grid power." }
    ], notes: "Smart grids are bidirectional — providers and consumers communicate in real time. Denmark's grid predicts wind supply 48 hours ahead."
  },

  // 14 — Smart Healthcare
  {
    badge: "Healthcare", title: "Smart Healthcare", layout: "imgGrid", img: "images/Smart-Healthcare.jpg",
    bullets: [
      { icon: "fa-laptop-medical", text: "<b>Remote patient monitoring:</b> Continuous wearable sensors detect heart conditions and alert emergency services automatically." },
      { icon: "fa-calendar-check", text: "<b>Online appointments:</b> Telemedicine usage surged 3,800% during COVID-19 — now a permanent fixture." },
      { icon: "fa-heart-pulse", text: "<b>Health tracking devices:</b> Apple Watch, Fitbit detect atrial fibrillation; AI predicts epidemics 2 weeks ahead." },
      { icon: "fa-check-double", text: "<b>Benefits:</b> Faster diagnosis, better patient care, reduced hospital crowding, 38% fewer readmissions." }
    ], notes: "Rwanda uses Zipline drones to deliver blood to 12M people in remote areas — arriving in 30 min vs 4 hours by road."
  },

  // 15 — Smart Security
  {
    badge: "Security", title: "Smart Security", layout: "imgGrid", img: "images/Smart-Security.png",
    bullets: [
      { icon: "fa-video", text: "<b>Smart surveillance cameras:</b> AI-powered CCTV with edge processing — analyzing 30fps video locally for safety analytics." },
      { icon: "fa-fingerprint", text: "<b>Facial recognition systems:</b> Deployed in 100+ cities — must be balanced with privacy frameworks and civil liberty protections." },
      { icon: "fa-bell", text: "<b>Emergency alert systems:</b> Gunshot detection, automated emergency dispatch, real-time incident tracking." },
      { icon: "fa-check-double", text: "<b>Benefits:</b> Crime reduction, quick emergency response, safer public spaces." }
    ], notes: "Predictive policing models have reduced crime by up to 30% in some pilots but remain controversial. San Francisco banned facial recognition in 2019."
  },

  // 16 — Smart Environment
  {
    badge: "Environment", title: "Smart Environment", layout: "imgGrid", img: "images/environment.png",
    bullets: [
      { icon: "fa-wind", text: "<b>Air quality sensors:</b> Real-time PM2.5, CO₂, and ozone monitoring across the city grid — triggering alerts when levels exceed safe thresholds." },
      { icon: "fa-trash-can", text: "<b>Smart waste management:</b> IoT-enabled bins signal when full, optimizing collection routes and reducing truck trips by 40%." },
      { icon: "fa-droplet", text: "<b>Water monitoring systems:</b> Acoustic sensors detect pipe leaks within minutes — cities lose 20–30% of treated water to undetected leaks." },
      { icon: "fa-check-double", text: "<b>Benefits:</b> Cleaner environment, efficient use of resources, data-driven environmental policy." }
    ], notes: "Israel's TaKaDu uses ML to predict pipe bursts 3 days before occurrence. Smart water management saves cities $12B annually worldwide."
  },

  // 17 — Smart Governance
  {
    badge: "Governance", title: "Smart Governance", layout: "imgGrid", img: "images/real_control.png",
    bullets: [
      { icon: "fa-laptop-code", text: "<b>Online public services:</b> Estonia — 99% of government services online, saving 800 years of working time annually." },
      { icon: "fa-credit-card", text: "<b>E-payment systems:</b> Blockchain-secured transactions eliminate fraud — saving Georgia (country) $2M/year." },
      { icon: "fa-comment-dots", text: "<b>Digital complaint platforms:</b> 311 apps enable photo-geotagged citizen reports with real-time tracking and resolution updates." },
      { icon: "fa-check-double", text: "<b>Benefits:</b> Saves time, improves transparency, reduces bureaucracy. NYC has 3,000+ open datasets." }
    ], notes: "Dubai aims to eliminate 100% paper transactions. Barcelona's Decidim platform has engaged 400,000+ citizens in participatory budgeting."
  },
  // 12 — Smart Transportation
  {
    badge: "Transportation", title: "Smart Transportation", layout: "imgGrid", img: "images/Smart transportation.jpeg",
    bullets: [
      { icon: "fa-traffic-light", text: "<b>Smart traffic lights</b> that adjust automatically based on real-time traffic flow (SCATS/SCOOT systems)." },
      { icon: "fa-route", text: "<b>Navigation apps</b> for best routes + MaaS integrating bus, metro, bike, and ride-hail into single plans." },
      { icon: "fa-square-parking", text: "<b>Smart parking systems</b> — sensors detect available spots and guide drivers, reducing circling by 30%." },
      { icon: "fa-check-double", text: "<b>Benefits:</b> Less congestion, reduced air pollution, faster travel time, up to 80% fewer accidents with V2X." }
    ], notes: "LA's ATSAC manages 4,500 intersections saving 41,000 vehicle-hours daily. Autonomous shuttles operate in Singapore, Helsinki, and Dubai."
  },

  // 13 — Traffic Sim
  {
    badge: "Live Demo", title: "Smart Traffic Intersection Simulator", layout: "simulation",
    notes: "Live simulation: Fixed Timer vs AI Optimization. Toggle AI to see adaptive behavior — the system detects vehicles and turns lights green proactively. Real results: 25% less travel time, 40% shorter waits, 21% fewer emissions."
  },


  // 18 — Benefits (Part 1): Transportation, Environment, Security
  {
    badge: "Benefits (1/2)", title: "Benefits of Smart Cities", layout: "imgGrid", img: "images/real_dubai.png",
    bullets: [
      { icon: "fa-bus", text: "<b>Better Transportation:</b> Smart traffic management uses sensors, cameras, and real-time data analysis to reduce congestion and minimize travel time. GPS tracking and digital scheduling provide accurate arrival times for public transport passengers." },
      { icon: "fa-leaf", text: "<b>Environmental Sustainability:</b> Smart grids, intelligent lighting, and renewable energy (solar, wind) cut emissions 15–20%. Smart streetlights adjust brightness based on traffic and weather. Smart waste bins optimize collection routes, reducing fuel and pollution." },
      { icon: "fa-video", text: "<b>Improved Public Safety:</b> Advanced surveillance, smart sensors, and emergency response tech help detect accidents, crimes, and disasters faster. AI identifies unusual activities; ambulances and fire departments use real-time data for faster, more efficient routes." }
    ], notes: "Smart cities improve quality of life by using technology and data to manage city services more efficiently. Benefits compound: less congestion → less pollution → better health → lower costs."
  },

  // 19 — Benefits (Part 2): Healthcare, Economy, Governance
  {
    badge: "Benefits (2/2)", title: "Benefits of Smart Cities (cont.)", layout: "imgGrid", img: "images/real_analyst.png",
    bullets: [
      { icon: "fa-stethoscope", text: "<b>Smart Healthcare:</b> Remote patient monitoring, digital medical records, and telemedicine allow faster, more accurate treatment — especially useful for elderly patients and remote areas. Environmental monitoring tracks air quality and pollution to protect public health." },
      { icon: "fa-coins", text: "<b>Economic Growth:</b> Advanced digital infrastructure attracts businesses, investors, and tech companies, creating new jobs and encouraging innovation. Smart cities improve productivity by simplifying government services through digital platforms, reducing paperwork." },
      { icon: "fa-landmark", text: "<b>Citizen Communication:</b> Mobile apps and online platforms allow residents to report problems, access services, pay bills, and receive updates easily. This improves transparency, increases citizen participation, and helps governments make better data-driven decisions." }
    ], notes: "Barcelona's smart city program generates $900M in annual economic value. Healthcare, economic growth, and citizen engagement are equally critical benefits."
  },

  // 20 — Challenges (Part 1): Cybersecurity, Privacy, Cost
  {
    badge: "Challenges (1/2)", title: "Challenges & Risks", layout: "imgGrid", img: "images/real_cyber.png",
    bullets: [
      { icon: "fa-user-secret", text: "<b>Cybersecurity:</b> Connected systems may become targets for cyberattacks, hacking, or malware. A successful attack could disrupt transportation, electricity, healthcare, or water supply — causing serious economic and social consequences." },
      { icon: "fa-eye", text: "<b>Privacy Concerns:</b> Large amounts of personal data are collected through cameras, sensors, smartphones, and platforms. Citizens worry about how data is collected, stored, shared, and protected. Governments must establish clear privacy policies and strong data protection regulations." },
      { icon: "fa-money-bill-wave", text: "<b>High Cost:</b> Building smart transportation, communication networks, sensor technologies, and data centers requires major financial investments. Developing countries may struggle due to limited budgets. Maintaining and upgrading systems requires continuous investment." }
    ], notes: "Despite their advantages, smart cities face several challenges. The 2021 Florida water plant hack attempted to poison 15,000 people. GDPR fines can reach 4% of global revenue."
  },

  // 21 — Challenges (Part 2): Dependence, Inequality, Data, Ethics
  {
    badge: "Challenges (2/2)", title: "Challenges & Risks (cont.)", layout: "imgGrid", img: "images/real_server.png",
    bullets: [
      { icon: "fa-plug", text: "<b>Technology Dependence:</b> Smart cities rely on stable networks and digital systems. Technical failures, power outages, or internet disruptions could affect important public services. Cities need reliable backup systems and disaster recovery plans." },
      { icon: "fa-people-arrows", text: "<b>Digital Inequality:</b> Not all citizens have equal access to digital technologies, internet, or modern devices. Elderly, low-income, and digitally unskilled people may face difficulties — increasing social inequality." },
      { icon: "fa-database", text: "<b>Data Management:</b> Massive information is generated every second from sensors and devices. Managing it requires advanced software, skilled professionals, and coordination between government departments. Poor management leads to inaccurate decisions." },
      { icon: "fa-scale-balanced", text: "<b>Ethical & Legal Concerns:</b> AI systems may contain biases or make non-transparent decisions. Governments must ensure smart city technologies are used fairly, responsibly, and respect human rights and ethical standards." }
    ], notes: "Governments and organizations must carefully address cybersecurity, privacy, cost, and social challenges to ensure smart city development remains secure, inclusive, and beneficial for all citizens."
  },

  // 23 — Comparison (Cities Overview)
  {
    badge: "Comparison", title: "Smart Cities Around the World", layout: "cards",
    cards: [
      { icon: "fa-mosque", h: "NEOM 🇸🇦", p: "Futuristic city fully based on technology and renewable energy." },
      { icon: "fa-pyramid", h: "New Capital 🇪🇬", p: "Egypt's tech-driven vision with smart infrastructure & solar energy." },
      { icon: "fa-futbol", h: "Lusail 🇶🇦", p: "Smart infrastructure focused on sustainability." },
      { icon: "fa-building", h: "Singapore 🇸🇬", p: "$1.7B Smart Nation — 110K sensors, 3D digital twin." },
      { icon: "fa-landmark-dome", h: "Barcelona 🇪🇸", p: "$58M saved on water, $900M annual economic value." },
      { icon: "fa-mosque", h: "Dubai 🇦🇪", p: "Paperless gov, Happiness Meter, blockchain transactions." }
    ], notes: "Some cities are already operating successfully (Singapore, Barcelona, Dubai), while others are still under construction (NEOM, New Alamein, Lusail). All share strong political will and citizen engagement."
  },

  // 24 — NEOM
  {
    badge: "Case Study", title: "NEOM & The Line — Saudi Arabia", layout: "imgGrid", img: "images/neom.png",
    bullets: [
      { icon: "fa-flag", text: "A massive <b>futuristic city</b> in northwest Saudi Arabia as part of <b>Saudi Vision 2030</b>." },
      { icon: "fa-brain", text: "<b>AI</b> used in city management; full dependence on <b>renewable energy</b>; zero-emission transportation." },
      { icon: "fa-road", text: "<b>The Line:</b> A 170km linear city with no streets, high-speed rail transport, and mirrored buildings." },
      { icon: "fa-leaf", text: "Designed to reduce pollution and congestion — <b>95% of land preserved for nature</b>." },
      { icon: "fa-wifi", text: "High-speed internet, smart networks, and futuristic urban design throughout." }
    ], notes: "NEOM is one of the most ambitious smart city projects globally. The Line will house 9 million residents in a car-free, zero-emission linear city powered entirely by renewable energy."
  },

  // 21 — New Administrative Capital (NAC)
  {
    badge: "Case Study", title: "New Administrative Capital — Egypt", layout: "imgGrid", img: "images/العاصمة.jpeg",
    bullets: [
      { icon: "fa-flag", text: "<b>Strategic Vision:</b> Developed to reduce overcrowding in Cairo by creating a modern urban environment based on advanced tech and sustainability." },
      { icon: "fa-server", text: "<b>Smart Infrastructure:</b> Features intelligent transportation systems, high-speed internet, smart traffic control, and fully digital government services." },
      { icon: "fa-solar-panel", text: "<b>Sustainability:</b> Heavily relies on renewable energy, particularly solar power, and incorporates massive green spaces." },
      { icon: "fa-shield-halved", text: "<b>Advanced Security:</b> Utilizes a comprehensive network of smart surveillance cameras and centralized AI monitoring technologies." },
      { icon: "fa-lightbulb", text: "<b>Future Readiness:</b> Despite high costs, the NAC embodies Egypt’s national vision for improving quality of life through continuous innovation." }
    ], notes: "The New Administrative Capital is considered one of the most important smart city projects in Egypt. It showcases how a nation can build a massive, tech-driven metropolis from scratch to solve urban overcrowding while prioritizing sustainability and digital governance."
  },

  // 22 — Smart Village Egypt
  {
    badge: "Case Study", title: "Smart Village Egypt — Regional ICT Hub", layout: "imgGrid", img: "images/smart-egypt.webp",
    bullets: [
      { icon: "fa-landmark", text: "<b>Overview & Location:</b> Established in 2001 in Giza, it is Egypt’s first premier technology park and a leading business hub in the MEA region." },
      { icon: "fa-building", text: "<b>The Ecosystem:</b> Hosts over 160 major international and local companies (e.g., Microsoft, Vodafone, Orange, Huawei) alongside key governmental bodies like MCIT and NTRA." },
      { icon: "fa-network-wired", text: "<b>Infrastructure:</b> Built on a state-of-the-art fiber-optic network with high-tier data centers and advanced security systems." },
      { icon: "fa-leaf", text: "<b>Smart Operations:</b> Utilizes Smart Building Management Systems (BMS) for maximum energy efficiency." },
      { icon: "fa-chart-line", text: "<b>Strategic Impact:</b> A perfect model of how technology parks drive economic growth, foster innovation, and attract global investment." }
    ], notes: "Smart Village Egypt is a pioneering example of a specialized tech hub that bridges the gap between government, multinational corporations, and local innovation."
  },

  // 22 — Lusail
  {
    badge: "Case Study", title: "Lusail City — Qatar", layout: "imgGrid", img: "images/lusail.png",
    bullets: [
      { icon: "fa-flag", text: "A smart city <b>north of Doha</b> — gained international fame during the <b>2022 FIFA World Cup</b>." },
      { icon: "fa-bolt", text: "<b>Smart energy and water management</b> with advanced digital infrastructure throughout." },
      { icon: "fa-bus", text: "<b>Smart transportation systems</b> and eco-friendly buildings with modern security & surveillance." },
      { icon: "fa-building", text: "<b>Landmarks:</b> Lusail Stadium, Lusail Marina, modern commercial towers, smart residential districts." },
      { icon: "fa-leaf", text: "Smart infrastructure focused on <b>sustainability</b> and long-term environmental goals." }
    ], notes: "Lusail is Qatar's flagship smart city project, showcasing how smart infrastructure can be integrated from the ground up during a new-build."
  },

  // (Comparison slide was moved up before NEOM)

  // 24 — Chart
  {
    badge: "Interactive Data", title: "Smart City Growth: Data Visualization", layout: "chart",
    notes: "Interactive chart showing: (1) exponential IoT device growth to 75B by 2030, (2) declining carbon emissions, (3) soaring global investment projected at $400B by 2030."
  },

  // 26 — Future
  {
    badge: "Future", title: "The Future: 2030 and Beyond", layout: "imgGrid", img: "images/future.png",
    bullets: [
      { icon: "fa-atom", text: "<b>Quantum computing:</b> City-scale optimization (routing, energy, logistics) in seconds instead of hours." },
      { icon: "fa-car", text: "<b>Level 5 autonomous vehicles:</b> No steering wheel, no pedals — cities redesigned without parking lots." },
      { icon: "fa-globe", text: "<b>Digital twins:</b> Every pipe, wire, vehicle mirrored in a live 3D simulation for planning and prediction." },
      { icon: "fa-tower-broadcast", text: "<b>6G networks (2030s):</b> 1 Tbps — 50× faster than 5G. Holographic communication, AI embedded in the network." },
      { icon: "fa-seedling", text: "<b>Sustainable cities:</b> Net-zero energy districts, circular economy, AI-optimized carbon capture." }
    ], notes: "By 2035 we expect fully autonomous transport, quantum-powered optimization, complete city digital twins, and 6G with 1 Tbps."
  },


  // 28 — Conclusion
  {
    badge: "Conclusion", title: "Conclusion & Questions", layout: "default",
    bullets: [
      { icon: "fa-city", text: "Smart cities represent the <b>future of urban development</b> — improving transportation, energy, security, and public services through advanced technologies." },
      { icon: "fa-scale-balanced", text: "Despite challenges (high costs, privacy, cybersecurity), countries continue investing because of <b>long-term economic and environmental benefits</b>." },
      { icon: "fa-people-group", text: "Technology must serve people — the smartest cities are the most <b>inclusive</b> ones." },
      { icon: "fa-comments", text: "<b>Thank you for your attention — Questions?</b>" }
    ], notes: "In conclusion, smart cities represent the convergence of technology, governance, and human needs. A city is only as smart as its most underserved citizen."
  },

  // 29 — Thank You
  {
    badge: "The End", title: "Thank You For Listening", layout: "hero", img: "images/real_dubai.png",
    subtitle: "We hope you enjoyed the presentation.",
    bullets: [],
    notes: "Final slide."
  }
];
