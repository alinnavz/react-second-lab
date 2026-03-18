import React from 'react';
import CardList from './components/CardList/CardList';
import cardsData from './data';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Мої картки</h1>
      <CardList cards={cardsData} />
    </div>
  );
}

export default App;