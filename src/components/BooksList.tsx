"use client";

import { useState, useCallback, useEffect } from "react";
import { Book } from "../lib/books";
import BookCard from "./BookCard";
import SearchBar from "./SearchBar";

export default function BooksList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchBooks = useCallback(async (query: string) => {
    setLoading(true);
    try {
      const url = query
        ? `/api/books?search=${encodeURIComponent(query)}`
        : "/api/books";
      const response = await fetch(url);
      const data = await response.json();
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks("");
  }, [fetchBooks]);

  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      fetchBooks(query);
    },
    [fetchBooks],
  );

  return (
    <div>
      <SearchBar onSearch={handleSearch} initialValue={searchQuery} />

      {loading ? (
        <div className="text-center py-8 text-slate-500">Loading books...</div>
      ) : books.length === 0 ? (
        <div className="text-center py-8 text-slate-500">
          No books found{searchQuery && ` for "${searchQuery}"`}
        </div>
      ) : (
        <>
          <p className="text-sm text-slate-500 mb-4">
            {books.length} book{books.length !== 1 ? "s" : ""} found
            {searchQuery && ` for "${searchQuery}"`}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
