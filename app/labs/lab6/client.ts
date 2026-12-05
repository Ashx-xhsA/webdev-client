import axios from "axios";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6_API = `${HTTP_SERVER}/lab6`;
const TODOS_API = `${LAB6_API}/todos`;
const USERS_API = `${LAB6_API}/users`;

// 6.2.1 connection status
export const fetchStatus = async () => {
  const { data } = await axios.get(`${LAB6_API}/status`);
  return data;
};

// 6.2.5 todos
export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
  description?: string;
};
export const findAllTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(TODOS_API);
  return data;
};
export const findCompletedTodos = async (): Promise<Todo[]> => {
  const { data } = await axios.get(`${TODOS_API}?completed=true`);
  return data;
};
export const findTodoById = async (todoId: string): Promise<Todo> => {
  const { data } = await axios.get(`${TODOS_API}/${todoId}`);
  return data;
};
export const createTodo = async (todo: Partial<Todo>): Promise<Todo> => {
  const { data } = await axios.post(TODOS_API, todo);
  return data;
};
export const updateTodo = async (todo: Todo): Promise<Todo> => {
  const { data } = await axios.put(`${TODOS_API}/${todo._id}`, todo);
  return data;
};
export const deleteTodo = async (todoId: string) => {
  const { data } = await axios.delete(`${TODOS_API}/${todoId}`);
  return data;
};

// 6.2.6 users
export const findAllUsers = async () => {
  const { data } = await axios.get(USERS_API);
  return data;
};
export const findUsersByRole = async (role: string) => {
  const { data } = await axios.get(`${USERS_API}?role=${role}`);
  return data;
};
export const findUsersByPartialName = async (name: string) => {
  const { data } = await axios.get(`${USERS_API}?name=${name}`);
  return data;
};
export const findUserById = async (userId: string) => {
  const { data } = await axios.get(`${USERS_API}/${userId}`);
  return data;
};
export const createUser = async (user: any) => {
  const { data } = await axios.post(USERS_API, user);
  return data;
};
export const updateUser = async (user: any) => {
  const { data } = await axios.put(`${USERS_API}/${user._id}`, user);
  return data;
};
export const deleteUser = async (userId: string) => {
  const { data } = await axios.delete(`${USERS_API}/${userId}`);
  return data;
};
