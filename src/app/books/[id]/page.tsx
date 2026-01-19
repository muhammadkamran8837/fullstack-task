import Link from "next/link";
import { notFound } from "next/navigation";
import { getBookById } from "../../../lib/books";

interface BookPageProps {
  params: Promise<{ id: string }>;
}

export default async function BookPage({ params }: BookPageProps) {
  const { id } = await params;
  const book = getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <div>
      <Link
        href="/"
        className="inline-flex items-center text-slate-600 hover:text-slate-900 mb-6"
      >
        ← Back to catalog
      </Link>

      <article className="bg-white rounded-lg border border-slate-200 p-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{book.title}</h1>

        <p className="text-lg text-slate-600 mb-4">
          by {book.author}
          {book.publishedYear && (
            <span className="ml-2 text-slate-500">
              • Published {book.publishedYear}
            </span>
          )}
        </p>

        {book.tags && book.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="border-t border-slate-200 pt-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">
            Description
          </h2>
          <p className="text-slate-700 leading-relaxed">{book.description}</p>
        </div>
      </article>
    </div>
  );
}
