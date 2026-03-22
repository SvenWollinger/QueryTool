import * as React from "react"
import * as ReactDOM from "react-dom/client"
import App from "./App"
import {THEME_DARK} from "./themes/Themes.ts";
import {ThemeProvider} from "styled-components";

const root: HTMLElement = document.getElementById("root")!;

ReactDOM.createRoot(root).render(
    <React.StrictMode>
        <ThemeProvider theme={THEME_DARK}>
            <App />
        </ThemeProvider>
    </React.StrictMode>
)