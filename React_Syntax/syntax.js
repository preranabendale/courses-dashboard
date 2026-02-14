//1️⃣ React Functional Component
function MyComponent() {
  return (
    <div></div>
  );
}
export default MyComponent;

//2️⃣ useState
const [state, setState] = useState(initialValue);

//3️⃣ useEffect
useEffect(() => {
  
});

//4️⃣ useEffect with dependency array
useEffect(() => {
  
}, [dependency]);

//5️⃣ useEffect runs only once
useEffect(() => {
  
}, []);

//6️⃣ Install React Router
   npm install react-router-dom

//7️⃣ Basic Routing Setup
import { BrowserRouter, Routes, Route } from 'react-router-dom';

<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
  </Routes>
</BrowserRouter>

//8️⃣ Navigation using Link
import { Link } from 'react-router-dom';

<Link to="/path">Link Text</Link>

//9️⃣ Get route parameter using useParams
import { useParams } from 'react-router-dom';

const { paramName } = useParams();

//🔟 Conditional rendering using ternary operator
{ condition ? <ComponentIfTrue /> : <ComponentIfFalse /> }