import { useState } from 'react';
import { useExpenses } from '../../data/hooks/useExpenses';
import { ExpenseList } from '../ExpenseList';
import { Wrapper, Header, Title, AddButton } from './styles';
import { Modal } from '../common/Modal';
import { ExpenseForm } from '../ExpenseForm';
import { ErrorMessage } from '../ExpenseList/styles';

export const Root = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const {
        data: expenses,
        isLoading: isExpensesLoading,
        isError: isExpensesError,
        error: expensesError,
    } = useExpenses();

    if (isExpensesLoading) {
        return <Wrapper>Загрузка расходов...</Wrapper>;
    }

    if (isExpensesError) {
        return (
            <Wrapper>
                <ErrorMessage>
                    Ошибка: {expensesError.message}
                </ErrorMessage>
            </Wrapper>
        );
    }

    const handleOpenModal = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    return (
        <Wrapper>
            <Header>
            <Title>Учёт расходов</Title>
            <AddButton onClick={handleOpenModal}>
                ＋ Добавить расход
            </AddButton>
            </Header>

            <ExpenseList expenses={expenses} />

            {isModalOpen && (
                <Modal onClose={handleCloseModal}>
                    <ExpenseForm onClose={handleCloseModal}/>
                </Modal>
            )}
        </Wrapper>
    );
}
