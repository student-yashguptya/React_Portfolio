import React from 'react';
import styled, { keyframes } from 'styled-components';

const Loader = () => {
  const text = "Portfolio Loading";
  
  return (
    <StyledWrapper>
      <div className="loader-container">
        <div className="loader-wrapper">
          {text.split('').map((char, index) => (
            <span key={index} className="loader-letter" style={{ animationDelay: `${index * 0.1}s` }}>
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
          <div className="loader" />
        </div>
      </div>
    </StyledWrapper>
  );
}

const loaderRotate = keyframes`
  0% {
    transform: rotate(90deg);
    box-shadow:
      0 10px 20px 0 #fff inset,
      0 20px 30px 0 #ad5fff inset,
      0 60px 60px 0 #471eec inset;
  }
  50% {
    transform: rotate(270deg);
    box-shadow:
      0 10px 20px 0 #fff inset,
      0 20px 10px 0 #d60a47 inset,
      0 40px 60px 0 #311e80 inset;
  }
  100% {
    transform: rotate(450deg);
    box-shadow:
      0 10px 20px 0 #fff inset,
      0 20px 30px 0 #ad5fff inset,
      0 60px 60px 0 #471eec inset;
  }
`;

const loaderLetterAnim = keyframes`
  0%,
  100% {
    opacity: 0.4;
    transform: translateY(0);
  }
  20% {
    opacity: 1;
    transform: scale(1.15);
  }
  40% {
    opacity: 0.7;
    transform: translateY(0);
  }
`;

const StyledWrapper = styled.div`
  .loader-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #000;
    z-index: 9999;
  }

  .loader-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    --loader-size: 320px;
    width: var(--loader-size);
    height: var(--loader-size);
    font-family: "Inter", sans-serif;
    font-size: 1.25rem;
    font-weight: 300;
    color: white;
    border-radius: 50%;
    background-color: transparent;
    user-select: none;
    transition: all 0.3s ease;
  }

  @media (max-width: 640px) {
    .loader-wrapper {
      --loader-size: 200px;
      font-size: 0.9rem;
    }
  }

  .loader {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    background-color: transparent;
    box-shadow:
      0 10px 20px 0 #fff inset,
      0 20px 30px 0 #ad5fff inset,
      0 60px 60px 0 #471eec inset;
    animation: ${loaderRotate} 2s linear infinite;
    z-index: 0;
  }

  .loader-letter {
    display: inline-block;
    opacity: 0.4;
    transform: translateY(0);
    animation: ${loaderLetterAnim} 2s infinite;
    z-index: 1;
    border-radius: 50ch;
    border: none;
  }
`;

export default Loader;
