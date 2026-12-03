import { createContext, useState } from "react";
import MySnackbar from "../components/SnakeBar";
export const SnakeBarContext = createContext({});

export default function ToastProvider(children) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");

  function showHideToast(message) {
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 3500);
    setMessage(message);
  }
  return (
    <SnakeBarContext.Provider value={{ showHideToast }}>
      {/* Snake Bar */}
      <MySnackbar open={open} message={message} />
      {children.children}
    </SnakeBarContext.Provider>
  );
}
