import axios from "axios";

const baseUrl = 'http://localhost:3000/todos';

const delay = time => new Promise(r => {
    setTimeout(() => r(), time);
});

export async function getRemoteTodos() {
    const pippo = await axios.get(baseUrl);
    await delay(4000);
    return pippo.data;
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