import BooksList from "../components/BooksList";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Book Catalog</h1>
      <BooksList />
    </div>
  );
}
