module.exports=router;


const validCompanyStatuses = ["Active", "Inactive"];

// GET all companies
router.get("/companies", (req, res) => {
  const companies = db.prepare(
    "SELECT * FROM companies ORDER BY id DESC"
  ).all();

  res.json(companies);
});

// CREATE company
router.post("/companies", (req, res) => {
  const {
    name,
    industry,
    email,
    phone,
    address
  } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      error: "Company name is required"
    });
  }

  const result = db.prepare(`
    INSERT INTO companies
    (name, industry, email, phone, address)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    name.trim(),
    industry || "",
    email || "",
    phone || "",
    address || ""
  );

  res.status(201).json({
    message: "Company created successfully",
    id: result.lastInsertRowid
  });
});

// UPDATE company
router.put("/companies/:id", (req, res) => {
  const {
    name,
    industry,
    email,
    phone,
    address,
    status
  } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({
      error: "Company name is required"
    });
  }

  if (status && !validCompanyStatuses.includes(status)) {
    return res.status(400).json({
      error: "Invalid company status"
    });
  }

  const result = db.prepare(`
    UPDATE companies
    SET name = ?,
        industry = ?,
        email = ?,
        phone = ?,
        address = ?,
        status = ?
    WHERE id = ?
  `).run(
    name.trim(),
    industry || "",
    email || "",
    phone || "",
    address || "",
    status || "Active",
    req.params.id
  );

  if (!result.changes) {
    return res.status(404).json({
      error: "Company not found"
    });
  }

  res.json({
    message: "Company updated successfully"
  });
});

// DELETE company
router.delete("/companies/:id", (req, res) => {
  const result = db.prepare(
    "DELETE FROM companies WHERE id = ?"
  ).run(req.params.id);

  if (!result.changes) {
    return res.status(404).json({
      error: "Company not found"
    });
  }

  res.json({
    message: "Company deleted successfully"
  });
});
