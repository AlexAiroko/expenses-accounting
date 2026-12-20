const API_URL = 'http://localhost:8000';

function request(url, options = {}) {
    return fetch(`${API_URL}${url}`, options)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error: ${response.status}`);
            }

            if (response.status === 204) {
                return null;
            }

            return response.json();
        })
}

export const ExpenseService = {
    getAll: () => {
        return request('/expenses/');
    },

    getById: (id) => {
        return request(`/expenses/${id}`);
    },

    create: (data) => {
        return request('/expenses/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
    },

    delete: (id) => {
        return request(`/expenses/${id}`, {
            method: 'DELETE',
        });
    },
}
