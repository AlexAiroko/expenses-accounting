import styled from 'styled-components';

export const TableWrap = styled.section`
    border: 1px solid #e3e9f2;
    border-radius: 12px;
    background: #fff;
    font-size: 14px;
`;

export const TableHeader = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 18px 24px;
    background: #edf2f8;
    color: #5c6e8d;
    font-weight: 600;
`;

export const ExpenseRow = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 18px 24px;
    border-bottom: 1px solid #e3e9f2;
    background: #fff;

    &:hover {
        background: #fafbfe;
    }

    &:last-child {
        border-bottom: none;
    }
`;

export const ExpenseDate = styled.div`
    flex: 0 0 200px;
`;

export const ExpenseTitle = styled.div`
    flex: 0 0 180px;
    font-weight: 600;
`;

export const Description = styled.div`
    flex: 1;
    min-width: 100px;
`;

export const Amount = styled.div`
    flex: 0 0 150px;
    text-align: right;
    font-weight: 600;
`;

export const Actions = styled.div`
    flex: 0 0 100px;
    display: flex;
    justify-content: flex-end;
    gap: 7px;
`;

export const EmptyMessage = styled.p`
    padding: 32px;
    text-align: center;
`;

export const ErrorMessage = styled.p`
    color: red;
    font-size: 14px;
`;
