import React from 'react';
import { Form } from 'react-bootstrap';

const SearchQuery = ({ query, setQuery }: { query: string; setQuery: React.Dispatch<React.SetStateAction<string>> }) => {
    // const [query, setQuery] = useState('');
    return (
        <div className="search-query-container">
            <Form onSubmit={(e) => e.preventDefault()}>
                <Form.Group>
                    <h5>Search</h5>
                    <Form.Control
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search..."
                    />
                </Form.Group>
            </Form>
        </div>
    );
};

export default SearchQuery;