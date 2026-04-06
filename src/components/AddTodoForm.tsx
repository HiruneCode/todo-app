import { useState } from 'react';

interface AddTodoFormProps {
    onAdd: (text: string) => void;
}

function AddTodoForm({ onAdd }: AddTodoFormProps) {
    const [text, setText] = useState('');
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd(text.trim());
            setText('');
        }
    };
    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Добавить новую задачу..."
                style={{
                    padding: '8px',
                    width: '300px',
                    marginRight: '10px',
                    borderRadius: '4px',
                    border: '1px solid #ddd'
                }}
            />
            <button
                type="submit"
                style={{
                    padding: '8px 16px',
                    background: '#4CAF50',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Добавить
            </button>
        </form>
    );
}
export default AddTodoForm;