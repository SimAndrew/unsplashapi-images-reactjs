import ThemeToggle from './ThemeToggle.jsx';
import SearchForm from './SearchForm.jsx';
import Gallery from './Gallery.jsx';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useGlobalContext } from './context.jsx';

const App = () => {
	const { isDarkTheme } = useGlobalContext();
	return (
		<main>
			<ThemeToggle />
			<SearchForm />
			<Gallery />
			<ToastContainer
				theme={isDarkTheme ? 'dark' : 'light'}
				position="top-center"
			/>
		</main>
	);
};

export default App;
