import Card from "../Card/Card";

function CardList({ cards }) {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-5">
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          image={card.image}
        />
      ))}
    </div>
  );
}

export default CardList;