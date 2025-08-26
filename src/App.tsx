import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { Input, List, Card, Button, Typography, Space } from "antd";
import type { RootState } from "./app/store";
import { useState } from "react";
import {
  addTodo,
  deleteTodo,
  toggleTodo,
  type Todo,
} from "./features/todos/todoSlice";
import {
  CheckCircleOutlined,
  DeleteOutlined,
  UndoOutlined,
} from "@ant-design/icons";

const App = () => {
  const [inputText, setInputText] = useState<string>("");

  const todo = useSelector((state: RootState) => state.todos.todos);
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (!inputText.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: inputText,
      completed: false,
    };

    dispatch(addTodo(newTodo));
    setInputText("");
  };
  return (
    <Card>
      <List
        header={
          <>
            <Typography.Title level={3}>To Do List</Typography.Title>
            <Space>
              <Input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <Button onClick={handleAddTodo}>Add</Button>
            </Space>
          </>
        }
        dataSource={todo as Todo[]}
        renderItem={(todo) => (
          <List.Item
            actions={[
              <Button
                type="link"
                icon={
                  todo.completed ? <UndoOutlined /> : <CheckCircleOutlined />
                }
                onClick={() => dispatch(toggleTodo(todo.id))}
              />,
              <Button
                type="link"
                icon={<DeleteOutlined />}
                onClick={() => dispatch(deleteTodo(todo.id))}
              />,
            ]}
          >
            <Typography.Text style={{ color: todo.completed ? "gray" : "" }}>
              {todo.text}
            </Typography.Text>
          </List.Item>
        )}
      ></List>
    </Card>
  );
};

export default App;
