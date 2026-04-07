export interface AuthorModel {
    id: Number;
    first_name:String;
    last_name:String
}
export interface PostAuthorModel{
    first_name: String;
    last_name: String;
}
export interface DeleteAuthorModel{
    delete_status: String;
}

export interface BookModel {
    id: Number;
    name: String;
    isbn: String;
    author: Number;
}
export interface PostBookModel{
    name: String;
    isbn: String;
    author: Number;
}

export interface DeleteBookModel{
    delete_status: String;
}