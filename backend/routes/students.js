const express = require("express");
const db = require("../database/db");
const { randomUUID } = require("crypto");
const router = express.Router();
router.post("/", (req, res) => {
    const { firstName, lastName, group } = req.body || {};
    if(
        typeof firstName !== "string" ||
        typeof lastName !== "string"||
        !firstName.trim() ||
        !lastName.trim()
    ) {
        return res.status(400).json({
            message: "First name and last name are required"
        });
    }
    const student = {
        id: randomUUID(),
        firstName: firstName.trim(),
        lastName:lastName.trim(),
        group: typeof group === "string" ? group.trim() : ""
    };
    const query = db.prepare(`
    INSERT INTO students (
        id,
        first_name,
        last_name,
        group_name
    )
    VALUES (?,?,?,?)
    `);
    query.run(
        student.id,
        student.firstName,
        student.lastName,
        student.group
    );

    res.status(201).json(studnet);
    
})
router.get("/", (req, res) => {
    const students = db.prepare(`
    SELECT * FROM students`).all();
    res.json(students);
});
module.exports = router;