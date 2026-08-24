'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages: number[] = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <div className="flex items-center justify-center gap-2 mt-8">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="w-10 h-10 rounded-lg border border-warm-gray/30 flex items-center justify-center disabled:opacity-30 hover:bg-cream transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft size={18} />
      </button>

      {start > 1 && (
        <>
          <button onClick={() => onPageChange(1)} className="w-10 h-10 rounded-lg border border-warm-gray/30 text-sm hover:bg-cream">1</button>
          {start > 2 && <span className="text-warm-gray px-1">...</span>}
        </>
      )}

      {pages.map((p) => (
        <motion.button
          key={p}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onPageChange(p)}
          className={`w-10 h-10 rounded-lg text-sm font-medium transition-colors ${
            p === page
              ? 'bg-dark-brown text-cream'
              : 'border border-warm-gray/30 text-warm-gray hover:bg-cream'
          }`}
        >
          {p}
        </motion.button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="text-warm-gray px-1">...</span>}
          <button onClick={() => onPageChange(totalPages)} className="w-10 h-10 rounded-lg border border-warm-gray/30 text-sm hover:bg-cream">{totalPages}</button>
        </>
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="w-10 h-10 rounded-lg border border-warm-gray/30 flex items-center justify-center disabled:opacity-30 hover:bg-cream transition-colors"
        aria-label="Next page"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
}
