import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import fs from 'node:fs'
import App from './App'
import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Card from './components/Card'
import Alert from './components/Alert'

test('Button muda as classes pela prop variant e usa primary por padrão', () => {
  render(
    <>
      <Button>Padrão</Button>
      <Button variant="danger">Perigo</Button>
      <Button variant="secondary">Sec</Button>
    </>,
  )
  expect(screen.getByText('Padrão')).toHaveClass('bg-ink')
  expect(screen.getByText('Perigo')).toHaveClass('bg-red-600')
  expect(screen.getByText('Sec')).toHaveClass('bg-slate-200')
})

test('Button repassa onClick, disabled e className extra', async () => {
  const fn = vi.fn()
  render(
    <>
      <Button onClick={fn} className="w-full">Clique</Button>
      <Button onClick={fn} disabled>Off</Button>
    </>,
  )
  await userEvent.click(screen.getByText('Clique'))
  await userEvent.click(screen.getByText('Off'))
  expect(fn).toHaveBeenCalledTimes(1)
  expect(screen.getByText('Clique')).toHaveClass('w-full')
})

test('Badge muda de cor pela variant', () => {
  render(<Badge variant="success">Ativo</Badge>)
  expect(screen.getByText('Ativo')).toHaveClass('bg-green-100', 'text-green-800')
})

test('Input mostra label e, com erro, borda vermelha + mensagem', () => {
  const { rerender } = render(<Input label="Nome" />)
  const campo = screen.getByLabelText('Nome')
  expect(campo).toHaveClass('border-slate-300')
  rerender(<Input label="Nome" error="Campo obrigatório" />)
  expect(campo).toHaveClass('border-red-600')
  expect(campo).toHaveAttribute('aria-invalid', 'true')
  expect(screen.getByText('Campo obrigatório')).toBeInTheDocument()
})

test('Card mostra título, conteúdo e rodapé', () => {
  render(<Card titulo="Meu card" rodape="Rodapé">Conteúdo</Card>)
  expect(screen.getByRole('heading', { name: 'Meu card' })).toBeInTheDocument()
  expect(screen.getByText('Conteúdo')).toBeInTheDocument()
  expect(screen.getByText('Rodapé')).toBeInTheDocument()
})

test.each([
  ['success', 'bg-green-50', 'status'],
  ['error', 'bg-red-50', 'alert'],
  ['warning', 'bg-amber-50', 'alert'],
])('Alert %s muda cores via props', (variant, classe, role) => {
  render(<Alert variant={variant}>Mensagem</Alert>)
  expect(screen.getByRole(role)).toHaveClass(classe)
})

test('App: validação do e-mail usando Input e Button', async () => {
  render(<App />)
  await userEvent.type(screen.getByLabelText('E-mail'), 'abc')
  await userEvent.click(screen.getByRole('button', { name: 'Validar' }))
  expect(screen.getByText(/e-mail válido/i)).toBeInTheDocument()
  await userEvent.type(screen.getByLabelText('E-mail'), '@x.com')
  await userEvent.click(screen.getByRole('button', { name: 'Validar' }))
  expect(screen.queryByText(/e-mail válido/i)).not.toBeInTheDocument()
})

test('configuração: content aponta pra src e index.css/main.jsx têm as diretivas', () => {
  expect(fs.readFileSync('tailwind.config.js', 'utf8')).toMatch(/\.\/src\/\*\*\/\*\.\{js,jsx\}/)
  expect(fs.readFileSync('src/index.css', 'utf8')).toMatch(/@tailwind utilities/)
  expect(fs.readFileSync('src/main.jsx', 'utf8')).toMatch(/import '\.\/index\.css'/)
})
