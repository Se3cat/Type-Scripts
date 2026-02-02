import { Link } from "react-router-dom";

export type Course = {
  id: number;
  name: string;
  credit: number;
  category: string;
  teacher: string;
};

type Props = {
  data: Course[];
  onDelete: (id: number) => void;
};

function SubjectList({ data, onDelete }: Props) {
  return (
    <table className="w-full border">
      <thead className="bg-gray-100">
        <tr>
          <th className="border px-2 py-1">ID</th>
          <th className="border px-2 py-1">Name</th>
          <th className="border px-2 py-1">Teacher</th>
          <th className="border px-2 py-1">Action</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td className="border px-2 py-1">{item.id}</td>
            <td className="border px-2 py-1">{item.name}</td>
            <td className="border px-2 py-1">{item.teacher}</td>
            <td className="border px-2 py-1 space-x-2">
              <Link
                to={`/edit/${item.id}`}
                className="text-blue-600"
              >
                Edit
              </Link>
              <button
                onClick={() => onDelete(item.id)}
                className="text-red-600"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}

        {data.length === 0 && (
          <tr>
            <td colSpan={4} className="text-center py-4">
              No data
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default SubjectList;
