import { useEffect, useState, useMemo } from 'react';
import { Flex, Badge, Spinner, Text } from '@radix-ui/themes';
import { AgGridReact } from 'ag-grid-react';
import { themeQuartz } from 'ag-grid-community';
import type { ColDef } from 'ag-grid-community';
import { PageHeader } from '@/components/PageHeader';
import { SingleSelect } from '@/components/SingleSelect';
import { MultiSelect } from '@/components/MultiSelect';
import EmptyState from '@/components/EmptyState';
import { DEMO_DATA } from '@/data/demoData';
import { useAppStore } from '@/lib/store/appStore';

interface ModelRecord {
    id: number;
    name: string;
    provider: string;
    category: string;
    contextWindow: number;
    inputCostPer1k: number;
    outputCostPer1k: number;
    status: string;
    region: string;
}

// ── AG Grid themes ────────────────────────────────────────────────────────────

const lightTheme = themeQuartz.withParams({
    browserColorScheme: 'light',
    backgroundColor: 'var(--color-bg-primary)',
    foregroundColor: 'var(--gray-12)',
    borderColor: 'var(--color-border-primary)',
    headerBackgroundColor: 'var(--gray-a2)',
    headerTextColor: 'var(--gray-12)',
    rowHoverColor: 'var(--gray-a3)',
    oddRowBackgroundColor: 'var(--gray-a1)',
    accentColor: 'var(--violet-9)',
    menuBackgroundColor: 'var(--color-bg-primary)',
    fontFamily: 'var(--default-font-family)',
    fontSize: 13,
});

const darkTheme = themeQuartz.withParams({
    browserColorScheme: 'dark',
    backgroundColor: 'var(--color-bg-primary)',
    foregroundColor: 'var(--gray-12)',
    borderColor: 'var(--color-border-primary)',
    headerBackgroundColor: 'var(--gray-a3)',
    headerTextColor: 'var(--gray-12)',
    rowHoverColor: 'var(--gray-a4)',
    oddRowBackgroundColor: 'var(--gray-a2)',
    accentColor: 'var(--violet-9)',
    menuBackgroundColor: 'var(--color-bg-primary)',
    fontFamily: 'var(--default-font-family)',
    fontSize: 13,
});

// ── Status cell renderer ──────────────────────────────────────────────────────

const STATUS_COLOR: Record<string, 'green' | 'orange' | 'red' | 'blue'> = {
    available: 'green',
    limited: 'orange',
    unavailable: 'red',
    preview: 'blue',
};

function StatusCell({ value }: { value: string }) {
    return (
        <Flex align="center" style={{ height: '100%' }}>
            <Badge color={STATUS_COLOR[value] ?? 'gray'} radius="full" variant="soft" size="1">
                {value}
            </Badge>
        </Flex>
    );
}

function ProviderCell({ value }: { value: string }) {
    const PROVIDER_COLOR: Record<string, 'violet' | 'blue' | 'orange' | 'green'> = {
        Microsoft: 'violet',
        OpenAI: 'green',
        Anthropic: 'orange',
        Google: 'blue',
    };
    return (
        <Flex align="center" style={{ height: '100%' }}>
            <Badge color={PROVIDER_COLOR[value] ?? 'gray'} radius="full" variant="surface" size="1">
                {value}
            </Badge>
        </Flex>
    );
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function ListPage() {
    const [rows, setRows] = useState<ModelRecord[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedProviders, setSelectedProviders] = useState<string[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string>('');

    // Detect dark mode
    const theme = useAppStore((s) => s.theme);
    const [isDark, setIsDark] = useState(false);
    useEffect(() => {
        const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setIsDark(dark);
    }, [theme]);

    useEffect(() => {
        setRows(DEMO_DATA.models);
        setLoading(false);
    }, []);

    const providers = useMemo(() => [...new Set(rows.map((r) => r.provider))].sort(), [rows]);
    const statuses = useMemo(() => [...new Set(rows.map((r) => r.status))].sort(), [rows]);

    const filtered = useMemo(() => {
        return rows.filter((r) => {
            const providerOk = selectedProviders.length === 0 || selectedProviders.includes('All') || selectedProviders.includes(r.provider);
            const statusOk = !selectedStatus || selectedStatus === 'All' || r.status === selectedStatus;
            return providerOk && statusOk;
        });
    }, [rows, selectedProviders, selectedStatus]);

    const colDefs: ColDef<ModelRecord>[] = useMemo(() => [
        { field: 'name', headerName: 'Model', flex: 2, minWidth: 180 },
        { field: 'provider', headerName: 'Provider', cellRenderer: ProviderCell, minWidth: 130 },
        { field: 'category', headerName: 'Category', minWidth: 130 },
        {
            field: 'contextWindow',
            headerName: 'Context (k)',
            valueFormatter: (p) => p.value ? `${(p.value / 1000).toFixed(0)}k` : '-',
            minWidth: 120,
            type: 'numericColumn',
        },
        {
            field: 'inputCostPer1k',
            headerName: 'Input $/1k',
            valueFormatter: (p) => p.value != null ? `$${p.value.toFixed(4)}` : '-',
            minWidth: 120,
            type: 'numericColumn',
        },
        {
            field: 'outputCostPer1k',
            headerName: 'Output $/1k',
            valueFormatter: (p) => p.value != null ? `$${p.value.toFixed(4)}` : '-',
            minWidth: 120,
            type: 'numericColumn',
        },
        { field: 'region', headerName: 'Region', minWidth: 130 },
        { field: 'status', headerName: 'Status', cellRenderer: StatusCell, minWidth: 120 },
    ], []);

    return (
        <Flex direction="column" className="flex-1 h-full">
            <PageHeader
                title="List"
                description="AG Grid demo with sorting, filtering and custom cell renderers"
                actions={
                    <Flex align="center" gap="2">
                        <SingleSelect
                            value={selectedStatus}
                            onChange={setSelectedStatus}
                            options={['All', ...statuses]}
                            placeholder="Status"
                            size="2"
                            width="130px"
                        />
                        <MultiSelect
                            value={selectedProviders}
                            onChange={setSelectedProviders}
                            options={providers}
                            placeholder="Provider"
                            size="2"
                        />
                    </Flex>
                }
                border
            />

            <Flex direction="column" p="6" className="flex-1" style={{ minHeight: 0 }}>
                {loading ? (
                    <Flex align="center" justify="center" className="flex-1">
                        <Spinner size="3" />
                    </Flex>
                ) : filtered.length === 0 ? (
                    <EmptyState
                        title="No models found"
                        description="Try adjusting the provider or status filters."
                    />
                ) : (
                    <Flex direction="column" className="flex-1" style={{ minHeight: 0 }}>
                        <Text size="1" color="gray" mb="2">{filtered.length} models</Text>
                        <div style={{ flex: 1, minHeight: 0, height: '100%' }}>
                            <AgGridReact
                                theme={isDark ? darkTheme : lightTheme}
                                rowData={filtered}
                                columnDefs={colDefs}
                                defaultColDef={{ sortable: true, resizable: true, filter: true }}
                            />
                        </div>
                    </Flex>
                )}
            </Flex>
        </Flex>
    );
}
