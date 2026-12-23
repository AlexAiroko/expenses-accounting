import styled from 'styled-components';

export const Wrapper = styled.main`
    width: 65%;
    margin: 0 auto;
    padding: 28px 0;
`;

export const Header = styled.header`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 32px;
`;

export const Title = styled.h1`
    font-size: 24px;
    font-weight: 700;
`;

export const AddButton = styled.button`
    padding: 12px 18px;
    border-radius: 8px;
    background: #3478f6;
    color: #fff;
    font-size: 16px;
    font-weight: 600;

    &:hover {
        background: #2563d9;
    }
`;
