import { Article } from '../Article'

const articles = [
  {
    href: 'https://dev.to/jairocket/o-problema-da-dupla-escrita-3ceg',
    title: 'O Problema da Dupla Escrita',
  },
  {
    href: 'https://dev.to/jairocket/comecando-com-jest-e-react-testing-library-10ck',
    title: 'Começando com Jest e React Testing Library',
  },
  {
    href: 'https://dev.to/jairocket/autenticacoes-usando-jwt-3627',
    title: 'Autenticações com JavaScript Web Tokens',
  },
]

export function Articles() {
  return (
    <ul>
      {articles.map(({ href, title }) => (
        <Article key={href} href={href} title={title} />
      ))}
    </ul>
  )
}
