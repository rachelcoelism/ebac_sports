import { createGlobalStyle } from 'styled-components'

export const cores = {
  corTexto: '#f5f6fa',
  corTextoSecundario: '#a4aab8',
  corFundo: '#090a0f',
  corSuperficie: '#12151f',
  corSuperficieElevada: '#181c29',
  corPrincipal: '#e50914',
  corSecundaria: '#ff2e3b',
  corBorda: 'rgba(229, 9, 20, 0.28)'
}

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    list-style: none;
    box-sizing: border-box;
    font-family: 'Space Grotesk', sans-serif;
    color: ${cores.corTexto};
  }

  body {
    background-color: ${cores.corFundo};
    background-image:
      radial-gradient(circle at 12% 10%, rgba(229, 9, 20, 0.16), transparent 42%),
      radial-gradient(circle at 88% 80%, rgba(255, 46, 59, 0.12), transparent 46%);
    min-height: 100vh;
    padding-bottom: 80px;
  }

  .container {
    max-width: 1024px;
    width: 100%;
    margin: 0 auto;

    @media (max-width: 1024px) {
      max-width: 85%;
    }
  }
`
