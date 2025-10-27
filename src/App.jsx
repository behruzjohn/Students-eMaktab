import { createContext, useState } from 'react';
import Header from './Components/Header';
import StudentsDashboard from './Components/Students';
import { Router } from 'react-router-dom';
import Routerr from '../Router';
import '../src/style.css';
export const ContextAdd = createContext(false);
function App() {
  const [load, setLoad] = useState(false);
  const [clickedAdd, setClickedAdd] = useState(false);
  const [inputValue, setInputValue] = useState({ firstName: '', lastName: '' });
  return (
    <>
      <div
        style={{ display: load ? 'flex' : 'none' }}
        id="load"
        className="load"
      >
        <span className="loader"></span>
      </div>
      <ContextAdd.Provider
        value={{
          clickedAdd,
          setClickedAdd,
          inputValue,
          setInputValue,
          setLoad,
        }}
      >
        <Header></Header>
        <Routerr />
      </ContextAdd.Provider>
    </>
  );
}
export default App;
