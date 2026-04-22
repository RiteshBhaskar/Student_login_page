import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [courseForm, setCourseForm] = useState({ course: '' });
  const [passwordForm, setPasswordForm] = useState({ oldPassword: '', newPassword: '' });
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/profile');
        setProfile(res.data);
        setCourseForm({ course: res.data.course || '' });
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const updateCourse = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setError('');
    try {
      const res = await api.put('/update-course', courseForm);
      setProfile(res.data);
      setSuccessMsg('Course updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update course');
    }
  };

  const updatePassword = async (e) => {
    e.preventDefault();
    setSuccessMsg('');
    setError('');
    
    if (!passwordForm.oldPassword || !passwordForm.newPassword) {
      return setError('Please fill in both password fields');
    }
    
    try {
      await api.put('/update-password', passwordForm);
      setSuccessMsg('Password updated successfully!');
      setPasswordForm({ oldPassword: '', newPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password');
    }
  };

  if (loading) {
    return <div className="loader" style={{ width: '40px', height: '40px' }}></div>;
  }

  return (
    <div style={{ width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      <div className="glass-panel" style={{ maxWidth: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ margin: 0, textAlign: 'left' }}>Dashboard</h2>
          <button onClick={handleLogout} className="btn btn-outline" style={{ width: 'auto', padding: '0.5rem 1rem' }}>
            Log Out
          </button>
        </div>
        
        {error && <div className="alert alert-error">{error}</div>}
        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="stat-card">
            <h3>Name</h3>
            <p>{profile?.name}</p>
          </div>
          <div className="stat-card">
            <h3>Email</h3>
            <p style={{ fontSize: '1.1rem', wordBreak: 'break-all' }}>{profile?.email}</p>
          </div>
          <div className="stat-card">
            <h3>Current Course</h3>
            <p>{profile?.course || 'Not Enrolled'}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        <div className="glass-panel" style={{ maxWidth: '100%' }}>
          <h3>Update Course</h3>
          <form onSubmit={updateCourse}>
            <div className="form-group">
              <label>Select New Course</label>
              <input 
                type="text" 
                className="form-control"
                value={courseForm.course}
                onChange={(e) => setCourseForm({ course: e.target.value })}
                placeholder="Data Science, Web Dev, etc."
              />
            </div>
            <button type="submit" className="btn btn-primary">Save Course</button>
          </form>
        </div>

        <div className="glass-panel" style={{ maxWidth: '100%' }}>
          <h3>Change Password</h3>
          <form onSubmit={updatePassword}>
            <div className="form-group">
              <label>Current Password</label>
              <input 
                type="password" 
                className="form-control"
                value={passwordForm.oldPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>New Password</label>
              <input 
                type="password" 
                className="form-control"
                value={passwordForm.newPassword}
                onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              />
            </div>
            <button type="submit" className="btn btn-danger">Update Password</button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
