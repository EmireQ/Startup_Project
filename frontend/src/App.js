import logo from './logo.svg';
import StartupProfileForm from './components/StartupProfile/StartupProfileForm';
import StartupProfileList from './components/StartupProfile/StartupProfileList';

import './App.css'; 

function App() {
  return (
    <div className="App">
      <h2>Startup Dashboard</h2>
      {/* Profile  form */}
      <StartupProfileForm />

      {/* Profile list/show section */}
      <StartupProfileList />
    </div>
  );
}

export default App;
