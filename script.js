/**
 * Client-side logic for the DevOps Demo Application.
 * Handles runtime metadata display and interactive alert verification.
 */

const APP_CONFIG = {
  name: "DevOps Demo Application",
  version: "v1.0.0",
  environment: "Production (Simulated)",
  status: "Application Running"
};

/**
 * Updates dashboard DOM elements with application configuration and timestamp.
 */
function initializeDashboard() {
  const versionElement = document.getElementById("appVersion");
  const environmentElement = document.getElementById("appEnvironment");
  const statusTextElement = document.getElementById("statusText");
  const lastCheckedElement = document.getElementById("lastChecked");
  const alertButton = document.getElementById("alertButton");

  if (versionElement) {
    versionElement.textContent = APP_CONFIG.version;
  }

  if (environmentElement) {
    environmentElement.textContent = APP_CONFIG.environment;
  }

  if (statusTextElement) {
    statusTextElement.textContent = APP_CONFIG.status;
  }

  if (lastCheckedElement) {
    lastCheckedElement.textContent = new Date().toLocaleTimeString();
  }

  if (alertButton) {
    alertButton.addEventListener("click", handleHealthCheckClick);
  }
}

/**
 * Displays a JavaScript alert confirming the application is responsive.
 */
function handleHealthCheckClick() {
  window.alert(
    `${APP_CONFIG.name} (${APP_CONFIG.version}) is running in ${APP_CONFIG.environment} mode.`
  );
}

document.addEventListener("DOMContentLoaded", initializeDashboard);

