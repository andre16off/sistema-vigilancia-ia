# 🛡️ Sistema de Vigilancia IA - Industrial Monitor v1.0

Un sistema completo de seguridad Full Stack que utiliza Inteligencia Artificial para la detección de personas en tiempo real. Diseñado con una arquitectura desacoplada y una interfaz de estilo industrial minimalista para monitoreo eficiente.

![Estado del Sistema](https://img.shields.io/badge/ESTADO-ACTIVO-success?style=for-the-badge)
![Licencia](https://img.shields.io/badge/LICENCIA-MIT-blue?style=for-the-badge)

## 🏗️ Arquitectura del Sistema

El proyecto sigue un flujo de datos unidireccional de alto rendimiento:

1.  **SENSOR (Python + YOLOv8):** Captura video, procesa frames con IA y filtra detecciones con >60% de confianza.
2.  **API (Node.js + Express):** Gestiona la recepción de alertas y mantiene la persistencia de datos en JSON.
3.  **DASHBOARD (React + Vite):** Interfaz de usuario reactiva con diseño industrial para visualización de eventos y control de logs.

---

## 🚀 Tecnologías Utilizadas

* **Inteligencia Artificial:** Python 3.x, Ultralytics YOLOv8, OpenCV.
* **Backend:** Node.js, Express, CORS.
* **Frontend:** React 18, Vite, CSS3 Moderno (Variables & Flexbox).
* **Datos:** JSON File System (Persistencia ligera).

---

## ⚙️ Instalación y Uso

### 1. Clonar el repositorio
```bash
git clone [https://github.com/andre16off/sistema-vigilancia-ia.git](https://github.com/andre16off/sistema-vigilancia-ia.git)
cd sistema-vigilancia-ia