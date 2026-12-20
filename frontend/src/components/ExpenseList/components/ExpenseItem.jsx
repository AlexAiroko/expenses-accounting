import {
    ExpenseRow,
    ExpenseDate,
    ExpenseTitle,
    Description,
    Amount,
    Actions,
    ErrorMessage,
} from '../styles';
import { useDeleteExpense } from '../../../data/hooks/useExpenses';

export const ExpenseItem = ({ expense }) => {
    const {
        mutate: deleteExpense,
        isPending: isDeletePending,
        isError: isDeleteError,
        error: deleteError,
    } = useDeleteExpense();

    const onDeleteIconClick = () => {
        if (confirm(`Вы действительно хотите удалить расход "${expense.title}"?`)) {
            deleteExpense(expense.id);
        }
    }

    return (
        <ExpenseRow key={expense.id}>
            <ExpenseDate>
                {new Date(expense.created_at).toLocaleString('ru-RU')}
            </ExpenseDate>

            <ExpenseTitle>{expense.title}</ExpenseTitle>

            <Description>
                {expense.description || '—'}
            </Description>

            <Amount>
                {Number(expense.amount).toLocaleString('ru-RU', {
                    style: 'currency',
                    currency: 'RUB',
                })}
            </Amount>

            <Actions>
                {isDeleteError ?(
                    <ErrorMessage>
                        Не удалось удалить: {deleteError.message}
                        <br />
                        Перезагрузите страницу
                    </ErrorMessage>
                ): 
                (
                    <button
                        type="button"
                        onClick={onDeleteIconClick}
                        disabled={isDeletePending}
                    >
                        {isDeletePending ? 'Удаление...' : '🗑️'}
                    </button>
                )}
            </Actions>
        </ExpenseRow>
    );
}
