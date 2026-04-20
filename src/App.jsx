import { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { AppProvider } from "./context/AppContext";
import AuthScreen from "./pages/AuthScreen";
import AppLayout from "./components/AppLayout";
import globalStyles from "./styles/globalStyles";

function Root() {
  const { theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  return (
    <>
      <style>{globalStyles}</style>
      <div id="studyflow-root" className={`theme-${theme}`}>
        {user ? <AppLayout /> : <AuthScreen />}
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <Root />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
