import { Container } from '@mui/material';
import { StyleStudents } from './Students.style';
import AnalyticsIcons from '@mui/icons-material/Assessment';
import CheckIcon from '@mui/icons-material/Check';
import DangerousIcon from '@mui/icons-material/Dangerous';
import { useContext, useEffect, useRef, useState } from 'react';
import { ContextAdd } from '../../App';
import { createClient } from '@supabase/supabase-js';
import { Tune } from '@mui/icons-material';

function StudentsDashboard() {
  const [selected, setSelected] = useState({});
  const [students, setStudents] = useState([]);
  const ref = useRef(null);
  const [checkBoxValue, setcheckBoxValue] = useState([]);
  const { clickedAdd, setClickedAdd, inputValue, setInputValue, setLoad } =
    useContext(ContextAdd);
  const supabase = createClient(
    'https://nhvjugqsdpcmdtdlcfeo.supabase.co/',
    ' sb_publishable_ImEUiB8Z_RU7r8SOZDouCQ_HMiLcqYt'
  );

  useEffect(() => {
    async function fetchStudents() {
      const { data, error } = await supabase.from('students').select('*');
      if (error) console.error(error);
      else setStudents(data);
    }
    fetchStudents();
  }, []);

  function handleCheckboxChange(studentIndex, category, e) {
    const student = students[studentIndex];
    const day = new Date(student.created_at).getDate();
    const nowDay = new Date().getDate();
    const checked = e.target.checked;

    // if (day === nowDay) {
    //   ref.current.disabled = true;
    //   alert('Siz bugun tanladingiz narigi dars tanlesz!');
    // } else {
    setSelected((prev) => ({
      ...prev,
      [studentIndex]: {
        ...prev[studentIndex],
        [category]: checked,
      },
    }));
    // }
  }
  useEffect(() => {
    console.log(selected);
  }, [selected]);

  useEffect(() => {
    if (clickedAdd && inputValue.firstName && inputValue.lastName) {
      const addStudent = async () => {
        const today = new Date();

        const { data, error } = await supabase
          .from('students')
          .insert([
            {
              name: `${inputValue.firstName} ${inputValue.lastName}`,
              phone: '',
              created_at: today,
            },
          ])
          .select();

        if (error) {
          console.log('Xato', error);
        } else {
          setStudents((prev) => [...prev, data[0]]);
        }
      };
      addStudent();
      setClickedAdd(false);
    }
  }, [clickedAdd]);

  async function handleAddStudent(studentIndex, e) {
    setLoad(true);
    const date = new Date();
    const student = students[studentIndex];
    const day = new Date(student.created_at).getDate();
    const nowDay = new Date();
    if (day === nowDay) {
      e.target.disabled = true;
    } else {
      const fields = selected[studentIndex] || { savol: false, mashq: false };

      const dataToInsert = [];

      if (fields.savol) {
        dataToInsert.push({
          student_id: student._id,
          date: date,
          task_type: 'theory',
          is_correct: true,
        });
      }

      if (fields.mashq) {
        dataToInsert.push({
          student_id: student._id,
          date: date,
          task_type: 'coding',
          is_correct: true,
        });
      }

      if (dataToInsert.length === 0) return;

      const { data, error } = await supabase
        .from('results')
        .insert(dataToInsert)
        .select();

      if (error) {
        console.error('Xato', error);
        setLoad(false);
      } else {
        setcheckBoxValue((prev) => [...prev, data]);
        setLoad(false);
      }
    }
  }
  useEffect(() => {
    console.log(checkBoxValue);
  }, [checkBoxValue]);

  useEffect(() => {
    console.log(students);
  }, [students]);

  async function deleteThis(studentIndex) {
    const student = students[studentIndex];
    if (!student) return;

    try {
      await supabase.from('results').delete().eq('student_id', student._id);

      const { error } = await supabase
        .from('students')
        .delete()
        .eq('_id', student._id);

      if (error) {
        console.error('Error:', error);
        return;
      }

      setStudents((prev) =>
        prev.filter((item, index) => index !== studentIndex)
      );
    } catch (err) {
      console.error('Error:', err);
    }
  }

  return (
    <Container maxWidth="lg">
      <div
        style={{
          display: 'flex',
          width: '100%',
          alignItems: 'center',
          marginTop: '10px',
        }}
      >
        <StyleStudents className="students-box">
          <nav>
            <div className="students">
              <table className="student-table">
                <thead>
                  <tr>
                    <th>Students Id</th>
                    <th>Name</th>
                    <th>Savol</th>
                    <th>Mashq</th>
                    <th>Delete Students</th>
                    <th>Confirm</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((item, index) => (
                    <tr key={index}>
                      <td>{index}</td>
                      <td>{item.name}</td>
                      <td>
                        <input
                          checked={selected[index]?.savol || false}
                          onChange={(e) =>
                            handleCheckboxChange(index, 'savol', e)
                          }
                          type="checkbox"
                        />
                      </td>
                      <td>
                        <input
                          checked={selected[index]?.mashq || false}
                          onChange={(e) =>
                            handleCheckboxChange(index, 'mashq', e)
                          }
                          type="checkbox"
                        />
                      </td>
                      <td>
                        <button
                          style={{
                            backgroundColor: 'red',
                            color: '#fff',
                            padding: '20px;',
                            width: '80px',
                            height: '27px',
                            borderRadius: '5px',
                            border: 'none',
                          }}
                          onClick={() => deleteThis(index)}
                          type="submit"
                        >
                          Delete
                        </button>
                      </td>
                      <td>
                        <button
                          ref={ref}
                          onClick={(e) => handleAddStudent(index, e)}
                          style={{
                            backgroundColor: 'greenyellow',
                            padding: '20px;',
                            width: '80px',
                            height: '27px',
                            borderRadius: '5px',
                            border: 'none',
                          }}
                          type="submit"
                        >
                          Tasdiqlash
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </nav>
        </StyleStudents>
      </div>
    </Container>
  );
}

export default StudentsDashboard;
