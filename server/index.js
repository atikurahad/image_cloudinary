const express = require('express');
const cors = require('cors');
const upload = require('./src/utils/multer.js');
const cloudinary  = require('./src/utils/CloudinaryConfig');
const fs = require('fs')


const app = express();
const PORT = process.env.PORT || 5000;


// middlewares
app.use(express.json());
app.use(cors())




app.get ('/', (req, res) => {
  res.send ('Hello from server');
});

app.post('/upload', upload.single('image') , async (req, res) => {
  if(!req.file) return res.status (400).json({error: 'No file found'});
  try {
    const result = await cloudinary.uploader.upload(req.file.path,{
      folder:"uploads"
    })

    // delete file from local storage

    fs.unlinkSync(req.file.path)

    res.status(201).json({
      message:"File uploaded successfully",
      imageUrl: result.secure_url
    })


  } catch (error) {
res.status(500).json({ error: 'Upload failed' ,error});
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


