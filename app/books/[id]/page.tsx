"use client";
import { useState, useEffect } from "react";
import {
  Table,
  Button,
  Row,
  Col,
  Container,
  FormGroup,
  Form,
} from "react-bootstrap";
import { AuthorModel, PostBookModel, BookModel } from "../../../models/models";
import { AuthorService } from "../../../services/author-service";
import { BookService } from "../../../services/book-service";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
export default function updateBook() {
  const [name, setName] = useState<String>("");
  const [isbn, setIsbn] = useState<String>("");
  const [author, setAuthor] = useState<string>("");
  const [authors, setAuthors] = useState<AuthorModel[]>([]);
  const [id, setId] = useState<String>("");
  const router = useRouter();
  const params = useParams<{ id: string }>();
  useEffect(() => {
    setId(params.id);
    const authorService = new AuthorService();
    const bookService = new BookService();
    Promise.all([
      authorService.fetchAuthors(),
      bookService.fetchOneBook(params.id),
    ])
      .then((data) => {
        setAuthors(data[0]);
        const result = data[1];
        setId(result.id.toString());
        setIsbn(result.isbn);
        setName(result.name);
        setAuthor(result.author.toString());
        Promise.resolve(data);
      })
      .catch((e) => {
        Promise.reject(e);
      });
  }, []);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: PostBookModel = {
      name: name,
      isbn: isbn,
      author: Number.parseInt(author),
    };
    try {
      const bookService = new BookService();
      const response = await bookService.updateBook(data, id);
      if (response.id) {
        router.push("/books");
      }
    } catch (error) {
      console.error("Error posting data:", error);
    }
  };
  return (
    <Container>
      <Col>
        <Form onSubmit={handleSubmit}>
          <Row>
            <FormGroup>
              <label>Name</label>
              <input
                className="form-control"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup>
              <label>ISBN</label>
              <input
                className="form-control"
                value={isbn}
                onChange={(e) => {
                  setIsbn(e.target.value);
                }}
              />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup>
              <label>Isbn</label>
              <select
                className="form-control"
                onChange={(e) => {
                  setAuthor(e.target.value);
                }}
                value={author}
              >
                <option value={"0"}>Please Select</option>
                {authors.map((author) => {
                  return (
                    <option
                      key={author.id}
                      value={author.id.toString()}
                      selected={author == author}
                    >
                      {author.first_name} &nbsp; {author.last_name}
                    </option>
                  );
                })}
              </select>
            </FormGroup>
          </Row>
          <Row>
            <Button type="submit">Update</Button>
          </Row>
        </Form>
      </Col>
    </Container>
  );
}
