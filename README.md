# Fylo Frontend (Fynsec)

This is the frontend repository for the Fylo/Fynsec application, built with React, Vite, Tailwind CSS, and Framer Motion.

## 🚀 How to Run the Project Locally

Follow these steps to clone, setup, and run the project on your local machine.

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.
Since this project uses `pnpm` (indicated by `pnpm-lock.yaml`), it's recommended to use it, but `npm` works just fine too.

### 2. Clone the Repository
Open your terminal and clone the repository using the following command:
```bash
git clone https://github.com/aaradhya7/fylofrontend2.git
cd fylofrontend2
```

### 3. Install Dependencies
You need to download all the necessary packages for the project to run.
Run one of the following commands depending on your package manager:
```bash
# If using npm
npm install

# If using pnpm
pnpm install

# If using yarn
yarn install
```

### 4. Start the Development Server
Once all the dependencies are successfully installed, you can start the development server:
```bash
# If using npm
npm run dev

# If using pnpm
pnpm dev

# If using yarn
yarn dev
```
The terminal will provide a local host URL (typically `http://localhost:5173/`). Open this URL in your web browser to view the application!

---

## 📂 Folder Structure

Here is an overview of the project's folder structure to help you navigate:

```text
fylo-frontend2/
├── public/                 # Static assets that don't need compilation
├── src/                    # The main source code for the application
│   ├── assets/             # Images, icons, and other media files
│   ├── components/         # Reusable React components (UI elements, layout parts)
│   │   ├── common/         # Generic components (Toast, Modal, Buttons)
│   │   └── Fynsec/         # Domain-specific components for the Fynsec app features
│   ├── context/            # React Context files (AuthContext, TransferContext) for state management
│   ├── hooks/              # Custom React hooks (useMousePosition, useScrollProgress)
│   ├── pages/              # Full page components representing different routes (Login, Signup, Home)
│   ├── styles/             # Global CSS stylesheets (fylo.css, tailwind base)
│   ├── App.tsx             # The root application component with primary routing
│   ├── main.tsx            # The entry point that mounts the React app to the DOM
│   └── vite-env.d.ts       # TypeScript declarations for Vite
├── .gitignore              # Specifies files ignored by git (like node_modules, .env)
├── package.json            # Lists dependencies, scripts, and project metadata
├── postcss.config.js       # Configuration for PostCSS (used by Tailwind)
├── tailwind.config.js      # Configuration for Tailwind CSS themes and plugins
├── tsconfig.json           # TypeScript compiler configuration
└── vite.config.ts          # Configuration for the Vite bundler
```

### Key Libraries Used:
- **React & React Router DOM**: For building the UI and navigating between pages.
- **Tailwind CSS**: For utility-first rapid styling.
- **Framer Motion & GSAP**: For smooth and complex animations.
- **Lucide React & React Icons**: For SVG iconography.
