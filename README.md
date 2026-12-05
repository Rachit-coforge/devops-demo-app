# DevOps Demo Application

A lightweight, dependency-free web dashboard built with **HTML5**, **CSS3**, **Vanilla JavaScript**, and **Node.js** for testing the **Autonomous DevOps Agent** GitHub Actions CI/CD pipeline and automated failure detection.

## Project Structure

```text
devops-demo-app/
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
├── build.js
├── .gitignore
├── README.md
└── .github/
    └── workflows/
        └── ci.yml
```

## Prerequisites

### Installing Node.js

1. Download and install **Node.js 22** (or newer LTS) from [nodejs.org](https://nodejs.org/).
2. Verify the installation in your terminal:

```bash
node -v
npm -v
```

## Local Setup & Commands

### 1. Install Dependencies

Run the following command to generate/verify `package-lock.json` and initialize the npm workspace:

```bash
npm install
```

### 2. Build the Application

Validates required assets and JavaScript syntax via `build.js`:

```bash
npm run build
```

Expected output:

```text
Application build successful
```

### 3. Run Tests

Validates JavaScript syntax and verifies that all required application files exist:

```bash
npm test
```

Expected output:

```text
All application tests passed
```

### 4. Preview Locally

Open `index.html` directly in your browser or serve the directory with any static HTTP server (for example, `npx serve .`).

## Pushing to GitHub

1. Initialize a Git repository (if not already initialized) and commit all files:

```bash
git init
git add .
git commit -m "Initial commit: DevOps Demo Application"
```

2. Create a new repository on GitHub, then link and push to `main`:

```bash
git branch -M main
git remote add origin https://github.com/<your-username>/devops-demo-app.git
git push -u origin main
```

## Viewing GitHub Actions Workflow Results

The workflow in `.github/workflows/ci.yml` runs automatically on every push to `main` and can also be triggered manually via **workflow_dispatch**:

1. Open your repository on GitHub.
2. Click the **Actions** tab.
3. Select **CI/CD Pipeline** from the left sidebar.
4. Click the latest workflow run to inspect each step:
   - `Checkout Repository`
   - `Setup Node.js`
   - `Install Dependencies`
   - `Build Application`
   - `Run Tests`
   - `Simulated Deployment`
5. To trigger a run manually, click **Run workflow** -> **Run workflow** on the `main` branch.

## Simulating a Build Failure (Failure Detection Testing)

To test the Autonomous DevOps Agent's failure detection capabilities:

1. Open `build.js`.
2. Uncomment the simulated failure line inside `runBuild()`:

```js
throw new Error("Simulated deployment failure");
```

3. Commit and push the change to `main`:

```bash
git add build.js
git commit -m "test: simulate build failure"
git push origin main
```

4. In GitHub Actions, the **Build Application** step will fail with `Build error: Simulated deployment failure` and exit code `1`, allowing your Autonomous DevOps Agent to detect and diagnose the failure.
5. Re-comment or remove the line when finished to restore a passing build.

