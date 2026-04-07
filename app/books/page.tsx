"use client";
import { useState, useEffect } from "react";
import { Table, Button, Row, Col, Container } from "react-bootstrap";
import { BookService } from "../../services/book-service";
import { BookModel } from "@/models/models";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function BookPage() {
  const [books, setBooks] = useState<BookModel[]>([]);
  const router = useRouter();
  useEffect(() => {
    const bookService = new BookService();
    Promise.all([bookService.fetchBooks()])
      .then((data) => {
        const results = data[0];
        setBooks(results);
        Promise.resolve(data);
      })
      .catch((e) => {
        Promise.reject(e);
      });
  }, []);

  const handleCreate = () => {
    router.push("/books/create");
  };
  const handleDelete = async (id: Number) => {
    const bookService = new BookService();
    const response = await bookService.deleteBook(id);
    if (response.delete_status == "Success") {
      router.push("/books");
    }
  };
  return (
    <Container>
      <Col>
        <Row>
          <Col>
            <Button onClick={handleCreate}>Create Book</Button>
          </Col>
        </Row>
        <Row>
          <Col>
            <Table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Isbn</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => {
                  return (
                    <tr>
                      <td>
                        <input type="checkbox" value={book.id.toString()} />
                      </td>
                      <td>{book.name}</td>
                      <td>{book.isbn}</td>
                      <td>
                        <Link href={"/books/" + book.id.toString()}>Edit</Link>
                        <Button onClick={() => handleDelete(book.id)}>
                          Delete
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Col>
    </Container>
  );
}
