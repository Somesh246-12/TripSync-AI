import { useEffect, useState } from 'react';
import Home from './components/Home';
import InputForm from './components/InputForm';
import Loader from './components/Loader';
import Results from './components/Results';
import Login from './components/Login';
import { generateItinerary } from './data/engine';
import { onAuthStateChangedListener } from './firebase.js';

const SCREENS = { LOGIN: 'login', HOME: 'home', INPUT: 'input', LOADING: 'loading', RESULTS: 'results' };

export default function App() {
  const [screen, setScreen] = useState(SCREENS.LOGIN);
  const [user, setUser] = useState(null);
  const [authReady, setAuthReady] = useState(false);
  const [users, setUsers] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((authUser) => {
      setUser(authUser);
      setAuthReady(true);
      if (authUser && screen === SCREENS.LOGIN) {
        setScreen(SCREENS.HOME);
      }
    });

    return unsubscribe;
  }, [screen]);

  const handleGenerate = (userList) => {
    setUsers(userList);
    setScreen(SCREENS.LOADING);
    setTimeout(() => {
      const data = generateItinerary(userList);
      setResult(data);
      setScreen(SCREENS.RESULTS);
    }, 6000);
  };

  const handleRestart = () => {
    setScreen(SCREENS.HOME);
    setUsers(null);
    setResult(null);
  };

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 text-stone-700">
        Loading authentication…
      </div>
    );
  }

  if (!user) {
    return <Login onLogin={() => setScreen(SCREENS.HOME)} />;
  }

  return (
    <>
      {screen === SCREENS.HOME && <Home onStart={() => setScreen(SCREENS.INPUT)} />}
      {screen === SCREENS.INPUT && <InputForm onGenerate={handleGenerate} />}
      {screen === SCREENS.LOADING && <Loader users={users} />}
      {screen === SCREENS.RESULTS && result && <Results data={result} users={users} onRestart={handleRestart} />}
    </>
  );
}
