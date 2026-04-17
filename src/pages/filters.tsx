import { useState } from 'react';
import { Flex, Button, Text, Card, Badge, Heading, Separator } from '@radix-ui/themes';
import { IconPlus, IconAdjustments } from '@tabler/icons-react';
import { PageHeader } from '@/components/PageHeader';
import { SingleSelect } from '@/components/SingleSelect';
import { MultiSelect } from '@/components/MultiSelect';
import { toast } from 'react-toastify';

const PROVIDERS = ['OpenAI', 'Anthropic', 'Google', 'Microsoft', 'Meta', 'Mistral'];
const CATEGORIES = ['Chat', 'Embedding', 'Image', 'Audio', 'Code', 'Reasoning'];
const REGIONS = ['East US', 'West US', 'West Europe', 'East Asia', 'Australia East'];
const STATUSES = ['Available', 'Limited', 'Preview', 'Unavailable'];

// Mock results matching filters
const SAMPLE_ITEMS = [
    { id: 1, name: 'GPT-4o', provider: 'OpenAI', category: 'Chat', region: 'East US', status: 'Available' },
    { id: 2, name: 'GPT-4o Mini', provider: 'OpenAI', category: 'Chat', region: 'West US', status: 'Available' },
    { id: 3, name: 'Claude 3.5 Sonnet', provider: 'Anthropic', category: 'Chat', region: 'East US', status: 'Available' },
    { id: 4, name: 'Claude 3 Haiku', provider: 'Anthropic', category: 'Chat', region: 'West Europe', status: 'Limited' },
    { id: 5, name: 'Gemini 2.0 Flash', provider: 'Google', category: 'Chat', region: 'East US', status: 'Preview' },
    { id: 6, name: 'Phi-4', provider: 'Microsoft', category: 'Reasoning', region: 'East US', status: 'Available' },
    { id: 7, name: 'Llama 3.3 70B', provider: 'Meta', category: 'Chat', region: 'West US', status: 'Available' },
    { id: 8, name: 'Mistral Large', provider: 'Mistral', category: 'Code', region: 'West Europe', status: 'Available' },
];

const STATUS_COLOR: Record<string, 'green' | 'orange' | 'blue' | 'red'> = {
    Available: 'green',
    Limited: 'orange',
    Preview: 'blue',
    Unavailable: 'red',
};

export default function FiltersPage() {
    const [selectedProvider, setSelectedProvider] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = useState('');

    const filtered = SAMPLE_ITEMS.filter((item) => {
        const providerOk = !selectedProvider || selectedProvider === 'All' || item.provider === selectedProvider;
        const categoryOk = selectedCategories.length === 0 || selectedCategories.includes('All') || selectedCategories.includes(item.category);
        const regionOk = selectedRegions.length === 0 || selectedRegions.includes('All') || selectedRegions.includes(item.region);
        const statusOk = !selectedStatus || selectedStatus === 'All' || item.status === selectedStatus;
        return providerOk && categoryOk && regionOk && statusOk;
    });

    const handleClearAll = () => {
        setSelectedProvider('');
        setSelectedCategories([]);
        setSelectedRegions([]);
        setSelectedStatus('');
    };

    const hasFilters = selectedProvider || selectedCategories.length > 0 || selectedRegions.length > 0 || selectedStatus;

    const handleAdd = () => {
        toast.success('Item added successfully');
    };

    return (
        <Flex direction="column" className="flex-1">
            <PageHeader
                title="Filters"
                description="Single and multi-select filters side by side with an action button"
                border
            />

            <Flex direction="column" p="6" gap="6" className="flex-1">
                {/* Filter bar */}
                <Flex direction="column" gap="3">
                    <Heading size="3">Filter bar</Heading>
                    <Text size="2" color="gray">
                        SingleSelect and MultiSelect components placed side by side in a toolbar.
                        Use SingleSelect for mutually exclusive choices and MultiSelect for cumulative filters.
                    </Text>

                    <Card size="2">
                        <Flex align="center" gap="2" wrap="wrap">
                            <Flex align="center" gap="1">
                                <IconAdjustments size={16} color="var(--gray-9)" />
                                <Text size="2" color="gray" weight="medium">Filters:</Text>
                            </Flex>

                            {/* Single selects */}
                            <SingleSelect
                                value={selectedProvider}
                                onChange={setSelectedProvider}
                                options={['All', ...PROVIDERS]}
                                placeholder="Provider"
                                size="2"
                                width="140px"
                            />
                            <SingleSelect
                                value={selectedStatus}
                                onChange={setSelectedStatus}
                                options={['All', ...STATUSES]}
                                placeholder="Status"
                                size="2"
                                width="130px"
                            />

                            {/* Multi selects */}
                            <MultiSelect
                                value={selectedCategories}
                                onChange={setSelectedCategories}
                                options={CATEGORIES}
                                placeholder="Category"
                                size="2"
                            />
                            <MultiSelect
                                value={selectedRegions}
                                onChange={setSelectedRegions}
                                options={REGIONS}
                                placeholder="Region"
                                size="2"
                            />

                            {hasFilters && (
                                <Button
                                    variant="ghost"
                                    color="gray"
                                    size="2"
                                    onClick={handleClearAll}
                                    radius="full"
                                >
                                    Clear all
                                </Button>
                            )}

                            {/* Spacer */}
                            <Flex className="flex-1" />

                            {/* Add button */}
                            <Button radius="full" onClick={handleAdd}>
                                <IconPlus size={16} />
                                Add item
                            </Button>
                        </Flex>
                    </Card>
                </Flex>

                <Separator size="4" />

                {/* Results */}
                <Flex direction="column" gap="3">
                    <Flex align="center" justify="between">
                        <Heading size="3">Results</Heading>
                        <Text size="2" color="gray">{filtered.length} of {SAMPLE_ITEMS.length} items</Text>
                    </Flex>

                    {filtered.length === 0 ? (
                        <Card size="2">
                            <Flex align="center" justify="center" p="6">
                                <Text size="2" color="gray">No items match the current filters.</Text>
                            </Flex>
                        </Card>
                    ) : (
                        <Flex direction="column" gap="2">
                            {filtered.map((item) => (
                                <Card key={item.id} size="2">
                                    <Flex align="center" justify="between" wrap="wrap" gap="2">
                                        <Flex direction="column" gap="1">
                                            <Text size="2" weight="medium">{item.name}</Text>
                                            <Flex gap="2">
                                                <Text size="1" color="gray">{item.provider}</Text>
                                                <Text size="1" color="gray">·</Text>
                                                <Text size="1" color="gray">{item.category}</Text>
                                                <Text size="1" color="gray">·</Text>
                                                <Text size="1" color="gray">{item.region}</Text>
                                            </Flex>
                                        </Flex>
                                        <Badge
                                            color={STATUS_COLOR[item.status] ?? 'gray'}
                                            radius="full"
                                            variant="soft"
                                            size="1"
                                        >
                                            {item.status}
                                        </Badge>
                                    </Flex>
                                </Card>
                            ))}
                        </Flex>
                    )}
                </Flex>
            </Flex>
        </Flex>
    );
}
