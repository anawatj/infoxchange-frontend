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
import { AuthorModel, BookModel, PostBookModel } from "../../../models/models";
import { AuthorService } from "../../../services/author-service";
import { BookService } from "../../../services/book-service";
import { useRouter } from "next/navigation";

export default function createBook() {
  useEffect(() => {
    const authorService = new AuthorService();
    Promise.all([authorService.fetchAuthors()])
      .then((data) => {
        const results = data[0];
        setAuthors(results);
        Promise.resolve(data);
      })
      .catch((e) => {
        Promise.reject(e);
      });
  }, []);
  const [name, setName] = useState<String>("");
  const [isbn, setIsbn] = useState<String>("");
  const [author, setAuthor] = useState<string>("");
  const [authors, setAuthors] = useState<AuthorModel[]>([]);
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: PostBookModel = {
      name: name,
      isbn: isbn,
      author: Number.parseInt(author),
    };
    try {
      const bookService = new BookService();
      const response = await bookService.createBooks(data);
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
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup>
              <label>Isbn</label>
              <input
                className="form-control"
                onChange={(e) => {
                  setIsbn(e.target.value);
                }}
              />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup>
              <label>Isbn</label>
              <select className="form-control" onChange={(e) => {
                setAuthor(e.target.value)
              }}>
                <option value={0}>Please Select</option>
                {authors.map((author) => {
                  return (
                    <option value={author.id.toString()}>
                      {author.first_name} &nbsp; {author.last_name}
                    </option>
                  );
                })}
              </select>
            </FormGroup>
          </Row>
          <Row>
            <Button type="submit">Add</Button>
          </Row>
        </Form>
      </Col>
    </Container>
  );
}
