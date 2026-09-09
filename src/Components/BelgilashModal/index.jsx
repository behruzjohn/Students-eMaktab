import {
  CheckOutlined,
  ChildCare,
  Close,
  LastPage,
  X,
} from '@mui/icons-material';
import { Box, Button, Modal, Typography } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useState } from 'react';

import { ContextAdd } from '../../App';
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '400px',
  bgcolor: 'background.paper',
  border: '1px solid #000000ff',
  borderRadius: '20px',
  boxShadow: 24,
  p: 4,
};

import { v4 as uuidv4 } from 'uuid';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://nhvjugqsdpcmdtdlcfeo.supabase.co/',
  'sb_publishable_ImEUiB8Z_RU7r8SOZDouCQ_HMiLcqYt'
);

function Belgilash({ open, setOpen, clickdUser, type, getResults }) {
  const [isCorrect, setIsCorrect] = useState(null);
  const [isClickedBtn, setClickedBtn] = useState(false);
  const handleClose = () => {
    setClickedBtn(true);
    setOpen(false);
  };

  async function handleConfirm() {
    if (isCorrect !== null) {
      const { error } = await supabase.from('results').insert([
        {
          _id: uuidv4(),
          date: new Date(),
          task_type: type,
          is_correct: isCorrect,
          student_id: clickdUser._id,
        },
      ]);

      if (error) {
        console.log('Xato:', error);
      } else {
        setOpen(false);
        getResults();
        setIsCorrect(null);
      }
    } else {
      alert("You haven't choose the answer yet!");
    }
  }
  return (
    <>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
      >
        <Box sx={{ ...style, width: '400px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-around',
              }}
            >
              <Typography>
                Name:<strong>{clickdUser?.name}</strong>
              </Typography>
              <Typography>
                Type: <strong>{type}</strong>
              </Typography>
            </div>
            <div style={{ marginLeft: '90px', display: 'flex', gap: '30px' }}>
              <Button
                color="success"
                startIcon={<CheckOutlined />}
                onClick={() => setIsCorrect(true)}
                variant={isCorrect === true ? 'contained' : 'outlined'}
              >
                True
              </Button>
              <Button
                color="error"
                startIcon={<Close />}
                onClick={() => setIsCorrect(false)}
                variant={isCorrect === false ? 'contained' : 'outlined'}
              >
                False
              </Button>
            </div>
          </div>

          <CloseIcon
            fontSize="medium"
            onClick={handleClose}
            style={{
              color: 'black',
              position: 'absolute',
              bottom: '125px',
              left: '400px',
            }}
          ></CloseIcon>
          <Button
            onClick={handleConfirm}
            style={{ position: 'relative', left: '290px', top: '20px' }}
            variant="contained"
            color="secondary"
          >
            Confirm
          </Button>
        </Box>
      </Modal>
    </>
  );
}
export default Belgilash;
