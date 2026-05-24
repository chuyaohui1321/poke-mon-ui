import React from 'react';
import { cn } from '../../lib/utils';
import { CardProps } from '../../types';

const CardHeader = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('border-b border-gray-100 px-6 py-4', className)} {...props}>
    {children}
  </div>
);

const CardBody = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('px-6 py-4', className)} {...props}>
    {children}
  </div>
);

const CardFooter = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('border-t border-gray-100 px-6 py-4 bg-gray-50', className)} {...props}>
    {children}
  </div>
);

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', header, footer, children, ...props }, ref) => {
    const baseStyles = 'bg-white rounded-xl overflow-hidden';
    
    const variantStyles = {
      default: 'shadow-md',
      hoverable: 'shadow-md hover:shadow-xl transition-shadow duration-300',
      outlined: 'border-2 border-gray-200',
    };

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], className)}
        {...props}
      >
        {header && (
          <div className="border-b border-gray-100 px-6 py-4">
            {header}
          </div>
        )}
        <div className="px-6 py-4">
          {children}
        </div>
        {footer && (
          <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = 'Card';
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;

export { Card };
