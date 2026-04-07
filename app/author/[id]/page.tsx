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
import { AuthorModel, PostAuthorModel } from "../../../models/models";
import { AuthorService } from "../../../services/author-service";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
export default function createAuthor() {
  const [firstName, setFirstName] = useState<String>("");
  const [lastName, setLastName] = useState<String>("");
  const [id, setId] = useState<String>("");
  const router = useRouter();
  const params = useParams<{ id: string }>();
  useEffect(() => {
    setId(params.id);
    const authorService = new AuthorService();
    Promise.all([authorService.fetchOneAuthor(params.id)])
      .then((data) => {
        const result = data[0];
        setId(result.id.toString());
        setFirstName(result.first_name);
        setLastName(result.last_name);
        Promise.resolve(data);
      })
      .catch((e) => {
        Promise.reject(e);
      });
  }, []);
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data: PostAuthorModel = {
      first_name: firstName,
      last_name: lastName,
    };
    try {
      const authorService = new AuthorService();
        const response = await authorService.updateAuthor(data, id);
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
              <input className="form-control" value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                }}
              />
            </FormGroup>
          </Row>
          <Row>
            <FormGroup>
              <label>Last Name</label>
              <input className="form-control" value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                }}
              />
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
