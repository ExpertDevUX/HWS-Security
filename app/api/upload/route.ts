
import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';

export async function POST(request: Request) {
  try {
    const data = await request.formData();
    const file: File | null = data.get('file') as unknown as File;

    if (!file) {
      return NextResponse.json({ success: false, error: 'No file provided.' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const relativeUploadDir = '/uploads';
    const uploadDir = join(process.cwd(), 'public', relativeUploadDir);

    // Create the upload directory if it doesn't exist
    try {
      await require('fs').promises.mkdir(uploadDir, { recursive: true });
    } catch (e: any) {
      if (e.code !== 'EEXIST') {
        throw e;
      }
    }

    const filename = `${Date.now()}-${file.name}`;
    const path = join(uploadDir, filename);
    await writeFile(path, buffer);

    const fileUrl = join(relativeUploadDir, filename).replace(/\\/g, '/');

    return NextResponse.json({ success: true, url: fileUrl });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ success: false, error: 'Something went wrong.' }, { status: 500 });
  }
}
