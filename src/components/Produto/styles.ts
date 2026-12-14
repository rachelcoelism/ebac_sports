import styled from 'styled-components'
import { cores } from '../../styles'

export const Produto = styled.div`
  background: linear-gradient(
    180deg,
    ${cores.corSuperficieElevada} 0%,
    ${cores.corSuperficie} 100%
  );
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 22px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
  transition: transform 0.25s ease, border-color 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: ${cores.corBorda};
    box-shadow: 0 18px 38px rgba(0, 0, 0, 0.65), 0 0 22px rgba(229, 9, 20, 0.2);
  }
`

export const Titulo = styled.h3`
  min-height: 54px;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.35;
  color: ${cores.corTexto};
  margin-top: 8px;
`

export const Capa = styled.div`
  position: relative;
  background-color: #ffffff;
  border-radius: 16px;
  padding: 10px;
  overflow: hidden;
  margin-bottom: 10px;

  img {
    display: block;
    width: 100%;
    height: 190px;
    object-fit: contain;
    transition: transform 0.3s ease;
  }

  ${Produto}:hover & img {
    transform: scale(1.04);
  }
`

export const Prices = styled.div`
  margin: 12px 0 14px;
  color: ${cores.corTexto};

  small {
    font-size: 14px;
    text-decoration: line-through;
    margin-right: 8px;
    opacity: 0.7;
  }

  strong {
    font-family: 'Orbitron', sans-serif;
    font-size: 17px;
    font-weight: 700;
    color: #ff4d57;
    letter-spacing: 0.03em;
  }
`

export const Tag = styled.span`
  background-color: ${cores.corPrincipal};
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
`

export const Plataformas = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;

  li {
    background-color: rgba(255, 255, 255, 0.06);
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 11px;
  }
`

export const BtnComprar = styled.button`
  display: block;
  width: 100%;
  background: linear-gradient(
    135deg,
    ${cores.corSecundaria} 0%,
    ${cores.corPrincipal} 100%
  );
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  padding: 11px 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  cursor: pointer;
  color: #ffffff;
  margin-bottom: 8px;
  box-shadow: 0 6px 18px rgba(229, 9, 20, 0.35);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;

  &:last-child {
    margin-bottom: 0;
  }

  &:hover {
    transform: translateY(-1px);
    filter: brightness(1.1);
    box-shadow: 0 8px 24px rgba(229, 9, 20, 0.55);
  }

  &:active {
    transform: translateY(0);
  }
`
