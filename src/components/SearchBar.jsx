import { Form } from 'react-bootstrap'

function SearchBar({ value, onChange }) {
  return (
    <Form.Group className="mb-3 mb-md-0">
      <Form.Control
        type="text"
        placeholder="Buscar filme pelo título..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </Form.Group>
  )
}

export default SearchBar
