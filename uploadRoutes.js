const express = require('express');
const router = express.Router();
const multer = require('multer');
const storage = multer.memoryStorage();
const upload = multer({ storage });
// Demo endpoint: returns a fake URL (since using demo Cloudinary keys)
router.post('/', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file' });
  const fakeUrl = 'https://res.cloudinary.com/demo/image/upload/v1/products/' + Date.now() + '.jpg';
  res.json({ imageUrl: fakeUrl, path: fakeUrl });
});

module.exports = router;
