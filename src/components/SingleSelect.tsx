import { useState } from 'react';
import { Button, DropdownMenu, Flex, Text, TextField, ScrollArea, Radio } from '@radix-ui/themes';

interface SingleSelectProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder: string;
    disabled?: boolean;
    className?: string;
    size?: '1' | '2' | '3' | '4';
    group?: string[];
    width?: string | number;
    label?: string;
}

export function SingleSelect({ value, onChange, options, placeholder, disabled = false, className, size = '2', group, width, label }: SingleSelectProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [focusedIndex, setFocusedIndex] = useState(-1);

    const OptionItem = ({ option, index }: { option: string; index: number }) => (
        <DropdownMenu.Item
            key={option}
            onSelect={() => handleSelect(option)}
            style={{ backgroundColor: focusedIndex === index ? 'var(--accent-a3)' : undefined }}
        >
            <Flex align="center" gap="2" style={{ width: '100%' }}>
                <Radio checked={value === option} value={''} />
                <Text size="2">{option}</Text>
            </Flex>
        </DropdownMenu.Item>
    );

    const groupedOptions = group
        ? options.reduce((acc, option, index) => {
            if (option === 'All') return acc;
            const category = group[index] || 'Other';
            if (!acc[category]) acc[category] = [];
            acc[category].push(option);
            return acc;
        }, {} as Record<string, string[]>)
        : null;

    const handleSelect = (option: string) => {
        onChange(option);
        setOpen(false);
        setSearchQuery('');
        setFocusedIndex(-1);
    };

    const filteredOptions = groupedOptions
        ? Object.entries(groupedOptions).reduce((acc, [category, items]) => {
            const filtered = items.filter(option => option.toLowerCase().includes(searchQuery.toLowerCase()));
            if (filtered.length > 0) acc[category] = filtered;
            return acc;
        }, {} as Record<string, string[]>)
        : options.filter(option => option.toLowerCase().includes(searchQuery.toLowerCase()));

    const hasAll = options.includes('All');
    const showAll = hasAll && 'All'.toLowerCase().includes(searchQuery.toLowerCase());

    const flatFilteredOptions = groupedOptions
        ? [...(showAll ? ['All'] : []), ...Object.values(filteredOptions as Record<string, string[]>).flat()]
        : filteredOptions as string[];

    const handleKeyDown = (e: React.KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setFocusedIndex(prev => prev < flatFilteredOptions.length - 1 ? prev + 1 : 0);
                break;
            case 'ArrowUp':
                e.preventDefault();
                setFocusedIndex(prev => prev > 0 ? prev - 1 : flatFilteredOptions.length - 1);
                break;
            case 'Enter':
                e.preventDefault();
                if (focusedIndex >= 0 && focusedIndex < flatFilteredOptions.length) {
                    handleSelect(flatFilteredOptions[focusedIndex]);
                }
                break;
            case 'Escape':
                e.preventDefault();
                setOpen(false);
                setSearchQuery('');
                setFocusedIndex(-1);
                break;
        }
    };

    const displayText = value || placeholder;

    return (
        <DropdownMenu.Root open={open} onOpenChange={setOpen}>
            <DropdownMenu.Trigger disabled={disabled}>
                <Button variant="surface" color="gray" size={size} className={`min-w-48 ${className || ''}`} radius="full" highContrast>
                    <Flex align="center" className="w-full" gap="2">
                        <Text size="2" className="truncate flex-1 text-left">{displayText}</Text>
                        <DropdownMenu.TriggerIcon />
                    </Flex>
                </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="end" style={{ minWidth: width ?? '300px', maxHeight: '50vh' }}>
                {options.length >= 10 && (
                    <div className="p-2" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
                        <TextField.Root
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); setFocusedIndex(-1); }}
                            onKeyDown={(e) => { e.stopPropagation(); handleKeyDown(e); }}
                            size="2"
                            autoFocus
                        />
                    </div>
                )}
                <ScrollArea style={{ maxHeight: options.length >= 10 ? 'calc(50vh - 70px)' : '50vh' }}>
                    {label && (
                        <DropdownMenu.Label>
                            <Text size="1" weight="bold" color="gray">{label}</Text>
                        </DropdownMenu.Label>
                    )}
                    {groupedOptions ? (
                        <>
                            {showAll && <OptionItem option="All" index={0} />}
                            {Object.keys(filteredOptions as Record<string, string[]>).length > 0
                                ? Object.entries(filteredOptions as Record<string, string[]>).map(([category, items]) => (
                                    <div key={category}>
                                        <DropdownMenu.Label>
                                            <Text size="1" weight="bold" color="gray">{category}</Text>
                                        </DropdownMenu.Label>
                                        {items.map(option => {
                                            const globalIndex = flatFilteredOptions.indexOf(option);
                                            return <OptionItem key={option} option={option} index={globalIndex} />;
                                        })}
                                    </div>
                                ))
                                : !showAll && <div className="p-4 text-center"><Text size="2" color="gray">No options found</Text></div>
                            }
                        </>
                    ) : (
                        (filteredOptions as string[]).length > 0
                            ? (filteredOptions as string[]).map((option, index) => <OptionItem key={option} option={option} index={index} />)
                            : <div className="p-4 text-center"><Text size="2" color="gray">No options found</Text></div>
                    )}
                </ScrollArea>
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    );
}
