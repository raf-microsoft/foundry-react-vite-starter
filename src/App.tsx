import { useEffect, useState } from 'react';
import { Theme } from '@radix-ui/themes';
import { ToastContainer, Zoom } from 'react-toastify';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';
import Layout from '@/components/Layout';
import SettingsDrawer from '@/components/header-nav/SettingsDrawer';
import { useAppStore } from '@/lib/store/appStore';
import HomePage from '@/pages/index';
import TabsPage from '@/pages/tabs';
import ListPage from '@/pages/list';
import DialogsPage from '@/pages/dialogs';
import FiltersPage from '@/pages/filters';

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
    const theme = useAppStore((s) => s.theme);
    const settingsOpen = useAppStore((s) => s.settingsOpen);
    const setSettingsOpen = useAppStore((s) => s.setSettingsOpen);
    const [activeTheme, setActiveTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        document.title = 'Foundry React Vite Starter';
    }, []);

    useEffect(() => {
        const compute = (): 'light' | 'dark' => {
            if (theme === 'system') {
                return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }
            return theme;
        };

        setActiveTheme(compute());

        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const handler = () => {
            if (theme === 'system') {
                setActiveTheme(compute());
            }
        };

        mq.addEventListener('change', handler);
        return () => mq.removeEventListener('change', handler);
    }, [theme]);

    return (
        <>
            <Theme accentColor="violet" appearance={activeTheme}>
                <BrowserRouter>
                    <Layout>
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/tabs" element={<TabsPage />} />
                            <Route path="/list" element={<ListPage />} />
                            <Route path="/dialogs" element={<DialogsPage />} />
                            <Route path="/filters" element={<FiltersPage />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </Layout>
                    <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
                </BrowserRouter>
            </Theme>
            <ToastContainer
                transition={Zoom}
                position="top-center"
                theme={activeTheme}
                hideProgressBar
                closeButton={false}
            />
        </>
    );
}

export default App;
