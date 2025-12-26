import { promises as fs } from 'fs';
import path from 'path';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ status: 'error', message: 'Method Not Allowed' });
  }

  const { message } = req.body;
  if (!message || message.trim() === '') {
    return res.status(400).json({ status: 'error', message: 'Message is required' });
  }

  const filePath = path.join(process.cwd(), 'messages.json');

  try {
    // Save the message to the file
    await fs.writeFile(filePath, JSON.stringify({ message }, null, 2), 'utf-8');
    return res.status(200).json({ status: 'sent', message });
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to save message' });
  }
}