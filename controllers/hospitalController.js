const controller = {};

controller.list = (req, res) => {
    req.getConnection((error, conn) => {
        if (error) return res.json(error);
        conn.query('SELECT * FROM hospital', (err, rows) => {
            if (err) return res.json(err);
            res.json(rows);
        });
    });
};

controller.edit = (req, res) => {
    const { hospital_cod } = req.params;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('SELECT * FROM hospital WHERE hospital_cod = ?', [hospital_cod], (err, rows) => {
            if (err) return res.json(err);
            res.json(rows[0]);
        });
    });
};

controller.save = (req, res) => {
    const data = req.body;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('INSERT INTO hospital SET ?', [data], (err, result) => {
            if (err) return res.json(err);
            res.json(result);
        });
    });
};

controller.update = (req, res) => {
    const { hospital_cod } = req.params;
    const newData = req.body;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('UPDATE hospital SET ? WHERE hospital_cod = ?', [newData, hospital_cod], (err, rows) => {
            if (err) return res.json(err);
            res.json({ message: "Registro Actualizado" });
        });
    });
};

controller.delete = (req, res) => {
    const { hospital_cod } = req.params;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('DELETE FROM hospital WHERE hospital_cod = ?', [hospital_cod], (err, rows) => {
            if (err) return res.json(err);
            res.json({ message: "Registro Eliminado" });
        });
    });
};

module.exports = controller;
