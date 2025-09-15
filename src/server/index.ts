import express from 'express';
import { createServer, getServerPort, redis, context, reddit } from '@devvit/web/server';
import { createPost } from './core/post';

const CANVAS_STATE_KEY = 'community-canvas-state';
const LAST_PAINTER_KEY = 'community-canvas-last-painter';

type ShapeState = { color: string; username: string };
type CanvasState = { [shapeId: string]: ShapeState };

const app = express();
app.use(express.json());
const router = express.Router();

// --- OUR APPLICATION API ---
router.get('/api/loadColors', async (_req, res) => {
  try {

    const [canvasStateString, username, lastPainter] = await Promise.all([
      redis.get(CANVAS_STATE_KEY),
      reddit.getCurrentUsername(),
      redis.get(LAST_PAINTER_KEY), 
    ]);

    const canvasState: CanvasState = canvasStateString ? JSON.parse(canvasStateString) : {};

    res.json({
      canvasState: canvasState,
      username: username ?? 'a redditor',
      lastPainter: lastPainter ?? null, 
    });
  } catch (error) {
    console.error('Error loading colors:', error);
    res.status(500).json({ message: 'Failed to load canvas state.' });
  }
});

router.post('/api/saveColor', async (req, res) => {
  try {
    const { shapeId, color } = req.body as { shapeId: string; color: string };
    const username = (await reddit.getCurrentUsername()) ?? 'a redditor';

    const currentStateString = await redis.get(CANVAS_STATE_KEY);
    const currentState: CanvasState = currentStateString ? JSON.parse(currentStateString) : {};

    const newState = { ...currentState, [shapeId]: { color, username } };

    await Promise.all([
      redis.set(CANVAS_STATE_KEY, JSON.stringify(newState)),
      redis.set(LAST_PAINTER_KEY, username), 
    ]);

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error saving color:', error);
    res.status(500).json({ message: 'Failed to save color.' });
  }
});

// This handles the onAppInstall trigger.
router.post('/internal/on-app-install', async (_req, res) => {
  try {
    const post = await createPost();
    res.json({ status: 'success', message: `Post created with id ${post.id}` });
  } catch (error) {
    console.error('Error in on-app-install:', error);
    res.status(400).json({ status: 'error', message: 'Failed to create post' });
  }
});

// This handles the menu item click.
router.post('/internal/menu/post-create', async (_req, res) => {
  try {
    const post = await createPost();
    res.json({ navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}` });
  } catch (error) {
    console.error('Error in menu/post-create:', error);
    res.status(400).json({ status: 'error', message: 'Failed to create post' });
  }
});

app.use(router);

const port = getServerPort();
const server = createServer(app);
server.listen(port);
