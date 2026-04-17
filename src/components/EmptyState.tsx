import { Flex, Heading, Text, Box } from '@radix-ui/themes';
import { useEffect, useState } from 'react';
import type React from 'react';
import { Shimmer } from './Shimmer';
import { useAppStore } from '@/lib/store/appStore';

interface EmptyStateProps {
    title: string;
    description: string;
    isLoading?: boolean;
    footer?: React.ReactNode;
}

export default function EmptyState({ title, description, isLoading = false, footer }: EmptyStateProps) {
    const theme = useAppStore((s) => s.theme);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const dark =
            theme === 'dark' ||
            (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setIsDark(dark);
    }, [theme]);

    return (
        <Flex direction="column" align="center" justify="center" className="flex-1">
            <Box className="text-center">
                <Flex justify="center" mb="4">
                    <img
                        src={isDark ? '/assets/pulse-dots-white.svg' : '/assets/pulse-dots.svg'}
                        alt="Empty state"
                        width={120}
                        height={120}
                        loading="eager"
                    />
                </Flex>
                <Heading size="5" mb="2" weight="bold">
                    <Shimmer isLoading={isLoading}>{title}</Shimmer>
                </Heading>
                <Text size="2">{description}</Text>
            </Box>
            {footer && <Box mt="4">{footer}</Box>}
        </Flex>
    );
}
