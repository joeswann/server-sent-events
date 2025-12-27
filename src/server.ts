import express, { Request, Response } from 'express';
import path from 'path';

const app = express();
const PORT = 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, '../public')));

// SSE endpoint
app.get('/events', (req: Request, res: Response) => {
  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('Access-Control-Allow-Origin', '*');

  // Disable buffering for nginx compatibility
  res.flushHeaders();

  console.log('Client connected to SSE');

  // Start countdown from 60 seconds
  let countdown = 60;

  // Send countdown updates every second
  const intervalId = setInterval(() => {
    if (countdown >= 0) {
      // Send the countdown value as JSON
      res.write(`data: ${JSON.stringify({ time: countdown })}\n\n`);
      countdown--;
    } else {
      // Restart countdown after reaching 0
      countdown = 60;
    }
  }, 1000);

  // Handle client disconnect
  req.on('close', () => {
    console.log('Client disconnected from SSE');
    clearInterval(intervalId);
    res.end();
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`SSE endpoint available at http://localhost:${PORT}/events`);
});
