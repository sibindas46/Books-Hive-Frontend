import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function BookTypeList() {
  let [booktypes, setBookTypes] = useState();

  useEffect(() => {
    getAllBookTypes();
  }, []);

  let baseurl = "http://127.0.0.1:8000";

  async function getAllBookTypes() {
    let url = `${baseurl}/bookstypes/`;

    let response = await axios.get(url);

    if (response.status === 200) {
      setBookTypes(response.data);
    } else {
      console.log("error in fetching books");
    }
  }
  return (
    <>
      <div className="container py-5 mt-3 bg-light">
        <h1 className="text-center mb-4"> Book Types</h1>
        <div className="d-flex justify-content-end">
          <Link to={"/booktypes-create/"} className="btn btn-primary my-2">
            Add BookType
          </Link>
        </div>
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center">
            <thead>
              <tr>
                <th>Book Type Name</th>
              </tr>
            </thead>
            <tbody>
              {booktypes?.map((booktype) => (
                <tr key={booktype.id}>
                  <td>{booktype.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default BookTypeList;
