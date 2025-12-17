import 'react-native-gesture-handler';

import AppNavigation from "./src/navigations/Navigation";

import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './src/store/store';
import FlashMessage from 'react-native-flash-message';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
            <AppNavigation />
            <FlashMessage position="top" />
      </PersistGate>
    </Provider>
    
  );
}
