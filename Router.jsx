import { Route, Routes } from 'react-router-dom';
import Result from './src/Components/Results';
import StudentsDashboard from './src/Components/Students';
import Weekly from './src/Components/Weekly';

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Result />} />
      <Route path="/students" element={<StudentsDashboard />} />
      <Route path="/weekly" element={<Weekly />} />
    </Routes>
  );
}
export default Router;
