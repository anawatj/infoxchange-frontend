"use client";
import { useState } from "react";
import {
  Table,
  Button,
  Row,
  Col,
  Container,
  FormGroup,
  Form,
} from "react-bootstrap";
import { AuthorModel, PostAuthorModel } from "../../../models/models";
import { AuthorService } from "../../../services/author-service";
import { useRouter } from "next/navigation";
export default function createAuthor() {
  const [firstName, setFirstName] = useState<String>("");
  const [lastName, setLastName] = useState<String>("");
  const router = useRouter();
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: PostAuthorModel = {
      first_name: firstName,
      last_name: lastName,
    };
    try {
      const authorService = new AuthorService();
      const response = await authorService.createAuthors(data);
      if (response.id) {
        router.push("/author");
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
              <label>First Name</label>
              <input
                className="form-control"
                onChange={(e) => {
                  setFirstName(e.target.value);
                }}
              />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup>
              <label>Last Name</label>
              <input
                className="form-control"
                onChange={(e) => {
                  setLastName(e.target.value);
                }}
              />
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
