import { useState } from 'react';

export default function DashboardPage() {
  const [mode, setMode] = useState('study');

  return (
    <div style={{padding:24}}>
      <h1>YouTube Focus Dashboard</h1>
      <h2>Learning Mode</h2>
      <select value={mode} onChange={(e)=>setMode(e.target.value)}>
        <option value="study">Study Mode</option>
        <option value="research">Research Mode</option>
        <option value="ultra">Ultra Focus Mode</option>
      </select>

      <h2>Analytics Preview</h2>
      <ul>
        <li>Videos Completed: 0</li>
        <li>Focus Score: 0</li>
        <li>Current Streak: 0</li>
      </ul>
    </div>
  );
}
