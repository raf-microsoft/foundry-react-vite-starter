import { Text, Flex, IconButton } from '@radix-ui/themes';
import { IconX } from '@tabler/icons-react';
import { Drawer } from '../Drawer';

interface SettingsDrawerProps {
    open: boolean;
    onClose: () => void;
}

export default function SettingsDrawer({ open, onClose }: SettingsDrawerProps) {
    return (
        <Drawer open={open} onClose={onClose} anchor="right" width="400px" maxWidth="90vw">
            <Flex direction="column" style={{ height: '100%' }}>
                {/* Header */}
                <Flex justify="between" align="center" px="6" py="4" className="border-b x-border">
                    <Text size="5" weight="bold">
                        Profile & settings
                    </Text>
                    <IconButton variant="ghost" onClick={onClose} radius="full" highContrast>
                        <IconX size={20} />
                    </IconButton>
                </Flex>

                {/* Content */}
                <Flex direction="column" gap="4" p="6" overflow="auto" className="flex-1">
                </Flex>
            </Flex>
        </Drawer>
    );
}
