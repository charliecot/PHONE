import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Typography,
  Button,
  Grid,
  Pagination,
  Stack,
  Alert,
} from "@mui/material";
import { items } from "./data/item";

export default function PaginatedCardList() {
  const [page, setPage] = useState(1);
  const itemsPerPage = 2;
  const [alertMessage, setAlertMessage] = useState("");

  const handleChange = (event, value) => setPage(value);

  const handleAction = (title) => {
    setAlertMessage(`${title} clicked!`);
    setTimeout(() => setAlertMessage(""), 2000);
  };

  const startIndex = (page - 1) * itemsPerPage;
  const paginatedItems = items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      {alertMessage && (
        <Alert severity="info" sx={{ mb: 2 }}>
          {alertMessage}
        </Alert>
      )}

      <Grid container spacing={2}>
        {paginatedItems.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card sx={{ minHeight: 250 }}>
              {/* Image */}
              <CardMedia
                component="img"
                height="140"
                image={item.image}
                alt={item.title}
              />
              <CardContent>
                <Typography variant="h6">{item.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => handleAction(item.title)}>
                  Click Me
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Stack spacing={2} sx={{ mt: 3, alignItems: "center" }}>
        <Pagination
          count={Math.ceil(items.length / itemsPerPage)}
          page={page}
          onChange={handleChange}
          color="primary"
        />
      </Stack>
    </div>
  );
}
