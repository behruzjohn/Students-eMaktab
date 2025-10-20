import styled from '@emotion/styled';
export const StyleStudents = styled.div`
  background-color: #ffffffff;
  width: 100%;
  .user {
    display: flex;
  }
  .id {
    display: flex;
    flex-direction: column;
  }
  .student-table {
    width: 100%;
    border-collapse: collapse;
    text-align: center;
  }

  .student-table th,
  .student-table td {
    border: 1px solid #ccc;
    padding: 10px 15px;
  }
  .results .total {
    display: flex;
  }
`;
