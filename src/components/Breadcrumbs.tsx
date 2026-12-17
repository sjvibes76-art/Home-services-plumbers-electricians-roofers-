import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-[#6B7280] mb-4">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link to="/" className="hover:text-[#1F2937] underline-offset-2 hover:underline">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-[#6B7280]" aria-hidden="true" />
            {item.to && idx < items.length - 1 ? (
              <Link to={item.to} className="hover:text-[#1F2937] underline-offset-2 hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-[#1F2937]" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
