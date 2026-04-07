"use client";
import { useState, useEffect } from "react";
import { Table, Button, Row, Col, Container } from "react-bootstrap";
import { AuthorService } from "../../services/author-service";
import { AuthorModel } from "@/models/models";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function AuthorPage() {
  const [authors, setAuthors] = useState<AuthorModel[]>([]);
  const router = useRouter();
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

  const handleCreate = () => {
    router.push("/author/create");
  };
  const handleDelete = async (id: Number) => {
    const authorService = new AuthorService();
    const response = await authorService.deleteAuthor(id);
    if (response.delete_status == "Success") {
      router.push("/author");
    }
  };
  return (
    <Container>
      <Col>
        <Row>
          <Col>
            <Button onClick={handleCreate}>Create Author</Button>
          </Col>
        </Row>
        <Row>
          <Col>
            <Table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {authors.map((author) => {
                  return (
                    <tr key={author.id}>
                      <td>
                        <input type="checkbox" value={author.id.toString()} />
                      </td>
                      <td>{author.first_name}</td>
                      <td>{author.last_name}</td>
                      <td>
                        <Link href={"/author/" + author.id.toString()}>
                          Edit
                        </Link>
                        <Button onClick={()=> handleDelete(author.id)}>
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
