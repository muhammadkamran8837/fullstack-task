import { Book } from "./types";

export const books: Book[] = [
  {
    id: "1",
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description:
      "A story of decadence and excess, Gatsby explores the American Dream through the eyes of narrator Nick Carraway as he becomes entangled in the lavish world of his mysterious neighbor, Jay Gatsby. Set in the Jazz Age on Long Island, the novel delves into themes of wealth, love, and the impossibility of recapturing the past.",
    tags: ["classic", "fiction", "american literature"],
    publishedYear: 1925,
  },
  {
    id: "2",
    title: "1984",
    author: "George Orwell",
    description:
      "A dystopian masterpiece that depicts a totalitarian future society where critical thought is suppressed under a regime of surveillance and propaganda. Winston Smith, a low-ranking member of the Party, begins to question the nature of reality and truth in a world dominated by Big Brother.",
    tags: ["dystopian", "science fiction", "political"],
    publishedYear: 1949,
  },
  {
    id: "3",
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    description:
      "Through the eyes of young Scout Finch, this Pulitzer Prize-winning novel explores racial injustice in the American South during the 1930s. Her father, Atticus Finch, a lawyer, defends a Black man falsely accused of rape, teaching his children about moral courage and empathy.",
    tags: ["classic", "fiction", "legal drama"],
    publishedYear: 1960,
  },
  {
    id: "4",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    description:
      "A witty comedy of manners following Elizabeth Bennet as she navigates issues of morality, education, and marriage in early 19th-century England. Her evolving relationship with the proud Mr. Darcy forms the heart of this beloved romantic novel.",
    tags: ["romance", "classic", "british literature"],
    publishedYear: 1813,
  },
  {
    id: "5",
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    description:
      "Narrated by the cynical and troubled teenager Holden Caulfield, this coming-of-age novel captures the pain of growing up and the search for authenticity in a world perceived as phony. Set in 1950s New York, it remains a defining work of adolescent alienation.",
    tags: ["fiction", "coming-of-age", "classic"],
    publishedYear: 1951,
  },
  {
    id: "6",
    title: "Clean Code",
    author: "Robert C. Martin",
    description:
      "A handbook of agile software craftsmanship that teaches programmers how to write code that is clean, maintainable, and professional. Filled with practical advice, case studies, and examples, it has become essential reading for software developers.",
    tags: ["programming", "technical", "software engineering"],
    publishedYear: 2008,
  },
  {
    id: "7",
    title: "Dune",
    author: "Frank Herbert",
    description:
      "An epic science fiction saga set on the desert planet Arrakis, the only source of the most valuable substance in the universe: the spice melange. Young Paul Atreides must navigate political intrigue, religious prophecy, and ecological challenges to fulfill his destiny.",
    tags: ["science fiction", "epic", "adventure"],
    publishedYear: 1965,
  },
  {
    id: "8",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description:
      "Bilbo Baggins, a comfort-loving hobbit, is swept into an epic quest to reclaim the lost Dwarf Kingdom of Erebor from the fearsome dragon Smaug. This beloved fantasy adventure introduces readers to Middle-earth and its magical inhabitants.",
    tags: ["fantasy", "adventure", "classic"],
    publishedYear: 1937,
  },
  {
    id: "9",
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    description:
      "A groundbreaking narrative that explores the history of our species from the emergence of Homo sapiens in Africa to the present. Harari examines how biology and history have defined us and challenges readers to reconsider accepted narratives about human development.",
    tags: ["non-fiction", "history", "anthropology"],
    publishedYear: 2011,
  },
  {
    id: "10",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    description:
      "A classic exploration of human-centered design that reveals why some products satisfy customers while others frustrate them. Norman argues that good design is actually a lot harder to notice than poor design, in part because it fits our needs so well.",
    tags: ["design", "non-fiction", "psychology"],
    publishedYear: 1988,
  },
];

export function searchBooks(query: string): Book[] {
  if (!query.trim()) return books;

  const lowerQuery = query.toLowerCase();
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(lowerQuery) ||
      book.author.toLowerCase().includes(lowerQuery) ||
      book.description.toLowerCase().includes(lowerQuery) ||
      book.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery)),
  );
}

export function getBookById(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}
