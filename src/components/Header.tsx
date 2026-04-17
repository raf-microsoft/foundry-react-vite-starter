import { Flex, Text, IconButton } from '@radix-ui/themes';
import { IconSun, IconMoon, IconDeviceDesktop, IconSettings, IconBolt } from '@tabler/icons-react';
import { useAppStore } from '@/lib/store/appStore';
import SettingsDrawer from './header-nav/SettingsDrawer';

export default function Header() {
    const { theme, setTheme, settingsOpen, setSettingsOpen } = useAppStore();

    const cycleTheme = () => {
        const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
        setTheme(next);
    };

    const ThemeIcon = theme === 'dark' ? IconMoon : theme === 'light' ? IconSun : IconDeviceDesktop;

    return (
        <>
            <Flex
                align="center"
                justify="between"
                px="6"
                style={{ height: 48, background: 'var(--color-background)' }}
            >
                <Flex align="center" gap="2">
                    <IconBolt size={20} color="var(--accent-9)" />
                    <Text size="3" weight="bold">Foundry React Starter</Text>
                </Flex>
                <Flex align="center" gap="4">
                    <IconButton variant="ghost" color="gray" radius="full" onClick={cycleTheme} title={`Theme: ${theme}`}>
                        <ThemeIcon size={18} />
                    </IconButton>
                    <IconButton variant="ghost" color="gray" radius="full" onClick={() => setSettingsOpen(true)} title="Settings">
                        <IconSettings size={18} />
                    </IconButton>
                </Flex>
            </Flex>
            <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
        </>
    );
}
