import { useState, useEffect } from 'react';
import { employeeService } from '../services/api'; // Import the Bridge

function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({ firstName: '', lastName: '', email: '' });

    // 1. LOAD DATA (Connects to api.getAll)
    const loadEmployees = async () => {
        try {
            const response = await employeeService.getAll();
            setEmployees(response.data);
        } catch (error) {
            console.error("Connection failed", error);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    // 2. ADD DATA (Connects to api.create)
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await employeeService.create(form);
            setForm({ firstName: '', lastName: '', email: '' });
            loadEmployees(); // Refresh list
        } catch (error) {
            console.error("Save failed", error);
        }
    };

    // 3. DELETE DATA (Connects to api.delete)
    const handleDelete = async (id) => {
        try {
            await employeeService.delete(id);
            loadEmployees();
        } catch (error) {
            console.error("Delete failed", error);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Employee Directory</h1>
            
            {/* Form */}
            <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
                <input placeholder="First Name" value={form.firstName} 
                    onChange={e => setForm({...form, firstName: e.target.value})} required />
                <input placeholder="Last Name" value={form.lastName} 
                    onChange={e => setForm({...form, lastName: e.target.value})} required />
                <input placeholder="Email" value={form.email} 
                    onChange={e => setForm({...form, email: e.target.value})} required />
                <button type="submit">Add</button>
            </form>

            {/* List */}
            <ul>
                {employees.map(emp => (
                    <li key={emp.id}>
                        {emp.firstName} {emp.lastName} ({emp.email})
                        <button onClick={() => handleDelete(emp.id)} style={{marginLeft: '10px', color: 'red'}}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default EmployeeList;