const controller = {};

controller.list = (req, res) => {
    req.getConnection((error, conn) => {
        if (error) return res.json(error);
        conn.query('SELECT * FROM doctor', (err, rows) => {
            if (err) return res.json(err);
            res.json(rows);
        });
    });
};

controller.edit = (req, res) => {
    const { doctor_no } = req.params;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('SELECT * FROM doctor WHERE doctor_no = ?', [doctor_no], (err, rows) => {
            if (err) return res.json(err);
            res.json(rows[0]);
        });
    });
};

controller.save = (req, res) => {
    const data = req.body;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('INSERT INTO doctor SET ?', [data], (err, result) => {
            if (err) return res.json(err);
            res.json(result);
        });
    });
};

controller.update = (req, res) => {
    const { doctor_no } = req.params;
    const newData = req.body;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('UPDATE doctor SET ? WHERE doctor_no = ?', [newData, doctor_no], (err, rows) => {
            if (err) return res.json(err);
            res.json({ message: "Registro Actualizado" });
        });
    });
};

controller.delete = (req, res) => {
    const { doctor_no } = req.params;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('DELETE FROM doctor WHERE doctor_no = ?', [doctor_no], (err, rows) => {
            if (err) return res.json(err);
            res.json({ message: "Registro Eliminado" });
        });
    });
};

module.exports = controller;
