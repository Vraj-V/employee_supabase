import { useRef, useState } from 'react';
import { supabase } from '../config/supabaseClient';
import toast from 'react-hot-toast';

const input = 'mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600';

const Form = ({ employee, onSaved, onCancel }) => {
  const [values, setValues] = useState({
    employee_name: employee?.employee_name ?? '',
    description: employee?.description ?? '',
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  // remembers the id, so retrying after a failed company save doesn't create a duplicate
  const idRef = useRef(employee?.id);

  const handleChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const row = {
        employee_name: values.employee_name.trim(),
        description: values.description.trim(),
      };
    //   const query = idRef.current
    //     ? supabase.from('employee').update(row).eq('id', idRef.current)
    //     : supabase.from('employee').insert(row);

    const query = idRef.currrent ? supabase.from('employee').update(row).eq('id',idRef.current):
                        supabase.from('employee').insert(row);
      const { data, error } = await query.select().single();
      if (error) {
        throw error
        toast.error("Fail to Submit.")
      };
      idRef.current = data.id;

    //   const company_name = values.company_name.trim();
    //   if (company_name) {
    //     const { error: companyError } = await supabase
    //       .from('company')
    //       .upsert({ company_id: data.id, company_name }, { onConflict: 'company_id' });
    //     if (companyError) throw companyError;
    //   }
      toast.success("Submitted.")
      await onSaved();
    } catch (err) {
      setMessage(`Could not save: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-4 rounded-lg border border-slate-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-slate-900">{employee ? 'Edit employee' : 'Add employee'}</h2>

      <label className="block text-sm text-slate-700">
        Name
        <input name="employee_name" value={values.employee_name} onChange={handleChange} required className={input} />
      </label>
      <label className="block text-sm text-slate-700">
        Description
        <textarea name="description" value={values.description} onChange={handleChange} rows={3} className={input} />
      </label>
      

      {message && <p role="alert" className="text-sm text-red-600">{message}</p>}

      <div className="flex gap-2">
        <button type="submit" disabled={saving} className="rounded-md bg-teal-700 px-4 py-2 text-white hover:bg-teal-800 disabled:opacity-50">
          {saving ? 'Saving...' : employee ? 'Save changes' : 'Add employee'}
        </button>
        {employee && (
          <button type="button" onClick={onCancel} disabled={saving} className="rounded-md border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default Form;