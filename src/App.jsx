import Dashboard from "./components/Dashboard";
import Counter from "./components/Counter";
import SearchBar from "./components/SearchBar";
import SecretMessage from "./components/SecretMessage";
import TodoList from "./components/TodoList";
import AutoFocusForm from "./components/AutoFocusForm";

function App() {
  return (
    <div >

      <Dashboard />
      <hr />
    
      <Counter />
      <hr />

      <SearchBar />
      <hr />

      <SecretMessage />
      <hr />

      <TodoList />
      <hr />

      <AutoFocusForm />
    </div>
  );
}

export default App;