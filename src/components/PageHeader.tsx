import { Flex, Heading, Text } from '@radix-ui/themes';
import type { ReactNode } from 'react';

interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: ReactNode;
    border?: boolean;
}

export function PageHeader({ title, description, actions, border = false }: PageHeaderProps) {
    return (
        <Flex
            align="center"
            justify="between"
            className={`px-6 pt-5 flex-shrink-0${border ? ' pb-5 border-b x-border' : ''}`}
        >
            <Flex direction="column" gap="1">
                <Heading size="5" weight="bold">{title}</Heading>
                {description && (
                    <Text size="2" color="gray">{description}</Text>
                )}
            </Flex>
            {actions && (
                <Flex gap="2" align="center">
                    {actions}
                </Flex>
            )}
        </Flex>
    );
}
