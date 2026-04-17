import { Flex, Tabs, Text, Card, Badge } from '@radix-ui/themes';
import { PageHeader } from '@/components/PageHeader';
import EmptyState from '@/components/EmptyState';
import { IconLayoutColumns, IconStar, IconClock } from '@tabler/icons-react';

const RECENT_ITEMS = [
    { id: 1, title: 'Q2 Sales Analysis', category: 'Finance', status: 'active', date: '2 hours ago' },
    { id: 2, title: 'Customer Segmentation', category: 'Marketing', status: 'pending', date: '1 day ago' },
    { id: 3, title: 'Supply Chain Forecast', category: 'Operations', status: 'active', date: '3 days ago' },
    { id: 4, title: 'Risk Assessment Report', category: 'Compliance', status: 'done', date: '1 week ago' },
    { id: 5, title: 'Employee Engagement Survey', category: 'HR', status: 'active', date: '2 weeks ago' },
];

const STATUS_COLOR: Record<string, 'green' | 'orange' | 'blue'> = {
    active: 'green',
    pending: 'orange',
    done: 'blue',
};

export default function TabsPage() {
    return (
        <Flex direction="column" className="flex-1">
            <PageHeader
                title="Tabs"
                description="Demonstrating tab navigation with content and empty states"
                border
            />

            <Tabs.Root defaultValue="recent" className="flex-1 flex flex-col overflow-hidden">
                <Tabs.List size="2" className="pl-2 pr-6 flex-shrink-0">
                    <Tabs.Trigger value="recent">
                        <Flex align="center" gap="2">
                            <IconClock size={14} />
                            <Text size="2">Recent</Text>
                        </Flex>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="starred">
                        <Flex align="center" gap="2">
                            <IconStar size={14} />
                            <Text size="2">Starred</Text>
                        </Flex>
                    </Tabs.Trigger>
                    <Tabs.Trigger value="templates">
                        <Flex align="center" gap="2">
                            <IconLayoutColumns size={14} />
                            <Text size="2">Templates</Text>
                        </Flex>
                    </Tabs.Trigger>
                </Tabs.List>

                {/* Recent tab — populated list */}
                <Tabs.Content value="recent" className="flex-1 min-h-0 overflow-auto" style={{ padding: '20px 24px' }}>
                    <Flex direction="column" gap="2">
                        {RECENT_ITEMS.map((item) => (
                            <Card key={item.id} size="2" style={{ cursor: 'pointer' }}>
                                <Flex align="center" justify="between">
                                    <Flex direction="column" gap="1">
                                        <Text size="2" weight="medium">{item.title}</Text>
                                        <Text size="1" color="gray">{item.category}</Text>
                                    </Flex>
                                    <Flex align="center" gap="3">
                                        <Text size="1" color="gray">{item.date}</Text>
                                        <Badge color={STATUS_COLOR[item.status]} radius="full" variant="soft">
                                            {item.status}
                                        </Badge>
                                    </Flex>
                                </Flex>
                            </Card>
                        ))}
                    </Flex>
                </Tabs.Content>

                {/* Starred tab — empty state */}
                <Tabs.Content value="starred" className="flex-1 min-h-0 overflow-auto" style={{ padding: '20px 24px' }}>
                    <Flex style={{ minHeight: '320px' }}>
                        <EmptyState
                            title="No starred items"
                            description="Star items from the Recent tab to quickly find them here."
                        />
                    </Flex>
                </Tabs.Content>

                {/* Templates tab — empty state with loading */}
                <Tabs.Content value="templates" className="flex-1 min-h-0 overflow-auto" style={{ padding: '20px 24px' }}>
                    <Flex style={{ minHeight: '320px' }}>
                        <EmptyState
                            title="Templates coming soon"
                            description="Pre-built templates will appear here once they are published."
                        />
                    </Flex>
                </Tabs.Content>
            </Tabs.Root>
        </Flex>
    );
}
