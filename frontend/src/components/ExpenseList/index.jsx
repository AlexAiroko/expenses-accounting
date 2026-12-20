import {
    TableWrap,
    TableHeader,
    ExpenseDate,
    ExpenseTitle,
    Description,
    Amount,
    Actions,
    EmptyMessage,
} from './styles';

import { ExpenseItem } from './components/ExpenseItem';

export const ExpenseList = ({ expenses }) => {
    if (expenses.length === 0) {
        return (
            <TableWrap>
                <EmptyMessage>Пока расходов нет</EmptyMessage>
            </TableWrap>
        );
    }

    return (
        <TableWrap>
        <TableHeader>
            <ExpenseDate>Дата</ExpenseDate>
            <ExpenseTitle>Название</ExpenseTitle>
            <Description>Описание</Description>
            <Amount>Сумма</Amount>
            <Actions>Действия</Actions>
        </TableHeader>

        {expenses.map((expense) => (
            <ExpenseItem key={expense.id} expense={expense}></ExpenseItem>
        ))}
        </TableWrap>
    );
}
