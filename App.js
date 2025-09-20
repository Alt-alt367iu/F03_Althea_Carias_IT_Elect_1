import React from 'react';
import CounterApp from './Activityty5/CounterApp';
import ColorChangerApp from './Activityty5/ColorChangerApp';

const App = () => {
  return (
    <>
      <CounterApp />
        { <ColorChangerApp />}
        </>
    );
};

export default App;