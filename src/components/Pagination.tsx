type Props = {
  currentPage: number;
  totalPage: number;
  onChange: (page: number) => void;
};

function Pagination({ currentPage, totalPage, onChange }: Props) {
  if (totalPage <= 1) return null;

  return (
    <div className="flex gap-2 justify-center mt-4">
      {Array.from({ length: totalPage }).map((_, i) => (
        <button
          key={i}
          onClick={() => onChange(i + 1)}
          className={`px-3 py-1 border rounded ${
            currentPage === i + 1 ? "bg-blue-600 text-white" : ""
          }`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}

export default Pagination;
