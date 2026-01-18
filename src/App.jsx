import { createContext, useContext, useState, useEffect } from 'react';
import './App.css';

const Translator = createContext();

function UserData() {
  const context = useContext(Translator);
  const { lang } = context;

  return (
    <div>
      <p>{lang == 'ru' ? 'Привет' : 'Hello'}</p>
    </div>
  )
}

function Translate() {
  const langObj = useContext(Translator)

  return <button onClick={()=>{
    langObj.setLang(
      langObj.lang === 'ru' ? 'en' : 'ru'
    )
  }}>перевести</button>


}

function App() {

  const [lang, setLang] = useState('ru')
  const langObj = {
    lang: lang,
    setLang: setLang
  }


  return (
    <div className={lang}>
      <Translator.Provider value={langObj}>
        <UserData></UserData>
        <Translate></Translate>
      </Translator.Provider>
    </div>
  );
}

export default App;