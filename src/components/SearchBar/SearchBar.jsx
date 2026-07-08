import React, { useMemo, useState } from "react";
import { Button, Stack, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const SearchBar = ({ list = [], filterList }) => {
  const [inputText, setInputText] = useState("");

  const filteredList = useMemo(() => {
    const searchText = inputText.trim().toLowerCase();

    if (!searchText) return list;

    return list.filter((item) =>
      item?.["Hospital Name"]
        ?.toLowerCase()
        ?.includes(searchText)
    );
  }, [inputText, list]);

  const handleSubmit = (e) => {
    e.preventDefault();
    filterList(filteredList);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction="row" spacing={2}>
        <TextField
          label="Search By Hospital"
          variant="outlined"
          fullWidth
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          inputProps={{ maxLength: 100 }}
        />

        <Button
          type="submit"
          variant="contained"
          size="large"
          startIcon={<SearchIcon />}
          sx={{
            py: "15px",
            px: 8,
            flexShrink: 0,
          }}
          disableElevation
        >
          Search
        </Button>
      </Stack>
    </form>
  );
};

export default SearchBar;