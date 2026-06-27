 const express = require('express');
const { exec } = require('child_process');
const app = express();
app.use(express.json());

app.post('/deploy', (req, res) => {
    const { repoUrl, projectId } = req.body;
    console.log("Cloning: " + repoUrl);
    
    exec("git clone " + repoUrl + " projects/" + projectId, (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, message: "Deploy status: Success!" });
    });
});

app.listen(5000, () => console.log('Server running on port 5000'));