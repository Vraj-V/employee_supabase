const List = ({ table, onEdit }) => {

  
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <ul className="divide-y divide-slate-200">
        {table.map((record) => (
          <li key={record.id} className="px-5 py-4 hover:bg-teal-50">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-slate-900">{record.employee_name}</p>
                <p className="text-sm text-slate-600">{record.description}</p>
              </div>
              <div className="flex items-center justify-between gap-4">
              <p className="self-start text-sm text-slate-500 sm:self-center sm:text-right">
                Company: <span className="font-medium text-teal-700">{record.company?.company_name ?? 'No company'}</span>
              </p>
                <button type="button" onClick={() => onEdit(record)} className="text-sm font-medium text-teal-700 hover:underline">
                  Edit
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;