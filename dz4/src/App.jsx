import { useState } from 'react';
import useNameStore from './components/NameStore';

function App() {
  const [value, setValue] = useState('');
  const { names, addName } = useNameStore();

  const handleAdd = (e) => {
    e.preventDefault();
    if (value.trim()) {
      addName(value);
      setValue('');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <form onSubmit={handleAdd}>
        <input 
          value={value} 
          onChange={(e) => setValue(e.target.value)} 
          placeholder="Введите имя"
        />
        <button type="submit">Добавить</button>
      </form>

      <ul>
        {names.map((name, i) => (
          <li key={i}>{name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;