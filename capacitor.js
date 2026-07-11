// Capacitor stub for web browser compatibility
// When running in Capacitor native platform, the real capacitor.js is injected
// This file ensures no errors when running in a regular browser
window.Capacitor = window.Capacitor || {
  isNativePlatform: () => false,
  getPlatform: () => 'web',
  convertFileSrc: (filePath) => filePath,
  registerPlugin: (name) => ({ [name]: {} })
};
