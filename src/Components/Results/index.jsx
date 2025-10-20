import { Container } from '@mui/material';
import AnalyticsIcons from '@mui/icons-material/Assessment';
import CheckIcon from '@mui/icons-material/Check';
import DangerousIcon from '@mui/icons-material/Dangerous';
import { useContext, useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ContextAdd } from '../../App';

const supabase = createClient(
  'https://nhvjugqsdpcmdtdlcfeo.supabase.co/',
  ' sb_publishable_ImEUiB8Z_RU7r8SOZDouCQ_HMiLcqYt'
);

function Result() {
  const { setLoad } = useContext(ContextAdd);
  const [results, setResults] = useState([]);

  useEffect(() => {
    setLoad(true);

    async function fetchResults() {
      const { data, error } = await supabase.from('results').select(`
        _id,
        date,
        task_type,
        is_correct,
        students!fk_student (
          _id,
          name
        )
      `);

      if (error) {
        console.error('Xato:', error);
      } else {
        console.log('Natijalar:', data);
        setResults(data);
        setLoad(false);
      }
    }

    fetchResults();
  }, []);

  const total = results.length;
  const correct = results.filter((student) => student.is_correct).length;
  console.log(correct, total);
  const xato = total - correct;

  return (
    <Container>
      <div style={{ padding: '20px' }}>
        <h2>Natijalar jadvali</h2>

        <table
          className="student-table"
          border="1"
          cellPadding="8"
          style={{ width: '100%' }}
        >
          <thead>
            <tr>
              <th></th>
              <th>Ism</th>
              <th>Theory</th>
              <th>Coding</th>
              <th>Sana</th>
            </tr>
          </thead>
          <tbody>
            {results.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.students?.name}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={item.task_type === 'theory' && item.is_correct}
                  />
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={item.task_type === 'coding' && item.is_correct}
                  />
                </td>
                <td>{new Date(item.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        style={{
          position: 'relative',
          marginBottom: '20px',
          width: '280px',
          left: '850px',

          display: 'flex',

          flexDirection: 'column',
          gap: '13px',
        }}
      >
        <div style={{ backgroundColor: '#FFFB90', width: '280px' }}>
          <nav
            style={{ display: 'flex', alignItems: 'center', padding: '0 20px' }}
          >
            <AnalyticsIcons />
            <h2 style={{ margin: '0 10px' }}>{total}</h2>
            <p>Total vote</p>
          </nav>
        </div>

        <div style={{ backgroundColor: '#7FFFB4', width: '280px' }}>
          <nav
            style={{ display: 'flex', alignItems: 'center', padding: '0 20px' }}
          >
            <CheckIcon />
            <h2 style={{ margin: '0 10px' }}>{correct}</h2>
            <p>Tog'ri topgan</p>
          </nav>
        </div>

        <div style={{ backgroundColor: '#FF626D', width: '280px' }}>
          <nav
            style={{ display: 'flex', alignItems: 'center', padding: '0 20px' }}
          >
            <DangerousIcon />
            <h2 style={{ margin: '0 10px' }}>{xato}</h2>
            <p>Notog'ri topgan</p>
          </nav>
        </div>
      </div>
    </Container>
  );
}

export default Result;
