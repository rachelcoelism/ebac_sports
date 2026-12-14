import styled from 'styled-components'
import { cores } from '../../styles'

export const Header = styled.header`
  background: linear-gradient(
    135deg,
    rgba(24, 28, 41, 0.92) 0%,
    rgba(18, 21, 31, 0.96) 65%,
    rgba(229, 9, 20, 0.25) 100%
  );
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid ${cores.corBorda};
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55), 0 0 24px rgba(229, 9, 20, 0.14);
  margin: 48px 0 56px;
  padding: 20px 28px;
  display: flex;
  border-radius: 22px;
  align-items: center;

  h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    flex: 1;
    color: ${cores.corTexto};
    text-shadow: 0 0 16px rgba(229, 9, 20, 0.45);
  }

  div {
    display: flex;
    align-items: center;
    background-color: rgba(9, 10, 15, 0.65);
    padding: 10px 18px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.08);

    img {
      width: 18px;
      margin-right: 8px;
      margin-left: 16px;
      filter: drop-shadow(0 0 6px rgba(229, 9, 20, 0.6));
    }

    span {
      font-size: 14px;
      font-weight: 600;
      color: ${cores.corTexto};
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 14px;
    text-align: center;

    div {
      flex-wrap: wrap;
      justify-content: center;
    }
  }
`
