import { useEffect } from 'react';
import type { FC, ReactNode } from 'react';
import { Box } from '@radix-ui/themes';

interface DrawerProps {
    open: boolean;
    anchor?: 'left' | 'right';
    width?: string;
    maxWidth?: string;
    onClose: () => void;
    children?: ReactNode;
    className?: string;
}

export const Drawer: FC<DrawerProps> = ({
    open,
    anchor = 'right',
    width = '400px',
    maxWidth,
    onClose,
    children,
    className = '',
}) => {
    useEffect(() => {
        if (typeof window !== 'undefined' && typeof document !== 'undefined') {
            document.body.style.overflow = open ? 'hidden' : 'auto';
            return () => {
                document.body.style.overflow = 'auto';
            };
        }
    }, [open]);

    const anchorStyles = anchor === 'left' ? { left: 0 } : { right: 0 };

    const transform = !open
        ? anchor === 'left'
            ? `translateX(-${width})`
            : `translateX(${width})`
        : 'translateX(0)';

    return (
        <>
            {/* Overlay */}
            <Box
                style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    opacity: open ? 1 : 0,
                    visibility: open ? 'visible' : 'hidden',
                    zIndex: open ? 1000 : -1,
                    transition:
                        'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), visibility 0.3s cubic-bezier(0.4, 0, 0.2, 1), z-index 0s ' +
                        (open ? '0s' : '0.3s'),
                }}
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Panel */}
            <Box
                style={{
                    position: 'fixed',
                    top: 0,
                    height: '100%',
                    width,
                    maxWidth: maxWidth || 'none',
                    backgroundColor: 'var(--color-background)',
                    boxShadow:
                        '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
                    transform,
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                    zIndex: 1001,
                    overflowY: 'auto',
                    ...anchorStyles,
                }}
                className={className}
                tabIndex={-1}
            >
                {children}
            </Box>
        </>
    );
};
