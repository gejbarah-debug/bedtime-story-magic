import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import storyRouter from './routes/story.js';
import imagesRouter from './routes/images.js';
import narrationRouter from './routes/narration.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'] }));
app.use(express.json());

app.use('/api/story', storyRouter);
app.use('/api/images', imagesRouter);
app.use('/api/narration', narrationRouter);

app.listen(PORT, () => {
  console.log(`Bedtime server running on http://localhost:${PORT}`);
});
