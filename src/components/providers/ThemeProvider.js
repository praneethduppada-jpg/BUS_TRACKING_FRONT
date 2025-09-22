import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setTheme } from '@/store/slices/themeSlice';
const initialState = {
    theme: 'system',
    setTheme: () => null,
};
const ThemeProviderContext = createContext(initialState);
export function ThemeProvider({ children, defaultTheme = 'system', storageKey = 'bus-tracker-theme', ...props }) {
    const [theme, setThemeState] = useState(() => localStorage.getItem(storageKey) || defaultTheme);
    const dispatch = useDispatch();
    const isDark = useSelector((state) => state.theme.isDark);
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        if (theme === 'system') {
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light';
            root.classList.add(systemTheme);
            dispatch(setTheme(systemTheme === 'dark'));
        }
        else {
            root.classList.add(theme);
            dispatch(setTheme(theme === 'dark'));
        }
    }, [theme, dispatch]);
    const value = {
        theme,
        setTheme: (theme) => {
            localStorage.setItem(storageKey, theme);
            setThemeState(theme);
        },
    };
    return (_jsx(ThemeProviderContext.Provider, { ...props, value: value, children: children }));
}
export const useTheme = () => {
    const context = useContext(ThemeProviderContext);
    if (context === undefined)
        throw new Error('useTheme must be used within a ThemeProvider');
    return context;
};
