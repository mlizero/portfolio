export const profile = {
  name: "Mattéo Lizero", email: "matteo.lizero@gmail.com", phone: "07 78 95 32 90", github: "https://github.com/mlizero", linkedin: "#",
};
export const timeline = [
  { period: "Août 2023 – 2025", title: "Développeur Logiciel & Full-Stack .NET (alternance)", place: "ACSEP Software", kind: "dev",
    points: ["Application RH conçue de A à Z en autonomie : besoin, architecture, développement, livraison (C#, .NET, Angular, SQL Server, DevExpress).", "Évolution de logiciels WMS/TMS : nouvelles fonctionnalités, refonte ergonomique, internationalisation, anomalies critiques (C#, .NET, Blazor)."] },
  { period: "2025", title: "MSc Pro 2 Architecte Logiciel, option IoT", place: "Epitech Marseille", kind: "iot", points: ["Projet de Master de 2 ans : pot de plante connecté."] },
  { period: "2023", title: "L3 Informatique, option Apprentissage automatique", place: "Aix-Marseille Université", kind: "dev", points: [] },
  { period: "2019", title: "Bac S SI, spécialité ISN", place: "Lycée", kind: "dev", points: [] },
] as const;
export const skills = [
  { title: "Embarqué & Hardware", kind: "iot", items: ["C++", "Arduino", "LoRa/LoRaWAN", "ESP32", "M5Stack", "LILYGO", "MQTT", "ESP-Now", "Wi-Fi", "BLE", "M2M", "TCP/UDP", "GRBL/GoPlus2", "Capteurs", "PlatformIO", "Fritzing"] },
  { title: "Logiciel & Backend", kind: "dev", items: ["C#", ".NET", "Python", "Java (JavaFX)", "Node.js", "Express.js", "API REST", "ETL/Scraping", "SQL Server", "Oracle", "SQLite"] },
  { title: "Frontend, 3D & UI", kind: "dev", items: ["React", "Angular", "Blazor", "Three.js / R3F", "PyQt6", "DevExpress", "React Native", "Figma"] },
  { title: "Outils & Méthodes", kind: "all", items: ["Git/GitHub", "Docker", "Bash Linux", "JetBrains", "VS Code", "Tesseract.js", "UML", "WBS/PBS", "Agile", "SOLID", "PoC"] },
] as const;
