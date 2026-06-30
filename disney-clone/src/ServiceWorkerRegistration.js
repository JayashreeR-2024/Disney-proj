export function register() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js')
      .then(() => console.log("SW Registered"))
      .catch(err => console.log("SW Failed", err));
  }
}