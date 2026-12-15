type SearchFormProps = {
  query: string;
  onSearch: (query: string) => void;
};

const SearchForm = ({ query, onSearch }: SearchFormProps) => {
  function handledSearch(formData: FormData) {
    onSearch(String(formData.get("q").trim()));
  }

  return (
    <search>
      <form action={handledSearch}>
        <div>
          <label htmlFor="q">Buscar por el Titulo</label>
          <input id="q" name="q" type="search" />
        </div>
        <button type="submit"> Buscar </button>
      </form>
    </search>
  );
};

export default SearchForm;
