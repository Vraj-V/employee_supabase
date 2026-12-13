const List = ({ table }) => {

  
  return (
    <div className="px-3">
      <ul>
        {table.map((record) => (
          <li key={record.id} className="mb-3">
            <div className="flex">
                <p>{record.employee_name}</p> : 
                <p>{record.description}</p>
                <p>Comapany: <span> {record.company?.company_name ?? 'No company'}</span></p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default List;