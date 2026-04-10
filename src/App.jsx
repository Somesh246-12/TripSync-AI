import { useState } from 'react';
import Home from './components/Home';
import InputForm from './components/InputForm';
import Loader from './components/Loader';
import Results from './components/Results';
import { generateItinerary } from './data/engine';

const SCREENS = { HOME: 'home', INPUT: 'input', LOADING: 'loading', RESULTS: 'results' };

export default function App() {
  const [screen, setScreen] = useState(SCREENS.HOME);
  const [users, setUsers] = useState(null);
  const [result, setResult] = useState(null);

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

  return (
    <>
      {screen === SCREENS.HOME && <Home onStart={() => setScreen(SCREENS.INPUT)} />}
      {screen === SCREENS.INPUT && <InputForm onGenerate={handleGenerate} />}
      {screen === SCREENS.LOADING && <Loader users={users} />}
      {screen === SCREENS.RESULTS && result && <Results data={result} users={users} onRestart={handleRestart} />}
    </>
  );
}
