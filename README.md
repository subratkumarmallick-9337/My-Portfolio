
# 🚀 My-Portfolio – Interactive Frontend Developer Portfolio

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
[![Portfolio CI/CD Pipeline](https://github.com/subratkumarmallick-9337/My-Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/subratkumarmallick-9337/My-Portfolio/actions/workflows/deploy.yml)
---

## 📖 Project Overview

My-Portfolio is a modern, responsive, and interactive personal portfolio website developed to showcase my technical skills, projects, professional background, and frontend development capabilities.

The website combines modern frontend technologies, interactive animations, real-time 3D visual effects, and a space-inspired user interface to deliver an engaging digital experience.

---

## 🎯 Project Objectives

- Build a professional personal portfolio.
- Showcase technical skills and development projects.
- Create an engaging and interactive user experience.
- Implement modern animations and 3D visual effects.
- Provide a responsive experience across devices.
- Enable direct communication through a functional contact form.

---

## ✨ Key Features

### 🏠 Interactive Hero Section

- Personalized avatar with interactive 3D-style tilt effects.
- Animated introduction.
- Floating visual elements.
- Space-inspired background.
- Modern and professional layout.

### 👨‍💻 About Me

- Professional introduction.
- Developer background.
- Career interests.
- Technical capabilities.

### 🛠️ Technical Skills

- Frontend development skills.
- Programming languages.
- Development tools and technologies.
- Organized skill presentation.

### 📂 Projects Showcase

- Featured development projects.
- Project descriptions.
- Technology stack information.
- GitHub repository links.
- Live project demonstrations.

### 💼 Experience and Education

- Professional background.
- Academic qualifications.
- Career development journey.

### 🌌 Data Vortex – Cyber Black Hole

- Interactive Three.js visualization.
- 18,000 animated data particles.
- Automatic spiral rotation.
- Custom GLSL shaders.
- Purple, blue, and pink energy effects.
- Mouse-controlled 3D interaction.
- Procedurally generated particle system.

### 🌗 Dark and Light Mode

- Interactive theme switching.
- Modern color schemes.
- Consistent visual presentation.

### 📧 Functional Contact Form

- EmailJS integration.
- Direct email communication.
- Interactive form submission.
- Contact information and social links.

### 📱 Responsive Design

- Desktop-friendly interface.
- Tablet and mobile layouts.
- Responsive navigation.
- Flexible content sections.
- Interactive animations.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Component-based frontend development |
| JavaScript ES6+ | Application logic and interactions |
| HTML5 | Website structure |
| CSS3 | Styling and responsive layouts |
| Tailwind CSS | Utility-based styling |
| Vite | Development server and production build |
| Three.js | Interactive 3D graphics |
| React Three Fiber | React integration with Three.js |
| React Three Drei | 3D utilities and controls |
| GLSL | Custom particle shaders |
| Framer Motion | Interactive animations |
| Lucide React | Modern interface icons |
| React Icons | Technology and social icons |
| React Type Animation | Animated text |
| EmailJS | Contact form email delivery |
| Git | Version control |
| GitHub | Source code hosting |

---

## 📂 Project Structure

```text
My-Portfolio/
├── public/
│   ├── favicon.svg
│   ├── hero-avatar.png
│   └── icons.svg
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   ├── main.jsx
│   ├── Computer.jsx
│   ├── Globe.jsx
│   └── ContactForm.jsx
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🏗️ Application Architecture

```mermaid
flowchart TD
    A[Website Visitor] --> B[React Application]

    B --> C[Navigation]
    B --> D[Hero Section]
    B --> E[About Me]
    B --> F[Technical Skills]
    B --> G[Projects]
    B --> H[Experience and Education]
    B --> I[Contact Section]

    D --> J[Interactive Avatar]
    J --> K[Framer Motion]

    I --> L[Data Vortex]
    L --> M[Three.js]
    M --> N[GLSL Particle Shaders]

    I --> O[Contact Form]
    O --> P[EmailJS]
    P --> Q[Email Delivery]

    B --> R[Theme Management]
    R --> S[Dark and Light Mode]
```

---

## 🚀 Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/subratkumarmallick-9337/My-Portfolio.git
```

### 2. Navigate to the Project Directory

```bash
cd My-Portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local development URL:

```text
http://localhost:5173
```

---

## 📦 Production Build

Generate the production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The production-ready files are generated inside the `dist` directory.

---

## 🌐 Deployment

### Deployment Platform

- GitHub Pages
- GitHub Actions

### Expected Live Portfolio URL

https://subratkumarmallick-9337.github.io/My-Portfolio/

**Deployment Status:** Configuration in progress.

---

## 🔄 CI/CD Pipeline

The planned automated deployment workflow:

```mermaid
flowchart LR
    A[Local Development] --> B[Git Commit]
    B --> C[GitHub Push]
    C --> D[GitHub Actions]
    D --> E[Install Dependencies]
    E --> F[Production Build]
    F --> G[GitHub Pages]
    G --> H[Live Portfolio]
```

---

## 💡 Technical Highlights

- Component-based React architecture.
- Reusable frontend components.
- React Hooks for state management.
- Interactive 3D visualizations.
- Procedural particle generation.
- Custom vertex and fragment shaders.
- Responsive CSS layouts.
- Modern animation techniques.
- Third-party email service integration.
- Vite production build.
- Git-based version control.

---

## 🎓 Learning Outcomes

Through the development of this portfolio, I gained practical experience in:

- Building modern React applications.
- Creating reusable frontend components.
- Designing responsive user interfaces.
- Implementing interactive animations.
- Working with Three.js and React Three Fiber.
- Developing custom GLSL particle effects.
- Integrating external email services.
- Managing application themes.
- Creating production builds.
- Managing source code with Git and GitHub.

---

## 🔮 Future Enhancements

- Advanced accessibility improvements.
- Additional project showcases.
- Performance optimization.
- Search engine optimization.
- Enhanced 3D visual effects.
- Custom domain integration.
- Portfolio visitor analytics.

---

## ⚠️ Current Limitations

- The portfolio is a frontend-based application.
- Contact form delivery depends on EmailJS availability.
- 3D rendering performance may vary across devices.
- The Data Vortex is a creative visualization rather than a scientific black hole simulation.

---

## 👨‍💻 Developer

### Subrat Kumar Mallick

Frontend Developer | React.js | JavaScript | Web Development

- GitHub: [subratkumarmallick-9337](https://github.com/subratkumarmallick-9337)
- Email: [subratkumarmalik1234@gmail.com](mailto:subratkumarmalik1234@gmail.com)
- Location: Bengaluru, Karnataka, India

---

## ⭐ Support

If you like this portfolio, consider giving the repository a star.

---

**Designed and Developed by Subrat Kumar Mallick**

**Build. Create. Innovate. 🚀**
