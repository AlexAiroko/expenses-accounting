import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ExpenseService } from '../../services/ExpenseService';

export const useExpenses = () => {
    return useQuery({
        queryKey: ['expenses'],
        queryFn: ExpenseService.getAll,
    });
}

export const useCreateExpense = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (expense) => ExpenseService.create(expense),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['expenses'],
            })
        },
    });
}

export const useDeleteExpense = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id) => ExpenseService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['expenses'],
            })
        },
    });
}
