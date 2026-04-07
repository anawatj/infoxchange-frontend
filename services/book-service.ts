import BACKEND_API from "../api";
import {
  BookModel,
  DeleteBookModel,
  PostBookModel,
} from "../models/models";
export class BookService {
  fetchBooks = async (): Promise<BookModel[]> => {
    console.log(process.env.NEXT_PUBLIC_API_URL);
    const res = await fetch(`${BACKEND_API}/api/books/`);
    const data = await res.json();
    return data;
  };
  createBooks = async (data: PostBookModel): Promise<BookModel> => {
    const result = await fetch(`${BACKEND_API}/api/books/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const res = await result.json();
    return res;
  };
  fetchOneBook = async (id: String): Promise<BookModel> => {
    const res = await fetch(`${BACKEND_API}/api/books/${id}/`);
    const data = await res.json();
    return data;
  };
  updateBook = async (
    data: PostBookModel,
    id: String,
  ): Promise<BookModel> => {
    const result = await fetch(`${BACKEND_API}/api/books/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const res = await result.json();
    return res;
  };
  deleteBook = async (id: Number): Promise<DeleteBookModel> => {
    const result = await fetch(`${BACKEND_API}/api/books/${id}/`, {
      method: "DELETE",
    });
    const res = await result.json();
    return res;
  };
}
