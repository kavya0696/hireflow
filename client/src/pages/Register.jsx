import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Register = ({ onRegister }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'candidate' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const { data } = await api.post('/api/auth/register', form);
      localStorage.setItem('token', data.token);
      onRegister(data.user);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <section className="auth-page">
      <div className="card auth-card">
        <h2>Create account</h2>
        <form onSubmit={handleSubmit} className="dashboard-form">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" required />
          <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" type="email" required />
          <input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Password" type="password" required />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="candidate">Candidate</option>
            <option value="employer">Employer</option>
          </select>
          <button type="submit">Register</button>
          {error && <p className="error-text">{error}</p>}
        </form>
      </div>
    </section>
  );
};

export default Register;
