import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

@Injectable()
export class CallbackRequestStorageService {
  private readonly storageDirectory = resolve(
    process.cwd(),
    process.env.CALLBACK_REQUEST_STORAGE_DIR ?? 'storage/callback-requests',
  );

  createFileName(storedAt: Date): string {
    const timestamp = storedAt.toISOString().replaceAll(/[:.]/g, '-');
    const randomSuffix = randomUUID().slice(0, 8);

    return `callback-request-${timestamp}-${randomSuffix}.html`;
  }

  async store(fileName: string, html: string): Promise<void> {
    await mkdir(this.storageDirectory, { recursive: true });
    await writeFile(resolve(this.storageDirectory, fileName), html, 'utf8');
  }
}
