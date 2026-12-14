import { Provider, useDispatch, useSelector } from 'react-redux'
import Header from './components/Header'
import Produtos from './containers/Produtos'
import { GlobalStyle } from './styles'
import { RootReducer, store } from './store'
import { useGetProdutosQuery } from './services/api'
import { adicionar, favoritar } from './store/reducers/carrinho'

export type Produto = {
  id: number
  nome: string
  preco: number
  imagem: string
}

function ConteudoApp() {
  const dispatch = useDispatch()
  const itensNoCarrinho = useSelector(
    (state: RootReducer) => state.carrinho.itens
  )
  const favoritos = useSelector(
    (state: RootReducer) => state.carrinho.favoritos
  )
  const { data: produtos = [] } = useGetProdutosQuery()

  return (
    <>
      <GlobalStyle />
      <div className="container">
        <Header favoritos={favoritos} itensNoCarrinho={itensNoCarrinho} />
        <Produtos
          produtos={produtos}
          favoritos={favoritos}
          favoritar={(produto) => dispatch(favoritar(produto))}
          adicionarAoCarrinho={(produto) => dispatch(adicionar(produto))}
        />
      </div>
    </>
  )
}

function App() {
  return (
    <Provider store={store}>
      <ConteudoApp />
    </Provider>
  )
}

export default App
