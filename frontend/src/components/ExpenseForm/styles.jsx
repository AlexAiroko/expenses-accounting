import styled from 'styled-components';

export const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

export const FormTitle = styled.h2`
    font-size: 22px;
    font-weight: 600;
    color: #17233c;
`;

export const Field = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
`;

export const Label = styled.label`
    font-size: 14px;
    font-weight: 500;
`;

export const Input = styled.input`
    padding: 12px;
    border: 1px solid #dce2ec;
    border-radius: 8px;
    background: #fff;
    font-size: 14px;
    outline: none;

    &[type='number']::-webkit-inner-spin-button,
    &[type='number']::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }
    &[type='number'] {
        -moz-appearance: textfield;
        appearance: textfield;
    }
`;

export const Textarea = styled.textarea`
    padding: 12px;
    border: 1px solid #dce2ec;
    border-radius: 8px;
    background: #fff;
    font-size: 14px;
    resize: none;
    outline: none;
`;

export const SubmitButton = styled.button`
    padding: 14px;
    border: none;
    border-radius: 8px;
    background: #5278d9;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;

    &:hover:not(:disabled) {
        background: #3f65c5;
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;
