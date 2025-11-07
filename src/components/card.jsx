export default function Card({ flag, name, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-gray-800 hover:bg-gray-700 transition transform hover:scale-105 duration-200 rounded-lg shadow-lg p-4 cursor-pointer flex flex-col items-center"
    >
      <img src={flag} alt={name} className="w-20 h-12 object-cover rounded-md mb-2" />
      <span className="text-white font-medium">{name}</span>
    </div>
  );
}
