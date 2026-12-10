# React Project Setup Guide (macOS & Windows)

This guide explains how to set up a React application using **Node.js, npm, NVM and Vite** on macOS and Windows.

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| NVM | Node.js version management |
| Node.js 24 LTS | JavaScript runtime |
| npm | Package manager |
| React | Frontend UI library |
| Vite | Development server and build tool |
| ESLint | Code quality and linting |

## 2. Installation on macOS

### Step 1: Check existing Node.js installation

Open Terminal and execute:

```bash
node --version
npm --version
which node
which npm
```

If Node.js and npm are not installed, continue with the next steps.

### Step 2: Install NVM

Execute:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
```

NVM will be installed under:

```text
~/.nvm
```

### Step 3: Load NVM configuration

The installer configures NVM in `~/.zprofile` for this setup.

Execute:

```bash
source ~/.zprofile
```

Verify:

```bash
nvm --version
```

If NVM is not recognized, close and reopen the terminal and try again.

### Step 4: Install Node.js 24

```bash
nvm install 24
```

Activate Node.js:

```bash
nvm use 24
```

Set it as the default version:

```bash
nvm alias default 24
```

Verify:

```bash
node --version
npm --version
which node
which npm
```

Expected installation location:

```text
~/.nvm/versions/node/v24.x.x/bin/
```

## 3. Installation on Windows

**Note:** Windows uses a separate implementation called NVM for Windows (`nvm-windows`). Do not use the macOS/Linux NVM installation script on Windows.

### Step 1: Install NVM for Windows

Download the installer from:

https://github.com/coreybutler/nvm-windows/releases

Download and execute:

```text
nvm-setup.exe
```

Follow the installation wizard.

Recommended:
- Keep the default NVM installation directory.
- Keep the default Node.js symlink directory.
- Complete the installation.

Close and reopen PowerShell or Command Prompt.

### Step 2: Verify NVM installation

```powershell
nvm version
```

### Step 3: Install Node.js 24

```powershell
nvm install 24
```

Activate the version:

```powershell
nvm use 24
```

Verify:

```powershell
node --version
npm --version
where.exe node
where.exe npm
```

Note: Unlike macOS NVM, NVM for Windows does not use the same `nvm alias default` command. Use `nvm use 24` to activate the version.

## 4. Create a React Project Using Vite

The following steps are the same for macOS and Windows.

### Step 1: Create or navigate to the UI folder

macOS:

```bash
mkdir -p UI
cd UI
```

Windows PowerShell:

```powershell
mkdir UI
cd UI
```

If the UI folder already exists, simply navigate into it.

**Important:** Ensure the folder is empty or does not contain files that you want to preserve.

### Step 2: Create the React application

Execute:

```bash
npm create vite@latest . -- --template react
```

This creates the React project in the current directory.

### Step 3: Select the configuration options

Use the following choices when prompted by Vite:

| Configuration | Selected Option |
|---|---|
| Framework | React |
| Variant | JavaScript |
| Linter | ESLint |
| Vite DevTools | No |
| Install with npm and start now | Yes |

**Why these options?**

- **React:** Frontend UI development using components.
- **JavaScript:** Start without introducing TypeScript complexity.
- **ESLint:** Identifies coding issues and maintains code quality.
- **Vite DevTools:** Skipped because it is optional.
- **npm:** Used to install dependencies and start the application.

### Step 4: Install dependencies

If you selected automatic installation, Vite will install dependencies for you.

Otherwise, execute:

```bash
npm install
```

This installs the packages defined in `package.json` into `node_modules`.

### Step 5: Start the development server

```bash
npm run dev
```

Expected output:

```text
VITE ready

Local: http://localhost:5173/
```

Open the URL in your browser to access your React application.

## 5. React Project Structure

After installation, the project structure will look similar to this:

```text
UI/
│
├── node_modules/
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

### Important files

| File | Responsibility |
|---|---|
| `main.jsx` | React application entry point |
| `App.jsx` | Main React component |
| `App.css` | Application-level styling |
| `index.css` | Global styling |
| `index.html` | HTML entry point |
| `package.json` | Project dependencies and scripts |
| `vite.config.js` | Vite configuration |
| `eslint.config.js` | ESLint configuration |

## 6. Useful Commands

### NVM commands (macOS)

```bash
nvm install 24
nvm use 24
nvm alias default 24
nvm list
nvm current
```

### NVM commands (Windows)

```powershell
nvm install 24
nvm use 24
nvm list
nvm current
```

### React project commands (Both OS)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Create production build
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 7. Environment Isolation and Best Practices

- NVM manages Node.js versions without requiring a system-wide Node.js installation.
- Node.js and npm are managed through NVM.
- React dependencies are installed locally inside the project.
- Avoid using `sudo npm install`.
- Do not install React or Vite globally unless there is a specific requirement.
- Do not commit `node_modules` to Git.
- Commit `package.json` and `package-lock.json` to maintain dependency consistency.
- Use the same Node.js major version across development environments.

## 8. Installation Flow

```text
        Operating System
          /         \
       macOS       Windows
         |             |
        NVM        NVM for Windows
         |             |
         +------+------+
                |
          Node.js 24 LTS
                |
              npm
                |
          Create Vite App
                |
              React
                |
          Install Packages
                |
          npm run dev
                |
       localhost:5173
```

## 9. Final Verification Checklist

Before starting React development, verify the following:

- [ ] NVM installed successfully.
- [ ] Node.js 24 installed and activated.
- [ ] npm available.
- [ ] React project created using Vite.
- [ ] JavaScript variant selected.
- [ ] ESLint selected.
- [ ] Vite DevTools skipped.
- [ ] Dependencies installed.
- [ ] Development server running.
- [ ] React application accessible through `http://localhost:5173/`.

---

**Result:** A basic React application is successfully configured using Vite, with Node.js version management through NVM on macOS and Windows.