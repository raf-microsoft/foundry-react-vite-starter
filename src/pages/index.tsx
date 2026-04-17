import { Flex, Heading, Text, Card, Box, Badge, Button } from '@radix-ui/themes';
import { IconRocket, IconBolt, IconPalette, IconArrowRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/PageHeader';

const FEATURE_CARDS = [
    {
        icon: <IconRocket size={24} color="var(--accent-9)" />,
        title: 'Radix Themes',
        description: 'Beautiful, accessible components out of the box. Customise with design tokens, variants, and accent colours to match your brand.',
        badge: 'UI',
        badgeColor: 'violet' as const,
        href: '/tabs',
        linkLabel: 'See Tabs demo',
    },
    {
        icon: <IconBolt size={24} color="var(--accent-9)" />,
        title: 'AG Grid',
        description: 'High-performance data grid with sorting, filtering, and column grouping. Integrated with Radix colour tokens for seamless theming.',
        badge: 'Data',
        badgeColor: 'blue' as const,
        href: '/list',
        linkLabel: 'See List demo',
    },
    {
        icon: <IconPalette size={24} color="var(--accent-9)" />,
        title: 'Zustand + Tailwind',
        description: 'Lightweight global state management with Zustand. Tailwind CSS for utility-first styling that works alongside Radix Themes.',
        badge: 'State',
        badgeColor: 'green' as const,
        href: '/filters',
        linkLabel: 'See Filters demo',
    },
];

export default function Home() {
    return (
        <Flex direction="column" className="flex-1">
            <PageHeader
                title="Home"
                description="Welcome to the Foundry Next Starter"
                border
            />

            <Flex direction="column" p="6" gap="8" className="flex-1">
                {/* Hero section */}
                <Flex direction="column" gap="3" className="max-w-2xl">
                    <Heading size="7" weight="bold">
                        Build faster with a solid foundation
                    </Heading>
                    <Text size="3" color="gray">
                        A ready-to-use React + Vite starter that bundles Radix Themes, AG Grid, Zustand,
                        Tailwind CSS, and the Aptos font, wired up and ready for your next project.
                    </Text>
                    <Flex gap="2" mt="2">
                        <Link to="/tabs" style={{ textDecoration: 'none' }}>
                            <Button radius="full">
                                Explore demos
                            </Button>
                        </Link>
                        <Link to="/dialogs" style={{ textDecoration: 'none' }}>
                            <Button variant="surface" color="gray" highContrast radius="full">
                                View dialogs
                            </Button>
                        </Link>
                    </Flex>
                </Flex>

                {/* Feature cards */}
                <Flex gap="4" wrap="wrap">
                    {FEATURE_CARDS.map((card) => (
                        <Card
                            key={card.title}
                            size="3"
                            style={{ flex: '1 1 280px', maxWidth: '360px' }}
                        >
                            <Flex direction="column" gap="3" style={{ height: '100%' }}>
                                <Flex align="center" justify="between">
                                    <Box
                                        p="2"
                                        style={{
                                            background: 'var(--accent-a3)',
                                            borderRadius: 'var(--radius-3)',
                                            display: 'flex',
                                            alignItems: 'center',
                                        }}
                                    >
                                        {card.icon}
                                    </Box>
                                    <Badge color={card.badgeColor} radius="full" variant="soft">
                                        {card.badge}
                                    </Badge>
                                </Flex>

                                <Flex direction="column" gap="1" className="flex-1">
                                    <Heading size="4" weight="bold">{card.title}</Heading>
                                    <Text size="2" color="gray">{card.description}</Text>
                                </Flex>

                                <Link to={card.href} style={{ textDecoration: 'none' }}>
                                    <Flex align="center" gap="1" style={{ cursor: 'pointer' }}>
                                        <Text size="2" color="violet" weight="medium">{card.linkLabel}</Text>
                                        <IconArrowRight size={14} color="var(--violet-9)" />
                                    </Flex>
                                </Link>
                            </Flex>
                        </Card>
                    ))}
                </Flex>
            </Flex>
        </Flex>
    );
}
