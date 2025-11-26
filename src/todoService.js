import axios from "axios";

const baseUrl = 'http://localhost:3000/todos';

export async function getRemoteTodos() {
    const res = await axios.get(baseUrl);
    return res.data;
}

export async function addRemoteTodo(text) {
    const res = await axios.post(baseUrl, {text, done: false});
    return res.data;
}

export async function editRemoteTodo(todo) {
    const res = await axios.put(`${baseUrl}/${todo.id}`, todo);
    return res.data;
}


export async function deleteRemoteTodo(todo) {
    await axios.delete(`${baseUrl}/${todo.id}`);
}