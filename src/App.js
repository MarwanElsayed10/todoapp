import "./App.css";
import TodoList from "./components/TodoList";
import ToastProvider from "./contexts/SnakeBarContext";

// theme
import { createTheme, ThemeProvider } from "@mui/material/styles";

function App() {
  const theme = createTheme({
    typography: {
      fontFamily: "newFont",
    },
    palette: {
      primary: {
        main: "#00baedff",
      },
      secondary: {
        main: "#157ceaeb",
      },
      success: {
        main: "#05b72cff",
      },
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <div
          className="App"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            height: "100vh",
            background: "#00baedff",
          }}
        >
          {/* Todo List */}
          <TodoList />
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
