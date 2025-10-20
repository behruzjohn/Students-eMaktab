import { Container } from '@mui/material';
import { createClient } from '@supabase/supabase-js';
import { useContext, useEffect, useState } from 'react';
import { ContextAdd } from '../../App';

function Weekly() {
  const [weekly, setWeekly] = useState([]);
  const supabase = createClient(
    'https://nhvjugqsdpcmdtdlcfeo.supabase.co/',
    ' sb_publishable_ImEUiB8Z_RU7r8SOZDouCQ_HMiLcqYt'
  );
  const { setLoad } = useContext(ContextAdd);
  useEffect(() => {
    setLoad(true);
    async function getWeekly() {
      const today = new Date();
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(today.getDate() - 7);

      const { data: weekly_summary_with_names, error } = await supabase
        .from('weekly_summary_with_names')
        .select('*')
        .gte('date', sevenDaysAgo.toISOString())
        .lte('date', today.toISOString())
        .order('date', { ascending: true });
      if (error) console.log(error);
      else {
        setWeekly(weekly_summary_with_names);
        setLoad(false);
      }
    }
    getWeekly();
  }, []);
  useEffect(() => {
    console.log(weekly);
  }, [weekly]);
  return (
    <Container>
      <div style={{ padding: '20px' }}>
        <h2>Haftalik natijalar jadvali</h2>

        <table
          className="student-table"
          border="1"
          cellPadding="5"
          style={{ width: '100%' }}
        >
          <thead>
            <tr>
              <th></th>
              <th>Ism</th>
              <th style={{ backgroundColor: 'green', color: '#fff' }}>
                Corects
              </th>
              <th style={{ backgroundColor: 'red', color: '#fff' }}>
                Mistakes
              </th>
            </tr>
          </thead>
          <tbody>
            {weekly.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <p>{item.corrects}</p>
                </td>
                <td>
                  <p style={{ display: 'flex', justifyContent: 'center' }}>
                    {item.mistakes}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Container>
  );
}
export default Weekly;
