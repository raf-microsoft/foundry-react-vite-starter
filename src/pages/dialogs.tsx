import { useState } from 'react';
import { Flex, Button, Dialog, IconButton, Text, Heading, Card, Badge, Tabs, ScrollArea, Box, Separator } from '@radix-ui/themes';
import { IconX, IconInfoCircle, IconAlertTriangle } from '@tabler/icons-react';
import { PageHeader } from '@/components/PageHeader';

// ── Standard dialog ───────────────────────────────────────────────────────────

function StandardDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Content maxWidth="480px">
                {/* Close icon in top-right */}
                <Flex justify="between" align="start" mb="4">
                    <Flex direction="column" gap="1">
                        <Dialog.Title>Confirm action</Dialog.Title>
                        <Dialog.Description size="2" color="gray">
                            This is a standard dialog with a close icon in the top-right corner.
                        </Dialog.Description>
                    </Flex>
                    <Dialog.Close>
                        <IconButton variant="ghost" color="gray" radius="full" size="2">
                            <IconX size={18} />
                        </IconButton>
                    </Dialog.Close>
                </Flex>

                <Flex direction="column" gap="3">
                    <Card size="2" style={{ background: 'var(--orange-a3)', border: '1px solid var(--orange-a6)' }}>
                        <Flex gap="2" align="start">
                            <IconAlertTriangle size={16} color="var(--orange-9)" style={{ flexShrink: 0, marginTop: 2 }} />
                            <Text size="2" color="orange">
                                This operation cannot be undone. Make sure you want to proceed.
                            </Text>
                        </Flex>
                    </Card>

                    <Text size="2" color="gray">
                        You are about to perform an irreversible action. Please review the details before confirming.
                    </Text>
                </Flex>

                <Flex gap="3" mt="5" justify="end">
                    <Dialog.Close>
                        <Button variant="surface" color="gray" highContrast radius="full">
                            Cancel
                        </Button>
                    </Dialog.Close>
                    <Dialog.Close>
                        <Button radius="full">
                            Confirm
                        </Button>
                    </Dialog.Close>
                </Flex>
            </Dialog.Content>
        </Dialog.Root>
    );
}

// ── Info dialog ───────────────────────────────────────────────────────────────

function InfoDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Content maxWidth="520px">
                <Flex justify="between" align="start" mb="4">
                    <Flex align="center" gap="2">
                        <IconInfoCircle size={20} color="var(--accent-9)" />
                        <Dialog.Title>About this feature</Dialog.Title>
                    </Flex>
                    <Dialog.Close>
                        <IconButton variant="ghost" color="gray" radius="full" size="2">
                            <IconX size={18} />
                        </IconButton>
                    </Dialog.Close>
                </Flex>

                <Dialog.Description size="2" color="gray" mb="4">
                    Learn about the capabilities and configuration options.
                </Dialog.Description>

                <Flex direction="column" gap="3">
                    {[
                        { label: 'Version', value: '1.0.0' },
                        { label: 'Author', value: 'Foundry Team' },
                        { label: 'License', value: 'MIT' },
                        { label: 'Status', value: 'Stable' },
                    ].map(({ label, value }) => (
                        <Flex key={label} justify="between" align="center">
                            <Text size="2" color="gray">{label}</Text>
                            <Badge variant="soft" radius="full" color="gray">{value}</Badge>
                        </Flex>
                    ))}
                </Flex>

                <Separator size="4" my="4" />

                <Flex justify="end">
                    <Dialog.Close>
                        <Button variant="surface" color="gray" highContrast radius="full">
                            Close
                        </Button>
                    </Dialog.Close>
                </Flex>
            </Dialog.Content>
        </Dialog.Root>
    );
}

// ── Full-page dialog ──────────────────────────────────────────────────────────

function FullPageDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Content className="x-dialog-full">
                {/* Header */}
                <Flex justify="between" align="center" mb="5" style={{ flexShrink: 0 }}>
                    <Flex direction="column" gap="1">
                        <Dialog.Title size="6">Scenario Details</Dialog.Title>
                        <Dialog.Description size="2" color="gray">
                            Full-page dialog — use for rich content, steps, or multi-tab layouts
                        </Dialog.Description>
                    </Flex>
                    <Dialog.Close>
                        <IconButton variant="ghost" color="gray" radius="full" size="3">
                            <IconX size={20} />
                        </IconButton>
                    </Dialog.Close>
                </Flex>

                {/* Tabs inside full-page dialog */}
                <Tabs.Root defaultValue="overview" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                    <Tabs.List style={{ flexShrink: 0 }}>
                        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
                        <Tabs.Trigger value="details">Details</Tabs.Trigger>
                        <Tabs.Trigger value="config">Configuration</Tabs.Trigger>
                    </Tabs.List>

                    <Box style={{ flex: 1, minHeight: 0, paddingTop: 'var(--space-4)' }}>
                        <Tabs.Content value="overview" style={{ height: '100%' }}>
                            <ScrollArea style={{ height: '100%' }}>
                                <Flex direction="column" gap="4" pb="4">
                                    <Heading size="4">Customer Segmentation Analysis</Heading>
                                    <Text size="2" color="gray">
                                        A comprehensive analysis scenario that demonstrates how large language models
                                        can segment customer data into actionable groups using behavioural and
                                        demographic signals.
                                    </Text>
                                    <Flex gap="2" wrap="wrap">
                                        {['Finance', 'Marketing', 'Analytics', 'LLM'].map((tag) => (
                                            <Badge key={tag} variant="soft" radius="full" color="violet">{tag}</Badge>
                                        ))}
                                    </Flex>
                                    <Separator size="4" />
                                    <Heading size="3">What this demonstrates</Heading>
                                    {[
                                        'Structured output generation with JSON schema enforcement',
                                        'Multi-step reasoning with chain-of-thought prompting',
                                        'Handling of large tabular datasets via chunking strategies',
                                        'Comparison of model accuracy across providers',
                                    ].map((item, i) => (
                                        <Flex key={i} gap="2" align="start">
                                            <Text size="2" color="violet" style={{ flexShrink: 0 }}>•</Text>
                                            <Text size="2">{item}</Text>
                                        </Flex>
                                    ))}
                                </Flex>
                            </ScrollArea>
                        </Tabs.Content>

                        <Tabs.Content value="details" style={{ height: '100%' }}>
                            <ScrollArea style={{ height: '100%' }}>
                                <Flex direction="column" gap="3" pb="4">
                                    {Array.from({ length: 10 }).map((_, i) => (
                                        <Card key={i} size="2">
                                            <Flex justify="between" align="center">
                                                <Text size="2" weight="medium">Run #{i + 1}</Text>
                                                <Badge color={i % 3 === 0 ? 'green' : i % 3 === 1 ? 'orange' : 'blue'} radius="full" variant="soft" size="1">
                                                    {i % 3 === 0 ? 'passed' : i % 3 === 1 ? 'warning' : 'pending'}
                                                </Badge>
                                            </Flex>
                                        </Card>
                                    ))}
                                </Flex>
                            </ScrollArea>
                        </Tabs.Content>

                        <Tabs.Content value="config" style={{ height: '100%' }}>
                            <ScrollArea style={{ height: '100%' }}>
                                <Flex direction="column" gap="3" pb="4">
                                    {[
                                        { key: 'Model', value: 'gpt-4o' },
                                        { key: 'Temperature', value: '0.2' },
                                        { key: 'Max tokens', value: '4096' },
                                        { key: 'Top-p', value: '1.0' },
                                        { key: 'Frequency penalty', value: '0.0' },
                                        { key: 'Presence penalty', value: '0.0' },
                                    ].map(({ key, value }) => (
                                        <Flex key={key} justify="between" align="center" py="1">
                                            <Text size="2" color="gray">{key}</Text>
                                            <Text size="2" weight="medium">{value}</Text>
                                        </Flex>
                                    ))}
                                </Flex>
                            </ScrollArea>
                        </Tabs.Content>
                    </Box>
                </Tabs.Root>
            </Dialog.Content>
        </Dialog.Root>
    );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function DialogsPage() {
    const [standardOpen, setStandardOpen] = useState(false);
    const [infoOpen, setInfoOpen] = useState(false);
    const [fullPageOpen, setFullPageOpen] = useState(false);

    return (
        <Flex direction="column" className="flex-1">
            <PageHeader
                title="Dialogs"
                description="Two dialog patterns: standard with close icon, and full-page"
                border
            />

            <Flex direction="column" p="6" gap="6" className="flex-1">
                {/* Type 1 — Standard dialogs */}
                <Flex direction="column" gap="3">
                    <Heading size="3">Type 1 — Standard dialog</Heading>
                    <Text size="2" color="gray">
                        Centred modal with a close icon in the top-right corner. Use for confirmations, alerts, and short forms.
                    </Text>
                    <Flex gap="2" wrap="wrap">
                        <Button radius="full" onClick={() => setStandardOpen(true)}>
                            Open confirm dialog
                        </Button>
                        <Button variant="surface" color="gray" highContrast radius="full" onClick={() => setInfoOpen(true)}>
                            Open info dialog
                        </Button>
                    </Flex>
                </Flex>

                <Separator size="4" />

                {/* Type 2 — Full-page dialog */}
                <Flex direction="column" gap="3">
                    <Heading size="3">Type 2 — Full-page dialog</Heading>
                    <Text size="2" color="gray">
                        Takes over the entire viewport. Use for rich content like scenario details, multi-step wizards, or tabbed views.
                    </Text>
                    <Flex gap="2">
                        <Button radius="full" onClick={() => setFullPageOpen(true)}>
                            Open full-page dialog
                        </Button>
                    </Flex>
                </Flex>

                {/* Dialog components */}
                <StandardDialog open={standardOpen} onOpenChange={setStandardOpen} />
                <InfoDialog open={infoOpen} onOpenChange={setInfoOpen} />
                <FullPageDialog open={fullPageOpen} onOpenChange={setFullPageOpen} />
            </Flex>
        </Flex>
    );
}
