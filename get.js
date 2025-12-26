import { promises as fs } from 'fs';
import path from 'path';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ status: 'error', message: 'Method Not Allowed' });
  }

  const filePath = path.join(process.cwd(), 'messages.json');

  try {
    const data = await fs.readFile(filePath, 'utf-8');
    const { message } = JSON.parse(data);

    if (message && message.trim() !== '') {
      return res.status(200).json({ status: 'ok', message });
    } else {
      return res.status(200).json({ status: 'empty', message: 'No messages yet' });
    }
  } catch (error) {
    return res.status(500).json({ status: 'error', message: 'Failed to read message' });
  }
}