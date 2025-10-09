import { toast } from 'react-toastify';

const SearchForm = () => {
	const handleSubmit = (e) => {
		e.preventDefault();

		const searchValue = e.target.elements.search.value;
		if (!searchValue) {
			toast.error('Please enter a search term');
		} else {
			toast.success(`Searching for ${searchValue}`);

			e.target.elements.search.value = '';
		}
	};

	return (
		<section>
			<h1 className="title">unsplash images</h1>

			<form className="search-form" onSubmit={handleSubmit}>
				<input
					type="text"
					className="form-input search-input"
					name="search"
					placeholder="Cat"
				/>
				<button type="submit" className="btn">
					Search
				</button>
			</form>
		</section>
	);
};

export default SearchForm;
