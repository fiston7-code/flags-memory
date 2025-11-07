import Card from "./card";

export default function CardGrid({ flags, handleFlagClick }) {
  return (
    <ul className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mt-4">
      {flags.map(flag => (
        <li key={flag.name}>
          <Card
            flag={flag.flag}
            name={flag.name}
            onClick={() => handleFlagClick(flag.name)}
          />
        </li>
      ))}
    </ul>
  );
}
