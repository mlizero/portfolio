// ✏️ FICHIER À ÉDITER : remplace les `images` (déposer les fichiers dans /public/projects/) et passe `isPrivate` à false pour rendre un lien public.
export type Img = { src: string; alt: string; caption?: string };
export type Resource = { label: string; url: string; isPrivate: boolean };
export type Project = {
  id: string; title: string; subtitle: string; category: "iot" | "dev"; kind: "Perso" | "Académique";
  summary: string; context: string; role: string; stack: string[]; features: string[];
  images: Img[]; // ex: { src: "/projects/pot-1.jpg", alt: "Pot connecté", caption: "Câblage ESP32" }
  resources: Resource[];
};
export const projects: Project[] = [
  { id: "pot", title: "Pot de Plante Connecté", subtitle: "Écosystème IoT complet", category: "iot", kind: "Académique",
    summary: "Objet connecté autonome, application mobile de monitoring et site vitrine, conçus de A à Z.",
    context: "Projet de Master sur 2 ans : du cahier des charges au prototype fonctionnel.", role: "Architecture IoT, hardware, mobile, web, gestion de projet",
    stack: ["Arduino", "ESP32", "ESP-Now", "MQTT", "C++", "Figma"],
    features: ["4 à 5 capteurs et pompe à eau autonome", "Écran LCD/OLED sur le pot", "Dashboard temps réel et alertes personnalisées", "Moteur de recommandations", "Cahier des charges, WBS/PBS, matrice de risques, PoC"],
    images: [], resources: [
      { label: "Maquette Figma Mobile", url: "https://www.figma.com/design/kTmOKN3o1MzfzLvIdccWbM/Mobile", isPrivate: true },
      { label: "Maquette Figma Web", url: "https://www.figma.com/design/8XA1eLf51xvfznE4UEiV2A/WEB", isPrivate: true },
      { label: "Documentation Slite", url: "https://gaia-gestion.slite.com/app/docs/pqyEtSiObA7CEI", isPrivate: true }] },
  { id: "tapis-tri", title: "Tapis de Tri Industriel Connecté", subtitle: "IoT / M2M", category: "iot", kind: "Académique",
    summary: "Chaîne de tri automatisée de colis pilotée en temps réel et interfacée avec un ERP.",
    context: "Prototype fonctionnel d'automatisation industrielle.", role: "Intégration hardware, backend de tri, interfaçage ERP",
    stack: ["M5Stack ESP32", "GRBL + GoPlus2", "RFID2", "Servo 180°", "StepMotor", "Arduino", "PlatformIO", "Fritzing", "Dolibarr", "Docker"],
    features: ["Convoyeur, lecteur RFID/NFC et bras robotisé", "Logique de tri en temps réel basée sur les tags NFC", "Interface avec Dolibarr (ERP) dans Docker"],
    images: [], resources: [{ label: "Documentation Slite", url: "https://gaia-gestion.slite.com/app/docs/IbSg8FH_xdmDG1", isPrivate: true }] },
  { id: "lora", title: "Monitoring Météo LoRa", subtitle: "Réseau longue portée autonome", category: "iot", kind: "Académique",
    summary: "Réseau étendu et autonome pour surveiller l'environnement en zone rurale.",
    context: "Transformer des capteurs Wi-Fi courte portée en réseau LoRa longue portée.", role: "Architecture réseau, configuration émetteur/passerelle",
    stack: ["LoRa", "Meshtastic", "LILYGO T-Beam V1.2", "HTIT-WB32LA", "BME280", "GP2Y1010AU0F", "INMP441"],
    features: ["Capteur de poussière, température/humidité/altitude, micro", "Émetteur ESP32 LoRa et passerelle réceptrice"],
    images: [], resources: [{ label: "Documentation Slite", url: "https://amsy84600.slite.com/app/channels/XQkvVka68yZAnj", isPrivate: true }] },
  { id: "tapis-edu", title: "Tapis Éducatif Interactif", subtitle: "IoT & AR/VR", category: "iot", kind: "Académique",
    summary: "Un tapis de jeu où remplir une poubelle déclenche des événements dans un monde virtuel en réalité augmentée.",
    context: "Apprendre la gestion des déchets de façon ludique.", role: "Capteurs Arduino, intégration Unity/AR",
    stack: ["Arduino", "Unity", "AR"], features: ["Capteurs physiques couplés à Unity", "Événements temps réel dans l'environnement AR"],
    images: [], resources: [
      { label: "Documentation Slite", url: "https://amsy84600.slite.com/app/channels/OqFFhfUe_GA7W2", isPrivate: true },
      { label: "Présentation Canva", url: "https://www.canva.com/design/DAGKcWyVlJY/FrobLC5N_pZXhfDFab3GPA/edit", isPrivate: true }] },
  { id: "gaku", title: "Gaku", subtitle: "App desktop d'apprentissage du japonais", category: "dev", kind: "Perso",
    summary: "Application multi-profils avec exercices à trous générés par IA et répétition espacée.",
    context: "Projet personnel pour apprendre le japonais.", role: "Conception et développement complets",
    stack: ["Python", "PyQt6", "SQLite (WAL)", "Gemini API", "kanjiapi.dev", "TTS"],
    features: ["Mode sombre et animations", "Exercices contextuels générés par Gemini", "Répétition espacée (SRS)", "Statistiques avancées (heatmap)", "Import/export CSV, Excel, JSON"],
    images: [], resources: [{ label: "Code source", url: "https://github.com/mlizero", isPrivate: false }] },
  { id: "globe", title: "Globe Explorateur", subtitle: "App web 3D interactive", category: "dev", kind: "Perso",
    summary: "Explore un globe low-poly, déplace un avatar et plante des drapeaux dans ton carnet de voyage.",
    context: "Projet personnel autour de la 3D web et de la géographie.", role: "Conception et développement complets",
    stack: ["React", "Three.js", "React Three Fiber", "Drei", "GeoJSON"],
    features: ["Globe généré à partir de GeoJSON", "Détection de collisions terre/océan", "Avatar au clavier (ZQSD) : personnage au sol, chaloupe sur l'eau", "Drapeaux 3D orientés selon la normale du globe", "Carnet de voyage par pays"],
    images: [], resources: [{ label: "Code source", url: "https://github.com/mlizero", isPrivate: false }] },
  { id: "immo", title: "Analyse de Données Immobilières", subtitle: "Data / ETL", category: "dev", kind: "Académique",
    summary: "Collecte et nettoyage de données massives, et dashboard interactif sur les ventes en France.",
    context: "Plateforme d'analyse des ventes immobilières.", role: "ETL, backend, frontend",
    stack: ["Python", "ETL", "Scraping", "API", "Web"], features: ["Scraping et API", "Filtres dynamiques", "Graphiques interactifs"], images: [], resources: [] },
  { id: "crypto", title: "Dashboard Crypto", subtitle: "Web / UI", category: "dev", kind: "Académique",
    summary: "Agrégation de données crypto via API et scraping, visualisées sous Grafana.",
    context: "Projet de visualisation de données.", role: "UI/UX, agrégation de données",
    stack: ["Figma", "API", "Scraping", "Grafana"], features: ["Maquette Figma", "Panels Grafana"], images: [],
    resources: [{ label: "Maquette Figma", url: "https://www.figma.com/design/8IeH651M1qXuLSqJDHqvHV/Untitled", isPrivate: true }] },
  { id: "pointage", title: "App Mobile de Pointage", subtitle: "UI/UX", category: "dev", kind: "Académique",
    summary: "Conception et design UI/UX complet d'une application mobile de pointage.",
    context: "Projet d'équipe : j'ai pris en charge la partie design.", role: "UI/UX designer",
    stack: ["Figma"], features: ["Parcours utilisateur", "Écrans mobiles"], images: [],
    resources: [{ label: "Maquette Figma", url: "https://www.figma.com/design/hRLGcB72nuct3NBwGC7ird/Untitled", isPrivate: true }] },
];
