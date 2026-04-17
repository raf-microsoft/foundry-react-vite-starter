import { type ElementType } from 'react';

interface ShimmerProps {
    children: string;
    as?: ElementType;
    className?: string;
    isLoading?: boolean;
}

export function Shimmer({ children, as: Component = 'span', className = '', isLoading = false }: ShimmerProps) {
    return (
        <Component className={isLoading ? `x-shimmer ${className}` : className}>
            {children}
        </Component>
    );
}
