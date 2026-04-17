import { useState } from 'react';
import { Button, DropdownMenu, Flex, Text, TextField, Checkbox, ScrollArea } from '@radix-ui/themes';

interface MultiSelectProps {
    value: string[];
    onChange: (values: string[]) => void;
    options: string[];
    placeholder: string;
    disabled?: boolean;
    className?: string;
    size?: '1' | '2' | '3' | '4';
    group?: string[];
    width?: string | number;
}

export function MultiSelect({ value, onChange, options, placeholder, disabled = false, className, size = '2', group, width }: MultiSelectProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [focusedIndex, setFocusedIndex] = useState(-1);

    const optionsWithAll = ['All', ...options];
    const groupWithAll = group ? ['', ...group] : undefined;

    const OptionItem = ({ option, index }: { option: string; index: number }) => (
        <DropdownMenu.Item
            key={option}
            onSelect={(event) => {
                event.preventDefault();
                handleToggle(option);
            }}
            style={{ backgroundColor: focusedIndex === index ? 'var(--accent-a3)' : undefined }}
        >
            <Flex align="center" gap="2">
                <Checkbox
                    checked={value.includes(option) || (value.includes('All') && option !== 'All')}
                    disabled={value.includes('All') && option !== 'All'}
                    onCheckedChange={() => handleToggle(option)}
                />
                <Text size="2" style={{ opacity: value.includes('All') && option !== 'All' ? 0.5 : 1 }}>
                    {option}
                </Text>
            </Flex>
        </DropdownMenu.Item>
    );

    const groupedOptions = groupWithAll
        ? optionsWithAll.reduce((acc, option, index) => {
            if (option === 'All') return acc;
            const category = groupWithAll[index] || 'Other';
            if (!acc[category]) acc[category] = [];
            acc[category].push(option);
            return acc;
        }, {} as Record<string, string[]>)
        : null;

    const handleToggle = (option: string) => {
        if (option === 'All') {
            onChange(value.includes('All') ? [] : optionsWithAll);
        } else {
            if (value.includes('All')) {
                const newValue = optionsWithAll.filter(opt => opt !== 'All' && opt !== option);
                if (!value.includes(option)) newValue.push(option);
                onChange(newValue);
            } else {
                onChange(value.includes(option) ? value.filter(v => v !== option) : [...value, option]);
            }
        }
    };

    const handleClear = () => {
        onChange([]);
        setSearchQuery('');
        setFocusedIndex(-1);
    };

    const filteredOptions = groupedOptions
        ? Object.entries(groupedOptions).reduce((acc, [category, items]) => {
            const filtered = items.filter(option => option.toLowerCase().includes(searchQuery.toLowerCase()));
            if (filtered.length > 0) acc[category] = filtered;
            return acc;
        }, {} as Record<string, string[]>)
        : optionsWithAll.filter(option => option.toLowerCase().includes(searchQuery.toLowerCase()));

    const showAll = 'All'.toLowerCase().includes(searchQuery.toLowerCase());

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
            case ' ':
                e.preventDefault();
                if (focusedIndex >= 0 && focusedIndex < flatFilteredOptions.length) {
                    handleToggle(flatFilteredOptions[focusedIndex]);
                }
                break;
        }
    };

    const displayText = value.length > 0
        ? value.includes('All') ? 'All' : value.length === 1 ? value[0] : `${value.length} selected`
        : placeholder;

    return (
        <DropdownMenu.Root>
            <DropdownMenu.Trigger disabled={disabled}>
                <Button variant="surface" color="gray" size={size} className={`min-w-48 ${className || ''}`} radius="full" highContrast>
                    <Flex align="center" justify="between" className="w-full" gap="2">
                        <Text size="2" className="truncate flex-1">{displayText}</Text>
                        <DropdownMenu.TriggerIcon />
                    </Flex>
                </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="end" style={{ minWidth: width ?? '200px', maxHeight: '50vh' }}>
                {optionsWithAll.length >= 10 && (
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
                <ScrollArea style={{ maxHeight: optionsWithAll.length >= 10 ? (value.length > 0 ? 'calc(50vh - 130px)' : 'calc(50vh - 70px)') : (value.length > 0 ? 'calc(50vh - 60px)' : '50vh') }}>
                    {groupedOptions ? (
                        <>
                            {showAll && <OptionItem option="All" index={0} />}
                            {Object.keys(filteredOptions as Record<string, string[]>).length > 0
                                ? Object.entries(filteredOptions as Record<string, string[]>).map(([category, items]) => (
                                    <div key={category}>
                                        <DropdownMenu.Label><Text weight="bold">{category}</Text></DropdownMenu.Label>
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
                {value.length > 0 && (
                    <>
                        <DropdownMenu.Separator />
                        <div className="p-2">
                            <Button variant="surface" color="gray" size="1" onClick={handleClear} className="w-full" radius="full" highContrast>
                                Clear All
                            </Button>
                        </div>
                    </>
                )}
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    );
}
