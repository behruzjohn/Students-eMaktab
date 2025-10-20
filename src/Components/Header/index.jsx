import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { Button, Container } from '@mui/material';
import { StyleHeader } from './Header.style';
import AddModale from '../AddModal';
import { useContext, useState } from 'react';
import { ContextAdd } from '../../App';

function Header({ onAddStudent }) {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const [openModal, setOpenModal] = useState(false);
  const { inputValue, setInputValue, setClickedAdd } = useContext(ContextAdd);

  function clickedModals() {
    setClickedAdd(true);
    setOpen(false);
    console.log('Confirm clicked');
  }
  return (
    <>
      <StyleHeader>
        <header style={{ backgroundColor: '#fff' }}>
          <Container maxWidth="lg">
            <nav>
              <h1>Aws 23</h1>
              <ul>
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/result">Results</a>
                </li>
                <li>
                  <a href="/weekly">Weekly results</a>
                </li>
              </ul>
              <div>
                <Button
                  color="primary"
                  variant="contained"
                  onClick={handleOpen}
                  startIcon={<PersonAddIcon />}
                >
                  Add Student
                </Button>
              </div>
            </nav>
          </Container>
        </header>
      </StyleHeader>
      <AddModale
        open={open}
        inputValue={inputValue}
        setInputValue={setInputValue}
        setOpen={setOpen}
        clickedModal={clickedModals}
        onConfirm={() => {
          setClickedAdd(true);
          setOpen(false);
        }}
      ></AddModale>
    </>
  );
}
export default Header;
