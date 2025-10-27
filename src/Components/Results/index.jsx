import { Button, Container } from '@mui/material';
import AnalyticsIcons from '@mui/icons-material/Assessment';
import CheckIcon from '@mui/icons-material/Check';
import DangerousIcon from '@mui/icons-material/Dangerous';
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ContextAdd } from '../../App';
import Belgilash from '../BelgilashModal';

const supabase = createClient(
  'https://nhvjugqsdpcmdtdlcfeo.supabase.co/',
  'sb_publishable_ImEUiB8Z_RU7r8SOZDouCQ_HMiLcqYt'
);

function Result() {
  const [students, setStudents] = useState([]);
  const [open, setOpen] = useState(false);
  const [clickdUser, setClickedUser] = useState([]);
  const [type, setType] = useState('');
  const [resultsAll, setAllResults] = useState([]);

  async function getResults() {
    let { data: results, error } = await supabase.from('results').select(`
  _id,
  task_type,
  is_correct,
  date,
  students!fk_student (
    _id,
    name
  )
`);

    if (error) {
      console.log(' Xato:', error);
    } else {
      setAllResults(results);
    }
  }

  useEffect(() => {
    getResults();
    getStudents();
  }, []);

  function clickedModal() {
    setOpen(true);
  }

  async function getStudents() {
    const { data, error } = await supabase.from('students').select('_id, name');

    if (error) {
      console.log(' Xato:', error);
    } else {
      console.log(data);
      setStudents(data);
    }
  }

  const handleMark = (taskType, student) => {
    setType(taskType);
    setClickedUser(student);
    setOpen(true);
  };

  return (
    <Container>
      <div style={{ padding: '20px' }}>
        <h2>Home</h2>

        <table border="1" cellPadding="8" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th></th>
              <th>Ism</th>
              <th>Theory</th>
              <th>Coding</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student._id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>
                  <Button
                    onClick={() => handleMark('theory', student)}
                    size="small"
                    color="success"
                    variant="contained"
                  >
                    Belgilash
                  </Button>
                </td>
                <td>
                  <Button
                    onClick={() => handleMark('coding', student)}
                    size="small"
                    color="success"
                    variant="contained"
                  >
                    Belgilash
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Belgilash
        type={type}
        open={open}
        setOpen={setOpen}
        getResults={getResults}
        clickdUser={clickdUser}
        clickedModal={clickedModal}
      ></Belgilash>
      <div style={{ padding: '20px' }}>
        <h2>Results</h2>

        <table border="1" cellPadding="8" style={{ width: '100%' }}>
          <thead>
            <tr>
              <th></th>
              <th>Ism</th>
              <th>Type</th>
              <th>isCorrect</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {resultsAll.map((item, index) => {
              console.log(item.is_correct);

              return (
                <tr key={item._id}>
                  <td>{index + 1}</td>
                  <td>{item.students?.name}</td>
                  <td>
                    <p>{item.task_type}</p>
                  </td>
                  <td>
                    <p>{item?.is_correct ? 'true' : 'false'}</p>
                  </td>
                  <td>
                    <p>{item.date}</p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Container>
  );
}

export default Result;
