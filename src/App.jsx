import { useState, useEffect } from 'react';
import { Download, Plus, Trash2, RotateCcw } from 'lucide-react';
import './App.css';

const DEFAULT_DATA = {
  themeColor: '#2563eb',
  personal: {
    name: 'Sivaranjani M',
    role: 'Web Developer | React.js',
    email: 'sivaranjani@example.com',
    phone: '+91 98765 43210',
    location: 'Chennai, India',
    github: '://github.com',
    linkedin: '://linkedin.com',
    summary:
      'Passionate Web Developer skilled in building responsive user interfaces using React.js, JavaScript, and modern CSS.',
  },
  skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'Git'],
  education: [
    {
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Anna University Affiliated College',
      year: '2023 – 2027',
      score: 'CGPA: 8.5 / 10',
    },
  ],
  projects: [
    {
      title: 'Live Resume Builder',
      tech: 'React.js, CSS3, LocalStorage',
      desc: 'Built an interactive split-screen resume builder with theme customization, auto-save persistence, and one-click PDF export.',
    },
  ],
};

function App() {
  const saved = JSON.parse(localStorage.getItem('resumeData'));

  const [themeColor, setThemeColor] = useState(saved?.themeColor || DEFAULT_DATA.themeColor);
  const [personal, setPersonal] = useState(saved?.personal || DEFAULT_DATA.personal);
  const [skills, setSkills] = useState(saved?.skills || DEFAULT_DATA.skills);
  const [skillInput, setSkillInput] = useState('');
  const [education, setEducation] = useState(saved?.education || DEFAULT_DATA.education);
  const [projects, setProjects] = useState(saved?.projects || DEFAULT_DATA.projects);

  useEffect(() => {
    localStorage.setItem(
      'resumeData',
      JSON.stringify({ themeColor, personal, skills, education, projects })
    );
  }, [themeColor, personal, skills, education, projects]);

  const handleReset = () => {
    if (window.confirm('Reset all fields to default template?')) {
      localStorage.removeItem('resumeData');
      setThemeColor(DEFAULT_DATA.themeColor);
      setPersonal(DEFAULT_DATA.personal);
      setSkills(DEFAULT_DATA.skills);
      setEducation(DEFAULT_DATA.education);
      setProjects(DEFAULT_DATA.projects);
    }
  };

  const handlePersonalChange = (e) => {
    setPersonal({ ...personal, [e.target.name]: e.target.value });
  };

  const addSkill = () => {
    if (skillInput.trim() !== '') {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const addEducation = () => {
    setEducation([...education, { degree: '', institution: '', year: '', score: '' }]);
  };

  const handleEducationChange = (index, field, value) => {
    const updated = [...education];
    updated[index][field] = value;
    setEducation(updated);
  };

  const removeEducation = (index) => {
    setEducation(education.filter((_, i) => i !== index));
  };

  const addProject = () => {
    setProjects([...projects, { title: '', tech: '', desc: '' }]);
  };

  const handleProjectChange = (index, field, value) => {
    const updated = [...projects];
    updated[index][field] = value;
    setProjects(updated);
  };

  const removeProject = (index) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  return (
    <div style={{ '--theme-color': themeColor }}>
      <nav className="navbar">
        <h3>ResumeCraft</h3>
        <div className="nav-actions">
          <span>Theme:</span>
          {['#2563eb', '#059669', '#7c3aed', '#111827'].map((color) => (
            <button
              key={color}
              className="color-btn"
              style={{ background: color }}
              onClick={() => setThemeColor(color)}
            />
          ))}
          <button
            onClick={handleReset}
            style={{
              background: '#374151',
              color: 'white',
              border: 'none',
              padding: '10px 14px',
              borderRadius: '6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '13px',
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
          <button className="download-btn" onClick={() => window.print()}>
            <Download size={16} /> Download PDF
          </button>
        </div>
      </nav>
      <div className="main-container">
        <div className="form-section">
          <h2>Personal Details</h2>
          <div className="input-group">
            <label>Full Name</label>
            <input name="name" value={personal.name} onChange={handlePersonalChange} />
          </div>
          <div className="input-group">
            <label>Target Role</label>
            <input name="role" value={personal.role} onChange={handlePersonalChange} />
          </div>
          <div className="input-group">
            <label>Email</label>
            <input name="email" value={personal.email} onChange={handlePersonalChange} />
          </div>
          <div className="input-group">
            <label>Phone</label>
            <input name="phone" value={personal.phone} onChange={handlePersonalChange} />
          </div>
          <div className="input-group">
            <label>Location</label>
            <input name="location" value={personal.location} onChange={handlePersonalChange} />
          </div>
          <div className="input-group">
            <label>GitHub</label>
            <input name="github" value={personal.github} onChange={handlePersonalChange} />
          </div>
          <div className="input-group">
            <label>LinkedIn</label>
            <input name="linkedin" value={personal.linkedin} onChange={handlePersonalChange} />
          </div>
          <div className="input-group">
            <label>Summary</label>
            <textarea name="summary" rows="3" value={personal.summary} onChange={handlePersonalChange} />
          </div>

          <h2>Skills</h2>
          <div className="input-group" style={{ display: 'flex', gap: '8px' }}>
            <input
              placeholder="Add skill"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addSkill()}
            />
            <button className="add-btn" style={{ marginBottom: 0 }} onClick={addSkill}>Add</button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
            {skills.map((skill, index) => (
              <span key={index} className="skill-tag" style={{ cursor: 'pointer' }} onClick={() => removeSkill(index)}>
                {skill} ×
              </span>
            ))}
          </div>

          <h2>Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="project-box">
              <div className="input-group">
                <label>Degree</label>
                <input value={edu.degree} onChange={(e) => handleEducationChange(index, 'degree', e.target.value)} />
              </div>
              <div className="input-group">
                <label>Institution</label>
                <input value={edu.institution} onChange={(e) => handleEducationChange(index, 'institution', e.target.value)} />
              </div>
              <div className="input-group">
                <label>Year</label>
                <input value={edu.year} onChange={(e) => handleEducationChange(index, 'year', e.target.value)} />
              </div>
              <div className="input-group">
                <label>CGPA / Score</label>
                <input value={edu.score} onChange={(e) => handleEducationChange(index, 'score', e.target.value)} />
              </div>
              {education.length > 1 && (
                <button onClick={() => removeEducation(index)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                  <Trash2 size={12} /> Remove
                </button>
              )}
            </div>
          ))}
          <button className="add-btn" onClick={addEducation}><Plus size={14} /> Add Education</button>

          <h2>Projects</h2>
          {projects.map((proj, index) => (
            <div key={index} className="project-box">
              <div className="input-group">
                <label>Project Title</label>
                <input value={proj.title} onChange={(e) => handleProjectChange(index, 'title', e.target.value)} />
              </div>
              <div className="input-group">
                <label>Tech Stack</label>
                <input value={proj.tech} onChange={(e) => handleProjectChange(index, 'tech', e.target.value)} />
              </div>
              <div className="input-group">
                <label>Description</label>
                <textarea rows="2" value={proj.desc} onChange={(e) => handleProjectChange(index, 'desc', e.target.value)} />
              </div>
              {projects.length > 1 && (
                <button onClick={() => removeProject(index)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                  <Trash2 size={12} /> Remove
                </button>
              )}
            </div>
          ))}
          <button className="add-btn" onClick={addProject}><Plus size={14} /> Add Project</button>
        </div>

        <div className="resume-preview">
          <div className="resume-header">
            <h1>{personal.name || 'Your Name'}</h1>
            <p className="role">{personal.role || 'Your Role'}</p>
            <p className="contact-info">
              {personal.email} | {personal.phone} | {personal.location}
              {personal.github && ` | ${personal.github}`}
              {personal.linkedin && ` | ${personal.linkedin}`}
            </p>
          </div>

          {personal.summary && (
            <div className="resume-section">
              <h3>Summary</h3>
              <p style={{ fontSize: '14px', lineHeight: '1.5' }}>{personal.summary}</p>
            </div>
          )}

          {skills.length > 0 && (
            <div className="resume-section">
              <h3>Technical Skills</h3>
              <div className="skills-list">
                {skills.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div className="resume-section">
              <h3>Projects</h3>
              {projects.map((proj, i) => (
                <div key={i} className="project-item">
                  <h4>
                    {proj.title}{' '}
                    {proj.tech && <span style={{ fontWeight: 'normal', fontSize: '13px', color: '#6b7280' }}>| {proj.tech}</span>}
                  </h4>
                  <p>{proj.desc}</p>
                </div>
              ))}
            </div>
          )}

          {education.length > 0 && (
            <div className="resume-section">
              <h3>Education</h3>
              {education.map((edu, i) => (
                <div key={i} className="project-item">
                  <h4>
                    {edu.degree}{' '}
                    {edu.year && <span style={{ fontWeight: 'normal', fontSize: '13px', color: '#6b7280' }}>({edu.year})</span>}
                  </h4>
                  <p>{edu.institution} {edu.score && `• ${edu.score}`}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
