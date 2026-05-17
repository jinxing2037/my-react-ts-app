/*
 * @Author: Jin Xing
 * @Date: 2020-10-11 21:23:48
 * @LastEditTime: 2021-12-05 15:34:20
 * @LastEditors: Jin Xing
 * @Description:
 */
import React from 'react';
import logo from './logo.svg';
import './App.css';
import i18n from './i18n';
import useForceUpdate from 'use-force-update';
import Topology from './page/index';

function App() {
  const forceUpdate = useForceUpdate();
  const onClickBtn = () => {
    i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh', (err, t) => {
      if (err) return console.log('something went wrong loading', err);
      forceUpdate();
    });
  };
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          {i18n.t('person:photo')}
        </a>
        <button onClick={onClickBtn}>change</button>
      </header> */}
      <Topology></Topology>
    </div>
  );
}

export default App;
