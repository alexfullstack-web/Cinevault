import { Row, Col, Form } from 'react-bootstrap'

function FilterPanel({ generos, anos, generoSelecionado, anoSelecionado, onGeneroChange, onAnoChange }) {
  return (
    <Row className="g-2">
      <Col xs={6}>
        <Form.Select value={generoSelecionado} onChange={(e) => onGeneroChange(e.target.value)}>
          <option value="">Todos os gêneros</option>
          {generos.map((genero) => (
            <option key={genero} value={genero}>
              {genero}
            </option>
          ))}
        </Form.Select>
      </Col>
      <Col xs={6}>
        <Form.Select value={anoSelecionado} onChange={(e) => onAnoChange(e.target.value)}>
          <option value="">Todos os anos</option>
          {anos.map((ano) => (
            <option key={ano} value={ano}>
              {ano}
            </option>
          ))}
        </Form.Select>
      </Col>
    </Row>
  )
}

export default FilterPanel
