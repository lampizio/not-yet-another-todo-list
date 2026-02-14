import Field from './Field'

const SearchTaskForm = (props) => {
    const {
        searchQuery,
        setSearchQuery,
    } = props;

    return (
        <form className="todo__form" onSubmit={(event) => event.preventDefault()}>
            <Field 
                className="todo__field" 
                id="search-task" 
                label="Search task" 
                type="search"
                onInput={({ target }) => setSearchQuery(target.value)}
                value={searchQuery}
            />
                
        </form>
    )
}

export default SearchTaskForm