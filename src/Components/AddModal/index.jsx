import { ChildCare, LastPage } from '@mui/icons-material';
import { Box, Button, Modal } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useContext, useState } from 'react';
import { StyleModal } from './Modal.style';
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
function AddModale({ open, setOpen, onConfirm }) {
  const { clickedAdd, setClickedAdd, inputValue, setInputValue } =
    useContext(ContextAdd);
  const handleClose = () => setOpen(false);

  function handleConfirm() {
    if (onConfirm) {
      onConfirm(inputValue);
    }
    handleClose();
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
          <h2 id="parent-modal-title">Add Student</h2>
          <div style={{ display: 'flex', gap: '6px' }}>
            <input
              onChange={(e) =>
                setInputValue((prev) => ({
                  ...prev,
                  firstName: e.target.value,
                }))
              }
              style={{ height: '30px', width: '180px' }}
              type="text "
              placeholder="Student firstName..."
            />
            <input
              onChange={(e) =>
                setInputValue((prev) => ({ ...prev, lastName: e.target.value }))
              }
              style={{ height: '30px', width: '180px' }}
              type="text "
              placeholder="Student last Name ..."
            />
          </div>

          <CloseIcon
            fontSize="medium"
            onClick={handleClose}
            style={{
              color: 'black',
              position: 'relative',
              bottom: '125px',
              left: '400px',
            }}
          ></CloseIcon>
          <Button
            onClick={handleConfirm}
            style={{ position: 'relative', left: '290px', top: '20px' }}
            variant="contained"
            color="success"
          >
            Confirm
          </Button>
        </Box>
      </Modal>
    </>
  );
}
export default AddModale;
