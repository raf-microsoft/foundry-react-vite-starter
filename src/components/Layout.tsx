import { useState } from 'react';
import type { ReactNode } from 'react';
import { Box, Flex } from '@radix-ui/themes';
import SidebarNav from './SidebarNav';
import Header from './Header';

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    return (
        <Box className="h-screen w-screen overflow-hidden">
            <Header />
            <Flex className="h-[calc(100vh-48px)]">
                <SidebarNav
                    collapsed={sidebarCollapsed}
                    onToggle={() => setSidebarCollapsed((prev) => !prev)}
                />
                <Flex
                    direction="column"
                    className="flex-1 border-l border-t h-full rounded-tl-xl x-main x-border overflow-auto"
                >
                    {children}
                </Flex>
            </Flex>
        </Box>
    );
}
