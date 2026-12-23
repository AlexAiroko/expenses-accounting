import { useState } from 'react';
import { useCreateExpense } from '../../data/hooks/useExpenses';
import {
  Form,
  FormTitle,
  Field,
  Label,
  Input,
  Textarea,
  SubmitButton,
} from './styles';
import { ErrorMessage } from '../ExpenseList/styles';

export const ExpenseForm = ({ onClose }) => {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');

    const {
        mutate: createExpense,
        isPending: isCreatePending,
        isError: isCreateError,
        error: createError,
    } = useCreateExpense();

    const onSubmitClick = (event) => {
        event.preventDefault();

        const trimmedTitle = title.trim();

        if (!trimmedTitle) {
            return;
        }

        const numAmount = Number(amount);

        if (!Number.isFinite(numAmount) || numAmount <= 0) {
            return;
        }

        const expense = {
            title,
            amount: numAmount,
            description: description.trim() || null,
        };

        createExpense(expense, {
            onSuccess: () => {
                onClose()
            },
        });
    }

    return (
        <Form onSubmit={onSubmitClick}>
            <FormTitle>Добавить расход</FormTitle>

            <Field>
                <Label htmlFor="title">Название</Label>
                <Input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(event) => {setTitle(event.target.value)}}
                    placeholder="Покупка продуктов"
                    required
                    pattern=".*\S.*"
                    title="Название не может состоять только из пробелов"
                />
            </Field>

            <Field>
                <Label htmlFor="amount">Сумма</Label>
                <Input
                    id="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    placeholder="0.00"
                    required
                />
            </Field>

            <Field>
                <Label htmlFor="description">Описание</Label>
                <Textarea
                    id="description"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Описание"
                    rows="3"
                />
            </Field>

            {isCreateError && (
                <ErrorMessage>
                    Не удалось сохранить расход: {createError.message}
                </ErrorMessage>
            )}

            <SubmitButton type="submit" disabled={isCreatePending}>
                {isCreatePending ? 'Сохранение...' : 'Сохранить'}
            </SubmitButton>
        </Form>
    );
}
