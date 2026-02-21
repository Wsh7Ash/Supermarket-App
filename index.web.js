import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import App from './App';

// Register the App component
AppRegistry.registerComponent(appName, () => App);

// Get the DOM element to render into
const appRoot = document.getElementById('root') || document.getElementById(appName) || document.body;

// Render the App component to the DOM
AppRegistry.runApplication(appName, {
  rootTag: appRoot,
  initialProps: {},
});