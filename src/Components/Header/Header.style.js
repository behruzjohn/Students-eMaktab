import styled from '@emotion/styled';

export const StyleHeader = styled.header`
  header {
    cursor: pointer;
    width: 100%;
    font-family: cursive;
    background-color: #ffffffff;
    hieght: 40px;
  }

  nav {
    align-items: center;
    display: flex;
    justify-content: space-between;
  }
  ul {
    list-style: none;
    display: flex;
    gap: 50px;
  }
  a {
    text-decoration: none;
    color: black;
  }
`;
