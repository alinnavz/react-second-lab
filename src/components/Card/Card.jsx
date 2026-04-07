function Card({ title, description, image }) {
  const handleClick = () => {
    alert(title);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden w-72 flex flex-col transition-transform transform hover:-translate-y-2 hover:scale-105 hover:shadow-2xl duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5 flex flex-col flex-1">
        <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-gray-600 text-sm flex-1">{description}</p>
        <button
          onClick={handleClick}
          className="mt-4 bg-green-500 hover:from-blue-600 hover:to-indigo-600 text-white text-sm font-semibold py-2 px-4 rounded-2xl transition-all duration-300 shadow-md"
        >
          Дізнатися більше
        </button>
      </div>
    </div>
  );
}

export default Card;