import { useState } from 'react'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Card from './components/Card'
import Alert from './components/Alert'

export default function App() {
  const [email, setEmail] = useState('')
  const [erro, setErro] = useState('')

  function validar(evento) {
    evento.preventDefault()
    setErro(email.includes('@') ? '' : 'Digite um e-mail válido, com @.')
  }

  return (
    <div className="min-h-screen bg-mist font-sans text-ink">
      <main className="mx-auto max-w-3xl space-y-8 px-5 py-10">
        <header>
          <h1 className="font-display text-4xl font-bold tracking-tight">Biblioteca de Componentes</h1>
          <p className="mt-2 text-ink/70">Button, Badge, Input, Card e Alert feitos com Tailwind e props.</p>
        </header>

        <Card titulo="Button">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button disabled>Desabilitado</Button>
          </div>
        </Card>

        <Card titulo="Badge">
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary">Novo</Badge>
            <Badge variant="success">Ativo</Badge>
            <Badge variant="warning">Pendente</Badge>
            <Badge variant="danger">Cancelado</Badge>
          </div>
        </Card>

        <Card titulo="Input" rodape={<span className="text-sm text-slate-500">Tente enviar sem o @.</span>}>
          <form onSubmit={validar} noValidate className="space-y-3">
            <Input label="E-mail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={erro} />
            <Button type="submit">Validar</Button>
          </form>
        </Card>

        <Card titulo="Alert">
          <div className="space-y-3">
            <Alert variant="success">Cadastro salvo com sucesso.</Alert>
            <Alert variant="error">Não foi possível salvar. Tente novamente.</Alert>
            <Alert variant="warning">Sua sessão vai expirar em 5 minutos.</Alert>
          </div>
        </Card>
      </main>
    </div>
  )
}
