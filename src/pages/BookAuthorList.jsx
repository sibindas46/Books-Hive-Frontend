import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function BookAuthorList() {

    
  let [authors, setAuthors] = useState();

  useEffect(() => {
    getAllAuthors();
  }, []);

  let baseurl = "http://127.0.0.1:8000";

  async function getAllAuthors() {
    let url = `${baseurl}/author/`;

    let response = await axios.get(url);

    if (response.status === 200) {
      setAuthors(response.data);
    } else {
      console.log("error in fetching books");
    }
  }
return (
    <>BookAuthorList
        <div className="container py-5 mt-3 bg-light">
        <h1 className="text-center mb-4"> Authors</h1>
        <div className="d-flex justify-content-end">
          <Link to={"/author-create/"} className="btn btn-primary my-2">
            Add Author
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center">
            <thead>
              <tr>
                <th>Author</th>
                <th>Dob</th>
              </tr>
            </thead>
            <tbody>
              {authors?.map((author,dob) => (
                <tr key={author.id}>
                  <td>{author.name}</td>
                  <td>{author.dob}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default BookAuthorList