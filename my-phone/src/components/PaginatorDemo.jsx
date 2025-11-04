import React, { useState } from "react";
import { Pagination } from "@mui/material";

export default function ExamplePagination() {
  const [page, setPage] = useState(1);

  return (
    <div>
      <Pagination
        count={5}
        page={page}
        onChange={(e, value) => setPage(value)}
        color="primary"
      />
      <p>Current page: {page}</p>
    </div>
  );
}
