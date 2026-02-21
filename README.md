# Supermarket App

A full-stack supermarket application with inventory management and POS functionality that works on Android, iOS, and web platforms using React Native and React.

## Features

- Supermarket inventory management system
- Add/remove items from inventory
- Shopping cart functionality
- Real-time stock tracking
- Price calculation
- Cross-platform support (Android, iOS, Web)
- Consistent UI across platforms

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- For mobile development:
  - Android Studio (for Android)
  - Xcode (for iOS, macOS only)

## Getting Started

### Web Version

1. Navigate to the web directory:
   ```bash
   cd web/web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The app will open in your browser at http://localhost:3000

### Mobile Versions (React Native)

1. Install dependencies in the root directory:
   ```bash
   npm install
   ```

2. For Android:
   ```bash
   npm run android
   ```
   Make sure you have an Android emulator running or a physical device connected.

3. For iOS (macOS only):
   ```bash
   npm run ios
   ```
   Make sure you have Xcode installed.

## Functionality

- **Inventory Management**: Add new products with name, price, and quantity
- **Stock Tracking**: Real-time inventory updates when items are added to cart
- **Shopping Cart**: Add/remove items and calculate totals
- **POS Features**: Ready for point-of-sale operations

## Project Structure

- `/`: Main React Native application (mobile)
- `/web/web`: Web version using Create React App
- `/components`: Shared components for both platforms
- `/web/web/src/components`: Web-specific components

## Running Tests

For web version:
```bash
cd web/web
npm test
```

For mobile version:
```bash
npm test
```

## Building for Production

### Web
```bash
cd web/web
npm run build
```

### Android
```bash
npx react-native run-android --variant=release
```

### iOS
```bash
npx react-native run-ios --configuration=Release
```

## Troubleshooting

- If you encounter dependency issues, try cleaning the cache:
  ```bash
  npm start -- --reset-cache
  ```

- For Android issues, make sure your environment variables are set correctly.

- For iOS issues (on macOS), ensure Xcode Command Line Tools are installed:
  ```bash
  xcode-select --install
  ```

## Technologies Used

- React Native: For cross-platform mobile development
- React: For web development
- TypeScript: For type safety
- React Native Web: For sharing components between platforms
- Metro: JavaScript bundler for React Native
- Webpack: Module bundler for web version