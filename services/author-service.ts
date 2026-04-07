import BACKEND_API from "../api";
import {
  AuthorModel,
  DeleteAuthorModel,
  PostAuthorModel,
} from "../models/models";
export class AuthorService {
  fetchAuthors = async (): Promise<AuthorModel[]> => {
    console.log(process.env.NEXT_PUBLIC_API_URL);
    const res = await fetch(`${BACKEND_API}/api/authors/`);
    const data = await res.json();
    return data;
  };
  createAuthors = async (data: PostAuthorModel): Promise<AuthorModel> => {
    const result = await fetch(`${BACKEND_API}/api/authors/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const res = await result.json();
    return res;
  };
  fetchOneAuthor = async (id: String): Promise<AuthorModel> => {
    const res = await fetch(`${BACKEND_API}/api/authors/${id}/`);
    const data = await res.json();
    return data;
  };
  updateAuthor = async (
    data: PostAuthorModel,
    id: String,
  ): Promise<AuthorModel> => {
    const result = await fetch(`${BACKEND_API}/api/authors/${id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const res = await result.json();
    return res;
  };
  deleteAuthor = async (id: Number): Promise<DeleteAuthorModel> => {
    const result = await fetch(`${BACKEND_API}/api/authors/${id}/`, {
      method: "DELETE",
    });
    const res = await result.json();
    return res;
  };
}
