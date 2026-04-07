import CardList from "./components/CardList/CardList";
import cardsData from "./data";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Мої картки
      </h1>
      <CardList cards={cardsData} />
    </div>
  );
}

export default App;