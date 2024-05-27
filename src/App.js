import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";
import Dashboard from "./scenes/dashboard";
import Bar from "./scenes/bar";
import Form from "./scenes/form";
import Line from "./scenes/line";
import Pie from "./scenes/pie";
import FAQ from "./scenes/faq";
import Geography from "./scenes/geography";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Calendar from "./scenes/calendar/calendar";
import RecipeTemplates from "./scenes/RecipeTemplate";
import TagSelection from "./scenes/TagSelection";
import GroupSection from "./scenes/RecipeManager";
import RecipeManager from "./scenes/RecipeManager";
import RecipeLoad from "./scenes/RecipeLoad";
import RecipeTest from "./scenes/RecipeTest";
import RecipeManager1 from "./scenes/RecipeManager/RecipeManager";
import { useDispatch } from "react-redux";
import { AddMainMenu } from "./Features/RecipeSlice";


function App() {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  const dispatch = useDispatch();
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    let menu = '';

    switch (path) {
      case '/':
        menu = 'Dashboard';
        break;
      case '/TagSelection':
        menu = 'Tag Selection';
        break;
      case '/RecipeManagement':
        menu = 'Recipe Management';
        break;
      case '/RecipeTemplates':
        menu = 'Recipe Templates';
        break;
      case '/LoadRecipe':
        menu = 'Load Recipe';
        break;
      case '/TestRecipe':
        menu = 'Test Recipe';
        break;
      default:
        menu = 'Dashboard';
        break;
    }

    dispatch(AddMainMenu(menu));
  }, [location, dispatch]);
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <Sidebar isSidebar={isSidebar} />
          <hr/>
          <main className="content">
            <Topbar setIsSidebar={setIsSidebar} />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/TagSelection" element={<TagSelection />} />
              <Route path="/RecipeManagement" element={<RecipeManager1 />} />
              <Route path="/RecipeTemplates" element={<RecipeTemplates />} />
              <Route path="/LoadRecipe" element={<RecipeLoad />} />
              <Route path="/TestRecipe" element={<RecipeTest />} />
         
              <Route path="/form" element={<Form />} />
              <Route path="/bar" element={<Bar />} />
              <Route path="/pie" element={<Pie />} />
              <Route path="/line" element={<Line />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/geography" element={<Geography />} />
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
