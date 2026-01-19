import Link from "next/link";
import { Book } from "../lib/books";

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  return (
    <Link href={`/books/${book.id}`}>
      <div className="border border-slate-200 rounded-lg p-4 hover:border-slate-400 hover:shadow-md transition-all cursor-pointer h-full">
        <h3 className="font-semibold text-lg text-slate-900 mb-1">
          {book.title}
        </h3>
        <p className="text-slate-600 text-sm mb-2">
          by {book.author}
          {book.publishedYear && ` (${book.publishedYear})`}
        </p>
        <p className="text-slate-700 text-sm line-clamp-3">
          {book.description}
        </p>
        {book.tags && book.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {book.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
