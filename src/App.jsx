import  { useState, useEffect, useReducer, useCallback } from 'react';
import { FirebaseProvider, useApp } from './context/AppContext';
import Sidebar from './components/common/Sidebar';
import Dashboard from './pages/Dashboard';
import IndicatorsManager from './pages/IndicatorsManager';
import SelfStudyUpload from './pages/SelfStudyUpload';
import Profile from './pages/Profile';
import { initialIndicators } from './utils/constants';
import {  doc, onSnapshot, setDoc } from 'firebase/firestore';

// Reducer for indicators state management
const indicatorReducer = (state, action) => {
  switch (action.type) {
    case 'SET_INDICATORS':
      return action.payload;
    case 'UPDATE_ACTUAL':
      return state.map(ind =>
        ind.id === action.payload.id ? { ...ind, actual: action.payload.actual, status: action.payload.status } : ind
      );
    default:
      return state;
  }
};

// Main System Component
const MousherSystem = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [filterLevel, setFilterLevel] = useState('All');
  const { db, isAuthReady, userId, appId } = useApp();
  const [indicators, dispatch] = useReducer(indicatorReducer, initialIndicators);

  const collectionPath = `artifacts/${appId}/public/data/accreditation_data`;

  // Data Fetching (Real-time Listener)
  useEffect(() => {
    if (!db || !isAuthReady) return;

    const docRef = doc(db, collectionPath, 'currentIndicators');

    const unsubscribe = onSnapshot(docRef, (docSnapshot) => {
      if (docSnapshot.exists()) {
        const data = docSnapshot.data();
        if (data.indicators) {
          dispatch({ type: 'SET_INDICATORS', payload: data.indicators });
        }
      } else {
        console.log("No indicator data found. Initializing with mock data.");
        saveIndicators(initialIndicators);
      }
    }, (error) => {
      console.error("Error fetching indicators from Firestore:", error);
    });

    return () => unsubscribe();
  }, [db, isAuthReady, appId]);

  // Data Saving Function
  const saveIndicators = useCallback(async (dataToSave) => {
    if (!db) return;
    try {
      const docRef = doc(db, collectionPath, 'currentIndicators');
      await setDoc(docRef, { indicators: dataToSave });
      console.log("Indicators saved/updated successfully in Firestore.");
    } catch (error) {
      console.error("Error saving indicators to Firestore:", error);
    }
  }, [db, appId]);

  const renderContent = () => {
    const props = { indicators, dispatch, saveIndicators, filterLevel, setFilterLevel, userId };

    switch (activePage) {
      case 'dashboard':
        return <Dashboard {...props} />;
      case 'indicators':
        return <IndicatorsManager {...props} />;
      case 'selfStudy':
        return <SelfStudyUpload />;
      case 'profile':
        return <Profile userId={userId} />;
      default:
        return <Dashboard {...props} />;
    }
  };

  if (!isAuthReady) {
    return (
        <div className="flex h-screen w-full bg-gray-50 text-right font-sans" dir="rtl">
            <Sidebar activePage={activePage} setPage={setActivePage} />

            <main className="flex-1">
                {renderContent()}
            </main>
        </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-gray-50 text-right font-sans" dir="rtl">
      <Sidebar activePage={activePage} setPage={setActivePage} />

      <main className="grow overflow-y-auto overflow-x-hidden w-fit">
        <div className="max-w-7xl mx-auto px-4">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

// Root App Component
const App = () => {
  return (
    <FirebaseProvider>
      <MousherSystem />
    </FirebaseProvider>
  );
};

export default App;
