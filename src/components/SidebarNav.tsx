import type { ReactNode } from 'react';
import { Flex, Text, IconButton } from '@radix-ui/themes';
import {
    IconLayoutSidebarLeftExpandFilled,
    IconLayoutSidebarLeftCollapse,
    IconHome,
    IconHomeFilled,
    IconLayoutColumns,
    IconTable,
    IconTableFilled,
    IconLayoutCards,
    IconLayoutCardsFilled,
    IconFilter,
    IconFilterFilled,
} from '@tabler/icons-react';
import { NavLink, useLocation } from 'react-router-dom';

interface SidebarNavProps {
    collapsed: boolean;
    onToggle: () => void;
}

interface NavItemProps {
    href: string;
    icon: ReactNode;
    iconFilled: ReactNode;
    label: string;
    collapsed: boolean;
    isActive: boolean;
}

const NavItem = ({ href, icon, iconFilled, label, collapsed, isActive }: NavItemProps) => {
    return (
        <NavLink to={href} style={{ textDecoration: 'none', color: 'inherit' }}>
            <Flex
                align="center"
                className={`x-sidebar-nav-item ${isActive ? 'x-sidebar-nav-item-active' : ''} ${collapsed ? 'x-sidebar-nav-item-collapsed' : ''}`}
            >
                <Flex
                    align="center"
                    style={{ width: collapsed ? '20px' : 'auto', justifyContent: collapsed ? 'center' : 'flex-start' }}
                >
                    {isActive ? iconFilled : icon}
                </Flex>
                <Text
                    size="2"
                    weight={isActive ? 'bold' : 'regular'}
                    className="transition-all duration-300"
                    style={{ marginLeft: collapsed ? '0' : '12px', opacity: collapsed ? 0 : 1, width: collapsed ? '0' : 'auto', overflow: 'hidden', whiteSpace: 'nowrap' }}
                >
                    {label}
                </Text>
            </Flex>
        </NavLink>
    );
};

export default function SidebarNav({ collapsed, onToggle }: SidebarNavProps) {
    const location = useLocation();

    const menuItems = [
        {
            href: '/',
            icon: <IconHome size={20} style={{ flexShrink: 0 }} />,
            iconFilled: <IconHomeFilled size={20} style={{ flexShrink: 0 }} />,
            label: 'Home',
        },
        {
            href: '/tabs',
            icon: <IconLayoutColumns size={20} style={{ flexShrink: 0 }} />,
            iconFilled: <IconLayoutColumns size={20} style={{ flexShrink: 0 }} />,
            label: 'Tabs',
        },
        {
            href: '/list',
            icon: <IconTable size={20} style={{ flexShrink: 0 }} />,
            iconFilled: <IconTableFilled size={20} style={{ flexShrink: 0 }} />,
            label: 'List',
        },
        {
            href: '/dialogs',
            icon: <IconLayoutCards size={20} style={{ flexShrink: 0 }} />,
            iconFilled: <IconLayoutCardsFilled size={20} style={{ flexShrink: 0 }} />,
            label: 'Dialogs',
        },
        {
            href: '/filters',
            icon: <IconFilter size={20} style={{ flexShrink: 0 }} />,
            iconFilled: <IconFilterFilled size={20} style={{ flexShrink: 0 }} />,
            label: 'Filters',
        },
    ];

    return (
        <Flex
            direction="column"
            justify="between"
            className="border-r border-t rounded-tr-xl transition-all duration-300 x-sidebar x-border"
            style={{ width: collapsed ? '56px' : '218px' }}
        >
            <Flex direction="column" className="py-4">
                {menuItems.map((item) => (
                    <NavItem
                        key={item.href}
                        href={item.href}
                        icon={item.icon}
                        iconFilled={item.iconFilled}
                        label={item.label}
                        collapsed={collapsed}
                        isActive={location.pathname === item.href}
                    />
                ))}
            </Flex>

            <Flex direction="column" className="border-t x-border" style={{ flexShrink: 0 }}>
                <Flex align="center" justify={collapsed ? 'center' : 'end'} className="px-4 py-3">
                    <IconButton onClick={onToggle} variant="ghost" size="2" color="gray" radius="full">
                        {collapsed ? (
                            <IconLayoutSidebarLeftExpandFilled size={20} />
                        ) : (
                            <IconLayoutSidebarLeftCollapse size={20} />
                        )}
                    </IconButton>
                </Flex>
            </Flex>
        </Flex>
    );
}
