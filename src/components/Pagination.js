import React, { useState, useMemo } from "react";

const data = [
  { id: 1, name: "Praveen", age: 25 },
  { id: 2, name: "Kumar", age: 30 },
  { id: 3, name: "Ravi", age: 22 },
  { id: 4, name: "John", age: 28 },
  { id: 5, name: "Smith", age: 35 },
  { id: 6, name: "David", age: 27 },
  { id: 7, name: "Rahul", age: 29 },
  { id: 8, name: "Anil", age: 24 },
  { id: 9, name: "Suresh", age: 31 },
  { id: 10, name: "Ramesh", age: 26 },
];

const Pagination = () => {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  // 🔍 Search
  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.age.toString().includes(search)
    );
  }, [search]);

  // 🔃 Sorting
  const sortedData = useMemo(() => {
    if (!sortConfig) return filteredData;

    const sorted = [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key])
        return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key])
        return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });

    return sorted;
  }, [filteredData, sortConfig]);

  // 📄 Pagination
  const totalPages = Math.ceil(sortedData.length / rowsPerPage);

  const paginatedData = sortedData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  // 🔃 Handle sorting click
  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev && prev.key === key && prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      return { key, direction: "asc" };
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>React Table (Sandbox Friendly)</h2>

      {/* 🔍 Search */}
      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setCurrentPage(1);
        }}
        style={{ marginBottom: 10 }}
      />

      {/* 📊 Table */}
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th onClick={() => handleSort("id")}>ID</th>
            <th onClick={() => handleSort("name")}>Name</th>
            <th onClick={() => handleSort("age")}>Age</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData.map((row) => (
            <tr key={row.id}>
              <td>{row.id}</td>
              <td>{row.name}</td>
              <td>{row.age}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📄 Pagination */}
      <div style={{ marginTop: 10 }}>
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
        >
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {currentPage} / {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;
