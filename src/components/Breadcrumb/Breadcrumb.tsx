import React, { createContext, useContext, Children, cloneElement, isValidElement } from 'react';
import { cn } from '@/lib/utils';
import { BreadcrumbProps, BreadcrumbItemProps } from '@/types';

interface BreadcrumbContextValue {
  separator: React.ReactNode;
}

const BreadcrumbContext = createContext<BreadcrumbContextValue | undefined>(undefined);

const useBreadcrumbContext = () => {
  const context = useContext(BreadcrumbContext);
  if (!context) {
    throw new Error('Breadcrumb components must be used within a Breadcrumb provider');
  }
  return context;
};

const Breadcrumb = React.forwardRef<HTMLNavElement, BreadcrumbProps>(
  ({ className, separator, children, ...props }, ref) => {
    const defaultSeparator = (
      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    );

    const childrenArray = Children.toArray(children);
    const itemsWithSeparator = childrenArray.map((child, index) => {
      if (isValidElement(child)) {
        return cloneElement(child, {
          key: index,
          isLast: index === childrenArray.length - 1,
        } as any);
      }
      return child;
    });

    return (
      <BreadcrumbContext.Provider value={{ separator: separator || defaultSeparator }}>
        <nav
          ref={ref}
          className={cn('flex items-center', className)}
          aria-label="breadcrumb"
          {...props}
        >
          <ol className="flex items-center flex-wrap">
            {itemsWithSeparator}
          </ol>
        </nav>
      </BreadcrumbContext.Provider>
    );
  }
);

Breadcrumb.displayName = 'Breadcrumb';

interface BreadcrumbItemInternalProps extends BreadcrumbItemProps {
  isLast?: boolean;
}

const BreadcrumbItem = React.forwardRef<HTMLLIElement, BreadcrumbItemInternalProps>(
  ({ className, href, isCurrent = false, isLast = false, children, ...props }, ref) => {
    const { separator } = useBreadcrumbContext();

    return (
      <li ref={ref} className={cn('flex items-center', className)} {...props}>
        {href && !isCurrent ? (
          <a
            href={href}
            className="text-pokemon-blue hover:text-pokemon-darkBlue font-medium transition-colors duration-200"
          >
            {children}
          </a>
        ) : (
          <span
            className={cn(
              'font-medium transition-colors duration-200',
              isCurrent
                ? 'text-gray-900 cursor-default'
                : 'text-pokemon-blue hover:text-pokemon-darkBlue'
            )}
            aria-current={isCurrent ? 'page' : undefined}
          >
            {children}
          </span>
        )}
        {!isLast && (
          <span className="mx-3 flex items-center">
            {separator}
          </span>
        )}
      </li>
    );
  }
);

BreadcrumbItem.displayName = 'BreadcrumbItem';

export { Breadcrumb, BreadcrumbItem };
