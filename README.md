# NexusStore - React Native Assignment

## 📱 App Functionality
NexusStore is a complete product catalog mobile app built to demonstrate core React Native capabilities.
- **Product Listing:** Browse products loaded from `DummyJSON` API.
- **Infinite Scrolling:** Automatically loads the next 20 products when reaching the bottom of the list.
- **Search:** Fully functional search bar that queries the API directly and updates results.
- **Detailed View:** Click on any product to view its full details (price, discount, description, stock).
- **Offline Persistence:** Uses Redux-Persist. If you close the app and reopen it, your previously loaded products and last search state are instantly restored without waiting for the network.
- **Lifecycle Management:** Uses React Native's `AppState` API to monitor background/foreground transitions.

## 🚀 How to Run the Project
1. Clone the repository and navigate to the project directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. **For Android:**
   Have an emulator running or device connected, then run:
   ```bash
   npx react-native run-android
   ```
4. **For iOS:**
   ```bash
   cd ios && pod install && cd ..
   npx react-native run-ios
   ```

## 🧠 Key Technical Decisions
- **No Expo, No UI Libs:** Built purely with React Native CLI and core `StyleSheet` as per requirements.
- **Redux Toolkit + Persist:** Chosen over Context API for highly scalable and structured state management. Using `redux-persist` with `AsyncStorage` handles the requirement of data persistence gracefully.
- **RTK AsyncThunks:** Centralizes API logic with loading/error states, separating business logic from UI components.
- **Memoization (`React.memo`):** Applied to `ProductCard` to prevent unnecessary re-renders of the FlatList items during scrolling.

## 🛠 Improvements I'd Make with More Time
- Build a custom hook for the `FlatList` to abstract the pagination logic even further.
- Add offline network detection (`@react-native-community/netinfo`) to show a customized UI when internet goes out, fully relying on persisted data.
- Enhance UI with skeleton loaders instead of basic Activity Indicators.
- E2E testing with Detox or basic Unit Tests with Jest and React Native Testing Library.
