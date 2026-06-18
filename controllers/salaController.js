const controller = {};

controller.list = (req, res) => {
    req.getConnection((error, conn) => {
        if (error) return res.json(error);
        conn.query('SELECT * FROM sala', (err, rows) => {
            if (err) return res.json(err);
            res.json(rows);
        });
    });
};

controller.edit = (req, res) => {
    const { sala_cod } = req.params;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('SELECT * FROM sala WHERE sala_cod = ?', [sala_cod], (err, rows) => {
            if (err) return res.json(err);
            res.json(rows[0]);
        });
    });
};

controller.save = (req, res) => {
    const data = req.body;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('INSERT INTO sala SET ?', [data], (err, result) => {
            if (err) return res.json(err);
            res.json(result);
        });
    });
};

controller.update = (req, res) => {
    const { sala_cod } = req.params;
    const newData = req.body;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('UPDATE sala SET ? WHERE sala_cod = ?', [newData, sala_cod], (err, rows) => {
            if (err) return res.json(err);
            res.json({ message: "Registro Actualizado" });
        });
    });
};

controller.delete = (req, res) => {
    const { sala_cod } = req.params;
    req.getConnection((err, conn) => {
        if (err) return res.json(err);
        conn.query('DELETE FROM sala WHERE sala_cod = ?', [sala_cod], (err, rows) => {
            if (err) return res.json(err);
            res.json({ message: "Registro Eliminado" });
        });
    });
};

module.exports = controller;
