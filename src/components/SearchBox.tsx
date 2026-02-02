type Props = {
  value: string;
  onChange: (value: string) => void;
};

function SearchBox({ value, onChange }: Props) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border px-3 py-2 rounded w-1/3"
    />
  );
}

export default SearchBox;
