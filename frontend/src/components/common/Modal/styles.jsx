import styled from 'styled-components';

export const Overlay = styled.div`
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(23, 35, 60, 0.45);
`;

export const ModalWindow = styled.div`
    position: relative;
    width: 480px;
    padding: 28px;
    border-radius: 12px;
    background: #fff;
    box-shadow: 0 12px 40px rgba(23, 35, 60, 0.15);
`;

export const CloseButton = styled.button`
    position: absolute;
    top: 12px;
    right: 16px;
    font-size: 24px;
    color: #75849f;
`;
